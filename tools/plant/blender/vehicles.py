"""Original road vehicles for the plant illustrations.

Local +X is forward. Each object has one mesh, with the origin on the road
halfway between the bumpers. Dimensions are in metres, colours are linear RGB.
Neither constructor requires selection or an active Blender operator context.
"""
from functools import lru_cache
from math import cos, sin, pi, tau, radians

import bmesh
import bpy
from mathutils import Matrix, Vector


_FINISHES = {
    # linear albedo, roughness, metallic, clearcoat, self illumination
    'rubber': ((.014, .016, .018), .68, 0, 0, 0),
    'trim': ((.018, .023, .029), .35, .08, .1, 0),
    'dark': ((.004, .006, .009), .47, 0, 0, 0),
    'glass': ((.016, .036, .053), .105, .28, .85, 0),
    'alloy': ((.55, .59, .61), .235, .87, .12, 0),
    'steel': ((.21, .24, .27), .325, .79, .04, 0),
    'tank': ((.65, .68, .69), .268, .91, .08, 0),
    'chrome': ((.76, .77, .77), .135, .97, .15, 0),
    'white': ((.8, .83, .82), .29, .1, .32, 0),
    'blue': ((.012, .089, .17), .26, .34, .42, 0),
    'aqua': ((.005, .42, .48), .27, .33, .38, 0),
    'lamp': ((.82, .91, 1.), .15, .12, .62, .72),
    'red': ((.47, .006, .003), .17, .18, .66, .16),
    'amber': ((1., .255, .009), .21, .18, .56, .28),
}


def _material(key):
    name = 'Fleet · ' + (key if isinstance(key, str) else 'paint ' + str(key))
    mat = bpy.data.materials.get(name)
    if mat:
        return mat
    rgb, rough, metallic, coat, glow = _FINISHES.get(key, (key, .26, .46, .52, 0))
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    mat.diffuse_color = (*rgb, 1.)
    shader = mat.node_tree.nodes.get('Principled BSDF').inputs
    shader['Base Color'].default_value = (*rgb, 1.)
    shader['Metallic'].default_value = metallic
    shader['Roughness'].default_value = rough
    shader['Coat Weight'].default_value = coat
    shader['Coat Roughness'].default_value = .105
    if glow:
        shader['Emission Color'].default_value = (*rgb, 1.)
        shader['Emission Strength'].default_value = glow
    return mat


@lru_cache(maxsize=256)
def _rounded_block(size, radius):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.)
    bmesh.ops.scale(bm, vec=size, verts=list(bm.verts))
    if radius:
        bmesh.ops.bevel(bm, geom=list(bm.edges), affect='EDGES',
                        offset=min(radius, .49 * min(size)), segments=3)
    bm.verts.index_update()
    points = [tuple(v.co) for v in bm.verts]
    faces = [tuple(v.index for v in f.verts) for f in bm.faces]
    bm.free()
    return points, faces


