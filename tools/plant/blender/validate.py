"""Offline geometry checks. Run python -B tools/plant/blender/validate.py.

The command builds disposable objects in the Python process. It never opens a
scene file, invokes a render operator or asks for a graphics device.
"""
from collections import Counter
from math import cos, radians, sin

import bpy
import numpy as np

import crew
import bunkering
import cooling
import datacenter
import harbor
import plant
import storage
import vehicles


def check_mesh(mesh):
    """Validate topology, positions, surface areas and face material indices."""
    assert mesh.vertices and mesh.polygons and mesh.materials, mesh.name
    assert not mesh.validate(clean_customdata=False), f'{mesh.name}: invalid mesh'
    assert all(m and m.node_tree for m in mesh.materials), mesh.name
    coords = np.empty((len(mesh.vertices), 3), np.float32)
    mesh.vertices.foreach_get('co', coords.ravel())
    assert np.isfinite(coords).all(), f'{mesh.name}: non-finite vertex'
    slots = np.empty(len(mesh.polygons), np.int32)
    mesh.polygons.foreach_get('material_index', slots)
    assert slots.min() >= 0 and slots.max() < len(mesh.materials), mesh.name
    areas = np.empty(len(mesh.polygons), np.float32)
    mesh.polygons.foreach_get('area', areas)
    assert np.isfinite(areas).all() and areas.min() > 0, f'{mesh.name}: invalid face area'
    return coords.min(axis=0), coords.max(axis=0)


def check_pose(obj, pos, yaw, scale):
    bpy.context.view_layer.update()
    assert obj.type == 'MESH' and obj.name in bpy.context.scene.objects, obj.name
    a = radians(yaw)
    rotation = np.array([[cos(a), -sin(a), 0], [sin(a), cos(a), 0], [0, 0, 1]])
    world = np.array(obj.matrix_world)
    np.testing.assert_allclose(world[:3, :3], rotation * scale, atol=1e-6)
    np.testing.assert_allclose(world[:3, 3], pos, atol=1e-6)


def check_vehicles():
    # Bounds are measured over the mirrors. The local axle direction is Y.
    paint = (.41, .049, .015)
    pos = (2.4, -7.78, .008)
    car = vehicles.car(pos, 90, .192, paint)
    truck = vehicles.truck(pos, -26, .19)
    for obj, yaw, scale, size in [(car, 90, .192, (4.65, 2.175, 1.52)),
                                  (truck, -26, .19, (10.2, 2.96, 3.65))]:
        check_pose(obj, pos, yaw, scale)
        lo, hi = check_mesh(obj.data)
        np.testing.assert_allclose(hi - lo, size, atol=.04)
        np.testing.assert_allclose((lo[0]+hi[0], lo[1]+hi[1], lo[2]), 0, atol=.002)
    assert any(np.allclose(m.diffuse_color[:3], paint) for m in car.data.materials)
    print('Vehicles OK. Ground origins, dimensions, paint and transforms checked.')


def check_workers():
    pos = (-4.49, -3.43, .261)
    for orange in (True, False):
        reach = {}
        for pose in ('check', 'tablet', 'signal'):
            obj = crew.worker(pos, -17, .205, pose, orange)
            check_pose(obj, pos, -17, .205)
            lo, hi = check_mesh(obj.data)
            assert abs(lo[2]) < .004 and 1.65 < hi[2] < 2., obj.name
            assert .4 < hi[0]-lo[0] < 1. and lo[1] < 0 < hi[1], obj.name
            reach[pose] = hi[1]  # The figures face +Y, unlike the vehicles.
        assert reach['check'] < reach['tablet'] < reach['signal'], reach
    duplicate = crew.worker((0, 0, 0), job='signal', orange=False)
    assert duplicate.data == obj.data, 'Repeated crew poses should share their mesh'
    print('Crew OK. Three distinct poses, both PPE colours and mesh reuse checked.')


def check_collection(group):
    bpy.context.view_layer.update()
    assert group.name in bpy.context.scene.collection.children, group.name
    meshes, bounds = set(), []
    for obj in group.objects:
        if obj.type == 'EMPTY':
            assert obj.instance_type == 'COLLECTION' and obj.instance_collection.objects, obj.name
            continue
        if obj.type == 'FONT':
            assert obj.data.body.strip() and obj.data.materials, obj.name
            continue
        assert obj.type == 'MESH', obj.name
        if obj.data not in meshes:
            check_mesh(obj.data)
            meshes.add(obj.data)
        matrix = np.array(obj.matrix_world)
        assert np.isfinite(matrix).all() and np.linalg.det(matrix[:3, :3]) > 0, obj.name
        bounds.append(np.array(obj.bound_box) @ matrix[:3, :3].T + matrix[:3, 3])
    assert bounds, group.name
    cloud = np.concatenate(bounds)
    assert np.isfinite(cloud).all()
    print(f'{group.name}: {len(bounds)} mesh objects, {len(meshes)} distinct meshes.')
    return cloud.min(axis=0), cloud.max(axis=0)


