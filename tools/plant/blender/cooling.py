"""Illustrative data center roof. Paired coolant headers feed V-bank dry coolers."""
from math import cos, sin, tau
import bpy
from mathutils import Vector
from harbor import X, Y, Z, _Yard, _finish

VIEW = ((-6.38, -6.8, 5.9), (.26, .64, 1.33), 36, -.1, 0,
        'kloppenheim_06_puresky_4k.hdr', -100)


def impeller(y):
    """Twisted, swept blades run inside a rolled shroud and concentric wire guard."""
    y.group = 'Axial fan'
    y.turn((0, 0, 0), Z, [(0, .66), (.24, .66), (.24, .60), (.016, .60)], 'silver', 64, True)
    y.rim((0, 0, .225), Z, .646, .021, 'iron', 64)
    y.rod((0, 0, 0), (0, 0, .05), .607, 'black', 64)
    y.turn((0, 0, 0), Z, [(.04, .128), (.174, .128), (.186, .112)], 'steel', 40)
    y.rod((0, 0, .174), (0, 0, .216), .067, 'iron', 28)
    for j in range(7):
        rings = []
        for r, skew, pitch, span in [(.107, 0, .042, .036), (.24, .016, .04, .077),
                                     (.47, .119, .034, .094), (.54, .147, .023, .074),
                                     (.556, .158, .016, .05)]:
            a = tau*j/7 + skew
            u, v = Vector((cos(a), sin(a), 0)), Vector((-sin(a), cos(a), 0))
            rings.append([u*r + v*(span*cos(t)) + Z*(.12 + pitch*cos(t) + .008*sin(t))
                          for t in (tau*i/12 for i in range(12))])
        y.loft(rings, 'blade', caps=True)
    for i in range(16):
        a = i*tau/16
        x, v = cos(a), sin(a)
        y.rod((x*.077, v*.077, .251), (x*.646, v*.646, .251), .005, 'iron', 6)
        if i % 2:
            y.rod((x*.692, v*.692, 0), (x*.692, v*.692, .012), .018, 'iron', 6)
    for i in range(15):
        y.rim((0, 0, .258), Z, .078+i*.039, .0045, 'black', 64)
    y.rod((0, 0, .245), (0, 0, .266), .084, 'iron', 28)
    y.rim((0, 0, .267), Z, .069, .004, 'silver', 28)


def cooler(y):
    y.group = 'V-bank heat exchanger'
    y.box((0, 4, 2.60), (3.2, 8.12, .21), 'cream', .025)
    y.box((0, 4, .94), (.76, 8, .15), 'steel', .012)
    for s in (-1, 1):
        # Cross-section of the inclined coil. The rails run parallel to its fins.
        top, foot = Vector((s*1.52, 0, 2.5)), Vector((s*.31, 0, .99))
        for i in range(140):
            p = top.lerp(foot, (i+.5)/140)
            y.box(p+4*Y, (.099, 8, .009), 'steel')
        y.beam(top+Y*4, foot+Y*4, 8, .05, 'iron')
        y.rod((s*.82, .36, 1.48), (s*.82, 7.79, 1.48), .122, 'silver', 24)
        y.box((1.598*s, 4, 2.594), (.017, 8, .044), 'iron')
        for i in range(6):
            p = 1.6*i*Y
            y.beam(top+p, foot+p, .084, .118, 'silver', .009)
            y.box((s*1.52, p.y, 1.25), (.093, .125, 2.5), 'cream', .006)
            y.box((s*1.52, p.y, .197), (.24, .24, .103), 'iron', .01)
            y.box((s*1.52, p.y, .087), (.37, .42, .175), 'paving', .018)
            y.beam((s*1.52, p.y, .38), foot+p, .082, .083, 'steel')
            for z in (.38, 2.45):
                y.rod((s*1.56, p.y, z), (s*1.59, p.y, z), .021, 'iron', 6)
        for v in (0, 8):
            y.beam((s*1.5, v, 2.48), (s*.27, v, 1.02), .16, .225, 'cream', .017)
            for i in range(7):
                p = top.lerp(foot, .05+i*.148) + Y*v
                y.rod(p - Y*.089, p + Y*.089, .022, 'iron', 6)
        for i in range(5):
            t = i*1.6+.8
            y.box((s*.786, t, 2.714), (1.542, 1.575, .038), 'silver', .018)
            y.box((s*.786, t, 2.732), (1.47, 1.507, .026), 'cream', .009)
    y.box((0, -.048, 2.05), (1.07, .225, .93), 'iron', .019)
    y.box((0, -.164, 2.06), (1.028, .034, .877), 'cream', .012)
    y.box((-.25, -.193, 2.15), (.41, .062, .206), 'iron', .014)
    y.box((-.29, -.23, 2.15), (.204, .015, .116), 'glass')
    for i in range(4):
        y.rod((-.12, -.214, 2.188-i*.025), (-.12, -.235, 2.188-i*.025), .01, 'green')
    y.rod((.27, -.181, 2.13), (.27, -.204, 2.13), .086, 'yellow', 24)
    y.rod((.27, -.204, 2.13), (.27, -.251, 2.13), .051, 'red', 24)
    for i in range(7):
        y.box((.28, -.185, 1.788+i*.026), (.26, .012, .012), 'iron')
    for i in range(3):
        y.pipe([(-.2+i*.2, -.09, 1.62), (-.2+i*.2, -.09, 1.34),
                (-.2+i*.2, .54, 1.22)], .025, 'black', .1)


