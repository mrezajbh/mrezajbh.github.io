"""Illustrative ship-to-ship ammonia bunkering at a box terminal, in metres."""
from random import Random

from mathutils import Vector

import crew
import harbor as h
from harbor import X, Y, Z


VIEW = ((58, -62, 43.5), (1, 9, 7.3), 34, -.129, 0, 'kloppenheim_06_puresky_4k.hdr', 17)
CENTRE = 22.2
DECK = 5.1 * 2.15


class _Vessel(h._Yard):
    """Use the coastal hull stations, with new lines led between the two ships."""

    def __init__(self, feeder=False):
        super().__init__()
        self.feeder = feeder
        self.collection.name = "Container feeder" if feeder else "Ammonia bunker vessel"
        if feeder:
            self.mats["hull"] = h._finish("Atlantic blue", "183154", .44, .16, ("983518", True))
            self.mats["deck"] = h._finish("Hatch covers", "793B27", .64, .12)

    def text(self, *args, **kwargs):
        if not self.feeder:
            super().text(*args, **kwargs)

    def sag(self, a, b, dip, r, mat):
        # The source carrier is alongside concrete. This scene has an outer berth.
        if mat != "line":
            super().sag(a, b, dip, r, mat)


def _bunker():
    ship = _Vessel()
    h._ship(ship)
    h._bridge(ship)
    h._cargo(ship)
    ship.finish()
    hull = _Vessel(feeder=True)
    hull.group = "Feeder hull"
    h._ship(hull)
    for obj in hull.finish().objects:
        obj.scale = (1.96, 1.6, 2.15)
        obj.location = (0, CENTRE, 0)


def _wheelhouse(y):
    y.group = "Feeder bridge"
    for i in range(5):
        z = DECK+2.86*i
        w = 15 if i < 4 else 20.25
        x = -44+i*.48
        y.box((x, CENTRE, z+1.43), (9.1, w, 2.86), "cream", .09)
        y.box((x, CENTRE, z+2.84), (10.68, w+1.06, .23), "white", .025)
        for j in range(7):
            y.box((x-3.68+j*1.22, CENTRE-w/2, z+1.63),
                  (1 if i == 4 else .61, .13, 1.28 if i == 4 else .78), "glass", .025)
        for j in range(-6, 7):
            y.box((x+4.57, CENTRE+j*w*.073, z+1.65),
                  (.13, w*.063 if i == 4 else .56, 1.25 if i == 4 else .78), "glass", .025)
        y.rail([(x-5.22, CENTRE-w/2-.45, z+2.93), (x+5.22, CENTRE-w/2-.45, z+2.93),
                (x+5.22, CENTRE+w/2+.45, z+2.93)])
    y.box((-53, CENTRE, 18.3), (6.2, 6, 15), "iron", .16)
    y.box((-53, CENTRE, 23.8), (6.34, 6.14, 2.48), "boot", .16)
    for i in (-1, 1):
        y.rod((-53, CENTRE+i*1.42, 25), (-53, CENTRE+i*1.42, 27.1), .92, "black")
        y.turn((-43, CENTRE+6*i, 25.24), Z, [(0, .45), (1.27, .45), (1.66, .89),
               (2.45, .81), (2.94, .46), (3.08, .08)], "white")
        y.turn((-43, CENTRE+8.8*i, 15.4), X, [(-3.3, .11), (-2.82, .91),
               (-2.14, 1.14), (2.17, 1.14), (2.87, .92), (3.56, .12)], "orange", 24)
        for a in (-2.22, 2.22):
            y.pipe([(-43+a, CENTRE+7.61*i, 14), (-43+a, CENTRE+7.61*i, 18),
                    (-43+a, CENTRE+8.8*i, 18), (-43+a, CENTRE+8.8*i, 16)], .11, "cream", .38)
    y.turn((-42, CENTRE, 25.1), Z, [(0, .53), (2.2, .31), (8.54, .082)], "cream")
    for i in range(3):
        z, w = 27.8+1.96*i, 3.28-i*.85
        y.rod((-42, CENTRE-w, z), (-42, CENTRE+w, z), .095, "white")
        for s in (-1, 1):
            y.rod((-42, CENTRE, z-1.42), (-42, CENTRE+s*w, z), .056, "cream")
    for x in (56.2, 59.55):
        for s in (-1, 1):
            y.turn((x, CENTRE+s*3.1, 12.22), Z, [(0, .89), (.41, .83),
                   (1.48, .55), (1.67, .81)], "iron")
    y.rod((63, CENTRE, 13), (63, CENTRE, 21), .14, "cream")
    y.rod((63, CENTRE-2, 19.4), (63, CENTRE+2, 19.4), .08, "cream")


