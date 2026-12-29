"""Original posed workplace figures. Coordinates in metres, Z up.
Use shared meshes for crews seen at a distance in the aerial views.
"""
from math import sin, cos, pi, radians
from mathutils import Vector, Matrix
import bpy


def material(name, col, rough=.55, metal=0, cloth=False):
    key = 'PPE ' + name
    m = bpy.data.materials.get(key)
    if m:
        return m
    m = bpy.data.materials.new(key)
    m.use_nodes = True
    nodes, wire = m.node_tree.nodes, m.node_tree.links.new
    p = nodes.get('Principled BSDF')
    p.inputs['Base Color'].default_value = (*col, 1)
    p.inputs['Roughness'].default_value = rough
    p.inputs['Metallic'].default_value = metal
    if cloth:
        p.inputs['Sheen Weight'].default_value = .18
        noise = nodes.new('ShaderNodeTexNoise')
        noise.inputs['Scale'].default_value = 380
        b = nodes.new('ShaderNodeBump')
        b.inputs['Strength'].default_value = .45
        b.inputs['Distance'].default_value = .002
        folds = nodes.new('ShaderNodeTexNoise')
        folds.inputs['Scale'].default_value = 19
        folds.inputs['Detail'].default_value = 3
        folds.inputs['Distortion'].default_value = .6
        shape = nodes.new('ShaderNodeBump')
        shape.inputs['Strength'].default_value = .36
        shape.inputs['Distance'].default_value = .011
        wire(folds.outputs[0], shape.inputs['Height'])
        wire(shape.outputs[0], b.inputs['Normal'])
        wire(noise.outputs[0], b.inputs['Height'])
        wire(b.outputs[0], p.inputs['Normal'])
    return m


