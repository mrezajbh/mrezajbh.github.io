"""Exploded studio plates from the project's original assemblies.

Run unpack.mjs first, then python tools/studio/render.py [design ...].
Requires bpy, numpy and Pillow. No changes to the viewer meshes.
"""
import os
import re
import sys
from math import radians
from pathlib import Path

import bpy
import numpy as np
from mathutils import Matrix, Vector
from PIL import Image

work = Path(".git/studio")
out = Path("assets/img/studio")
width = int(os.getenv("WIDTH", "2400"))
samples = int(os.getenv("SAMPLES", "128"))
# View direction, then optical roll. The model's own coordinate system is retained.
views = {
    "mrgap-five-node": ((-1.72, -1, 0.36), -15),
    "planar-1lmin": ((0.44, -1, 0.53), 46),
    "three-pass-mw": ((0.25, -1, 0.46), 51),
    "reverse-vortex-gap": ((0.48, -1, -0.56), 56),
    "dbd-module-rev2": ((-0.52, -1, 0.39), -33),
    "planar-rev-b": ((0.58, -1, 0.36), 35),
    "mw-co2-plasma": ((0.48, -1, 0.55), -7),
    "tubular-dbd": ((-0.71, -1, 0.63), -19)
}


def explode(key, name, center):
    """Translate complete components in millimetres. Some housings and supports
    are hidden to expose the interior of the apparatus."""
    x, y, z = center * 1000
    a = b = c = 0
    if key == "mrgap-five-node":
        if "saddle" in name:
            return
        if name.startswith(("outlet head", "outlet cover")):
            a = 274 if "gasket" not in name else 209
        elif name.startswith(("post-plasma", "water jacket", "anode plate to")):
            a = 153
        elif name.startswith(("central flange", "grounded anode")):
            a = 27
        elif name.startswith("pressure shell to"):
            a = -126
        elif name.startswith("common gas"):
            a = -205
        elif name.startswith(("inlet", "hv")):
            a = -389 if "gasket" not in name else -288
            if "bolt" in name:
                a -= 56
    elif key == "planar-1lmin":
        if "mounting foot" in name or "pedestal m4" in name:
            return
        if z > 99:
            c = 58 if "gasket" not in name else 27
        elif z < -20:
            c = -64 if "gasket" not in name else -34
        elif "chamber tie" in name and "bolt" in name:
            c = -64
    elif key == "three-pass-mw":
        if name.startswith("r") or name[:2] in ("01", "20", "33"):
            return
        num = int(name[:2])
        if num in [2, 4, 5]:
            c = -62
        elif num in [3, 6, 7, 31, 32]:
            c = 85
        elif num in [16, 17, 18, 19]:
            a = 45
    elif key == "reverse-vortex-gap":
        c = {"outlet anode": -24, "swirl insert": -10, "feed collar": 5, "cathode cup": 26}[name]
    elif key == "dbd-module-rev2":
        a = (x - 70) * 1.65
        if "ground endplate" in name or "washer" in name or "nut" in name:
            a += 42 if x > 70 else -42
    elif key == "planar-rev-b":
        if "front" in name or name.startswith(("w01", "j1", "j2")):
            b = -34 if "quartz" in name else -55
        elif "rear" in name or name.startswith("w02"):
            b = 32
    elif key == "mw-co2-plasma":
        if re.search("panel|service door|shield|hinge|handle|screen proxy", name):
            return
    return Vector((a, b, c)) / 1000


def finish(name, key):
    if name.startswith(("water jacket -", "cathode cup", "upper head")):
        return "steel"
    if name.startswith("outlet anode"):
        return "titanium"
    if "cover gasket" in name or "shell to anode" in name:
        return "copper"
    if re.search("quartz window|^glass collection|^w0[12] |quartz_plasma|quartz discharge|sapphire", name):
        return "glass"
    if re.search("seal|gasket|magnet|foot|sleeve|stand|spacer|catalyst_ring_pellets", name):
        return "graphite"
    if re.search("ceramic|alumina|dielectric|ptfe|insulating|fiber", name):
        return "porcelain"
    if re.search("anode|cathode|collar|copper|blade|electrode|lead|_ring|swirl|coolant|connection bus|waveguide|jacket|clamp|_baffles|manifold", name):
        return "copper"
    if re.search("bolt|nut|screw|washer|tie rod|clamp|thread|frame|feedthrough", name):
        return "titanium"
    return "steel"


