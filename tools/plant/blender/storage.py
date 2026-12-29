"""Grid storage illustration. Renewable energy compound in metres, Z up.

The enclosures, transformer and electrical fittings are illustrative. No
electrical ratings, performance claims or manufacturer marks are modelled.
"""
from math import cos, sin, pi, tau, radians
from random import Random

import bpy
from mathutils import Quaternion, Vector

import crew
import plant
from harbor import _Yard, _finish, _rgb, X, Y, Z


VIEW = ((7.57, -7.12, 2.57), (.6, -.65, 1.69), 31.7, -.126, 4.5,
        'kloppenheim_06_puresky_4k.hdr', 46)


def _materials():
    colors = {
        "chalk": ("EBEDEA", .34, .18), "ceramic": ("D3DCD8", .33, .24),
        "body": ("687880", .37, .39), "graphite": ("253541", .44, .44),
        "black": ("101921", .58, .08), "ink": ("113B47", .33, .31),
        "turquoise": ("177878", .32, .25), "mint": ("66E1C5", .32, .24),
        "steel": ("A7B3BA", .32, .84), "zinc": ("76858F", .46, .71),
        "ceramic brown": ("562F23", .23, .08), "copper": ("B65B2D", .3, .78),
        "safety": ("F3AE20", .42, .12), "orange": ("F35C23", .4, .14),
        "red": ("B93222", .31, .12), "glass": ("0B2433", .12, .37),
        "white": ("F5F7F1", .54, .02), "green": ("21FFAC", .22, .04),
        "straw": ("B1A16A", .82, 0), "sage": ("608455", .89, 0),
        "reeds": ("8D9A54", .87, 0), "stone": ("85877F", .94, 0),
        "sand": ("B3A58F", .95, 0),
    }
    mats = {key: _finish("Storage " + key, *spec) for key, spec in colors.items()}
    for key, power in (("green", 2.9), ("mint", .28)):
        base = mats[key].node_tree.nodes["Principled BSDF"].inputs
        base["Emission Color"].default_value = mats[key].diffuse_color
        base["Emission Strength"].default_value = power
    mats["concrete"] = _finish("Cast footing", "B4B4AA", .86, 0, ("78796F", True))
    for name, tint in (("road", "434E54"), ("gravel", "98988D"), ("grass", "83904D")):
        mats[name] = plant._material(dict(name=name, col=_rgb(tint)[:3], cls="solid", rough=.89))
    return mats


class _Station(_Yard):
    """Share the harbour's batched geometry primitives and edge bevels."""

    def __init__(self, title, materials):
        self.collection = bpy.data.collections.new(title)
        bpy.context.scene.collection.children.link(self.collection)
        self.mats = materials
        self.ids = {label: i for i, label in enumerate(materials)}
        self.batches = {}
        self.group = title

    def vent(self, point, width, count, spacing, side=False, face="body"):
        p = Vector(point)
        along, into = (Y, -X) if side else (X, Y)
        height = count * spacing
        self.box(p, (width + .042, .032, height + .044), "body", .012, (along, into, Z))
        self.box(p - into * .019, (width, .018, height), "black", .005, (along, into, Z))
        axes = (along, into * .8 + Z * .6, Z * .8 - into * .6)
        for i in range(count):
            pos = p - into * .042 + Z * ((i + .5 - count / 2) * spacing)
            self.box(pos, (width - .011, spacing * 1.06, .008), face, axes=axes)
        for sign in (-1, 1):
            self.box(p - into * .047 + sign * along * (width / 2),
                     (.017, .05, height + .019), face, .004, (along, into, Z))

    def warning(self, x, y, z, width=.14):
        for i, mat in enumerate(("black", "safety")):
            w = width * (.5 if not i else .395)
            at = Vector((x, y - .001 * i, z))
            self.mesh([at + Vector((a * w, 0, b * w))
                       for a, b in ((-1, -.62), (1, -.62), (0, 1.11))], [(0, 1, 2)], mat)
        r = width * .5
        self.mesh([(x + a * r, y - .002, z + b * r) for a, b in
                   ((.08, .55), (-.21, -.02), (0, -.02), (-.09, -.38),
                    (.24, .12), (.04, .12))], [(0, 1, 2, 3, 4, 5)], "black")

    def battery(self, x, y, z, width, side=False, ink="ink"):
        along, into = (Y, -X) if side else (X, Y)
        at = Vector((x, y, z))

        def mark(dx, dz, w, h, color):
            self.box(at + width * (along * dx + Z * dz), (width * w, .003, width * h),
                     color, axes=(along, into, Z))

        for sign in (-1, 1):
            mark(sign * .442, 0, .046, .47, ink)
            mark(0, sign * .246, .88, .044, ink)
        mark(.516, 0, .065, .213, ink)
        for i in range(3):
            mark((i - 1) * .251, 0, .184, .304, ink if i == 0 else "turquoise")


