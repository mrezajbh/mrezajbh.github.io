"""A liquid-cooled compute hall. Model dimensions are in metres, Z up.

The right aisle shows the service side, with separate supply and return
headers feeding valved risers and quick disconnects at each compute shelf.
"""
from math import cos, sin, pi
from random import Random

import bpy
from mathutils import Vector

# Use the same batched solid, tube and turned-fitting primitives as the quay.
from harbor import _Yard, X, Y, Z


VIEW = ((-.04, 0, 1.24), (.823, 2.24, 1.265), 24.5, -.076, 4.,
        'kloofendal_48d_partly_cloudy_puresky_4k.hdr', 12)


def _surface(name, rgb, rough=.35, metal=0, light=0):
    m = bpy.data.materials.new('Compute hall · ' + name)
    m.use_nodes = True
    color = (*rgb, 1)
    m.diffuse_color = color
    nodes = m.node_tree.nodes
    p = nodes.get('Principled BSDF').inputs
    p['Base Color'].default_value = color
    p['Metallic'].default_value = metal
    p['Roughness'].default_value = rough
    if light:
        p['Emission Color'].default_value = color
        p['Emission Strength'].default_value = light
    if name in ('tile', 'perforated', 'cast'):
        wire = m.node_tree.links.new
        pos = nodes.new('ShaderNodeTexCoord').outputs['Object']
        bump = nodes.new('ShaderNodeBump')
        if name == 'perforated':
            # A recessed array of punched holes on the YZ face of each blade.
            vec = nodes.new('ShaderNodeVectorMath')
            vec.operation = 'MULTIPLY'
            wire(pos, vec.inputs[0])
            vec.inputs[1].default_value = (0, 1, 1)
            grid = nodes.new('ShaderNodeTexVoronoi')
            grid.inputs['Scale'].default_value = 150
            grid.inputs['Randomness'].default_value = 0
            wire(vec.outputs[0], grid.inputs['Vector'])
            mask = nodes.new('ShaderNodeValToRGB')
            ramp = mask.color_ramp
            ramp.elements[0].position, ramp.elements[0].color = .605, (.001, .002, .003, 1)
            ramp.elements[1].position, ramp.elements[1].color = .631, color
            wire(grid.outputs[0], mask.inputs[0])
            wire(mask.outputs[0], p['Base Color'])
            wire(mask.outputs[0], bump.inputs['Height'])
            bump.inputs['Distance'].default_value = .004
            bump.inputs['Strength'].default_value = .84
        else:
            noise = nodes.new('ShaderNodeTexNoise')
            noise.inputs['Scale'].default_value = 110 if name == 'tile' else 490
            wire(pos, noise.inputs[0])
            wire(noise.outputs[0], bump.inputs['Height'])
            bump.inputs['Strength'].default_value = .27
            bump.inputs['Distance'].default_value = .00055
        wire(bump.outputs[0], p['Normal'])
    return m