def materials(key):
    result = {}
    for label, colour, metal, rough in [
        ("glass", (.86, .95, 1), 0, .055),
        ("copper", (.97, .178, .035), .90, .24),
        ("steel", (.52, .57, .64), .96, .255),
        ("titanium", (.22, .25, .30), .96, .215),
        ("graphite", (.035, .043, .057), .45, .34),
        ("porcelain", (.8, .81, .825), .07, .19)
    ]:
        m = bpy.data.materials.new(label)
        m.use_nodes = True
        nodes = m.node_tree.nodes
        link = m.node_tree.links.new
        surface = nodes.get("Principled BSDF")
        surface.inputs["Base Color"].default_value = (*colour, 1)
        surface.inputs["Roughness"].default_value = rough
        surface.inputs["Metallic"].default_value = metal
        if label == "glass":
            surface.inputs["Transmission Weight"].default_value = 1
            surface.inputs["IOR"].default_value = 1.46
        # A shading bevel catches the reflection of the softboxes at a machined edge.
        bevel = nodes.new("ShaderNodeBevel")
        bevel.inputs["Radius"].default_value = .0028
        bevel.samples = 5
        if metal > .5:
            geo = nodes.new("ShaderNodeNewGeometry")
            noise = nodes.new("ShaderNodeTexNoise")
            noise.inputs["Scale"].default_value = 7
            noise.inputs["Detail"].default_value = 2
            grain = nodes.new("ShaderNodeVectorMath")
            grain.operation = "MULTIPLY"
            grain.inputs[1].default_value = (65, 1, 1) if key in ("mrgap-five-node", "dbd-module-rev2", "tubular-dbd") else (1, 1, 65)
            link(geo.outputs["Position"], grain.inputs[0])
            link(grain.outputs[0], noise.inputs["Vector"])
            variation = nodes.new("ShaderNodeMapRange")
            variation.inputs[3].default_value = rough - .15
            variation.inputs[4].default_value = rough + .15
            link(noise.outputs["Fac"], variation.inputs[0])
            link(variation.outputs[0], surface.inputs["Roughness"])
            bump = nodes.new("ShaderNodeBump")
            bump.inputs["Strength"].default_value = .07
            bump.inputs["Distance"].default_value = .001
            link(noise.outputs["Fac"], bump.inputs["Height"])
            link(bump.outputs["Normal"], bevel.inputs["Normal"])
        link(bevel.outputs["Normal"], surface.inputs["Normal"])
        result[label] = m
    return result


def studio(scene, orientation):
    world = bpy.data.worlds.new("Charcoal")
    world.use_nodes = True
    world.node_tree.nodes["Background"].inputs[0].default_value = (.085, .105, .145, 1)
    scene.world = world
    for pos, x, y, w, color in [
        ((-4, 4, 2), 5, 4, 400, (1, .97, .91)),
        ((2, 3, -3), 5, 1, 520, (.85, .92, 1)),
        ((4, 0, 3), 1.6, 5, 260, (.81, .92, 1)),
        ((-3, -2, -3), .6, 6, 240, (1, .68, .44)),
        ((0, -4, 1), 5, 1, 97, (.67, .81, 1)),
        ((-4, -1, 2), 1, 6, 125, (.9, .93, 1)),
        ((-1, 1, 5), 1, 5, 100, (1, .98, .96))
    ]:
        p = orientation @ Vector(pos)
        bpy.ops.object.light_add(type="AREA", location=p)
        lamp = bpy.context.object
        lamp.rotation_euler = (-p).to_track_quat("-Z", "Y").to_euler()
        lamp.data.shape = "RECTANGLE"
        lamp.data.size, lamp.data.size_y, lamp.data.energy, lamp.data.color = x, y, w, color