def _fan(yard, at, radius):
    """End-mounted heat exchanger impeller, safety cage and retaining flange."""
    at = Vector(at)
    yard.turn(at, X, [(0, radius), (.025, radius), (.036, .94 * radius)], "black", 40)
    yard.rim(at + .04 * X, X, radius * .96, .017, "zinc", 40)
    for j in range(7):
        a = j * tau / 7
        v, w = Y * cos(a) + Z * sin(a), Z * cos(a) - Y * sin(a)
        blade = [at + X * .041 + radius * (v * u + w * b) for u, b in
                 ((.12, -.04), (.65, -.27), (.88, -.2), (.86, .13), (.27, .11))]
        yard.mesh(blade, [(0, 1, 2, 3, 4)], "graphite")
    for j in range(4):
        d = (Y * cos(j * pi / 4) + Z * sin(j * pi / 4)) * radius
        yard.rod(at + .056 * X - d, at + .056 * X + d, .007, "zinc", 6)
    for j in range(2, 10):
        yard.rim(at + .06 * X, X, radius * j / 10, .004, "body", 32)
    yard.rod(at + .035 * X, at + .077 * X, radius * .21, "body", 24)


def _enclosure(yard):
    box = yard.box
    yard.group = "Rack and foundation"
    box((0, 0, .117), (6.84, 2.92, .24), "concrete", .032)
    box((0, 0, .326), (6.41, 2.49, .19), "graphite", .019)
    box((0, 0, 1.682), (6.32, 2.42, 2.55), "body", .027)
    box((0, 0, 2.974), (6.45, 2.55, .112), "ceramic", .027)
    box((0, -1.244, 2.856), (6.39, .061, .128), "chalk", .009)
    for x in (-3.15, 3.15):
        for y in (-1.22, 1.22):
            box((x, y, 1.64), (.117, .123, 2.55), "chalk", .014)
            box((x, y, .332), (.15, .16, .152), "zinc", .013)
            box((x, y, 3.043), (.16, .166, .078), "steel", .014)
    for x in (-2.96, -2.07, -1.03, 0, 1.03, 2.07, 2.96):
        box((x, -1.312, .28), (.169, .139, .04), "zinc", .004)
        yard.rod((x, -1.35, .3), (x, -1.35, .335), .028, "steel", 6)
    yard.group = "Battery rack doors"
    for i in range(6):
        x = (i - 2.5) * 1.025
        box((x, -1.226, 1.595), (1.019, .042, 2.382), "black", .012)
        box((x, -1.26, 1.595), (1.003, .064, 2.351), "chalk", .018)
        for z in (.64, 1.59, 2.53):
            box((x - .476, -1.301, z), (.043, .033, .144), "zinc", .007)
            yard.rod((x - .49, -1.32, z - .05), (x - .49, -1.32, z + .05), .017, "steel")
        # Recessed lock, folding lever, gasket, status and vent stack.
        box((x + .394, -1.304, 1.535), (.074, .043, .343), "graphite", .012)
        box((x + .394, -1.339, 1.55), (.027, .046, .196), "steel", .01)
        yard.rod((x + .394, -1.324, 1.408), (x + .394, -1.335, 1.408), .015, "steel")
        yard.vent((x, -1.298, .746), .768, 7, .049, face="zinc")
        yard.vent((x, -1.298, 2.455), .768, 6, .045, face="ceramic")
        box((x - .26, -1.30, 2.128), (.235, .019, .056), "ink", .007)
        box((x - .26, -1.312, 2.129), (.159, .011, .017), "green", .003)
        yard.text(f"{i + 1:02d}", (x + .316, -1.298, 2.12), .109, "ink")
        yard.warning(x + .31, -1.299, 1.102, .127)
        yard.battery(x - .084, -1.298, 1.675, .393)
        # Etched service plates and small captive fasteners on the intake.
        box((x - .294, -1.298, 1.09), (.146, .008, .076), "steel")
        for j in range(3):
            box((x - .31, -1.303, 1.074 + j * .016), (.092, .002, .004), "ink")
        for dx in (-.412, .412):
            for z in (.61, .882, 2.37, 2.54):
                yard.rod((x + dx, -1.292, z), (x + dx, -1.301, z), .009, "body", 6)
        box((x, -1.297, .476), (.955, .008, .041), "turquoise")
    yard.group = "Power conditioning and cooling"
    box((3.196, 0, 1.665), (.098, 2.338, 2.51), "ink", .017)
    box((3.265, .522, 1.677), (.103, 1.122, 2.377), "graphite", .019)
    for z in (2.229, 1.218):
        _fan(yard, (3.321, .53, z), .447)
    yard.battery(3.254, -.602, 2.258, .764, side=True, ink="white")
    box((3.285, -.605, 1.514), (.116, .567, .418), "black", .017)
    box((3.35, -.605, 1.56), (.026, .479, .24), "glass", .012)
    for i in range(7):
        box((3.366, -.788 + .059 * i, 1.568), (.005, .044, .079), "green" if i < 5 else "body")
    for i, key in enumerate(("green", "safety", "red")):
        yard.rod((3.34, -.787 + .1 * i, 1.373), (3.359, -.787 + .1 * i, 1.373), .025, key)
    yard.rod((3.34, -.427, 1.373), (3.373, -.427, 1.373), .052, "safety", 24)
    yard.rod((3.373, -.427, 1.373), (3.411, -.427, 1.373), .037, "red", 24)
    yard.vent((3.261, -.585, .812), .839, 10, .047, side=True)
    for y in (-1.05, -.154, .059, 1.024):
        for z in (.555, 1.071, 1.649, 2.257, 2.794):
            a = 3.245 if y < 0 else 3.316
            yard.rod((a, y, z), (a + .016, y, z), .014, "steel", 6)