def _containers(y):
    y.group = "Hatch covers and cargo"
    rng = Random(107)
    colors = ("98362B", "356884", "2C615E", "C38837", "A8B6B7", "C7532E", "354A62")
    for color in colors:
        y.ids[color] = len(y.mats)
        y.mats[color] = h._finish("Freight "+color, color, .59, .16, ("8B4623", True))
    for bay in range(-3, 4):
        x = 6.3+12.6*bay
        height = (4, 3, 4, 3, 4, 3, 2)[bay+3]
        rows = (2 if bay == 3 else 3)
        floor = DECK+(.88 if bay == 3 else .4)
        y.box((x, CENTRE, floor-.25), (12.36, rows*5+2.75, .5), "iron", .05)
        start = -rows if bay else 0
        for row in range(start, rows+1):
            w = CENTRE+row*2.52
            for level in range(height - (1 if row == start and bay in (-2, 1) else 0)):
                p = Vector((x, w, floor+1.295+level*2.616))
                color = rng.choice(colors)
                y.box(p, (12.13, 2.438, 2.59), color, .036)
                if row == start:
                    for j in range(39):
                        y.box(p+Vector((-5.7+j*.30, -1.237, 0)), (.144, .08, 2.31), color, .022)
                    for s in (-1, 1):
                        y.box(p+Vector((0, -1.23, s*1.23)), (12.12, .13, .132), color)
                        y.box(p+Vector((s*5.96, -1.23, 0)), (.17, .14, 2.58), color)
                    y.box(p+Vector((5.28, -1.29, .76)), (.76, .023, .26), "cream")
                    y.box(p+Vector((5.53, -1.29, .45)), (.23, .024, .17), "yellow")
                if level == height-1:
                    for i in range(26):
                        y.box(p+Vector((-5.52+i*.44, 0, 1.307)), (.214, 2.12, .043), color)
                for d in (-.88, -.27, .27, .88):
                    q = p+Vector((6.084, d, 0))
                    y.rod(q-1.22*Z, q+1.22*Z, .037, "steel", 6)
                    y.box(q-Z*.53, (.12, .23, .071), "iron")
                y.box(p+X*6.075, (.06, .051, 2.55), "iron")