def worker(pos, yaw=0, scale=1, job='tablet', orange=True):
    """Facing local Y at zero degrees. Pose variants include tablet, signal and check."""
    name = 'Operator ' + job + (' orange' if orange else ' lime')
    model = bpy.data.meshes.get(name)
    if not model:
        hi = material('orange', (1, .123, .004), cloth=True) if orange else material('lemon', (.69,.89,.014), cloth=True)
        navy = material('drill', (.013,.029,.056), cloth=True)
        grey = material('reflective tape', (.59,.66,.68), .26,.41)
        boots = material('rubber', (.011,.014,.017), .45)
        sole = material('leather', (.034,.031,.026), .6)
        helmet = material('white shell', (.88,.9,.93), .26) if orange else material('yellow shell', (1,.62,.01), .25)
        skin = material('skin', (.46,.225,.124) if orange else (.22,.086,.041), .55)
        hair = material('hair', (.032,.018,.009), .7)
        glass = material('glass', (.017,.042,.063),.13,.53)
        blue = material('screen', (.045,.32,.49),.22,.21)
        trim = material('helmet trim',(.05,.057,.063),.31,.23)
        chrome = material('fasteners',(.39,.42,.49),.29,.71)
        orange_trim = material('equipment',(.9,.112,.005),.28)
        vv, ff, ids, mats = [], [], [], []

        def face(c, vs):
            if c not in mats:
                mats.append(c)
            ff.append(vs)
            ids.append(mats.index(c))

        def tube(c, path, n=20, wrinkle=0, orient=None):
            # Sweep elliptical cross-sections along a garment, aligning seams to the body.
            prev = None
            for j,(pt,rx,ry) in enumerate(path):
                if orient:
                    u,v = orient
                else:
                    d = (Vector(path[min(j+1,len(path)-1)][0])-Vector(path[max(0,j-1)][0])).normalized()
                    ref = Vector((1,0,0)) if abs(d.x)<.9 else Vector((0,1,0))
                    v = d.cross(ref).normalized()
                    u = v.cross(d)
                ring = []
                for i in range(n):
                    a=2*pi*i/n
                    w=1+wrinkle*(sin(5*a+2*j)*.6+cos(j+3*a)*.5+cos(8*a-j)*.4)
                    ring.append(len(vv))
                    vv.append(Vector(pt)+w*(rx*cos(a)*u+ry*sin(a)*v))
                if prev:
                    for i in range(n):
                        face(c,(prev[i-1],prev[i],ring[i],ring[i-1]))
                else:
                    face(c,ring[::-1])
                prev=ring
            face(c,prev)

        def oval(c, p, a,b,h, n=20):
            tube(c,[((p[0],p[1],p[2]+h*sin(i*pi/12)),a*max(.025,cos(i*pi/12)),b*max(.025,cos(i*pi/12)))
                    for i in range(-6,7)],n)
        def pole(c,a,b,r,n=10):
            tube(c,[(a,r,r),(b,r,r)],n)
        def panel(c,p,sz,angle=0):
            rot=Matrix.Rotation(angle,3,'X')
            i=len(vv)
            for z in [-1,1]:
                for a,b in [(-1,-1),(1,-1),(1,1),(-1,1)]:
                    vv.append(Vector(p)+rot@Vector((sz[0]*a/2,sz[1]*b/2,sz[2]*z/2)))
            for f in [(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]:
                face(c,[i+k for k in f])
        vertical=(Vector((1,0,0)),Vector((0,1,0)))
        for s in (-1,1):
            x=s*.156
            y=s*(.098 if job!='signal' else .04)
            # Work shoes, laminated soles, heel and rounded toe.
            for c,z,h,a,b in [(boots,.027,.026,.067,.153),(sole,.079,.065,.065,.152),(boots,.076,.044,.068,.074)]:
                oval(c,(x,y+(.124 if h==.044 else .038),z),a,b,h)
            for j in range(5):
                pole(boots,(x-.04,y+.07-j*.014,.112+j*.008),(x+.04,y+.065-j*.014,.117+j*.008),.004)
            rings=[]
            for j,(z,r) in enumerate([(.095,.064),(.14,.08),(.153,.074),(.17,.085),(.19,.077),(.23,.079),(.30,.081),(.38,.083),(.427,.082),(.465,.089),(.48,.08),(.49,.076),(.514,.086),(.526,.082),(.56,.087),(.69,.099),(.76,.11),(.88,.115),(.95,.11),(.99,.1)]):
                # Tuck the top of each trouser leg inside the tailored jacket.
                r*=1-.22*min(1,max(0,(z-.76)/.1))
                rings.append(((s*(.164-.074*z),y*(1-z)+.036*sin(z*pi),z),r,r*1.07))
            tube(navy,rings,24,.055,vertical)
            for j in [5,7]:
                tube(grey,[(p,r+.005,b+.005) for p,r,b in rings[j:j+2]],24,.012,vertical)
            panel(navy,(s*.193,y*.3,.679),(.035,.137,.161))
            panel(sole,(s*.203,y*.3,.748),(.026,.143,.045))
            for f in [-1,1]:
                oval(chrome,(s*.216,y*.3+f*.044,.746),.003,.006,.006,10)

        # Worn jacket with a high collar, flared hem and reflective bands.
        outline=[(.84,.206,.151),(.864,.213,.155),(.88,.206,.15),(.913,.21,.157),(.96,.205,.152),(.99,.202,.15),(1.01,.196,.146),(1.025,.203,.151),(1.051,.193,.149),(1.08,.186,.139),(1.112,.197,.145),(1.15,.188,.139),(1.17,.196,.15),(1.215,.201,.15),(1.26,.209,.154),(1.31,.222,.155),(1.377,.229,.15),(1.41,.227,.14),(1.437,.19,.128),(1.46,.119,.099)]
        torso=[((0,.02*(z-1),z),a+.01,b+.008) for z,a,b in outline]
        tube(hi,torso,36,.024,vertical)
        for start,end,c in [(0,2,navy),(3,4,grey),(9,10,grey),(12,13,grey)]:
            tube(c,[(p,a+.009,b+.009) for p,a,b in torso[start:end+1]],36,.012,vertical)
        for s in [-1,1]:
            for side in (-1,1):
                prev=None
                for p,a,b in torso[13:]:
                    ids2=[]
                    for v in [.48,.72]:
                        ids2.append(len(vv))
                        vv.append((s*v*a,p[1]+side*(b*(1-v*v)**.5+.008),p[2]))
                    if prev:face(grey,prev+ids2[::-1])
                    prev=ids2
            tube(navy,[((s*(a+.01),p[1],p[2]),.003,.004) for p,a,b in torso],10)
            for j in [0,1]:
                y=.121+j*.008
                pole(navy,(s*.18,y-.047,.982),(s*.117,y,1.069),.004)
        panel(navy,(0,.161,1.169),(.014,.012,.55))
        for i in range(10):
            pole(chrome,(0,.171,1.218+i*.015),(0,.171,1.221+i*.015),.003,8)
        oval(skin,(0,.017,1.51),.073,.077,.105)
        tube(navy,[((0,0,z),r,r) for z,r in [(1.418,.113),(1.466,.124),(1.505,.104)]])
        pole(boots,(-.08,-.09,1.42),(-.084,-.116,1.54),.008)
        panel(boots,(-.091,-.146,1.378),(.065,.039,.106))
        panel(trim,(-.091,-.162,1.369),(.061,.012,.079))
        for i in range(5):panel(sole,(-.09,-.169,1.368+i*.009),(.052,.005,.003))
        pole(boots,(-.094,-.143,1.41),(-.097,-.142,1.548),.005)
        panel(orange_trim,(-.077,-.169,1.347),(.016,.006,.006))

        # Head, safety glasses and hard hat, ribbed shell with brim and earmuffs.
        headstart=len(vv)
        tube(skin,[((0,y,z),rx,ry) for z,y,rx,ry in [(1.505,.061,.038,.045),(1.54,.038,.071,.068),(1.604,.01,.088,.098),(1.676,0,.088,.105),(1.72,0,.076,.083)]],28)
        oval(hair,(0,-.034,1.645),.091,.078,.099)
        for i in range(-10,11):
            x=.008*i
            oval(hair,(x,-.054*(1-(i/11)**2)**.5,1.594+.003*sin(i*8)),.009,.030,.049)
        oval(skin,(0,.11,1.598),.016,.016,.023)
        if orange:
            tube(hair,[((0,y,z),rx,ry) for z,y,rx,ry in [(1.501,.061,.039,.045),(1.54,.038,.074,.072),(1.561,.03,.08,.074)]],24,.03)
            for s in [-1,1]:
                pole(hair,(s*.073,.016,1.612),(s*.069,.053,1.548),.013)
        oval(glass,(0,.088,1.641),.097,.041,.039)
        pole(boots,(-.088,.11,1.66),(.088,.11,1.66),.007)
        for s in [-1,1]:
            pole(boots,(s*.092,.093,1.65),(s*.092,-.041,1.646),.009)
            oval(boots,(s*.097,-.015,1.618),.022,.052,.061)
            oval(trim,(s*.112,-.014,1.617),.017,.041,.053)
            oval(orange_trim,(s*.12,-.014,1.617),.012,.035,.045)
            oval(trim,(s*.129,-.014,1.617),.006,.028,.034)
            for dx in [-1,1]:
                pole(boots,(s*.131,dx*.026-.014,1.623),(s*.129,-.014,1.685),.004)
                oval(chrome,(s*.134,dx*.026-.014,1.623),.004,.005,.005,10)
            pole(boots,(s*.115,-.017,1.64),(s*.104,0,1.728),.009)
        tube(helmet,[((0,0,z),r,r*1.13) for z,r in [(1.678,.111),(1.69,.122),(1.714,.119),(1.751,.108),(1.781,.082),(1.795,.051),(1.797,.009)]],32)
        oval(helmet,(0,.031,1.687),.133,.176,.012,36)
        for x in [-.057,0,.057]:
            path=[((x,.128*sin(a*.1),1.69+.118*cos(a*.1)-abs(x)*.19),.013,.009) for a in range(-13,14)]
            tube(helmet,path,10)
        for i in range(-2,3):
            for s in (-1,1):
                oval(trim,(s*(.110-.0018*i*i),.015*i,1.739),.0025,.005,.003,10)
        panel(grey,(0,-.132,1.712),(.063,.006,.02))
        pole(boots,(0,-.125,1.66),(0,-.137,1.66),.018)
        pole(trim,(0,-.134,1.66),(0,-.14,1.66),.014)
        panel(boots,(0,-.118,1.662),(.113,.012,.018))
        center=Vector((0,0,1.515))
        turn=Matrix.Rotation(radians(-19 if job=='tablet' else 10),3,'X')
        for i in range(headstart,len(vv)):vv[i]=center+turn@(vv[i]-center)

        # Articulated sleeves, cuffs and gloves. One hand points at the apparatus.
        for s in (-1,1):
            shoulder=Vector((s*.193,0,1.368))
            elbow=Vector((s*.257,.057,1.107))
            wrist=Vector((s*.132,.32,1.18))
            if job=='signal' and s==1:
                elbow=Vector((.29,.289,1.388));wrist=Vector((.331,.546,1.526))
            elif job!='tablet':
                wrist=Vector((s*.247,.137,.834))
            for j in (0,1):
                a,b=(shoulder,elbow) if j==0 else (elbow,wrist)
                rings=[(a.lerp(b,t),r,r*1.05) for t,r in [(0,.086),(.17,.09),(.36,.086),(.46,.081),(.54,.079),(.62,.085),(.69,.079),(.75,.075),(.8,.079),(.87,.072),(.93,.065),(1,.064)]]
                if j:rings=[(p,a*.86,b*.86) for p,a,b in rings]
                tube(hi,rings,22,.036)
                tube(grey,[(p,a+.007,b+.007) for p,a,b in rings[2:5]],22,.012)
            oval(hi,shoulder,.094,.095,.086)
            if job=='tablet' or s==-1:
                # Stitched shoulder pocket and a small ID patch on the sleeve.
                panel(navy,(s*.303,.029,1.257),(.014,.095,.063))
                panel(grey,(s*.312,.029,1.26),(.003,.084,.049))
                for n in range(3):
                    panel(trim,(s*.315,.036,1.249+.01*n),(.003,.035+.01*n,.004))
                panel(orange_trim,(s*.315,-.001,1.26),(.004,.012,.029))
            oval(hi,elbow,.079,.078,.073)
            d=(wrist-elbow).normalized()
            pole(navy,wrist-d*.032,wrist+d*.02,.055)
            hand=wrist+d*.058
            oval(boots,hand,.041,.057,.058)
            for i in range(4):
                tip=hand+d*(.151 if i==3 and job=='signal' and s==1 else .067)
                offset=Vector((0,0,(i-1.5)*.016)) if abs(d.z)<.7 else Vector((0,(i-1.5)*.016,0))
                pole(boots,hand+offset,tip+offset,.01)
            pole(boots,hand,hand+Vector((-s*.04,.021,.047)),.018)
        if job=='tablet':
            panel(boots,(0,.375,1.229),(.281,.199,.026),.68)
            panel(blue,(0,.363,1.244),(.244,.167,.005),.68)
        model=bpy.data.meshes.new(name)
        model.from_pydata(vv,[],ff)
        for m in mats:model.materials.append(m)
        model.polygons.foreach_set('material_index',ids)
        for f in model.polygons:f.use_smooth=len(f.vertices)==4
        model.update()
    obj=bpy.data.objects.new(name,model)
    bpy.context.collection.objects.link(obj)
    obj.location=pos
    obj.scale=(scale,)*3
    obj.rotation_euler.z=radians(yaw)
    return obj
