"""Illustrative coastal ammonia carrier and its unloading berth.

Metres, Z up. The bow points east, the quay is north of the ship. Water,
lighting, camera and the rest of the plant belong to the parent scene.
"""
from math import cos, pi, sin, tau

import bpy
from mathutils import Vector


def _rgb(value):
    return tuple((v / 255.0) ** 2.2 for v in bytes.fromhex(value)) + (1.0,)


def _finish(label, color, rough=.48, metal=.05, wear=None):
    """Paint erosion in metres. Piecewise ramps give the streaks broken edges."""
    m = bpy.data.materials.new("Berth | " + label)
    m.diffuse_color = _rgb(color)
    m.use_nodes = True
    tree = m.node_tree
    shader = tree.nodes.get("Principled BSDF")
    shader.inputs["Metallic"].default_value = metal
    shader.inputs["Roughness"].default_value = rough
    shader.inputs["Base Color"].default_value = m.diffuse_color
    if not wear:
        return m
    stain, streak = wear
    new, link = tree.nodes.new, tree.links.new
    pos = new("ShaderNodeNewGeometry")
    grain = new("ShaderNodeVectorMath")
    grain.operation = "MULTIPLY"
    grain.inputs[1].default_value = (1.6, 1.6, .13) if streak else (.31, .31, .31)
    link(pos.outputs["Position"], grain.inputs[0])
    patches = new("ShaderNodeTexNoise")
    patches.inputs["Scale"].default_value = 1.6
    patches.inputs["Detail"].default_value = 5
    patches.inputs["Roughness"].default_value = .66
    link(grain.outputs[0], patches.inputs["Vector"])
    ramp = new("ShaderNodeValToRGB")
    base = _rgb(color)
    stops = ramp.color_ramp.elements
    stops[0].position, stops[0].color = .23, _rgb(stain)
    stops[1].position = .77
    stops[1].color = tuple(min(1., c * 1.22 + .012) for c in base)
    stops.new(.335).color = tuple(c * .62 for c in base[:3]) + (1.,)
    stops.new(.5).color = base
    link(patches.outputs["Fac"], ramp.inputs["Fac"])
    link(ramp.outputs["Color"], shader.inputs["Base Color"])
    grit = new("ShaderNodeTexNoise")
    grit.inputs["Scale"].default_value = 13 if streak else 27
    grit.inputs["Detail"].default_value = 2
    link(pos.outputs["Position"], grit.inputs["Vector"])
    bump = new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = .22
    bump.inputs["Distance"].default_value = .003 if streak else .009
    link(grit.outputs["Fac"], bump.inputs["Height"])
    link(bump.outputs["Normal"], shader.inputs["Normal"])
    return m


def _palette():
    return {
        "hull": _finish("Deep marine blue", "153948", .43, .22, ("994825", True)),
        "boot": _finish("Oxide red", "A53C2D", .57, .06, ("513C30", True)),
        "deck": _finish("Non-slip enamel", "397877", .62, .08, ("865137", False)),
        "cream": _finish("Sun-faded paint", "E6E4D9", .41, .15, ("A87C58", True)),
        "white": _finish("Marks and railings", "FCF7E5", .36, .12),
        "glass": _finish("Wheelhouse glass", "153345", .125, .38),
        "yellow": _finish("Safety ochre", "F1AD29", .41, .16, ("843B22", True)),
        "orange": _finish("Rescue orange", "F65117", .34),
        "red": _finish("Valve red", "CA3327", .34, .18),
        "green": _finish("Signal green", "1CA66B", .35, .15),
        "steel": _finish("Galvanised steel", "89969D", .42, .65, ("75442B", True)),
        "silver": _finish("Insulation jacket", "D6DDDE", .29, .72),
        "iron": _finish("Gunmetal", "37434A", .49, .6, ("994321", True)),
        "black": _finish("Rubber", "1D2124", .74),
        "line": _finish("Hawser", "BCAB85", .84),
        "concrete": _finish("Tidal stains", "8A8273", .87, 0, ("4E4734", True)),
        "paving": _finish("Salt bleached paving", "AFAEA2", .84, 0, ("797665", False)),
    }


X, Y, Z = Vector((1, 0, 0)), Vector((0, 1, 0)), Vector((0, 0, 1))