class _Vehicle:
    def __init__(self):
        self.verts, self.faces, self.slots, self.shading = [], [], [], []
        self.palette = {}

    def points(self, coords):
        start = len(self.verts)
        self.verts.extend(coords)
        return tuple(range(start, len(self.verts)))

    def face(self, ids, key, smooth=False):
        self.faces.append(ids)
        self.slots.append(self.palette.setdefault(key, len(self.palette)))
        self.shading.append(smooth)

    def strip(self, prev, row, key, smooth=True, closed=True):
        for i in range(len(row) if closed else len(row)-1):
            j = (i+1) % len(row)
            self.face((prev[i], prev[j], row[j], row[i]),
                      key[i] if isinstance(key, list) else key, smooth)

    def box(self, key, center, size, radius=.012, tilt=0):
        verts, faces = _rounded_block(size, radius)
        x, y, z = center
        c, s = cos(tilt), sin(tilt)
        offset = len(self.verts)
        self.verts.extend((x+c*a-s*d, y+b, z+s*a+c*d) for a,b,d in verts)
        for face in faces:
            self.face(tuple(i+offset for i in face), key)

    def spin(self, key, p, axis, profile, n=36, caps=True):
        """Turn an axial-distance/radius section about a shaft."""
        p, w = Vector(p), Vector(axis).normalized()
        u = Vector((0,0,1) if abs(w.z)<.95 else (1,0,0)).cross(w).normalized()
        v = w.cross(u)
        radial = [cos(tau*i/n)*u + sin(tau*i/n)*v for i in range(n)]
        prev = None
        for a, r in profile:
            ring = self.points([p+w*a+t*r for t in radial])
            if prev:
                self.strip(prev, ring, key)
            elif caps:
                self.face(ring[::-1], key)
            prev = ring
        if caps:
            self.face(prev, key)

    def pipe(self, key, a, b, r, n=12):
        axis = Vector(b)-Vector(a)
        self.spin(key, a, axis, [(0, r), (axis.length, r)], n)

    def line(self, key, points, r, n=8):
        for a, b in zip(points, points[1:]):
            self.pipe(key, a, b, r, n)

    def plate(self, x, z, w=.5):
        s = 1 if x>0 else -1
        self.box('trim', (x,0,z), (.022,w+.027,.135))
        self.box('white', (x+s*.013,0,z), (.009,w,.109))
        self.box('blue', (x+s*.019,s*(w/2-.022),z), (.004,.041,.105), 0)
        for y in (-.31*w, .31*w):
            self.pipe('steel',(x,y,z),(x+s*.021,y,z),.006)

    def wheel(self, x, side, y, radius, breadth, freight=False, inner=False):
        # A rounded casing and three recessed circumferential tread channels.
        center = (x, side*y, radius)
        axis, h = (0,side,0), breadth/2
        profile = [(-1.,.61),(-1.04,.78),(-.98,.91),(-.85,.99),(-.74,1.)]
        for k in (-.46,0,.46):
            profile.extend([(k-.044,1.),(k-.026,.982),(k+.026,.982),(k+.044,1.)])
        profile.extend([(.74,1.),(.85,.99),(.98,.91),(1.04,.78),(1.01,.71),(.97,.61)])
        self.spin('rubber', center, axis, [(a*h,r*radius) for a,r in profile], 56)
        if inner:
            return
        def part(key, coords):
            self.spin(key,center,axis,[(h+a*radius,r*radius) for a,r in coords],48)
        part('alloy',[(-.11,.63),(-.025,.655),(.012,.65),(.018,.627),(-.015,.605)])
        part('dark',[(-.04,.6),(-.012,.602)])
        part('steel',[(-.06,.5),(-.009,.5)])
        part('chrome',[(.012,.634),(.017,.634),(.019,.623)])
        if freight:
            part('alloy',[(-.03,.578),(.014,.56),(.035,.36),(.055,.32)])
        for i in range(10):
            a = tau*i/10
            c, s = cos(a), sin(a)
            def at(r,d):
                return (x+radius*c*r, side*(y+h+radius*d), radius*(1+s*r))
            if freight:
                self.pipe('trim',at(.465,.012),at(.465,.034),.039,16)
            else:
                self.box('alloy',at(.404,.007),(.447*radius,.028,.034),.006,a+.09*(-1)**i)
            if freight or i%2==0:
                self.pipe('chrome',at(.245 if freight else .166,.017),
                          at(.245 if freight else .166,.072),.017 if freight else .012,6)
        part('alloy',[(-.02,.23),(.047,.225),(.053,.21)])
        part('steel',[(.048,.135),(.078,.128),(.09,.097)])

    def finish(self, name, pos, yaw, scale):
        mesh = bpy.data.meshes.new(name)
        mesh.from_pydata(self.verts, [], self.faces)
        xs = [p[0] for p in self.verts]
        mesh.transform(Matrix.Translation((-.5*(max(xs)+min(xs)),0,0)))
        for key in self.palette:
            mesh.materials.append(_material(key))
        mesh.polygons.foreach_set('material_index', self.slots)
        mesh.polygons.foreach_set('use_smooth', self.shading)
        mesh.update()
        obj = bpy.data.objects.new(name, mesh)
        bpy.context.collection.objects.link(obj)
        obj.location = pos
        obj.rotation_euler.z = radians(yaw)
        obj.scale = (scale,)*3
        return obj


