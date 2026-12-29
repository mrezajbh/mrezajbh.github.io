"""Rebuild the Z-up plant from its merged geometry and linked parts.

The path tracer computes light transport in the caller's scene. The compact
day and night light probes used by the real-time renderer are not applied a
second time. No scene reset, file writes, lights or camera are added here.
"""
import gzip
import json
import math
from pathlib import Path
import struct

import numpy as np


ROOT = Path(__file__).resolve().parents[3]
MODEL = ROOT / "assets/models/plant-2.bin"


def decode(path=MODEL):
    """Unpack the same channel planes and high-water indices as src/plant.js."""
    data = gzip.decompress(Path(path).read_bytes())
    offset = struct.unpack_from("<I", data)[0] + 4
    header = json.loads(data[4:offset])
    arrays = {}
    for spec in header["arrays"]:
        n, channels, size = spec["len"], spec["c"], spec["bits"] // 8
        length = n * channels * size
        blocks = np.frombuffer(data, np.uint8, length, offset).reshape(channels, size, n)
        offset += length
        values = blocks[:, 0].astype(np.int32)
        for plane in range(1, size):
            values |= blocks[:, plane].astype(np.int32) << (8 * plane)
        if spec.get("raw"):
            distance = values[0]
            new = distance == 0
            decoded = np.cumsum(new, dtype=np.int32) - new - distance
        else:
            deltas = (values >> 1) ^ -(values & 1)
            decoded = np.cumsum(deltas, axis=1, dtype=np.int32).T.astype(
                np.int16 if size == 2 else np.uint8, order="C")
        arrays[spec["n"]] = decoded
    if offset != len(data):
        raise ValueError("Unexpected plant binary layout")
    return header, arrays


def normals(encoded):
    """Undo signed octahedral compression, including its lower hemisphere."""
    xy = np.maximum(encoded.view(np.int8).astype(np.float32) / 127, -1.0)
    z = 1 - np.abs(xy).sum(axis=1)
    folded = xy[z < 0]
    xy[z < 0] = (1 - np.abs(folded[:, ::-1])) * np.where(folded < 0, -1., 1.)
    result = np.column_stack((xy, z))
    return result / np.linalg.norm(result, axis=1, keepdims=True)


class _Surface:
    """Small helpers for physical textures in local or world coordinates."""

    def __init__(self, shader):
        self.shader = shader
        self.tree = shader.id_data
        self.coordinates = self.node("TexCoord").outputs
        self.local = self.coordinates["Object"]

    def connect(self, source, target):
        if hasattr(source, "is_output"):
            self.tree.links.new(source, target)
        else:
            target.default_value = source

    def node(self, kind, *sources, **properties):
        node = self.tree.nodes.new("ShaderNode" + kind)
        for key, value in properties.items():
            setattr(node, key, value)
        for socket, source in zip(node.inputs, sources):
            if source is not None:
                self.connect(source, socket)
        return node

    def set(self, name, source):
        self.connect(source, self.shader.inputs[name])

    def math(self, operation, *sources):
        return self.node("Math", *sources, operation=operation).outputs[0]

    def vector(self, operation, a, b):
        node = self.node("VectorMath", a, b, operation=operation)
        return node.outputs[1 if operation == "DOT_PRODUCT" else 0]

    def mix(self, factor, a, b):
        return self.node("MixRGB", factor, a, b).outputs[0]

    def ramp(self, factor, start, end, low=0., high=1.):
        return self.node("MapRange", factor, start, end, low, high,
                         interpolation_type="SMOOTHSTEP").outputs[0]

    def noise(self, scale, detail=3., vector=None, distortion=.08):
        node = self.node("TexNoise", self.local if vector is None else vector)
        for key, value in (("Scale", scale), ("Detail", detail), ("Roughness", .56),
                           ("Distortion", distortion)):
            node.inputs[key].default_value = value
        return node.outputs[0]

    def image(self, path, color=False):
        import bpy

        image = bpy.data.images.load(str(path), check_existing=True)
        image.colorspace_settings.name = "sRGB" if color else "Non-Color"
        return self.node("TexImage", self.coordinates["UV"], image=image).outputs[0]

    def bump(self, height, distance, strength=.4, normal=None):
        node = self.node("Bump")
        for name, value in (("Height", height), ("Distance", distance), ("Strength", strength)):
            self.connect(value, node.inputs[name])
        if normal is not None:
            self.connect(normal, node.inputs["Normal"])
        self.set("Normal", node.outputs[0])
        return node.outputs[0]

    def line(self, coordinate, width):
        # A softened line centred at integer values of the repeating coordinate.
        distance = self.math("PINGPONG", coordinate, .5)
        return self.ramp(distance, width * .45, width * 1.45, 1., 0.)

    def layout(self):
        """Arrange editable node graphs by distance from the output."""
        parents = {}
        for link in self.tree.links:
            parents.setdefault(link.to_node, []).append(link.from_node)
        levels = {}
        def place(node, depth):
            if levels.get(node, -1) >= depth:
                return
            levels[node] = depth
            for parent in parents.get(node, ()):
                place(parent, depth + 1)
        place(self.tree.nodes["Material Output"], 0)
        rows = {}
        for node, depth in levels.items():
            node.location = (480 - depth * 290, -rows.get(depth, 0))
            rows[depth] = rows.get(depth, 0) + max(320, 125 + 28 * len(node.inputs))