def check_plant():
    previous = set(bpy.context.scene.collection.children)
    header = plant.build(traffic=False)
    group, = set(bpy.context.scene.collection.children) - previous
    lo, hi = check_collection(group)
    names = Counter(o.name.split('.')[0] for o in group.objects)
    mobile = {'car', 'truck', 'person'}
    traffic = Counter(kind for kind, _, _ in header['traffic'])
    assert set(traffic) == mobile and mobile.isdisjoint(names)
    for part in header['parts']:
        kind = part['k']
        assert (traffic if kind in mobile else names)[kind] == part['c'][1], kind
    for name in ('solid', 'flat', 'sea', 'flow', 'glass'):
        assert names[name] == 1, name
    x0, y0, x1, y1 = header['box']
    np.testing.assert_allclose((hi-lo)[:2], (x1-x0, y1-y0), rtol=.1)
    assert lo[2] < 0 < hi[2]
    for kind, (x, y, z), yaw in header['traffic']:
        assert x0 <= x <= x1 and y0 <= y <= y1 and lo[2] <= z <= hi[2], kind
        assert -180.01 <= yaw <= 180.01, yaw
    # The long-distance render extends the ocean but keeps the original
    # geometry placement and waterline. Test both code paths without lighting.
    previous.add(group)
    extended = plant.build(traffic=False, extended=True)
    ocean_group, = set(bpy.context.scene.collection.children) - previous
    assert header['traffic'] == extended['traffic']
    assert len(group.objects) == len(ocean_group.objects)
    sea, = [o for o in ocean_group.objects if o.name.split('.')[0] == 'sea']
    low, high = check_mesh(sea.data)
    np.testing.assert_allclose([low[2], high[2]], group.objects['sea'].bound_box[0][2])
    assert np.all((high-low)[:2] > 1000) and sea.data.uv_layers.active
    print(f'Plant OK. {sum(traffic.values())} traffic placements reserved for replacement.')


def check_harbor():
    group = harbor.build()
    lo, hi = check_collection(group)
    hull = np.concatenate([np.array(o.bound_box) for o in group.objects
                           if o.name.split('.')[0] == 'Hull'])
    assert hull[:, 2].min() < 0 < hull[:, 2].max(), 'The waterline must cross the hull'
    length, beam, height = np.ptp(hull, axis=0)
    assert 65 < length < 90 and 12 < beam < 25 and 6 < height < 16, (length, beam, height)
    assert np.all(hi-lo > (100, 40, 20)), 'Missing shore or deck equipment'
    print('Harbor OK. Ship and berth span the expected full-scale bounds.')


def check_extensions():
    for model, required in [
        (storage, {'Battery rack doors', 'Transformer and inverter'}),
        (datacenter, {'Compute trays', 'Distribution manifolds'}),
        (cooling, {'Axial fan', 'Coolant branch', 'V-bank heat exchanger'}),
        (bunkering, {'Feeder hull', 'Hull', 'Bunkering station', 'Hatch covers and cargo'}),
    ]:
        bpy.ops.wm.read_factory_settings(use_empty=True)
        model.build()
        groups = bpy.context.scene.collection.children
        bounds = {g.name: check_collection(g) for g in groups}
        names = {obj.name.split('.')[0] for g in groups for obj in g.objects}
        assert required <= names, required - names
        if model is storage:
            assert sum(o.instance_type == 'COLLECTION' for o in groups['Storage compound'].objects) > 1
        if model is datacenter:
            assert any(o.type == 'LIGHT' for o in bpy.context.scene.objects)
        if model is bunkering:
            (lo, hi), (lo2, hi2) = bounds['Ammonia bunker vessel'], bounds['Container feeder']
            assert lo[2] < 0 < hi[2] and lo2[2] < 0 < hi2[2]
            assert hi[1] < lo2[1], 'The ship hulls must be alongside each other'
        print(f'{model.__name__} OK.')


if __name__ == '__main__':
    print('Blender', bpy.app.version_string)
    check_vehicles()
    check_workers()
    check_plant()
    check_harbor()
    check_extensions()