def car(pos=(0,0,0), yaw=0, scale=1, color=(.04,.22,.33)):
    """Five-door estate with a curved glasshouse and a metallic enamel finish."""
    m, paint = _Vehicle(), tuple(color)
    axles = (-1.396,1.411)
    # Longitudinal body stations. The sills rise into the actual wheel openings.
    stations = [(-2.302,.749,.845),(-2.279,.8,.886),(-2.18,.867,.929),
                (-2.03,.906,.963),(-1.80,.917,.972),(-1.0,.92,.962),
                (.13,.92,.95),(.94,.92,.913),(1.35,.917,.893),
                (1.8,.913,.862),(2.07,.883,.814),(2.23,.846,.778),
                (2.286,.794,.743),(2.302,.737,.69)]
    def body(x):
        for (x0,w0,h0),(x1,w1,h1) in zip(stations,stations[1:]):
            if x<=x1:
                t = (x-x0)/(x1-x0)
                return w0+t*(w1-w0), h0+t*(h1-h0)
    cuts = {x:.218 for x,_,_ in stations}
    for axle in axles:
        for i in range(27):
            a = pi*i/26
            cuts[axle+.387*cos(a)] = .328+.391*sin(a)
        cuts[axle-.405] = cuts[axle+.405] = .218
    prev = None
    for x,z in sorted(cuts.items()):
        w,h = body(x)
        arch = max(0, 1-abs(z-.72)/.502)
        edge = [(w-.069+.046*arch,z),(w-.034+.033*arch,z+.03),
                (w+.002,min(z+.40*(h-z),h-.118)),(w+.01,h-.103),(w,h-.06),
                (w-.042,h-.016),(w-.118,h),(w-.267,h-.014)]
        ring = m.points([(x,y,v) for y,v in edge]+[(x,0,h+.009)]+
                        [(x,-y,v) for y,v in reversed(edge)])
        if prev is None:
            m.face(ring[::-1],paint)
        else:
            m.strip(prev,ring,[paint]*(len(ring)-1)+['dark'])
        prev = ring
    m.face(prev,paint)
    m.box('dark',(0,0,.239),(2.42,1.645,.164),.045)
    # Each horizontal glasshouse ring describes the windshield, A/B/C pillars,
    # three side lights, D pillar and curved rear glass, mirrored across Y.
    def roofline(f,r,w,z):
        half = [(f,0),(f-.018,.45*w),(f-.065,.88*w),(f-.12,.976*w),
                (f-.175,w),(-.192,w*1.012),(-.282,w*1.012),(-1.141,w*1.006),
                (-1.197,w*1.005),(r+.233,w),(r+.114,.969*w),
                (r+.038,.855*w),(r,.43*w),(r-.006,0)]
        return m.points([(x,y,z-.028*x-.032*abs(y/w)**2) for x,y in half]+
                        [(x,-y,z-.028*x-.032*(y/w)**2) for x,y in half[-2:0:-1]])
    gl = ['glass']*3+[paint,'glass','trim','glass','trim','glass',paint,paint,'glass','glass']
    prev = roofline(1.11,-2.109,.864,.914)
    for f,r,w,z,key in [(1.025,-2.074,.869,.982,paint),
                         (.991,-2.061,.865,.999,'chrome'),
                         (.968,-2.048,.86,1.012,'trim'),
                         (.362,-1.842,.764,1.373,gl+gl[::-1]),
                         (.338,-1.827,.757,1.389,'trim'),
                         (.28,-1.783,.731,1.422,paint),
                         (.18,-1.694,.682,1.448,paint),
                         (.055,-1.575,.556,1.461,paint)]:
        ring = roofline(f,r,w,z)
        m.strip(prev,ring,key)
        prev = ring
    m.face(prev,paint)
    for side in (-1,1):
        def q(x,y,z):
            return x,side*y,z
        for x in axles:
            m.wheel(x,side,.794,.331,.225)
            arc = [q(x+.395*cos(pi*i/26),.914,.329+.398*sin(pi*i/26)) for i in range(27)]
            m.line('trim',arc,.015)
        m.box('trim',q(0,.881,.224),(1.972,.065,.09),.026)
        m.box('alloy',q(0,.918,.244),(1.93,.014,.018),.005)
        for x,base in [(-1.163,-.954),(-.226,-.202),(.848,.842)]:
            m.line('trim',[q(x,.862,.962-.028*x), q(x,.91,.878-.03*x),
                           q(x,.93,.776),q(base,.925,.527),q(base,.899,.267)],.0045)
        for x in (-1.04,-.103):
            m.box('trim',q(x,.925,.795),(.185,.021,.042),.011)
            m.box(paint,q(x,.937,.801),(.155,.026,.031),.012)
        # Rear-facing mirror glass, indicator repeater, rail and roof mounts.
        m.pipe('trim',q(.72,.829,1.014),q(.697,.995,1.068),.03)
        m.box('trim',q(.682,.99,1.073),(.145,.195,.093),.044)
        m.box(paint,q(.694,.99,1.101),(.126,.194,.065),.031)
        m.box('chrome',q(.613,.99,1.075),(.012,.148,.056),.005)
        m.box('lamp',q(.743,1.021,1.082),(.013,.099,.009),.004)
        m.line('alloy',[q(.135,.604,1.424),q(-.084,.604,1.467),
                        q(-1.452,.604,1.504),q(-1.65,.604,1.471)],.015)
        for x in (-.11,-1.42):
            m.box('trim',q(x,.604,1.442-.028*x),(.139,.052,.054),.016)
        # Lamp housings, folded light guides and narrow side reflectors.
        m.box('trim',q(2.287,.598,.602),(.046,.342,.116),.022)
        m.box('alloy',q(2.308,.604,.614),(.017,.308,.066),.008)
        for y in (.525,.66):
            m.pipe('lamp',q(2.30,y,.612),q(2.323,y,.612),.028,20)
        m.line('lamp',[q(2.313,.433,.565),q(2.313,.748,.565),
                       q(2.285,.787,.628),q(2.149,.864,.682)],.011)
        m.box('trim',q(2.281,.644,.335),(.054,.217,.132),.026)
        m.box('lamp',q(2.309,.648,.322),(.014,.144,.022),.005)
        m.box('red',q(-2.292,.572,.71),(.049,.426,.119),.024)
        m.box('lamp',q(-2.317,.523,.711),(.009,.186,.018),.004)
        m.line('red',[q(-2.307,.724,.725),q(-2.28,.804,.738),
                      q(-2.157,.88,.789),q(-1.991,.925,.807)],.021)
        m.box('red',q(-2.295,.633,.331),(.04,.211,.027),.011)
        m.pipe('chrome',q(-2.18,.659,.201),q(-2.318,.659,.201),.044,24)
        m.pipe('dark',q(-2.318,.659,.201),q(-2.325,.659,.201),.035,24)
    m.box('trim',(2.295,0,.593),(.034,.886,.129),.015)
    m.box('dark',(2.292,0,.349),(.044,.965,.16),.019)
    for z in (.304,.339,.374,.41,.569,.617):
        m.box('steel',(2.316,0,z),(.009,.86,.011),.003)
    m.box('trim',(2.26,0,.221),(.112,1.572,.047),.021)
    m.box('trim',(-2.252,0,.234),(.117,1.605,.096),.036)
    m.box('trim',(-2.303,0,.686),(.02,.763,.026),.009)
    m.plate(2.304,.475)
    m.plate(-2.304,.51)
    m.box(paint,(-1.841,0,1.437),(.299,1.437,.067),.03)
    m.box('red',(-1.994,0,1.44),(.011,.48,.024),.005)
    m.line('trim',[(-2.034,.1,1.074),(-2.019,-.253,1.105),(-1.994,-.471,1.119)],.014)
    for y in (-.34,.34):
        m.pipe('trim',(.926,y-.355,1.017),(.933,y+.31,1.017),.009)
    return m.finish('Five-door estate',pos,yaw,scale)