def _shade(color, gain):
    return tuple(channel * gain for channel in color[:3]) + (1.,)


def _ocean(s):
    """Use the original shoreline distance map, layered swells and wind ripples."""
    shore = s.image(ROOT / "assets/img/plant/shore.webp")
    shore.node.extension = "EXTEND"
    # The source texture stores sqrt(distance / 9). Extend the last mapped
    # sample continuously offshore instead of repeating or stretching the coast.
    x, y, _ = s.node("SeparateXYZ", s.local).outputs
    dx = s.math("MAXIMUM", 0., s.math("SUBTRACT", s.math("ABSOLUTE", x), 12.25))
    dy = s.math("MAXIMUM", 0., s.math("SUBTRACT", s.math("ABSOLUTE", y), 8.75))
    outside = s.math("SQRT", s.math("ADD", s.math("MULTIPLY", dx, dx),
                                   s.math("MULTIPLY", dy, dy)))
    shore = s.math("SQRT", s.math("MULTIPLY_ADD", outside, 1. / 9.,
                                  s.math("MULTIPLY", shore, shore)))
    swell = s.noise(1.35, 3.5, s.vector("MULTIPLY", s.local, (.68, 1.6, 1.)), .45)
    wind = s.noise(7.7, 2.4, s.vector("MULTIPLY", s.local, (1.0, 2.35, 1.)), .25)
    chop = s.noise(31., 2.2, s.vector("MULTIPLY", s.local, (1.8, .82, 1.)))
    # Blend teal shallows to deeper blue. The thin cutaway sea is not a
    # closed volume, so colour represents absorption, while the gloss is lit.
    depth = s.math("MULTIPLY_ADD", swell, .11, shore)
    shoal = s.mix(s.ramp(depth, .08, .38), (.096, .4, .359, 1.), (.007, .138, .187, 1.))
    deep = s.mix(s.ramp(s.noise(.19), .28, .74), (.002, .037, .081, 1.), (.004, .069, .103, 1.))
    water = s.mix(s.ramp(depth, .35, .91), shoal, deep)
    breakers = s.math("MULTIPLY_ADD", shore, 10., wind)
    lines = s.line(breakers, .26)
    foam = s.math("MULTIPLY", s.ramp(depth, .14, .38, 1., 0.),
                  s.math("MULTIPLY", lines, s.ramp(chop, .28, .67)))
    s.set("Base Color", s.mix(foam, water, (.8, .89, .91, 1.)))
    s.set("IOR", 1.333)
    s.set("Roughness", s.math("MULTIPLY_ADD", foam, .49, .113))
    broad = s.bump(swell, .105, .6)
    small = s.bump(wind, .023, .61, broad)
    s.bump(chop, .0037, .39, small)