class _Yard:
    """Batch the fittings into a few meshes without changing the active scene."""

    def __init__(self):
        self.collection = bpy.data.collections.new("Ammonia terminal")
        bpy.context.scene.collection.children.link(self.collection)
        self.mats = _palette()
        self.ids = {label: i for i, label in enumerate(self.mats)}
        self.group = "Hull"
        self.batches = {}

    def mesh(self, vertices, faces, mat, smooth=False, bevel=0):
        key = self.group, bevel
        verts, polygons, colors, shading = self.batches.setdefault(key, ([], [], [], []))
        start = len(verts)
        verts.extend(map(tuple, vertices))
        index = self.ids[mat]
        for face in faces:
            polygons.append(tuple(start + i for i in face))
            colors.append(index)
            shading.append(smooth)

    def finish(self):
        for (name, radius), (vertices, faces, indices, shading) in self.batches.items():
            mesh = bpy.data.meshes.new(name)
            mesh.from_pydata(vertices, [], faces)
            for m in self.mats.values():
                mesh.materials.append(m)
            mesh.polygons.foreach_set("material_index", indices)
            mesh.polygons.foreach_set("use_smooth", shading)
            mesh.update()
            obj = bpy.data.objects.new(name, mesh)
            self.collection.objects.link(obj)
            if radius:
                mod = obj.modifiers.new("Painted edges", "BEVEL")
                mod.width, mod.segments = radius, 2
                mod.harden_normals = True
        self.batches.clear()
        return self.collection

    def text(self, value, at, size, mat="white", yaw=0):
        font = bpy.data.curves.new(value, "FONT")
        font.body, font.size, font.extrude = value, size, .005
        font.align_x = font.align_y = "CENTER"
        font.materials.append(self.mats[mat])
        obj = bpy.data.objects.new(value, font)
        obj.location = at
        obj.rotation_euler = (pi / 2, 0, yaw)
        self.collection.objects.link(obj)

    def box(self, at, dims, mat, bevel=0, axes=(X, Y, Z)):
        a, b, c = (vec * (size * .5) for vec, size in zip(axes, dims))
        p = Vector(at)
        verts = [p + dz + dy + dx for dz in (-c, c) for dy in (-b, b) for dx in (-a, a)]
        faces = [(0, 2, 3, 1), (4, 5, 7, 6), (0, 1, 5, 4), (2, 6, 7, 3),
                 (0, 4, 6, 2), (1, 3, 7, 5)]
        self.mesh(verts, faces, mat, bevel=bevel)

    def beam(self, a, b, w, h, mat, bevel=0):
        a, b = Vector(a), Vector(b)
        along = (b - a).normalized()
        side = (Z if abs(along.z) < .99 else Y).cross(along).normalized()
        self.box((a+b)*.5, ((b-a).length, w, h), mat, bevel, (along, side, along.cross(side)))

    def loft(self, rings, mat, closed=False, caps=False):
        n = len(rings[0])
        faces = []
        for i in range(len(rings) if closed else len(rings)-1):
            a, b = i*n, (i+1) % len(rings)*n
            for j in range(n):
                k = (j+1) % n
                faces.append((a+j, a+k, b+k, b+j))
        self.mesh((p for ring in rings for p in ring), faces, mat, smooth=True)
        if caps:
            self.mesh(rings[0], [tuple(reversed(range(n)))], mat)
            self.mesh(rings[-1], [tuple(range(n))], mat)

    def turn(self, at, axis, profile, mat, n=20, closed=False):
        """A profile of (axial distance, radius) turned about the given axis."""
        p, w = Vector(at), Vector(axis).normalized()
        u = w.cross(Z if abs(w.z) < .99 else X).normalized()
        v = w.cross(u)
        circle = [u*cos(i*tau/n) + v*sin(i*tau/n) for i in range(n)]
        self.loft([[p+w*d+r*e for e in circle] for d, r in profile], mat, closed, not closed)

    def rod(self, a, b, r, mat, n=10):
        axis = Vector(b)-Vector(a)
        self.turn(a, axis, [(0, r), (axis.length, r)], mat, n)

    def rim(self, p, axis, radius, gauge, mat, n=24):
        self.turn(p, axis, [(gauge*sin(i*pi/4), radius+gauge*cos(i*pi/4)) for i in range(8)],
                  mat, n, closed=True)

    def pipe(self, points, r, mat, bend=0, n=10):
        path = list(map(Vector, points))
        rounded = [path[0]]
        for a, b, c in zip(path, path[1:], path[2:]):
            d = min(bend, (a-b).length*.46, (c-b).length*.46)
            if d:
                start, end = b+(a-b).normalized()*d, b+(c-b).normalized()*d
                for t in (0, .2, .4, .6, .8, 1):
                    rounded.append(start*(1-t)**2 + b*(2*t*(1-t)) + end*t*t)
            else:
                rounded.append(b)
        rounded.append(path[-1])
        rings, u = [], None
        for i, p in enumerate(rounded):
            tangent = (rounded[min(i+1, len(rounded)-1)]-rounded[max(0, i-1)]).normalized()
            if u is None:
                u = tangent.cross(Z if abs(tangent.z) < .94 else X)
            v = tangent.cross(u).normalized()
            u = v.cross(tangent)
            rings.append([p+r*(u*cos(j*tau/n)+v*sin(j*tau/n)) for j in range(n)])
        self.loft(rings, mat, caps=True)

    def sag(self, a, b, dip, r, mat):
        path = [Vector(a).lerp(Vector(b), t/18)-Z*(dip*t*(18-t)/81) for t in range(19)]
        self.pipe(path, r, mat, n=7)

    def rail(self, points, mat="white", h=1.04):
        points = list(map(Vector, points))
        for z, r in ((h, .032), (h*.62, .019), (h*.3, .016)):
            self.pipe([p+Z*z for p in points], r, mat, n=6)
        for a, b in zip(points, points[1:]):
            count = 1+int((b-a).length/1.72)
            for i in range(count):
                p = a.lerp(b, i/count)
                self.rod(p, p+Z*h, .034, mat, 7)
        self.rod(points[-1], points[-1]+Z*h, .034, mat, 7)