class _Hall(_Yard):
    def __init__(self):
        self.collection = bpy.data.collections.new('Liquid-cooled server hall')
        bpy.context.scene.collection.children.link(self.collection)
        self.lights = bpy.data.collections.new('Hall illumination')
        self.collection.children.link(self.lights)
        self.rng = Random(496)
        self.batches = {}
        self.group = 'Raised floor and walls'
        finishes = {
            'black': ((.003, .005, .008), .55),
            'rubber': ((.009, .013, .018), .4),
            'cast': ((.048, .061, .082), .27, .61),
            'frame': ((.024, .031, .046), .29, .6),
            'tile': ((.077, .104, .141), .228, .36),
            'perforated': ((.122, .145, .17), .32, .58),
            'silver': ((.57, .645, .69), .21, .87),
            'zinc': ((.27, .34, .41), .29, .71),
            'white': ((.64, .69, .72), .34, .09),
            'blue': ((.006, .148, .65), .196, .36),
            'copper': ((.91, .323, .116), .234, .79),
            'brass': ((.718, .424, .147), .26, .79),
            'teal': ((.006, .48, .68), .26),
            'red': ((.48, .031, .014), .32),
            'yellow': ((.94, .45, .012), .32),
            'panel': ((.22, .39, .475), .41, 0, 1.33),
            'luminaire': ((.73, .864, 1.), .2, 0, 7.),
            'green': ((.028, .95, .37), .21, 0, 6),
            'amber': ((1., .355, .015), .2, 0, 4.),
            'ice': ((.023, .51, 1.), .21, 0, 5.5),
        }
        self.mats = {k: _surface(k, *spec) for k, spec in finishes.items()}
        self.ids = {label: i for i, label in enumerate(self.mats)}

    def area(self, pos, target, color, watts, w, h):
        data = bpy.data.lights.new('Softbox', 'AREA')
        data.shape, data.size, data.size_y = 'RECTANGLE', w, h
        data.energy, data.color = watts, color
        lamp = bpy.data.objects.new('Aisle wash', data)
        self.lights.objects.link(lamp)
        lamp.location = pos
        lamp.rotation_euler = (Vector(target)-Vector(pos)).to_track_quat('-Z', 'Y').to_euler()


def _shell(h):
    h.box((0, 5, -.078), (6, 16, .08), 'rubber')
    for i in range(-3, 3):
        for j in range(-3, 21):
            h.box((i*.6+.3, j*.6+.3, -.021), (.597, .597, .042), 'tile', .0016)
            if i in (-2, 1):
                x = .89 if i > 0 else -.89
                h.box((x, j*.6+.3, .0005), (.029, .595, .001), 'white')
                if j % 3 == 0:
                    for k in range(5):
                        h.box((x, j*.6+.041*k+.051, .0013), (.03, .019, .0009), 'frame')
                if j % 4 == 1:
                    # Inset return grilles in the raised service floor.
                    sign = 1 if i>0 else -1
                    p = Vector((sign*.736, j*.6+.3, .001))
                    h.box(p, (.213,.551,.002), 'zinc')
                    for k in range(27):
                        h.box(p+Y*(.018*k-.234)+Z*.0012, (.168,.009,.0008), 'rubber')
                    for corner in (-1,1):
                        for end in (-1,1):
                            q = p+Y*(.257*end)+X*(.093*corner)
                            h.rod(q, q+.002*Z, .004, 'frame', 6)
    for side in (-1, 1):
        h.box((side*2.85, 5, 1.9), (.1, 16, 4), 'zinc')
    for y in (-2, 12):
        h.box((0, y, 1.9), (6, .2, 4), 'zinc')
    h.box((0, 11.84, 1.25), (2.24, .12, 2.5), 'frame', .012)
    for side in (-1, 1):
        h.box((side*.496, 11.765, 1.171), (.978, .041, 2.334), 'cast')
        h.box((side*.56, 11.731, 1.563), (.449, .051, 1.223), 'frame')
        h.box((side*.56, 11.709, 1.563), (.394, .023, 1.155), 'panel')
        h.box((side*.496, 11.731, .211), (.969, .024, .389), 'zinc')
        h.rod((side*.17, 11.686, .829), (side*.17, 11.686, 1.329), .027, 'silver')
        for z in (.86, 1.29):
            h.rod((side*.17, 11.686, z), (side*.17, 11.762, z), .018, 'silver')
    h.box((0, 11.711, 2.594), (.38, .08, .104), 'green')
    h.area((0, 11.477, 1.62), (0, 9.5, 1.27), (.31, .75, 1), 28, .98, 1.84)
    h.group = 'Busways and overhead services'
    h.box((0, 5, 3.64), (6, 16, .14), 'cast')
    for i in range(16):
        y = .83*i-.4
        h.box((0, y, 3.372), (5, .064, .14), 'zinc')
        for x in (-1.24, -.49, .49, 1.24):
            h.rod((x, y, 2.802), (x, y, 3.43), .009, 'silver')
    for s in (-1, 1):
        # Perforated ladder tray with separately jacketed cable runs.
        for x in (.997, 1.479):
            h.box((s*x, 5, 2.86), (.032, 13.42, .103), 'zinc', .004)
        for j in range(74):
            h.box((s*1.24, .174*j-1, 2.82), (.484, .028, .024), 'silver')
        for i in range(11):
            x = 1.043+.038*i
            h.rod((s*x, -1.7, 2.863), (s*x, 11.9, 2.863), .017,
                  ('rubber', 'teal', 'black', 'blue')[i%4])
        h.box((s*.48, 5, 2.831), (.1, 13.28, .105), 'frame', .005)
        for i in range(8):
            h.box((s*.48, 1.66*i+.02, 2.773), (.077, 1.576, .015), 'luminaire')
        h.box((s*.817, 5, 3.15), (.349, 13.38, .256), 'zinc', .031)
    for i in range(6):
        h.area((0, 1.04+1.93*i, 2.703), (0, 1.04+1.93*i, .53),
               (.656, .815, 1), 11 if i%2 else 57, .41, 1.49)
    for x, z, key in ((1.2, 2.588, 'blue'), (1.39, 2.588, 'copper')):
        h.rod((x, -1.88, z), (x, 11.89, z), .076, key, 40)
        for i in range(10):
            y = .36+1.27*i
            h.rod((x, y-.028, z), (x, y+.028, z), .088, 'silver', 28)
            h.box((x, y, 2.723), (.04, .037, .114), 'zinc')