def _cab(m):
    # Cab-over chassis. A slightly raked panoramic windscreen is built into
    # the shell, so the glass and the pillars follow the same curves.
    def station(x,r,w,z):
        half = [(x,0),(x-.013,.64*w),(x-.041,.87*w),(x-.108,.965*w),
                (x-.218,w),(x-.306,w),(3.48,w),(3.397,w),(3.077,w),
                (r+.09,.984*w),(r,.894*w),(r,0)]
        return m.points([(a,b,z) for a,b in half]+[(a,-b,z) for a,b in half[-2:0:-1]])
    glass = ['glass','glass','glass','white','trim','glass','trim','glass','white','white','white']
    ring = station(4.963,2.833,1.173,1.14)
    m.face(ring[::-1], 'steel')
    for x,r,w,z,key in [(5.007,2.79,1.22,1.218,'blue'),
                        (5.01,2.786,1.221,1.87,'white'),
                        (4.974,2.786,1.212,1.985,'white'),
                        (4.958,2.789,1.21,2.016,'trim'),
                        (4.812,2.793,1.172,2.942,glass+glass[::-1]),
                        (4.805,2.793,1.17,2.984,'trim'),
                        (4.786,2.795,1.166,3.126,'white'),
                        (4.749,2.809,1.15,3.222,'white'),
                        (4.687,2.84,1.112,3.262,'white'),
                        (4.605,2.915,1.023,3.285,'white')]:
        row = station(x,r,w,z)
        m.strip(ring,row,key)
        ring = row
    m.face(ring,'white')
    m.box('white',(3.671,0,3.275),(1.116,1.684,.113),.055)
    m.box('trim',(4.747,0,2.984),(.367,2.308,.086),.041)
    m.box('blue',(4.661,0,.808),(.749,2.464,.788),.104)
    m.box('trim',(4.774,0,.398),(.49,2.368,.116),.046)
    m.box('white',(4.872,0,1.121),(.346,2.429,.088),.037)
    m.box('trim',(5.018,0,1.436),(.094,1.968,.525),.047)
    m.box('dark',(5.037,0,.792),(.07,1.385,.465),.033)
    for z in (.619,.721,.823,.925,1.252,1.347,1.442,1.537,1.632):
        m.box('steel' if z<1 else 'alloy',(5.072,0,z),(.031,1.312 if z<1 else 1.884,.036))
    m.box('chrome',(5.022,0,1.745),(.041,1.974,.043))
    m.plate(5.079,.497)
    for y in (-.936,-.167,.167,.936):
        m.box('lamp',(4.775,y,3.13),(.044,.144,.038))
    for side in (-1,1):
        def q(x,y,z):
            return (x,side*y,z)
        # Two-piece mirrors, cast arms and a small wide-angle kerb mirror.
        m.line('trim',[q(4.61,1.19,2.901),q(4.58,1.384,2.887),
                       q(4.571,1.402,1.875),q(4.58,1.19,1.842)],.026)
        for z,h in [(2.224,.369),(2.548,.211)]:
            m.box('trim',q(4.54,1.385,z),(.165,.187,h),.055)
            m.box('chrome',q(4.456,1.385,z),(.018,.148,h-.052),.009)
        m.box('white',q(4.574,1.383,2.402),(.144,.176,.041))
        # Seams, grab rail, handles and high-visibility belt.
        m.line('trim',[q(3.022,1.177,2.95),q(3.017,1.216,1.977),
                       q(3.022,1.225,1.243),q(4.636,1.225,1.243),
                       q(4.703,1.218,1.955)],.007)
        m.box('blue',q(3.882,1.222,1.449),(1.942,.011,.158),.004)
        m.box('aqua',q(3.882,1.223,1.562),(1.942,.011,.036),.004)
        m.box('trim',q(3.291,1.228,1.754),(.253,.041,.087),.019)
        m.box('alloy',q(3.294,1.253,1.762),(.201,.022,.031))
        m.line('alloy',[q(2.943,1.215,1.426),q(2.943,1.259,1.475),
                        q(2.943,1.248,1.919),q(2.943,1.198,1.967)],.017)
        m.box('trim',q(4.464,1.186,.756),(.531,.109,.661),.042)
        for z in (.465,.718,.968):
            m.box('alloy',q(4.467,1.14,z),(.493,.215,.045))
            for x in range(7):
                m.box('trim',q(4.278+x*.063,1.174,z+.023),(.027,.142,.006),0)
        m.box('trim',q(5.022,.941,.794),(.081,.439,.385),.039)
        m.box('alloy',q(5.056,.94,.838),(.033,.377,.206),.015)
        for y in (.844,1.022):
            m.pipe('glass',q(5.069,y,.838),q(5.083,y,.838),.079,24)
            m.pipe('lamp',q(5.08,y,.838),q(5.088,y,.838),.056,24)
        m.box('lamp',q(5.068,.94,.659),(.023,.361,.036))
        m.box('amber',q(5.069,.94,.984),(.028,.372,.042))
        m.box('amber',q(4.743,1.233,1.314),(.14,.021,.055))
        # Wiper arms sit just in front of the raked glass.
        m.pipe('trim',q(4.981,.787,1.984),q(4.963,.438,2.099),.013)
        m.pipe('rubber',q(4.965,.067,2.072),q(4.929,.943,2.163),.013)
        m.pipe('trim',q(3.939,.858,3.26),q(3.939,.858,3.351),.119,28)
        m.spin('amber',q(3.939,.858,3.346),(0,0,1),
               [(0,.089),(.029,.096),(.132,.082),(.149,.067)],28)