def _ship(y):
    # Waterline and deck stations. A fine raked entry, fuller stern and rising
    # sheer forward leave a straight parallel midbody against the fenders.
    stations = [(-36, 4.3), (-35, 5.56), (-33, 6.37), (-30, 6.84), (-26, 7),
                (-20, 7), (-10, 7), (0, 7), (10, 7), (18, 7), (21, 6.96),
                (24, 6.79), (27, 6.42), (29, 5.97), (31, 5.23), (33, 4.03),
                (34.5, 2.72), (35.5, 1.24), (36, .035)]

    def skin(x, w, z, s):
        bow, aft = max(0, (x-18)/18), max(0, (-x-26)/10)
        depth = (5.1-z)/7.6
        return Vector((x-depth*(4*bow**2-2*aft**2),
                       w*s*(1-depth*(.56*bow**2+.32*aft**2)-.075*max(0, .5-z)),
                       z+1.55*bow**2*(1-depth)**2))

    for sign in (-1, 1):
        for lo, hi, mat in [(-2.5, .15, "boot"), (.15, .95, "boot"), (.95, 4.88, "hull"),
                            (4.88, 4.97, "cream"), (4.97, 5.1, "hull")]:
            layers = [skin(x, w, z, sign) for z in (lo, hi) for x, w in stations]
            n = len(stations)
            quads = [(i, i+1, i+1+n, i+n) for i in range(n-1)]
            y.mesh(layers, quads if sign < 0 else [f[::-1] for f in quads], mat, smooth=True)
            for j, outward in [(0, -1), (-1, 1)]:
                x, w = stations[j]
                cap = [skin(x, w, z, side) for z, side in [(lo, -1), (lo, 1), (hi, 1), (hi, -1)]]
                if outward == sign:
                    y.mesh(cap, [(0, 1, 2, 3)[::outward]], mat)
        edge = [skin(x, w, 5.1, sign) for x, w in stations]
        y.pipe(edge, .092, "iron")
        y.rail([p-Y*sign*.14 for p in edge[:-1]] + [edge[-1]])
        y.pipe([p+Z*.13 for p in edge], .095, "hull")
        for i, p in enumerate(edge[:-1]):
            if sign < 0:
                q = edge[i+1]
                y.mesh([p, q, Vector((q.x, -q.y, q.z)), Vector((p.x, -p.y, p.z))],
                       [(0, 1, 2, 3)], "deck")
        for x in (-24, -16, -8, 0, 8, 16):
            y.box((x, sign*7.002, 2.91), (.025, .014, 3.82), "hull")
        for x in (-23, -18, -12, -6, 0, 6, 12, 18):
            y.box((x, sign*7.02, 4.57), (.65, .07, .14), "black", .025)
        for x in (-21.5, 17.5):
            for i in range(15):
                y.box((x, sign*7.03, .51+.18*i), (.31 if i%5 == 0 else .15, .018, .046), "white")
        y.rim((-5, sign*7.027, 1.38), Y, .34, .027, "white")
        y.box((-5, sign*7.03, 1.38), (1.04, .02, .055), "white")
        y.text("NH3", (7.5, sign*7.036, 2.95), 3.8, yaw=0 if sign < 0 else pi)
        # Recessed hawse and stockless anchor on the flared bow.
        center = Vector((30.74, sign*4.92, 4.31))
        out = Vector((.45, sign*.89, 0)).normalized()
        y.rod(center-out*.25, center+out*.27, .53, "black", 24)
        y.rim(center+out*.29, out, .52, .085, "iron")
        stem = center+out*.35
        y.rod(stem, stem-Z*1.25, .13, "iron")
        for side in (-1, 1):
            tip = stem+out.cross(Z)*side*.64-Z*.84
            y.beam(stem-Z*1.23, tip, .21, .22, "iron")
            y.beam(tip, tip+Z*.46, .32, .23, "iron")
    y.rail([(-36, -4.18, 5.1), (-36, 4.18, 5.1)])
    for x, z in [(-31, 5.1), (22, 5.18), (26.5, 5.47)]:
        for s in (-1, 1):
            w = s*(5.32 if x == 22 else 4.67)
            y.box((x, w, z+.085), (1.65, .9, .18), "iron", .025)
            for dx in (-.43, .43):
                y.turn((x+dx, w, z+.17), Z, [(0, .21), (.56, .21), (.6, .28), (.7, .28)], "black")
    for x, w in [(-31, 4.67), (22, 5.32), (26.5, 4.67)]:
        to = -40 if x < 0 else (16 if x == 22 else 36)
        for d in (-.18, .18):
            y.sag((x+d, w, 5.74 if x < 25 else 6.04), (to+d, 9.53, 3.58), .45, .057, "line")