def _cabinet(h, s, y, index):
    h.group = 'Cabinets and frames'
    h.box((s*1.797, y, 1.169), (1.043, .782, 2.182), 'frame', .011)
    h.box((s*1.816, y, .064), (.967, .753, .128), 'black')
    h.box((s*1.265, y, 1.143), (.048, .709, 2.023), 'black')
    for d in (-1, 1):
        yy = y+d*.36
        h.box((s*1.236, yy, 1.16), (.16, .052, 2.194), 'cast', .005)
        h.box((s*1.151, yy, 1.16), (.012, .017, 2.116), 'frame')
        h.box((s*1.197, y+d*.269, 1.119), (.059, .027, 1.925), 'zinc', .002)
    for z in (.153, 2.139):
        h.box((s*1.225, y, z), (.118, .673, .115), 'cast', .005)
    h.box((s*1.153, y, 2.145), (.04, .161, .077), 'black', .005)
    h.text(f'{("B" if s>0 else "A")}{index+1:02}', (s*1.129, y, 2.145), .052,
           'white', -s*pi/2)
    h.box((s*1.153, y+.155, 2.146), (.026, .063, .011), 'ice')
    h.group = 'Compute trays'
    detailed = y < 5
    for i in range(12):
        z = .289+.155*i
        h.box((s*1.219, y, z), (.119, .497, .147), 'cast' if i%3 else 'zinc', .003)
        h.box((s*1.156, y, z), (.02, .462, .118), 'black', .002)
        for k in range(4):
            yy = y-.171+.114*k
            h.box((s*1.141, yy, z), (.016, .106, .09), 'perforated', .002)
            h.box((s*1.131, yy, z-.036), (.009, .092, .01), 'frame')
            led = h.rng.choices(('green','amber','ice','rubber'), (5, 1, 2, 3))[0]
            h.box((s*1.125, yy-.029, z-.036), (.004, .011, .0045), led)
            if detailed:
                h.box((s*1.125, yy+.021, z-.036), (.004, .033, .005), 'zinc')
                h.box((s*1.133, yy, z+.028), (.004, .094, .006), 'black')
        for d in (-1, 1):
            yy = y+d*.243
            h.box((s*1.149, yy, z), (.039, .026, .13), 'frame', .003)
            h.box((s*1.12, yy, z), (.023, .014, .072), 'zinc', .003)
            if detailed:
                for t in (-1, 1):
                    h.rod((s*1.15, yy, z+t*.049), (s*1.123, yy, z+t*.049), .005, 'silver', 6)
        if i%4 == 2:
            h.box((s*1.139, y-.14, z+.052), (.012, .117, .016), 'white')
            if detailed:
                for k in range(17):
                    h.box((s*1.132, y-.186+.005*k, z+.052), (.002, .002*(1+k%2), .012), 'black')
    if s > 0:
        _wiring(h, y, detailed)
    else:
        # Recessed locks and edge trims on the cold aisle cabinet doors.
        for side in (-1, 1):
            h.box((-1.116, y+side*.322, 1.147), (.07,.103,2.053), 'frame', .005)
            h.box((-1.076, y+side*.366, 1.146), (.011,.015,2.041), 'black')
        h.box((-1.078, y-.319, 1.141), (.027,.054,.306), 'black', .012)
        h.box((-1.053, y-.319, 1.155), (.031,.029,.21), 'zinc', .009)
        h.box((-1.078, y-.317, 1.219), (.033,.026,.008), 'ice')