def _substation(yard, x, y):
    yard.group = "Transformer and inverter"

    def box(offset, size, material, bevel=.008):
        yard.box((x + offset[0], y + offset[1], offset[2]), size, material, bevel)

    box((0, 0, .095), (5.66, 3.24, .2), "concrete", .026)
    box((.94, 0, .42), (2.82, 1.9, .42), "graphite")
    box((.94, 0, 1.51), (2.52, 1.45, 1.78), "body", .03)
    for level in (.807, 2.079, 2.421):
        box((.94, 0, level), (2.66, 1.58, .084), "zinc")
    for i in range(23):
        box((-.18 + i * .103, -.907, 1.454), (.053, .415, 1.251), "zinc")
    for i in range(12):
        box((2.366, -.576 + i * .105, 1.454), (.399, .048, 1.251), "zinc")
    for i in range(3):
        xx = x + .2 + i * .743
        for yy, h in ((y - .47, 3.18), (y + .44, 3.47)):
            profile = [(2.43, .113), (2.516, .104)]
            for j in range(7):
                a = 2.53 + j * (h - 2.54) / 7
                profile.extend([(a, .074), (a + .016, .131), (a + .067, .071)])
            yard.turn((xx, yy, 0), Z, profile, "ceramic brown", 12)
            yard.rod((xx, yy, h - .11), (xx, yy, h + .087), .043, "copper")
            terminal = x + 2.42 + i * .126
            yard.pipe([(xx, yy, h + .06), (xx + .086, yy, h + .265),
                       (terminal, yy, h + .608 - i * .175), (terminal, yy, 2.27)],
                      .021, "black", .244)
    box((-1.584, 0, 1.472), (1.72, 1.64, 2.55), "ceramic")
    box((-1.584, 0, 2.783), (1.83, 1.74, .093), "chalk")
    for off in (-1.98, -1.187):
        box((off, -.825, 1.492), (.774, .09, 2.368), "chalk")
        yard.vent((x + off, y - .879, 2.129), .59, 13, .048)
        yard.warning(x + off, y - .874, 1.283, .187)
        box((off + .30, -.91, 1.34), (.044, .046, .249), "ink")
    for i in range(3):
        p = x - .597 + i * .077
        yard.pipe([(p, y - .3, .2), (p, y - 1.05, .49),
                   (p, y - 1.25, .48), (p, y - 1.26, .197)], .031, "orange", .144)