def _bridge(y):
    y.group = "Accommodation and wheelhouse"
    for level, (x, length, width, base, height) in enumerate([
        (-24, 10.1, 10, 5.1, 3.2), (-23, 8.1, 9, 8.3, 2.75), (-21.5, 6, 11.6, 11.05, 2.75)
    ]):
        y.box((x, 0, base+height/2), (length, width, height), "cream", .09)
        z = base+height
        walk = 13.55 if level == 1 else width+1.4
        y.box((x, 0, z), (length+1.36, walk, .19), "cream", .025)
        y.box((x, 0, z+.105), (length+1.3, walk-.08, .045), "deck")
        for s in (-1, 1):
            y.rail([(x-length/2-.6, s*(walk/2-.1), z+.1),
                    (x+length/2+.6, s*(walk/2-.1), z+.1)])
            for i in range(5):
                p = (x+(i-2)*length*.172, s*(width/2+.04), base+1.68)
                y.box(p, (length*.147 if level == 2 else .65, .115, 1.27 if level == 2 else .76),
                      "glass", .025)
            for i in range(3):
                y.rod((x-length*.46+i*length*.46, s*(width/2+.58), base),
                      (x-length*.46+i*length*.46, s*(width/2+.58), z), .055, "white")
            for dx in (-length/2-.59, length/2+.59):
                y.rail([(x+dx, 0, z+.12), (x+dx, s*(walk/2-.1), z+.12)])
        for i in range(-4, 5):
            py = i*width*.105
            y.box((x+length/2+.035, py, base+1.68), (.12, width*.092 if level == 2 else .56,
                  1.27 if level == 2 else .69), "glass", .025)
    # Funnel, soot-dark uptake, ventilation grilles, twin exhausts.
    y.box((-28.65, 0, 10), (2.92, 3.2, 4.65), "orange", .2)
    y.box((-28.65, 0, 12.63), (2.97, 3.25, .92), "iron", .2)
    for s in (-1, 1):
        y.rod((-28.65, s*.78, 12.94), (-28.65, s*.78, 13.82), .51, "black", 24)
        for i in range(7):
            y.box((-28.65, s*1.615, 9.3+i*.135), (1.84, .09, .088), "iron")
        # Encapsulated lifeboat on its davits.
        y.turn((-24, s*5.86, 7.64), X,
               [(-2.75, .21), (-2.44, .7), (-1.6, .9), (1.4, .9), (2.22, .72), (2.86, .08)], "orange", 24)
        y.box((-23.9, s*5.86, 8.21), (2.9, 1.21, .71), "orange", .2)
        for j in range(4):
            y.box((-24.97+j*.7, s*6.49, 8.35), (.49, .08, .3), "glass", .025)
        for dx in (-1.7, 1.7):
            y.pipe([(-24+dx, s*5.22, 8.3), (-24+dx, s*5.22, 9.7),
                    (-24+dx, s*6.12, 9.7)], .115, "cream", .32)
            y.rod((-24+dx, s*6.12, 9.7), (-24+dx, s*6.12, 8.24), .035, "iron")
        y.turn((-22.84, s*3.48, 13.91), Z,
               [(0, .48), (.56, .48), (.79, .61), (1.15, .55), (1.47, .28), (1.53, .05)], "white")
        y.rod((-21.2, s*4.86, 14), (-21.2, s*4.86, 17.12), .035, "steel")
        y.rod((-18.66, s*6.29, 11.13), (-18.66, s*6.29, 11.57), .19, "red" if s > 0 else "green")
        y.rim((-19.4, s*6.69, 11.75), Y, .36, .12, "orange")
    y.turn((-21, 0, 13.85), Z, [(0, .48), (1, .34), (5.4, .115), (6.2, .08)], "cream")
    for z, span in [(15.5, 2.5), (17.2, 1.85), (18.7, 1.15)]:
        y.rod((-21, -span, z), (-21, span, z), .081, "cream")
        for s in (-1, 1):
            y.rod((-21, 0, z-.97), (-21, span*s, z), .048, "cream")
            y.rod((-21, span*s, z), (-21, span*s, z+.25), .095, "white")
    y.box((-20.7, 0, 18.06), (.34, 3.01, .28), "white", .025)
    y.rod((-21, 0, 20), (-21, 0, 20.41), .11, "red")
    # Winches and a short foremast beyond the tank deck.
    for s in (-1, 1):
        y.box((27.9, s*2.35, 5.65), (2.25, 1.81, .58), "deck", .09)
        y.turn((27.9, s*2.35, 6.26), Y, [(-.7, .63), (-.58, .63), (-.55, .4),
               (.55, .4), (.58, .63), (.7, .63)], "iron")
        for j in range(6):
            y.rim((27.9, s*2.35-.45+j*.18, 6.26), Y, .41, .083, "line")
    y.turn((32.8, 0, 6.11), Z, [(0, .26), (3.4, .11), (5.3, .075)], "white")
    y.rod((32.8, -1.11, 10.15), (32.8, 1.11, 10.15), .058, "cream")
    for s in (-1, 1):
        y.rod((32.8, 0, 10.18), (30.4, 3.22*s, 5.93), .019, "iron")