def _wiring(h, y, detailed):
    h.group = 'Network looms'
    count = 6 if detailed else 3
    for k in range(count):
        c = ('rubber','black','teal','black','rubber','blue')[k]
        t = y-.334+.012*k
        h.pipe([(1.11, t, .2), (1.11, t, 2.32), (1.33, t, 2.429),
                (1.536, t, 2.48), (1.536, t, 2.912), (1.371, t, 2.937)],
               .0055, c, .078, 8)
    for j in range(9):
        h.box((1.109, y-.303, .343+.209*j), (.037, .081, .023), 'frame', .003)
        if j in (2,7):
            h.box((1.085,y-.303,.343+.209*j),(.022,.058,.026),'yellow',.002)
            for k in range(6):
                h.box((1.073,y-.322+.006*k,.343+.209*j),(.002,.003,.016),'frame')
    # Stacked patch bays with individual live link and activity indicators.
    for j in (1, 5, 9):
        z = .289+j*.155
        h.box((1.116, y+.026, z+.012), (.045, .273, .075), 'cast', .003)
        for k in range(10):
            yy = y-.086+.025*k
            h.box((1.092, yy, z+.015), (.008, .021, .04), 'black')
            for d in (-1,1):
                h.box((1.086, yy, z+.015+d*.011), (.006, .016, .011), 'rubber')
                led = h.rng.choices(('green','amber','ice','black'), (5, 1, 1, 4))[0]
                h.box((1.086, yy+.003, z+.015+d*.027), (.006, .01, .005), led)
    if not detailed:
        return
    for k in range(12):
        z = .288+k*.155
        for j in range(3):
            t = y-.191+.023*j
            key = ('rubber','teal','yellow')[(k+j)%3] if k%4==0 else 'rubber'
            h.box((1.13, t, z+.005), (.038, .017, .014), 'zinc')
            h.pipe([(1.113, t, z+.005), (1.066-.013*j, t, z+.003),
                    (1.046-.011*j, t-.043, z-.036), (1.054, y-.307, z-.036),
                    (1.106, y-.307, z+.018)], .0039, key, .042, 7)


def _gauge(h, at, angle):
    p = Vector(at)
    front = Vector((-.8, -.6, 0))
    right = Vector((.6, -.8, 0))
    h.turn(p, front, [(0, .027), (.038, .027), (.048, .068),
                      (.082, .068), (.087, .064)], 'silver', 40)
    p += .088*front
    h.rod(p, p+front*.002, .059, 'white', 40)
    p += .003*front
    for i in range(25):
        a = -.72*pi+i*.06*pi
        axis = Z*cos(a)+right*sin(a)
        h.rod(p+axis*(.041 if i%4==0 else .047), p+axis*.054, .0014,
              'red' if i>20 else 'black', 6)
    h.rod(p, p+.045*(right*sin(angle)+Z*cos(angle)), .0025, 'black')
    h.rod(p, p+front*.004, .006, 'frame')