def _tank(m):
    # Dished end caps and rolled stainless steel shell. Curved paint follows
    # the vessel, while the retaining bands sit proud of the welded seams.
    left, right, z, r = -4.435,2.19,2.298,1.143
    profile = []
    for x,sign in ((left,-1),(right,1)):
        for i in range(12):
            angle = pi*(11-i if sign<0 else i)/24
            profile.append((x+sign*.449*sin(angle),r*cos(angle)))
    m.spin('tank',(0,0,z),(1,0,0),profile,96)
    for x in (left,-3.872,-2.337,-.737,.833,1.987,right):
        w = .016 if x in (left,right) else .042
        m.spin('chrome',(x,0,z),(1,0,0),
               [(-w,r-.002),(-w+.008,r+.013),(w-.008,r+.013),(w,r-.002)],88,False)
    for x in (-3.54,-1.988,-.167,1.385):
        m.spin('steel',(x,0,z),(1,0,0),[(-.009,r+.002),(.009,r+.002)],96,False)
    saddles = (-4.051,-2.744,-1.171,.384,1.86)
    for x in saddles:
        m.box('steel',(x,0,1.057),(.242,1.559,.121))
    for side in (-1,1):
        def q(x,y,h):
            return (x,side*y,h)
        for low,high,key in [(-.297,-.085,'blue'),(-.065,-.004,'aqua')]:
            sections = []
            for x in (left,right):
                arc = [low+(high-low)*i/10 for i in range(11)]
                sections.append(m.points([q(x,(r+.005)*cos(a),z+(r+.005)*sin(a))
                                          for a in arc[::side]]))
            m.strip(*sections,key,closed=False)
        for x in saddles:
            m.box('steel',q(x,.72,1.252),(.207,.146,.478),.027)
            m.box('alloy',q(x,.72,1.067),(.291,.23,.041))
        # Hinged handrails in the stowed position.
        m.pipe('alloy',q(-4.187,.541,3.628),q(2.01,.541,3.628),.022,16)
        for x in (-4.205,-2.764,-1.253,.311,1.831):
            m.pipe('steel',q(x,.541,3.285),q(x+.172,.541,3.631),.019)
            m.pipe('alloy',q(x,.541,3.424),q(x,.424,3.424),.021)
        m.box('steel',q(-1.098,.403,3.436),(6.252,.218,.048))
        for i in range(47):
            m.box('alloy',q(-4.15+.132*i,.403,3.464),(.036,.212,.014),.003)
    # Raised manways with lid, locking dogs and handle.
    for x in (-3.314,-1.106,1.034):
        m.pipe('steel',(x,0,3.378),(x,0,3.52),.284,44)
        m.spin('alloy',(x,0,3.516),(0,0,1),
               [(0,.326),(.032,.326),(.053,.302),(.061,.255)],44)
        for i in range(8):
            a = tau*i/8
            p = (x+.302*cos(a),.302*sin(a))
            m.pipe('steel',(*p,3.479),(*p,3.59),.018,6)
        m.line('chrome',[(x-.082,0,3.574),(x-.082,0,3.618),
                         (x+.082,0,3.618),(x+.082,0,3.574)],.014)
    for y in (.361,.827):
        m.line('alloy',[(-4.626,y,.626),(-4.97,y,.626),(-4.97,y,3.289),
                        (-4.777,y,3.519),(-4.375,y,3.519),(-4.238,y,3.262)],.026,16)
        for h in (1.213,2.2,2.858):
            m.pipe('steel',(-4.96,y,h),(-4.43,y,h),.024)
    for i in range(10):
        m.pipe('alloy',(-4.97,.361,.702+.28*i),(-4.97,.827,.702+.28*i),.022)