def _valve(y, at, size, axis=X):
    p = Vector(at)
    y.turn(p, axis, [(-.95*size, size), (0, size*1.25), (.95*size, size)], "steel", 12)
    for sign in (-1, 1):
        end = p+axis*size*sign
        y.rod(end-axis*size*.14, end+axis*size*.14, size*1.38, "silver", 16)
    top = p+Z*size*2.35
    y.rod(p, top, .19*size, "steel")
    y.rim(top, Z, size*1.1, .11*size, "red", 16)
    for e in (X, Y):
        y.rod(top-e*size, top+e*size, .091*size, "red", 6)


def _cargo(y):
    y.group = "Tank domes and manifold"
    for x in (-9.3, 9.35):
        # Longitudinal tank with pressed end caps and segmented metal cladding.
        r = 3.07
        end = [(5.14+2.55*sin(i*pi/20), r*cos(i*pi/20)) for i in range(10)] + [(7.69, .04)]
        y.turn((x, 0, 6.36), X, [(-u, v) for u, v in reversed(end)] + end, "cream", 56)
        for j in range(-4, 5):
            y.rim((x+1.26*j, 0, 6.36), X, r, .028, "silver", 48)
        for s in (-1, 1):
            y.rod((x+s*3.66, 0, 6.36), (x+s*3.91, 0, 6.36), r+.035, "steel", 56)
            y.box((x+s*3.78, 0, 5.6), (.59, 6.4, 1), "deck", .09)
            y.turn((x+s*2.8, 0, 9.35), Z,
                   [(0, .55), (.35, .55), (.36, .64), (.49, .64)], "silver", 24)
            y.pipe([(x+s*2.8, 0, 9.8), (x+s*2.8, 0, 10.65), (x+s*2.8, 3.57, 10.65),
                    (x+s*2.8, 3.57, 6.36)], .124, "steel", .39, 12)
            _valve(y, (x+s*2.8, 1.18, 10.65), .17, Y)
        y.box((x, -1.46, 9.67), (12, 1.14, .16), "iron", .025)
        for side in (-1, 1):
            y.rail([(x-6, -1.46+side*.54, 9.74), (x+6, -1.46+side*.54, 9.74)], "yellow")
        for j in range(-2, 3):
            y.rod((x+2.35*j, -1.46, 7), (x+2.35*j, -1.46, 9.63), .09, "iron")
        # Stairs from the camera-side working deck to the access walk.
        for side in (-1, 1):
            yy = -3.84+side*.55
            y.beam((x-4.1, yy, 5.13), (x, yy, 9.57), .12, .23, "steel")
            y.rail([(x-4.1, yy, 5.3), (x, yy, 9.78)], "yellow")
        for i in range(19):
            y.box((x-4.06+i*.22, -3.84, 5.32+i*.24), (.31, 1.16, .08), "iron")
        y.box((x+.48, -3.1, 9.66), (1.17, 2.6, .15), "iron")
        y.rail([(x+1, -4.38, 9.74), (x+1, -2, 9.74)], "yellow")
    for s in (-1, 1):
        for i, mat in enumerate(("silver", "cream", "red")):
            w, z = (4.72+i*.34 if s < 0 else 3.57+i*.4)*s, 6.35-i*.18
            rad = (.159, .104, .075)[i]
            y.pipe([(-18, w, 5.17), (-18, w, z), (19.9, w, z), (19.9, w, 5.17)], rad, mat, .45, 12)
            for j in range(-5, 6):
                y.rod((j*3.3, w, z), (j*3.3+.11, w, z), rad*1.37, "steel")
            if i == 0:
                _valve(y, (.54, w, z), .23)
        for j in range(-5, 6):
            y.box((j*3.3, s*(5.05 if s < 0 else 4), 5.47), (.13, 1.18, .8), "deck")
        y.box((1, s*5.89, 5.109), (37, .1, .018), "yellow")
    for i, x in enumerate((-1, 0, 1)):
        y.pipe([(x, -4.72, 6.34), (x, -3.37, 6.34), (x, -3.37, 7.68),
                (x, 6.14, 7.68)], .21, "silver", .49, 16)
        _valve(y, (x, 2.6, 7.68), .26, Y)
        y.rod((x, 5.95, 7.68), (x, 6.16, 7.68), .36, "steel", 24)
    for yy in (-2.7, 1.34, 5.56):
        y.box((0, yy, 7.38), (3, .22, .2), "iron")
        for x in (-1.31, 1.31):
            y.box((x, yy, 6.19), (.15, .13, 2.2), "iron")