def _solar(s):
    # The source PV table has two banks, each tilted 30 degrees. Project
    # onto the same plane as src/plant.js before laying out cells and busbars.
    x = s.vector("DOT_PRODUCT", s.local, (1. / .24, 0., 0.))
    y = s.vector("DOT_PRODUCT", s.local, (0., math.cos(math.pi / 6) / .41, .5 / .41))
    u = s.math("ADD", x, .5)
    v = s.math("SUBTRACT", y, .185 / .41)

    def cells(axis, span, count):
        unit = s.math("FRACT", axis)
        return s.math("MULTIPLY_ADD", unit, count / span, count * (.5 - .5 / span))

    columns, rows = cells(u, .925, 6), cells(v, .945, 10)
    streets = s.math("MAXIMUM", s.line(columns, .024), s.line(rows, .024))
    busbars = s.line(s.math("MULTIPLY_ADD", columns, 3., .5), .032)
    cell_id = s.node("CombineXYZ", s.math("FLOOR", columns), s.math("FLOOR", rows),
                     s.math("FLOOR", u)).outputs[0]
    grain = s.node("TexWhiteNoise", cell_id).outputs[0]
    silicon = s.mix(grain, (.0026, .012, .046, 1.), (.008, .034, .093, 1.))
    contacts = s.mix(busbars, silicon, (.09, .138, .215, 1.))
    s.set("Base Color", s.mix(streets, contacts, (.31, .383, .49, 1.)))
    s.set("Roughness", s.ramp(grain, 0., 1., .178, .239))
    s.set("Coat Roughness", .095)
    s.set("Coat IOR", 1.47)


def _paving(s, name, color):
    if name in {"road", "roadv"}:
        # Optional maps for the local render. The procedural asphalt also
        # works in a clean checkout, with no asset download or network call.
        folder = ROOT / ".git/studio/blender"
        maps = [folder / f"aerial_asphalt_01_{suffix}_2k.jpg"
                for suffix in ("diff", "rough", "nor_gl")]
        if all(path.is_file() for path in maps):
            albedo, roughness, normal = maps
            asphalt = s.image(albedo, color=True)
            s.set("Base Color", s.mix(.19, asphalt, _shade(color, .76)))
            s.set("Roughness", s.image(roughness))
            s.set("Normal", s.node("NormalMap", .62, s.image(normal)).outputs[0])
            return
        color = _shade(color, .67)
    grain = s.noise(76., 3.5)
    tone = s.noise(2.4, 4.)
    concrete = s.mix(s.ramp(tone, .21, .78), _shade(color, .74), _shade(color, 1.06))
    pores = s.math("MULTIPLY", s.ramp(grain, .24, .385, 1., 0.), .52)
    concrete = s.mix(pores, concrete, _shade(color, .36))
    micro = s.bump(grain, .0028, .38)
    if name in {"conc", "pad"}:
        xyz = s.node("SeparateXYZ", s.local).outputs
        u = s.math("MULTIPLY_ADD", xyz[0], 1. / 1.07, 6.6 / 1.07)
        v = s.math("MULTIPLY_ADD", xyz[1], 1. / 1.0143, 6.55 / 1.0143)
        joint = s.math("MAXIMUM", s.line(u, .0045), s.line(v, .0045))
        concrete = s.mix(joint, concrete, _shade(color, .32))
        s.bump(s.math("SUBTRACT", 1., joint), .003, .52, micro)
    s.set("Base Color", concrete)


def _foliage(s, color):
    """Keep local mottling and a different tint for each individual leaf."""
    individual = s.node("ObjectInfo").outputs["Random"]
    leaf = s.node("NewGeometry").outputs["Random Per Island"]
    variation = s.math("MULTIPLY_ADD", individual, .37, leaf)
    dark = _shade(color, .48)
    warm = (color[0] * 1.53, color[1] * 1.13, color[2] * .64, 1.)
    albedo = s.mix(s.ramp(variation, .1, 1.27), dark, warm)
    s.set("Base Color", albedo)
    s.set("Sheen Weight", .1)
    s.bump(s.noise(45., 2.), .0025, .29)
    # Light through a leaf card should also reach its reverse side.
    translucent = s.node("BsdfTranslucent", albedo)
    blend = s.node("MixShader", .24, s.shader.outputs[0], translucent.outputs[0])
    s.connect(blend.outputs[0], s.tree.nodes["Material Output"].inputs["Surface"])