def render(key):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    prefs = bpy.context.preferences.addons["cycles"].preferences
    prefs.compute_device_type = os.getenv("DEVICE", "OPTIX")
    prefs.get_devices()
    for dev in prefs.devices:
        dev.use = dev.type == prefs.compute_device_type
        if dev.use:
            print("Rendering with", dev.type, dev.name, flush=True)
            scene.cycles.device = "GPU"
    scene.cycles.samples = samples
    scene.cycles.use_denoising = True
    scene.cycles.adaptive_threshold = .012
    scene.cycles.max_bounces = 12
    scene.cycles.transmission_bounces = 10
    scene.cycles.sample_clamp_indirect = 4
    scene.render.film_transparent = True
    scene.render.resolution_x = width
    scene.render.resolution_y = width * 3 // 4
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGBA"
    scene.view_settings.view_transform = "AgX"
    scene.view_settings.look = "AgX - Medium High Contrast"
    direction, roll = views[key]
    rotation = Vector(direction).to_track_quat("Z", "Y").to_matrix() @ Matrix.Rotation(radians(roll), 3, "Z")
    palette = materials(key)
    source = "slim-threaded-ports" if key == "tubular-dbd" else key
    bpy.ops.import_scene.gltf(filepath=str(work / "models" / (source + ".glb")))
    bpy.context.view_layer.update()
    parts, points = [], []
    for obj in list(scene.objects):
        if obj.type != "MESH":
            continue
        name = obj.name.lower()
        mat = obj.matrix_world.copy()
        offset = explode(key, name, mat @ (sum(map(Vector, obj.bound_box), Vector()) / 8))
        if offset is None:
            obj.hide_render = True
            continue
        mat.translation += offset
        obj.parent = None
        parts.append((obj, mat))
        obj.data.materials.clear()
        obj.data.materials.append(palette[finish(name, key)])
        coords = np.empty(len(obj.data.vertices) * 3, dtype=np.float32)
        obj.data.vertices.foreach_get("co", coords)
        points.append((coords.reshape(-1, 3) @ np.array(mat.to_3x3()).T + np.array(mat.translation)) @ np.array(rotation))
    points = np.concatenate(points)
    span = np.ptp(points, axis=0)
    if key == "mrgap-five-node":
        distance = span[2] * 1.37
        z = 0.5 * (points[:, 2].max() + points[:, 2].min())
        projected = points[:, :2] * distance / (distance + z - points[:, 2:3])
        center = rotation @ Vector((0, 0, z))
        span = np.ptp(projected, axis=0)
    else:
        center = rotation @ Vector((points.max(axis=0) + points.min(axis=0)) / 2)
    scale = 3.82 / max(span[0], span[1] * 4 / 3)
    for obj, mat in parts:
        obj.matrix_world = Matrix.Scale(scale, 4) @ Matrix.Translation(-center) @ mat
    studio(scene, rotation)
    bpy.ops.object.camera_add(location=rotation @ Vector((0, 0, 10)), rotation=rotation.to_euler())
    scene.camera = bpy.context.object
    scene.camera.data.type = "ORTHO"
    scene.camera.data.ortho_scale = 4
    if key == "mrgap-five-node":
        camera = scene.camera
        camera.data.type = "PERSP"
        camera.location = rotation @ Vector((0, 0, distance * scale))
        camera.data.lens = camera.data.sensor_width * distance * scale / 4
        camera.data.shift_x, camera.data.shift_y = (projected.max(axis=0) + projected.min(axis=0)) * scale / 8
    path = work / (key + ".png")
    scene.render.filepath = str(path.resolve())
    bpy.ops.render.render(write_still=True)
    if width == 2400:
        out.mkdir(exist_ok=True, parents=True)
        with Image.open(path) as plate:
            for size in (960, 1920):
                plate.resize((size, size * 3 // 4), Image.Resampling.LANCZOS).save(
                    out / f"{key}-{size}.webp", quality=91, method=6)


for design in sys.argv[1:] or views:
    render(design)