def _quay(y):
    y.group = "Quay and moorings"
    y.box((0, 25.25, .06), (120, 33.5, 5.48), "concrete")
    for i in range(-10, 10):
        x = i*6+3
        for j in range(6):
            y.box((x, 8.5+(j+.5)*33.5/6, 2.87), (5.97, 33.5/6-.035, .26), "paving", .025)
        # Deep rubber fender panels stand proud of the concrete coping.
        y.box((x, 8.21, 1.31), (1.11, .65, 2.86), "black", .09)
        y.box((x, 7.72, 1.43), (1.8, .37, 2.81), "iron", .09)
        for dx in (-.58, 0, .58):
            y.box((x+dx, 7.32, 1.48), (.54, .52, 2.74), "black", .025)
        for s in (-1, 1):
            y.sag((x+s*.78, 7.72, 2.3), (x+s*2.08, 8.48, 2.83), .24, .047, "steel")
        for j in range(4):
            y.box((x-2.25+j*1.5, 8.51, 2.98), (1.5, .47, .39), "yellow" if j%2 else "iron", .025)
        if i%2 == 0:
            for dx in (-.37, .37):
                y.pipe([(x+dx, 8.92, 3), (x+dx, 8.92, 3.84), (x+dx, 8.12, 3.84),
                        (x+dx, 8.12, -.64)], .056, "yellow", .21)
            for j in range(10):
                y.rod((x-.37, 8.12, .17+j*.34), (x+.37, 8.12, .17+j*.34), .042, "yellow")
    for x in (-51, -40, -30, -18, 5, 16, 26, 36, 47, 56):
        y.box((x, 9.53, 3.1), (1.63, 1.28, .2), "iron", .025)
        y.turn((x, 9.53, 3.2), Z, [(0, .5), (.14, .43), (.56, .35), (.72, .52), (.88, .53)], "yellow")
        y.rod((x-.93, 9.53, 3.86), (x+.93, 9.53, 3.86), .21, "yellow")
    for w in (12.22, 16.03, 22.42):
        y.box((0, w, 3.012), (118, .14, .021), "white" if w > 15 else "yellow")
    for x in range(-58, 58, 6):
        y.box((x, 19.25, 3.015), (2.9, .145, .022), "white")
    for x in (-37, -13, 2, 28, 42):
        y.turn((x, 11.32, 3), Z, [(0, .29), (.1, .29), (.1, .16), (1.09, .16), (1.21, .22)], "red")
        y.rod((x-.37, 11.32, 3.78), (x+.37, 11.32, 3.78), .107, "silver")
        y.rim((x, 11.32, 4.24), Z, .26, .034, "red")
        for s in (-1, 1):
            y.rod((x+s*.92, 11.32, 3), (x+s*.92, 11.32, 3.99), .095, "yellow")
    for x in (-49, -32, 1, 23, 45):
        y.turn((x, 23.55, 3), Z, [(0, .31), (.71, .31), (.74, .15), (10.4, .086)], "steel")
        y.rod((x-1.6, 23.55, 13.42), (x+1.6, 23.55, 13.42), .088, "iron")
        for dx in (-1.2, 0, 1.2):
            y.box((x+dx, 23.49, 13.28), (.8, .43, .47), "iron", .025)
            y.box((x+dx, 23.27, 13.28), (.72, .046, .42), "cream")


def _loading_arm(y):
    y.group = "Swivel arm and transfer lines"
    y.box((-5, 10.83, 3.23), (6.4, 3.6, .48), "concrete", .09)
    for i in range(2):
        # Two independently articulated arms with swivels and counterweights.
        dx = i*1.94
        foot, base, joint, elbow = [Vector(v) for v in [
            (-6+dx, 10.7, 3.45), (-6+dx, 10.7, 8.5),
            (-3.75+dx, 9, 15.1), (-1+dx, 7.1, 8.22)]]
        y.turn(foot, Z, [(0, .79), (.28, .79), (.43, .55), (4.72, .55), (4.88, .64),
                         (5.09, .64)], "yellow", 28)
        y.beam(base, joint, .46, .52, "yellow", .025)
        y.beam(joint, elbow, .33, .39, "yellow", .025)
        for p in (joint, base, elbow):
            y.rod(p-Y*.44, p+Y*.44, .475, "iron", 24)
            y.rod(p-Y*.49, p+Y*.49, .36, "yellow", 24)
        counter = base+Vector((-1.37, .4, -2.71))
        y.beam(base, counter, .33, .28, "iron")
        y.box(counter, (1.24, 1.4, 1.65), "yellow", .09)
        y.rod(base+Z*2, counter-Z*.66, .121, "silver")
        y.rod(base+Z*2, joint, .068, "steel")
        y.pipe([foot+X*.66, base+X*.66, joint+Z*.66+X*.66, elbow+X*.47,
                (dx-1, 7, 7.68), (dx-1, 6.1, 7.68)], .18, "silver", .49, 16)
        x = -6+dx+.66
        y.pipe([(x, 10.7, 4.62), (x, 13, 4.62), (x, 13, 9.25), (x, 30, 9.25),
                (x, 30, 4.38)], .21, "silver", .75, 16)
        _valve(y, (x, 11.91, 4.62), .254, Y)
        for j in range(6):
            y.rod((x, 14+j*2.7, 9.25), (x, 14.14+j*2.7, 9.25), .25, "steel")
    for w in (13.7, 23.46, 28.5):
        y.box((-4.39, w, 8.91), (3.99, .33, .29), "iron")
        for x in (-6.2, -2.57):
            y.box((x, w, 5.89), (.21, .29, 5.76), "steel")
            y.box((x, w, 3.26), (.83, .91, .54), "concrete")
            y.beam((x, w, 7.63), (-4.39, w, 8.81), .18, .18, "steel")