def _ground(s, name, color):
    turf = name in {"grass", "grass2"}
    soil = name in {"earth", "clay"}
    scale = (1.3, 1.3, 9.) if soil else (1., 1., 1.)
    field = s.vector("MULTIPLY", s.local, scale)
    patch = s.noise(1.33 if turf else 3.6, 4., field)
    detail = s.noise(49. if turf else 69., 3., field)
    if turf:
        # Broad differences in moisture, with finer broken patches of dry grass.
        wet = (color[0] * .29, color[1] * .46, color[2] * .44, 1.)
        dry = (color[0] * 1.16, color[1] * .97, color[2] * .54, 1.)
        s.set("Sheen Weight", .17)
    else:
        wet, dry = _shade(color, .46), _shade(color, 1.24)
    blend = s.math("MULTIPLY_ADD", detail, .47, patch)
    s.set("Base Color", s.mix(s.ramp(blend, .40, 1.04), wet, dry))
    if name in {"soil", "gravel", "path"}:
        gravel = s.node("TexVoronoi", s.local)
        gravel.inputs["Scale"].default_value = 32.
        stones = s.ramp(gravel.outputs["Distance"], .2, .68, 1., 0.)
        normal = s.bump(stones, .012, .54)
        s.bump(detail, .003, .42, normal)
    else:
        normal = s.bump(patch, .017, .37)
        s.bump(detail, .013 if turf else .005, .55, normal)


def _metal(s, name, color, roughness):
    brushed = name in {"steel", "satin", "liner", "alu", "copper", "brass"}
    scale = (.12, .12, 2.85) if brushed else (1., 1., 1.)
    grain = s.noise(62., 2., s.vector("MULTIPLY", s.local, scale), .022)
    mottling = s.noise(5.1, 3.)
    albedo = s.mix(s.ramp(mottling, .23, .79), _shade(color, .86), _shade(color, 1.05))
    s.set("Base Color", albedo)
    s.set("Roughness", s.ramp(grain, .24, .74, roughness - .077, roughness + .103))
    if brushed:
        s.set("Anisotropic", .34)
        normal = s.node("NewGeometry").outputs["Normal"]
        s.set("Tangent", s.vector("CROSS_PRODUCT", normal, (.001, .001, 1.)))
    s.bump(grain, .00022 if brushed else .0012, .26)


def _paint(s, name, color, roughness):
    streaks = s.vector("MULTIPLY", s.local, (1., 1., .18))
    wash = s.noise(12.5, 3., streaks)
    s.set("Base Color", s.mix(s.ramp(wash, .18, .67), _shade(color, .82), color))
    s.set("Roughness", s.ramp(wash, .21, .71, roughness + .09, roughness - .035))
    s.bump(s.noise(93., 2.), .00031, .23)


def _fabrication(s, name, color):
    x, y, z = s.node("SeparateXYZ", s.local).outputs
    if name == "mesh":
        # Diamond chain-link, modelled as two diagonal grids on the fence.
        a = s.math("ADD", x, z)
        b = s.math("SUBTRACT", x, z)
        u = s.line(s.math("DIVIDE", a, .036), .048)
        v = s.line(s.math("DIVIDE", b, .036), .048)
        s.set("Alpha", s.math("MAXIMUM", u, v))
    elif name == "grate":
        u = s.line(s.math("DIVIDE", x, .034), .13)
        v = s.line(s.math("DIVIDE", y, .105), .055)
        grid = s.math("MAXIMUM", u, v)
        nz = s.vector("DOT_PRODUCT", s.node("NewGeometry").outputs["True Normal"], (0., 0., 1.))
        side = s.math("LESS_THAN", s.math("ABSOLUTE", nz), .6)
        s.set("Alpha", s.math("MAXIMUM", side, grid))
        s.bump(grid, .003, .47)
    else:
        # Alternating corrugation direction in the two cutaway column beds.
        sign = 1 if name == "pack1" else -1
        axis = s.vector("DOT_PRODUCT", s.local, (.65 * sign, .65 * sign, 1.))
        rib = s.math("SINE", s.math("MULTIPLY", axis, 92.))
        s.set("Base Color", s.mix(s.ramp(rib, -1., 1.), _shade(color, .53), color))
        s.bump(rib, .007, .66)