def _transfer(y):
    y.group = "Bunkering station"
    # Inset station on the feeder, with an open working deck facing the tanker.
    y.box((6.3, 15.3, 11.57), (12.2, 8, .45), "steel", .06)
    for j in range(2):
        x = 6.2+j*1.04
        y.pipe([(x, 11.12, 14.11), (x, 16.3, 14.11), (x, 16.3, 11.25)], .234, "silver", .7, 18)
        h._valve(y, (x, 13.95, 14.11), .31, Y)
        for w in (11.32, 12.52):
            y.rod((x, w, 14.11), (x, w+.16, 14.11), .363, "steel", 18)
        for w in (12.59, 15.64):
            y.rod((x, w, 11.72), (x, w, 13.96), .14, "iron")
    y.box((6.77, 18.92, 12.55), (4.72, 1.64, 1.77), "yellow", .08)
    for x in (1, 10.3):
        y.rail([(x, 11.32, 11.78), (x, 16.73, 11.78)], "yellow")
    # Davit supporting a broad hose bight across the gap.
    foot, knee, head = Vector((-5.55, 5.04, 5.09)), Vector((-4.43, 5.32, 17.23)), Vector((2.1, 8.44, 20.86))
    y.turn(foot, Z, [(0, .96), (.41, .96), (.5, .61), (4.75, .61), (4.94, .86)], "yellow", 28)
    pivot = foot+Z*5
    for a, b in ((pivot, knee), (knee, head)):
        y.beam(a, b, .72, .79, "yellow", .058)
        y.rod(a-Y*.46, a+Y*.46, .56, "iron", 20)
        y.rod(a-Y*.51, a+Y*.51, .42, "yellow", 20)
    y.rod(knee-Z*2.51, head-X*2.4-Z*.97, .159, "silver", 16)
    y.rod(knee-Z*2.51, knee+Vector((1.85, .89, -.53)), .246, "yellow", 16)
    y.rod(head-Y*.5, head+Y*.5, .43, "iron", 16)
    for s in (-1, 1):
        y.rod(head+s*Y*.35, (2.09, 8.44+s*.39, 17.75), .056, "iron")
    y.box((2.11, 8.42, 17.75), (1.09, 1.44, .27), "yellow", .085)
    for j in range(2):
        # Two cubic segments meet at the sling. Keep ribbed ferrules tangent to the hose.
        knots = [Vector(v) for v in [(j, 6.13, 7.68), (j, 9.14, 7.68), (-1+j, 8.04+j*.74, 17.15),
                 (1.86+j*.48, 8.04+j*.74, 17.15), (5+j*.7, 8.04+j*.74, 17.15),
                 (6.2+j*1.04, 7.21, 14.11), (6.2+j*1.04, 11.15, 14.11)]]
        path = []
        for i in (0, 3):
            a, b, c, d = knots[i:i+4]
            for k in range(0 if i == 0 else 1, 37):
                t = k/36
                path.append(a*(1-t)**3+3*b*t*(1-t)**2+3*c*t*t*(1-t)+d*t**3)
        r = .315 if not j else .215
        y.pipe(path, r, "orange" if not j else "black", n=18)
        y.rim(path[36], X, r+.04, .074, "yellow")
        for side in (-1, 1):
            point = path[36]+Y*side*(r+.04)
            y.rod(point, point+Z*.61, .056, "steel")
        for i in range(1, 72):
            y.rim(path[i], path[i+1]-path[i-1], r, .047 if i%6 == 1 else .018,
                  "iron" if i%6 == 1 else "yellow" if j else "boot", 16)
        for i in (1, 71):
            p, axis = path[i], (path[i+1]-path[i-1]).normalized()
            y.rod(p-axis*.21, p+axis*.21, .351, "silver", 20)
    for x in (-19, -10, 13, 21):
        p = Vector((x, 9.01, 1.44))
        y.turn(p, X, [(-2.87, .55), (-2.61, 1.44), (-2.02, 1.92),
                      (2.02, 1.92), (2.61, 1.44), (2.87, .55)], "black", 32)
        for dx in (-2, -.69, .69, 2):
            y.rim(p+X*dx, X, 1.92, .075, "line")
        for s in (-1, 1):
            anchor = Vector((x+4*s, 11.28, DECK+.28))
            y.sag(p+X*s*2.51, anchor, .68, .052, "line")
            y.rod(anchor-Z*.34, anchor+Z*.15, .16, "yellow")
    for x in (-31, 22, 26.5):
        end = -44 if x < 0 else (15 if x == 22 else 36)
        for d in (-.18, .18):
            y.sag((x+d, 5.32 if x == 22 else 4.67, 5.69 if x < 25 else 6.09),
                  (end+d, 11.45, DECK+.28), .64, .063, "line")
        y.box((end, 11.45, DECK+.22), (1.55, .81, .45), "iron", .065)
    # Windlass controls, stowed safety gear and fire monitors on the working deck.
    for s in (-1, 1):
        y.box((21.25, s*2.1, 5.37), (2.79, 1.71, .47), "iron", .04)
        for side in (-1, 1):
            p = Vector((21.25+side*.68, s*2.1, 6.14))
            y.turn(p, Y, [(-.94, .36), (-.8, .51), (.8, .51), (.94, .36)], "white")
            for dx in (-.51, .51):
                y.rim(p+Y*dx, Y, .518, .041, "iron")
        p = Vector((18.65, 5.95*s, 5.1))
        y.pipe([p, p+Z*1.46, p+Z*1.7-X*.6], .12, "red", .25)
        y.rod(p+Z*1.7-X*.6, p+Z*1.93-X*1.17, .082, "steel")
        y.rim(p+Z*1.03-Y*.22, Y, .18, .031, "yellow")
    for x in (-14, 16):
        y.box((x, -6.73, 5.67), (1.22, .45, 1.07), "orange", .05)
        y.box((x, -6.968, 5.67), (.58, .04, .11), "white")