def _crane(y, dx=0, dy=0):
    """Pedestal crane, lattice jib, hoist sheaves and a hanging hook block."""
    y.group = "Wharf crane"
    base = Vector((-25+dx, 24.9+dy, 3))
    for sx in (-1, 1):
        for sy in (-1, 1):
            pt = base+Vector((sx*2.7, sy*1.72, 0))
            y.box(pt+Z*.38, (1.3, 1.24, .76), "concrete", .09)
            y.beam(pt+Z*.6, base+Vector((sx*1.42, sy*1.18, 8.7)), .67, .69, "iron", .025)
            y.beam(pt+Z*1.9, base+Vector((-sx*1.58, sy*1.34, 7.59)), .19, .22, "steel")
    y.box(base+Z*8.6, (5.8, 4.65, .71), "iron", .09)
    y.turn(base+Z*8.92, Z, [(0, 1.81), (.65, 1.81), (.75, 2.03), (.95, 2.03)], "silver", 36)
    y.box(base+Z*10, (6.14, 5.51, .42), "yellow", .09)
    y.box(base+Vector((-.5, 1.31, 11.7)), (4.11, 3.18, 3), "yellow", .09)
    y.box(base+Vector((-.5, 1.31, 13.26)), (4.24, 3.36, .29), "cream", .025)
    for j in range(8):
        y.box(base+Vector((1.57, 1.36, 11.3+j*.15)), (.12, 1.82, .093), "iron")
    cab = base+Vector((2.08, -2.12, 11.49))
    y.box(cab, (1.81, 2.15, 2.62), "yellow", .09)
    y.box(cab+Z*.28, (1.87, 2.21, 1.48), "glass", .09)
    for sx in (-1, 1):
        for sy in (-1, 1):
            y.box(cab+Vector((sx*.895, sy*1.075, .28)), (.095, .09, 1.57), "yellow")
    y.rail([base+Vector(v) for v in [(-3, -2.72, 10.2), (-3, 2.72, 10.2), (3, 2.72, 10.2),
                                   (3, -.9, 10.2)]], "yellow")
    for s in (-1, 1):
        y.beam(base+Vector((s*1.55, .4, 10.21)), base+Vector((s*.88, 1.1, 19.22)), .29, .33, "yellow")
        y.beam(base+Vector((s*1.55, -1.9, 10.21)), base+Vector((s*.88, 1.1, 19.22)), .29, .33, "yellow")
    y.rod(base+Vector((-1.27, 1.1, 19.22)), base+Vector((1.27, 1.1, 19.22)), .45, "iron")
    heel, tip = base+Vector((0, -1.9, 10.5)), base+Vector((11, -16.3, 25.22))
    axis = (tip-heel).normalized()
    flank = Z.cross(axis).normalized()
    crown = axis.cross(flank)
    corners = [-flank*.87, flank*.87, crown*1.46]
    for i, d in enumerate(corners):
        y.rod(heel+d, tip+d*.4, .144, "yellow")
        across = corners[(i+1)%3]
        for j in range(14):
            a, b = (d, across) if j%2 else (across, d)
            t, u = j/14, (j+1)/14
            y.rod(heel.lerp(tip, t)+a*(1-.6*t), heel.lerp(tip, u)+b*(1-.6*u), .075, "yellow")
    y.rod(tip-flank*.58, tip+flank*.58, .42, "iron")
    for side in (-1, 1):
        y.sag(base+Vector((side*.92, 1.1, 19.42)), tip+side*flank*.34, .29, .042, "iron")
        y.rod(tip+side*flank*.29, tip+side*flank*.29-Z*8.1, .031, "iron")
    y.box(tip-Z*8.37, (.87, .83, 1.18), "yellow", .09)
    for i in (-1, 1):
        y.box(tip-Z*(8.37+i*.26), (.88, .84, .14), "iron")
    y.rim(tip-Z*9.39, Y, .41, .105, "iron")
    y.rod(tip-Z*8.7, tip-Z*9.18, .148, "iron")