def _undercarriage(m):
    for x in (-3.743,-2.36,3.546):
        m.pipe('steel',(x,-1.035,.518),(x,1.035,.518),.102,20)
        m.pipe('trim',(x,-.198,.518),(x,.198,.518),.224,24)
    m.box('trim',(3.564,0,.776),(1.803,1.355,.771),.112)
    for s in (-1,1):
        def q(x,y,z):
            return (x,s*y,z)
        m.box('trim',q(-.208,.441,.884),(9.53,.174,.329),.022)
        for x in (-3.743,-2.36,3.546):
            steer = x>0
            m.wheel(x,s,1.038,.518,.318 if steer else .302,True)
            if not steer:
                m.wheel(x,s,.708,.518,.302,True,True)
            # Form the mudguard as a double-skin arch. The front wheel must
            # have lateral room to steer, while the rear arches cover duals.
            rows = []
            for i in range(33):
                a = pi*(i/32*1.09375-.046875)
                ring = m.points([q(x+r*cos(a),y,.518+r*sin(a)) for r,y in
                                 [(.556,.61),(.556,1.221),(.608,1.221),(.608,.61)][::-s]])
                if rows:
                    m.strip(rows[-1],ring,'blue' if steer else 'trim',False)
                else:
                    m.face(ring[::-1],'trim')
                rows.append(ring)
            m.face(rows[-1],'trim')
            m.box('rubber',q(x-.589,.96,.329),(.037,.493,.259))
            m.box('white',q(x-.612,.96,.248),(.012,.394,.033),.004)
            m.box('steel',q(x,.473,.667),(1.114,.122,.153),.033)
            m.box('amber',q(x+.251,1.228,1.043),(.124,.019,.041))
        # Baffled fuel tank with a recessed filler, clamps and rubber pads.
        m.box('alloy',q(2.079,.833,.727),(1.174,.688,.74),.122)
        for x in (1.701,2.447):
            m.box('trim',q(x,.841,.724),(.107,.688,.727),.048)
            m.box('steel',q(x,1.187,.724),(.072,.026,.606))
        m.pipe('trim',q(2.213,.952,1.059),q(2.213,1.057,1.17),.068,20)
        m.pipe('chrome',q(2.213,1.048,1.159),q(2.213,1.069,1.18),.077,20)
        # Discharge plumbing behind the side impact rails.
        m.box('steel',q(-.087,.759,.771),(2.949,.551,.569),.044)
        m.box('trim',q(-.103,1.033,.718),(2.798,.027,.449))
        for x in (-1.148,-.621,-.094,.433,.96):
            m.pipe('alloy',q(x,.909,.726),q(x,1.128,.726),.102,24)
            m.pipe('chrome',q(x,1.119,.726),q(x,1.15,.726),.131,24)
            m.pipe('steel',q(x,1.143,.726),q(x,1.162,.726),.091,24)
            m.pipe('red',q(x,1.139,.746),q(x+.182,1.152,.893),.019)
        m.pipe('trim',q(-1.435,1.034,1.051),q(1.371,1.034,1.051),.11,28)
        for x in (-1.422,-.754,.666,1.34):
            m.pipe('alloy',q(x,1.034,1.051),q(x+.063,1.034,1.051),.119,28)
        for x in (-1.373,.017,1.29):
            m.box('trim',q(x,1.18,.7),(.091,.058,.761))
        for z in (.396,.571):
            m.box('alloy',q(-.082,1.218,z),(3.029,.064,.106))
        for x in (-1.262,.007,1.119):
            m.box('amber',q(x,1.253,.572),(.133,.018,.05))
        m.box('trim',q(-4.633,.84,.868),(.581,.651,.533),.038)
        m.box('alloy',q(-4.633,1.173,.868),(.528,.029,.485))
        m.box('steel',q(-4.633,1.196,.986),(.162,.021,.076))
        m.box('trim',q(-4.907,.795,.499),(.208,.121,.618))
        m.box('trim',q(-4.966,.793,.817),(.181,.664,.226),.033)
        for y,key in ((.547,'lamp'),(.708,'red'),(.867,'red'),(1.026,'amber')):
            m.box(key,q(-5.058,y,.817),(.023,.144,.139))
        m.box('red',q(-5.086,.929,.364),(.023,.362,.069))
    m.box('steel',(-4.996,0,.364),(.178,2.388,.179),.034)
    m.box('steel',(-4.772,0,.874),(.378,1.53,.293))
    m.plate(-4.974,.842)


def truck(pos=(0,0,0), yaw=0, scale=1):
    """Three-axle cab-over road tanker with hose stowage and a rear ladder."""
    m = _Vehicle()
    _cab(m)
    _tank(m)
    _undercarriage(m)
    return m.finish('Three-axle road tanker',pos,yaw,scale)