def _circuit(h, y):
    h.group = 'Distribution manifolds'
    for z in (.206, 1.155, 2.045):
        h.box((1.082, y, z), (.176, .284, .032), 'zinc', .006)
    for sign, key, header in ((-1,'blue',1.2),(1,'copper',1.39)):
        x, t = .974, y+sign*.094
        h.pipe([(x,t,.149), (x,t,2.378), (header,t,2.378), (header,t,2.588)],
               .048, key, .134, 28)
        h.rod((header,t-.065,2.588), (header,t+.065,2.588), .084, key, 28)
        for z in (.156,.207,1.154,1.867,2.046,2.227):
            h.turn((x,t,z), Z, [(-.024,.049),(-.019,.059),(.019,.059),(.024,.049)],
                   'silver', 28)
            h.rod((x,t,z-.006),(x,t,z+.006), .0596, 'rubber', 28)
        # Two white flow chevrons conform to the jacket rather than hovering
        # above it. The supply flows down, the copper return flows back up.
        for z in (.789,.832,1.675,1.718):
            vertices, faces = [], []
            for i in range(-6,7):
                a = .71+i*.091
                p = (x-.0484*cos(a),t-.0484*sin(a))
                v = z+sign*(.012-.004*abs(i))
                vertices.extend([(*p,v),(*p,v+.012)])
                if i>-6:
                    n = 2*(i+6)
                    faces.append((n-2,n,n+1,n-1))
            h.mesh(vertices,faces,'white',True)
        h.rod((x,t,2.088),(x,t,2.201), .061, 'brass', 8)
        h.rod((x,t,2.146),(x-.093,t,2.146), .025, 'silver', 20)
        h.box((x-.103,t,2.202), (.026,.031,.168), 'red' if sign>0 else 'blue',.007)
        h.rod((x-.094,t,2.146),(x-.122,t,2.146), .016, 'silver', 8)
        if y < 5:
            _gauge(h, (x,t,1.469+sign*.079), sign*.67)
        for i in range(6):
            z = .344+.31*i+sign*.032
            h.rod((x,t,z), (x,t+sign*.104,z), .021, 'silver', 14)
            h.rod((x,t+sign*.073,z), (x,t+sign*.119,z), .023, 'brass', 8)
            h.rod((x,t+sign*.116,z), (x,t+sign*.146,z), .017, 'rubber')
            end = y+sign*.358
            # The second branch runs behind its neighbouring riser to the
            # other rack. Each pair of trays receives both supply and return.
            far = y-sign*.277
            h.rod((x, t, z), (x+.076, t, z), .019, 'brass', 12)
            h.pipe([(x+.068,t,z), (x+.098,t,z), (x+.098,far,z),
                    (1.137,far,z-.038)], .011, 'blue' if sign<0 else 'red', .044, 9)
            h.rod((1.097,far,z-.038),(1.142,far,z-.038), .018, 'silver', 10)
            h.pipe([(x,t+sign*.144,z), (x,end,z), (x+.04,end,z-.038),
                    (1.113,end,z-.038)], .012, 'blue' if sign<0 else 'red', .055, 9)
            h.rod((1.089,end,z-.038),(1.142,end,z-.038), .018, 'silver', 10)
            h.rod((1.106,end,z-.038),(1.128,end,z-.038), .02, key, 14)


def build():
    """Append the complete aisle and its local practical lighting."""
    hall = _Hall()
    _shell(hall)
    for side in (-1, 1):
        for i in range(14):
            _cabinet(hall, side, .16+i*.8, i)
    for i in range(7):
        _circuit(hall, .56+1.6*i)
    hall.area((.05,.661,1.451), (1.035,2.119,1.33), (1,.81,.62), 32, .344, 1.42)
    hall.area((.58,2.997,1.669), (1.08,1.744,1.126), (.29,.58,1), 23, .167, 1.77)
    hall.area((-.57,.98,.627), (.974,3.98,.554), (.095,.38,1), 12, .134, 1.6)
    return hall.finish()