def _landscape(yard):
    """Reuse the actual site trees and wind equipment from plant-2.bin."""
    header, data = plant.decode()
    rng = Random(134)
    palette = {}
    types = ("tree1", "tree2", "tree3", "bush", "tower_land", "rotor")
    meshes = {}
    for i, part in enumerate(header["parts"]):
        if part["k"] not in types:
            continue
        start, count = part["v"]
        rows = slice(start, start + count)
        points = data["part.P"][rows].astype("f") * (part["s"] / 32767)
        ids = data["part.M"][rows, 0]
        for code in set(ids):
            if code not in palette:
                palette[code] = plant._material(header["pal"][code])
        meshes[part["k"]], _ = plant._geometry(
            part["k"], points, data["part.I" + str(i)].reshape(-1, 3), ids, palette,
            plant.normals(data["part.N"][rows]))

    def instance(key, point, scale, rotation):
        obj = bpy.data.objects.new(key, meshes[key])
        obj.location = point
        obj.rotation_mode = "QUATERNION"
        obj.rotation_quaternion = rotation
        obj.scale = (scale,) * 3
        yard.collection.objects.link(obj)

    for i in range(192):
        point = (rng.uniform(-195, 25), rng.uniform(25, 95), -.06)
        instance(rng.choice(types[:3]), point, rng.uniform(3.9, 8.1), Quaternion(Z, rng.random() * tau))
    for i in range(55):
        point = (rng.uniform(-125, -45), rng.uniform(6, 24), -.06)
        instance(rng.choice(types[:3]), point, rng.uniform(3, 6), Quaternion(Z, rng.random() * tau))
    for x in range(-39, 18):
        instance("bush", (x, rng.uniform(19, 20), -.03), rng.uniform(1, 3), Quaternion(Z, rng.random() * tau))

    # Original tower and rotor meshes, with the hub offset in tower space.
    for i, (sx, d) in enumerate(((.095, 410), (.236, 360), (.384, 490), (.59, 374), (.917, 395))):
        point = Vector(VIEW[0])
        point.z = -.1
        look = Vector(VIEW[1]) - Vector(VIEW[0])
        look.z = 0
        look.normalize()
        point += d * (look + look.cross(Z) * (sx - .5 + VIEW[3]) * 36 / VIEW[2])
        rotation = Quaternion(Z, radians(12))
        instance("tower_land", point, 10.1, rotation)
        instance("rotor", point + rotation @ Vector((0, -1.738, 40.51)), 10.1,
                 rotation @ Quaternion(Y, header["spin"][i][1]))