def _gantry(y, x, boom):
    y.group = "Dockside gantries"
    for sign in (-1, 1):
        xx = x+sign*5
        for w in (38, 61):
            y.box((xx, w, 4.1), (6.6, 2.26, 2.24), "iron", .16)
            y.beam((xx, w, 4.95), (xx, w, 35.1), 1.28, 1.58, "boot", .09)
            y.beam((xx, w, 17.1), (xx, 50, 35.1), 1.14, 1.01, "boot")
            for dx in (-2.4, -1.2, 1.2, 2.4):
                y.rod((xx+dx, w-1.23, 3.74), (xx+dx, w+1.23, 3.74), .71, "black")
        for z in (14, 33):
            y.box((x, 38 if sign < 0 else 61, z), (11.4, 1.7, 1.46), "boot")
        y.box((xx, (boom+76)/2, 35), (1.42, 76-boom, 1.5), "boot", .09)
        y.rail([(xx, boom, 35.83), (xx, 76, 35.83)])
        y.beam((xx, 38, 35.1), (xx, 44, 49), 1.02, 1.09, "boot")
        y.beam((xx, 61, 35.1), (xx, 44, 49), 1.02, 1.09, "boot")
        for w in (boom, (boom+38)/2, 75.7):
            y.rod((xx, w, 35), (xx, 44, 49), .095, "steel")
    for w in (boom, 54):
        y.box((x, w, 35), (10.3, .61, .52), "iron")
    y.box((x, 44, 49), (11, 1.4, 1.1), "boot")
    y.box((x, 67, 37.31), (11.5, 9.2, 4.11), "cream", .09)
    y.box((x, 43.11, 33.73), (10.4, 4.13, 1.18), "yellow")
    for sx in (-1, 1):
        for sy in (-1, 1):
            y.rod((x+sx*4.8, 43.11+sy*1.6, 33.46),
                  (x+sx*4.8, 43.11+sy*1.12, 19.8), .058, "iron")
    y.box((x, 43.11, 19.65), (11.16, 2.58, .88), "yellow", .09)


def _terminal(y):
    y.group = "Container terminal"
    y.box((0, 130, .34), (590, 190, 5.32), "concrete")
    for x in range(-190, 181, 5):
        y.box((x, 34.62, 1.05), (1.5, 1.06, 3.54), "black", .09)
        y.box((x, 35, 3), (4.98, 1.18, .41), "paving", .05)
        y.rod((x, 36, 3.02), (x, 36, 3.75), .31, "yellow")
    for w in (38, 61):
        y.box((0, w, 3.05), (436, .26, .12), "iron")
    rng = Random(538)
    colors = [label for label in y.mats if len(label) == 6 and label[0].isdigit()]
    for i in range(-16, 8):
        x = i*13.8
        for w in (51, 74, 77, 80, 83, 86):
            for j in range(rng.randrange(1, 5)):
                y.box((x, w, 4.31+2.64*j), (12.2, 2.46, 2.59), rng.choice(colors), .05)
    for i in range(-8, 4):
        y.box((i*52, 126, 11), (49, 45, 16), "steel")
        y.box((i*52, 126, 19), (50, 46, .74), "cream")
    for x, boom in [(-145, 8), (-108, 16), (-67, 13), (-17, 9), (33, 12), (88, 14)]:
        _gantry(y, x, boom)
    for x in (-62, -49, 45, 56):
        y.sag((x, 32, 12), (x*1.21, 36, 3.48), .59, .08, "line")


def build():
    _bunker()
    yard = h._Yard()
    yard.collection.name = "Bunkering and cargo"
    _wheelhouse(yard)
    _containers(yard)
    _transfer(yard)
    _terminal(yard)
    yard.finish()
    for pos, angle in [((-8, -5.81, 5.1), 0), ((7, -5.79, 5.1), 34), ((3, 12.83, 11.8), -140),
                       ((9.4, 14, 11.8), -110), ((2.76, 5.7, 5.1), 90)]:
        crew.worker(pos, angle, 1, "signal" if angle == 90 else "tablet", True)