def _tank(y, x, w, radius, height, detailed=True):
    y.group = "Shore tankage"
    top = 3+height
    y.turn((x, w, 2.93), Z, [(0, radius+.39), (.54, radius+.39)], "concrete", 48)
    y.rod((x, w, 3.43), (x, w, top), radius, "cream", 64)
    y.turn((x, w, top-.1), Z, [(0, radius+.06), (.28, radius), (1.06, radius*.45),
                              (1.3, .7)], "silver", 64)
    for z in (4.02, top-1.42):
        y.rod((x, w, z), (x, w, z+.51), radius+.026, "deck", 64)
    y.rod((x, w, top+1.15), (x, w, top+1.57), .87, "steel", 24)
    if not detailed:
        return
    for i in range(1, int(height/2)):
        y.rim((x, w, top-2*i), Z, radius, .033, "steel", 48)
    y.rail([(x+radius*cos(i*pi/16), w+radius*sin(i*pi/16), top+.19) for i in range(33)], "steel")
    # External spiral access stair and rooftop transfer line.
    for i in range(2):
        rr = radius+.14+i*1.06
        path = [Vector((x+rr*cos(t), w+rr*sin(t), 3.54+(height-.34)*j/40))
                for j in range(41) for t in (pi*(1.97-.93*j/40),)]
        y.pipe(path, .094, "iron", n=6)
        y.rail(path, "yellow", .94)
        if i:
            for j in range(40):
                p = (path[j]+path[j+1])*.5
                normal = Vector((p.x-x, p.y-w, 0)).normalized()
                y.box(p-normal*.56, (1.16, .65, .079), "steel", axes=(normal, Z.cross(normal), Z))
    y.pipe([(x, w, top+1.2), (x, w, top+2.6), (x, w-radius-1.51, top+2.6),
            (x, w-radius-1.51, 8.34), (x, 26.65, 8.34)], .23, "silver", .7, 16)
    y.rod((x+.4, w, top+1.3), (x+.4, w, top+3.33), .118, "steel")


def _shore(y):
    y.group = "Pipe bridge"
    y.box((0, 118, .75), (560, 152, 4.5), "concrete")
    for sign in (-1, 1):
        y.box((sign*119.5, 28.5, .75), (119, 27, 4.5), "concrete")
        y.box((sign*229, 36, .65), (100, 12, 4.33), "concrete")
    for x in range(-96, 93, 8):
        for w in (25.77, 28.46):
            y.box((x, w, 5.38), (.27, .33, 4.98), "steel")
            y.box((x, w, 3.23), (.81, .78, .51), "concrete", .025)
            y.beam((x, w, 6.11), (x+1.81, w, 7.96), .146, .19, "steel")
            y.beam((x, w, 6.11), (x-1.81, w, 7.96), .146, .19, "steel")
        y.box((x, 27.1, 7.86), (.28, 3.29, .29), "iron")
        for j in range(6):
            w, r = 25.87+j*.47, .225 if j < 3 else .154
            y.rod((x-.1, w, 8.02+r), (x+.11, w, 8.02+r), r+.055, "steel")
    for j, mat in enumerate(("silver", "cream", "silver", "yellow", "red", "steel")):
        w, r = 25.87+j*.47, .225 if j < 3 else .154
        y.rod((-98, w, 8.02+r), (95, w, 8.02+r), r, mat, 14)
    for x, r, h in [(-52, 5.7, 12), (-35, 6.3, 14), (-17, 5.5, 10.7),
                    (6, 6.25, 13.35), (22, 5.9, 11.91), (45, 6.5, 13.35)]:
        _tank(y, x, 36.2, r, h)
    y.group = "Workshop"
    y.box((-5.8, 36.54, 6.2), (7.7, 9.16, 6.4), "paving", .09)
    y.box((-5.8, 36.54, 9.43), (8.21, 9.6, .39), "steel", .025)
    for i in range(5):
        y.box((-8.66+i*1.43, 31.91, 7.44), (1.04, .16, 1.33), "glass")
    for i in range(4):
        y.box((-8.77+i*1.98, 36, 10.24), (1.53, 2.83, 1.35), "cream", .09)
    for x in (-135, -114, -91, -73, 71, 94, 117):
        _tank(y, x, 44, 8.9, 16, False)
    for x, h in [(-162, 16), (-126, 14), (-91, 17), (-52, 12), (-14, 10), (34, 13), (99, 14)]:
        y.box((x, 78, 3+h/2), (32, 29, h), "steel")
        y.box((x, 78, 3+h), (33, 30, .67), "cream")
        for i in range(5):
            y.box((x-13+i*6.49, 63.42, h), (4.27, .18, 1.73), "glass")
        for i in range(2):
            y.turn((x+i*4.6, 71, 3+h), Z, [(0, .86), (h*.98, .58)], "steel")
            y.rod((x+i*4.6, 71, 3+h*1.81), (x+i*4.6, 71, 3+h*1.94), .64, "boot")


def build():
    """Append the carrier and berth to the current scene and return their collection."""
    yard = _Yard()
    _ship(yard)
    _bridge(yard)
    _cargo(yard)
    _quay(yard)
    _loading_arm(yard)
    _shore(yard)
    _crane(yard, dy=-2.6)
    _crane(yard, -82, 2)
    return yard.finish()