def coolant(y):
    y.group = 'Coolant branch'
    for s, material, v in [(-1, 'supply', -1.37), (1, 'return', -2.13)]:
        x = s*.82
        y.pipe([(x, v, .54), (x, v, 1.48), (x, .44, 1.48)], .121, material, .335, 32)
        for d in (-.32, v+.57):
            y.turn((x, d, 1.48), Y, [(-.06,.124),(-.012,.186),(.012,.186),(.06,.124)], 'silver', 32)
            for i in range(8):
                a = tau*i/8
                p = Vector((x+.156*sin(a), d, 1.48+.156*cos(a)))
                y.rod(p-.051*Y, p+.051*Y, .016, 'iron', 6)
        y.rim((x, v, .89), Z, .125, .013, 'silver')
        y.rod((x, v+.57, 1.63), (x, v+.57, 1.86), .036, 'steel')
        y.rim((x, v+.57, 1.86), Z, .154, .016, 'red', 32)
        for i in range(4):
            a = tau*i/4
            y.rod((x, v+.57, 1.86), (x+.15*cos(a), v+.57+.15*sin(a), 1.86), .01, 'red')
        y.rod((x, v, 1.46), (x, v, 1.70), .017, 'silver')
        y.rod((x, v-.032, 1.73), (x, v+.034, 1.73), .092, 'iron', 32)
        y.rod((x, v-.036, 1.73), (x, v-.031, 1.73), .077, 'white', 32)
        y.beam((x-.016, v-.037, 1.714), (x+.04, v-.037, 1.77), .008, .005, 'black')
        for i in range(14):
            a = (i-6)*.32
            p = Vector((x, v-.038, 1.73))
            d = X*sin(a)+Z*cos(a)
            y.rod(p+d*.057, p+d*.073, .0025, 'black', 5)


def roof(y):
    y.group = 'Cooling deck'
    y.box((0, 12, -.24), (52, 36, .44), 'paving')
    for i in range(-12, 13):
        y.box((i*2, 12, -.02), (.038, 36, .034), 'concrete')
    for i in range(-2, 15):
        y.box((0, i*2, -.02), (52, .022, .035), 'concrete')
    for dy in (0, 13):
        for v, mat in [(-1.37, 'supply'), (-2.13, 'return')]:
            y.pipe([(-23,v+dy,-1),(-23,v+dy,.54),(23,v+dy,.54),(23,v+dy,-1)],
                   .217, mat, .5, 40)
            for i in range(-10, 11):
                p = Vector((2.15*i, v+dy, .54))
                y.rod(p-.045*X, p+.045*X, .236, 'silver', 28)
                y.box(p-.305*Z, (.11,.38,.20), 'steel')
                y.box(p-.452*Z, (.31,.61,.18), 'concrete', .013)
        for v in (-3.46, -3.55):
            y.box((0, v+dy, .002), (46, .063, .004), 'yellow')
    y.rail([(-25, -5, .01), (-25, 29, .01), (25, 29, .01), (25, -5, .01)], 'yellow')
    # Recessed windows and horizontal sunshades on the adjacent equipment hall.
    y.group = 'Utility building'
    y.box((2, 37, -2.5), (72, 10, 18), 'steel')
    y.box((2, 31.7, 4.12), (72, .6, 2.18), 'glass')
    for i in range(-16, 20):
        y.box((i*2, 31.35, 4.12), (.11, .13, 2.16), 'silver')
    for z in (2.96, 5.29, 6.55):
        y.box((2, 31.48, z), (72, 1.13, .135), 'cream')
    for i in range(-3, 5):
        y.box((i*7, 34, 7.24), (4.72, 3.2, 1.53), 'cream', .02)
        for k in range(10):
            y.box((i*7, 32.37, 6.72+k*.118), (4.38, .11, .069), 'iron')


def build():
    y = _Yard()
    y.collection.name = 'Data center cooling'
    y.mats.update({
        'supply': _finish('Supply jacket', '0074B1', .25, .31, ('1B4459', False)),
        'return': _finish('Copper jacket', 'DE652B', .29, .57, ('9A421F', False)),
        'blade': _finish('Fan blades', '626E74', .34, .68)
    })
    y.ids = {label: i for i, label in enumerate(y.mats)}
    impeller(y)
    coolant(y)
    cooler(y)
    roof(y)
    group = y.finish()
    # Shared meshes keep the full array of fan guards inexpensive in Cycles.
    for ob in list(group.objects):
        if ob.name.startswith('Axial fan'):
            places = [(x+s*.786, v+.8+i*1.6, 2.748)
                      for x in range(-20,21,5) for v in (0,13) for s in (-1,1) for i in range(5)]
        elif ob.name.startswith(('V-bank', 'Coolant')):
            places = [(x, v, 0) for x in range(-20,21,5) for v in (0,13)]
        else:
            continue
        ob.location = places[0]
        for p in places[1:]:
            clone = ob.copy()
            group.objects.link(clone)
            clone.location = p
    return group