def _texture(entry, shader, color):
    name = entry["name"]
    rough = entry.get("rough", .5)
    surface = _Surface(shader)
    if name == "Ocean":
        _ocean(surface)
    elif name == "cell":
        _solar(surface)
    elif name in {"road", "roadv", "conc", "pad", "kerb", "wallc"}:
        _paving(surface, name, color)
    elif name in {"leaf", "leaf2", "leaf3", "crop"}:
        _foliage(surface, color)
    elif name in {"grass", "grass2", "earth", "clay", "rock", "soil", "gravel", "sand", "path"}:
        _ground(surface, name, color)
    elif name in {"mesh", "grate", "pack1", "pack2"}:
        _fabrication(surface, name, color)
    elif name in {"tower", "white", "cab", "frame", "roof"}:
        _paint(surface, name, color, rough)
    elif entry.get("metal", 0.) >= .3:
        _metal(surface, name, color, rough)
    elif name in {"wood", "birch", "bark"}:
        grain = surface.noise(28., 3., surface.vector("MULTIPLY", surface.local, (1., 1., .17)))
        surface.set("Base Color", surface.mix(grain, _shade(color, .4), _shade(color, 1.31)))
        surface.bump(grain, .0045)
    elif name == "basin":
        surface.set("IOR", 1.333)
        surface.bump(surface.noise(9.4), .009)
    else:
        surface.tree.nodes.remove(surface.coordinates[0].node)
        return
    surface.layout()


def _material(entry):
    import bpy

    name = entry["name"]
    mat = bpy.data.materials.new(name)
    if bpy.app.version < (5, 0, 0):
        mat.use_nodes = True
    shader = mat.node_tree.nodes["Principled BSDF"]
    color = (*entry.get("col", (.87, .96, 1.)), 1.)
    mat.diffuse_color = color
    values = shader.inputs
    values["Base Color"].default_value = color
    values["Roughness"].default_value = entry.get("rough", .04)
    values["Metallic"].default_value = entry.get("metal", 0.)
    values["Coat Weight"].default_value = entry.get("coat", 0.)
    values["Coat Roughness"].default_value = .17
    if entry["cls"] == "glow":
        values["Emission Color"].default_value = color
        values["Emission Strength"].default_value = entry["s"] * (
            .52 if name.startswith("flow_") else 1.0)
    if entry["cls"] == "glass":
        values["Transmission Weight"].default_value = .96
        values["IOR"].default_value = 1.46
        values["Alpha"].default_value = .75 if name == "glasscab" else .42
        if "Thin Wall" in values:
            values["Thin Wall"].default_value = True
    _texture(entry, shader, color)
    return mat


def _geometry(name, vertices, faces, material_ids, palette, directions=None, uv=None):
    """Write all corners in bulk, preserving seams and the source's split normals."""
    import bpy

    # Quantisation of close-together edges in the merged meshes can collapse
    # triangles. Never give these zero-area faces to the ray tracer.
    points = vertices[faces]
    cross = np.cross(points[:, 1] - points[:, 0], points[:, 2] - points[:, 0])
    mask = np.any(cross != 0, axis=1)
    faces = faces[mask]
    if directions is not None:
        # Foliage and crops in the WebGL scene have two-sided leaf cards.
        # Align the front of each with its intended shading direction.
        reverse = np.sum(cross[mask] * directions[faces].sum(axis=1), axis=1) < 0
        faces[reverse] = faces[reverse, ::-1]
    mesh = bpy.data.meshes.new(name)
    mesh.vertices.add(len(vertices))
    mesh.vertices.foreach_set("co", vertices.astype(np.float32, copy=False).ravel())
    mesh.loops.add(faces.size)
    mesh.loops.foreach_set("vertex_index", faces.ravel())
    mesh.polygons.add(len(faces))
    mesh.polygons.foreach_set("loop_start", np.arange(0, faces.size, 3, dtype=np.int32))
    indices, lookup = np.unique(material_ids[faces[:, 0]], return_inverse=True)
    for index in indices:
        mesh.materials.append(palette[index])
    mesh.polygons.foreach_set("material_index", lookup.astype(np.int32).ravel())
    mesh.update(calc_edges=True)
    if uv is not None:
        mapping = mesh.uv_layers.new(name="Site coordinates")
        mapping.uv.foreach_set("vector", uv[faces].astype(np.float32, copy=False).ravel())
    if directions is not None:
        mesh.shade_smooth()
        mesh.normals_split_custom_set_from_vertices(directions.tolist())
    return mesh, {int(index): slot for slot, index in enumerate(indices)}