def _verge(yard):
    """Broken aggregate and seed heads along the plinth edges."""
    rng = Random(21)
    yard.group = "Gravel shoulder"
    for i in range(1460):
        x, y = rng.uniform(-12, 10), rng.uniform(-2.575, -1.69)
        r = rng.uniform(.009, .04)
        points = [(x + cos(a) * r, y + sin(a) * r * .78, -.009)
                  for a in (rng.uniform(0, .35) + j * tau / 5 for j in range(5))]
        points += [(x + .23 * r, y + .14 * r, r * .47 - .006)]
        yard.mesh(points, [(j, (j + 1) % 5, 5) for j in range(5)],
                  rng.choice(("sand", "stone", "body")))
    for x, y in ((-3.63, -1.33), (-3.81, -1.18), (3.73, -.81), (3.9, -.98), (4.38, -1.2),
                 (-11.55, -1.2), (-11.6, -.95)):
        for _ in range(66):
            root = Vector((x + rng.uniform(-.14, .14), y + rng.uniform(-.16, .16), -.01))
            a = rng.uniform(0, tau)
            along = Vector((cos(a), sin(a), 0))
            offset = along.cross(Z) * rng.uniform(.003, .01)
            h = rng.uniform(.08, .28)
            middle = root + Z * h * .69 + along * h * .18
            tip = root + Z * h + along * h * .67
            yard.mesh([root - offset, root + offset, middle + offset, middle - offset, tip],
                      [(0, 1, 2, 3), (3, 2, 4)], rng.choice(("sage", "straw", "reeds")))


def build():
    """Build the storage site in the caller's scene, leaving lighting to render.py."""
    mats = _materials()
    unit = _Station("Battery energy storage enclosure", mats)
    _enclosure(unit)
    prototype = unit.finish()
    yard = _Station("Storage compound", mats)
    for x, y in ((-23.3, 0), (-15.5, 0), (-15.5, 6.6), (-7.7, 6.6), (0, 6.6),
                 (7.7, 6.6), (0, 13.2)):
        obj = bpy.data.objects.new("Battery block", None)
        obj.instance_type = "COLLECTION"
        obj.instance_collection = prototype
        obj.location = (x, y, 0)
        yard.collection.objects.link(obj)
    _substation(yard, -7.46, 0)
    _substation(yard, 7.79, 0)
    yard.group = "Service lane"
    yard.box((0, 0, -.261), (1400, 1400, .39), "grass")
    yard.box((0, 4, -.072), (64, 30, .128), "gravel")
    yard.box((0, -5.24, -.031), (64, 4.93, .092), "road")
    for lane in (-2.88, -7.57):
        yard.box((0, lane, .016), (64, .083, .003), "white")
    for x in range(-29, 29, 4):
        yard.box((x, -5.24, .016), (1.57, .091, .003), "white")
    for i in range(52):
        yard.box((-30 + i * 1.17, -2.68, .052), (1.154, .176, .123), "concrete", .017)
    for x in (-11.39, -3.76, 3.76, 10.55):
        y = -1.79
        yard.turn((x, y, 0), Z, [(0, .151), (.075, .151), (.076, .075), (.962, .075),
                                   (1.001, .063), (1.02, .014)], "safety")
        for z in (.56, .779):
            yard.rod((x, y, z), (x, y, z + .106), .077, "black", 16)
    _landscape(yard)
    _verge(yard)
    result = yard.finish()
    # Map asphalt at real service-lane scale, including its normal map.
    for obj in result.objects:
        if obj.name.startswith("Service lane") and obj.type == "MESH":
            mesh = obj.data
            uv = mesh.uv_layers.new(name="Service lane")
            for loop in mesh.loops:
                pt = mesh.vertices[loop.vertex_index].co
                uv.uv[loop.index].vector = (pt.x / 7, pt.y / 7)
    crew.worker((-4.39, -2.18, -.005), 14, 1., "tablet", True)
    bpy.context.view_layer.update()
    return result