def build(traffic=True, extended=False):
    """Add the site in original coordinates, returning its header and traffic.

    Pass traffic=False to substitute the three vehicle and person prototypes.
    Each header["traffic"] entry is (kind, (x, y, z), yaw_degrees), measured
    counterclockwise from local +X about +Z. All other prototypes stay linked.
    With extended=True a single ocean continues to the horizon, at exactly
    the original waterline, with the original shore texture over the site.
    """
    import bpy
    from mathutils import Quaternion

    header, arrays = decode()
    header["traffic"] = []
    palette = [_material(entry) for entry in header["pal"]]
    tint = next(i for i, entry in enumerate(header["pal"]) if entry["name"] == "tint")
    sea = len(palette)
    palette.append(_material(dict(name="Ocean", cls="solid", col=(.014, .15, .215), rough=.14)))
    root = bpy.data.collections.new("Power-to-X")
    bpy.context.scene.collection.children.link(root)

    def link(name, mesh):
        obj = bpy.data.objects.new(name, mesh)
        root.objects.link(obj)
        return obj

    factor = header["sc"] / 32767.
    for group in ("solid", "flat", "sea", "flow", "glass"):
        vertices = arrays[group + ".P"].astype(np.float32) * factor
        faces = arrays[group + ".I"].reshape(-1, 3)
        codes = arrays[group + ".M"][:, 0]
        directions = normals(arrays[group + ".N"]) if group + ".N" in arrays else None
        uv = None
        if group == "sea":
            if extended:
                # The original 80 triangles are coplanar. Continue that plane
                # through the horizon, with a tighter central patch to keep UV
                # interpolation precise in the foreground. No overlapping tile.
                axis = np.array([-1100., -16., 16., 1100.], dtype=np.float32)
                xx, yy = np.meshgrid(axis, axis)
                vertices = np.column_stack((xx.ravel(), yy.ravel(),
                                            np.full(xx.size, vertices[0, 2])))
                faces = np.array([(i, i + a, i + b) for i in range(12) if i % 4 < 3
                                  for a, b in ((1, 5), (5, 4))], dtype=np.int32)
            codes = np.full(len(vertices), sea, dtype=np.int32)
            box = np.array(header["box"])
            uv = (vertices[:, :2] - box[:2]) / (box[2:] - box[:2])
        elif group == "flat":
            uv = vertices[:, :2] / 3.2
        mesh, _ = _geometry(group, vertices, faces, codes, palette, directions, uv)
        link(group, mesh)

    # Prototype vertices are in local space. The exporter stored translations
    # in site space, scales as unsigned 16-bit values and quaternions as XYZW.
    translations = arrays["copy.P"] * factor
    rotations = arrays["copy.Q"] / 32767.
    scales = arrays["copy.K"].view(np.uint16)[:, 0] * (2. / 65535.)
    phase = {index: angle for index, angle, speed in header["spin"]}
    part_normals = normals(arrays["part.N"])
    for part_id, part in enumerate(header["parts"]):
        kind = part["k"]
        start, count = part["v"]
        rows = slice(start, start + count)
        vertices = arrays["part.P"][rows].astype(np.float32) * (part["s"] / 32767.)
        faces = arrays["part.I" + str(part_id)].reshape(-1, 3)
        codes = arrays["part.M"][rows, 0]
        mobile = kind in ("person", "truck", "car")
        if not mobile or traffic:
            mesh, slots = _geometry(kind, vertices, faces, codes, palette, part_normals[rows])
        first, total = part["c"]
        for index in range(first, first + total):
            position = tuple(map(float, translations[index]))
            x, y, z, w = rotations[index]
            rotation = Quaternion((w, x, y, z)).normalized()
            if mobile:
                yaw = math.degrees(rotation.to_euler().z)
                header["traffic"].append((kind, position, yaw))
                if not traffic:
                    continue
            if index in phase:
                rotation = rotation @ Quaternion((0, 1, 0), phase[index])
            obj = link(f"{kind}.{index:04}", mesh)
            obj.location = position
            obj.rotation_mode = "QUATERNION"
            obj.rotation_quaternion = rotation
            obj.scale = (scales[index],) * 3
            color, station, _ = arrays["copy.M"][index]
            obj["station"] = header["stn"][station]
            if color != 255 and tint in slots:
                slot = obj.material_slots[slots[tint]]
                slot.link = "OBJECT"
                slot.material = palette[color]
    bpy.context.view_layer.update()
    return header
