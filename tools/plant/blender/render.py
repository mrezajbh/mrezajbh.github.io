"""Render the homepage tour using the packed Power-to-X mesh and Blender Cycles."""
import math
from importlib import import_module
import os
from pathlib import Path
import sys
import bpy
from mathutils import Vector
import crew
import plant
import vehicles

ROOT=Path(__file__).resolve().parents[3]
OUT=ROOT/'.git/studio/blender'
OUT.mkdir(exist_ok=True,parents=True)
WIDTH=int(os.getenv("WIDTH","3840"))
SAMPLES=int(os.getenv("SAMPLES","72"))
SUNRISE='kloppenheim_06_puresky_4k.hdr'
SUN='kloofendal_48d_partly_cloudy_puresky_4k.hdr'
# eye, target, lens (mm), horizontal sensor offset, aperture, sky, azimuth
VIEWS={
    'coast':((-12,-21,9.3),(-1.5,.5,1.25),27.5,-.136,0,SUN,7),
    'wind':((-14.4,-3.6,2.4),(-6,5.25,3.8),21,-.156,0,SUNRISE,-60),
    'solar':((10.4,3.05,1.30),(6.1,5.56,.63),35,-.06,5.6,SUNRISE,-80),
    'crew':((-3.72,-3.59,.608),(-4.42,-3.26,.558),29,-.136,5.6,SUNRISE,-60),
    'road':((5.19,-6.69,.485),(2.65,-7.72,.44),33,-.14,9,SUNRISE,-55),
    'port':((69,-86,24),(0,4,5),36,-.105,0,SUNRISE,30)
}
STANDALONE = ('storage', 'datacenter', 'cooling', 'bunkering')


def scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene
    s.render.engine='CYCLES'
    prefs=bpy.context.preferences.addons['cycles'].preferences
    prefs.compute_device_type=os.getenv('DEVICE','OPTIX')
    prefs.get_devices()
    for dev in prefs.devices:
        dev.use=dev.type==prefs.compute_device_type
        if dev.use:
            print('Cycles', dev.type,dev.name, flush=True)
            s.cycles.device='GPU'
    s.cycles.samples=SAMPLES
    s.cycles.use_denoising=True
    s.cycles.max_bounces=8
    s.cycles.diffuse_bounces=3
    s.cycles.glossy_bounces=5
    s.cycles.transparent_max_bounces=12
    s.cycles.sample_clamp_indirect=4
    s.cycles.adaptive_threshold=.012
    s.render.resolution_x=WIDTH
    s.render.resolution_y=round(WIDTH*9/16)
    s.render.resolution_percentage=100
    s.render.image_settings.file_format='PNG'
    s.render.image_settings.color_mode='RGB'
    s.view_settings.view_transform='AgX'
    s.view_settings.look='AgX - Medium High Contrast'
    s.world=bpy.data.worlds.new("Sky")
    s.world.use_nodes=True
    s.camera=bpy.data.objects.new('Camera',bpy.data.cameras.new('Tour'))
    s.collection.objects.link(s.camera)
    s.camera.data.clip_start=.009
    s.camera.data.clip_end=3500
    return s


def light(s, sky, angle):
    n=s.world.node_tree.nodes
    wire=s.world.node_tree.links.new
    n.clear()
    tex=n.new('ShaderNodeTexEnvironment')
    tex.image=bpy.data.images.load(str(OUT/sky),check_existing=True)
    coords=n.new('ShaderNodeTexCoord')
    rot=n.new('ShaderNodeMapping')
    rot.inputs['Rotation'].default_value[2]=math.radians(angle)
    b=n.new('ShaderNodeBackground')
    wire(coords.outputs['Generated'],rot.inputs[0])
    wire(rot.outputs[0],tex.inputs[0])
    wire(tex.outputs[0],b.inputs[0])
    wire(b.outputs[0],n.new('ShaderNodeOutputWorld').inputs['Surface'])
    d=bpy.data.lights.get("Sun")
    if not d:
        d=bpy.data.lights.new("Sun",'SUN')
        s.collection.objects.link(bpy.data.objects.new("Sun",d))
    # A low directional key through the broken sunrise cloud.
    d.energy=2.85 if sky==SUNRISE else 0
    d.color=(1,.69,.4)
    d.angle=.057
    a=math.radians(-40-angle)
    bpy.data.objects['Sun'].rotation_euler=Vector((-math.cos(a),-math.sin(a),-.32)).to_track_quat('-Z','Y').to_euler()
    s.view_settings.exposure=-.08 if sky==SUNRISE else .0


def ocean(z, size, scale):
    bpy.ops.mesh.primitive_plane_add(size=size,location=(0,0,z))
    ob=bpy.context.object
    ob.name='North Sea'
    m=bpy.data.materials.new('Wind ripples')
    ob.data.materials.append(m)
    m.use_nodes=True
    n=m.node_tree.nodes
    wire=m.node_tree.links.new
    p=n.get('Principled BSDF')
    p.inputs['Base Color'].default_value=(.005,.046,.069,1)
    p.inputs['Roughness'].default_value=.115
    p.inputs['IOR'].default_value=1.338
    p.inputs['Metallic'].default_value=.22
    q=n.new('ShaderNodeTexCoord')
    v=n.new('ShaderNodeVectorMath')
    v.operation='MULTIPLY'
    v.inputs[1].default_value=(1/scale,3.3/scale,1)
    wire(q.outputs['Object'],v.inputs[0])
    last=None
    for freq,height in [(.28,.067),(2.2,.009)]:
        t=n.new('ShaderNodeTexNoise')
        wire(v.outputs[0],t.inputs[0])
        t.inputs['Scale'].default_value=freq
        t.inputs['Detail'].default_value=4
        bump=n.new('ShaderNodeBump')
        bump.inputs['Distance'].default_value=scale*height
        bump.inputs['Strength'].default_value=.56
        wire(t.outputs[0],bump.inputs['Height'])
        if last:wire(last,bump.inputs['Normal'])
        last=bump.outputs[0]
    wire(last,p.inputs['Normal'])


def site():
    h=plant.build(traffic=False,extended=True)
    for i,(kind,xyz,angle) in enumerate(h['traffic']):
        if kind=='car':
            if i==0:xyz=(xyz[0]-.21,*xyz[1:])
            color=[(.18,.22,.29),(.69,.7,.71),(.023,.055,.086),(.41,.049,.015)][i%4]
            vehicles.car(xyz,angle,.192,color)
        elif kind=='truck':
            vehicles.truck(xyz,angle,.19)
        elif (xyz[0]<6 or xyz[1]>-5) and abs(xyz[0]+4.8)>.01:
            crew.worker(xyz,angle-90,.205,'tablet' if i%2 else 'check',bool(i%3))
    crew.worker((-4.49,-3.43,.261),-17,.214,'tablet')
    crew.worker((-4.26,-3.26,.261),14,.205,'signal',False)
    crew.worker((6.93,-5.95,.011),-53,.209,'tablet')
    crew.worker((9.97,-5.65,.011),102,.2,'check',False)
    return h


def port():
    import harbor
    harbor.build()
    ocean(0,3200,1)
    vehicles.car((24,17,3),-10,1,(.77,.77,.78))
    vehicles.truck((10,20,3),0,1)
    for i,pt in enumerate([(-10,-5.7,5.1),(6,-5.7,5.1),(9,14,3),(10,15,3)]):
        crew.worker(pt,-140+i*18,1,'tablet' if i%2 else 'signal',bool(i%2))


def render(s,key,save_scene=False):
    pos,target,lens,shift,ap,sky,angle=VIEWS[key]
    light(s,sky,angle)
    cam=s.camera
    cam.location=pos
    direction=Vector(target)-Vector(pos)
    cam.rotation_euler=direction.to_track_quat('-Z','Y').to_euler()
    cam.data.lens=lens
    cam.data.shift_x=shift
    cam.data.dof.use_dof=bool(ap)
    cam.data.dof.focus_distance=direction.length
    if ap:cam.data.dof.aperture_fstop=ap
    s.render.filepath=str(OUT/f'{key}-{WIDTH}.png')
    if save_scene:
        bpy.ops.file.pack_all()
        bpy.ops.wm.save_as_mainfile(filepath=str(OUT/f'{key}.blend'),compress=True)
    print('Rendering',key,flush=True)
    bpy.ops.render.render(write_still=True)


def main(args):
    unknown=set(args).difference(VIEWS,STANDALONE)
    if unknown:
        raise SystemExit('Unknown views: '+', '.join(sorted(unknown)))
    save=os.getenv('BLEND')=='1'
    for use_port in (False,True):
        keys=[key for key in args if key in VIEWS and (key=='port')==use_port]
        if not keys:continue
        s=scene()
        port() if use_port else site()
        for key in keys:render(s,key,save and key in ('coast','port'))
    for key in STANDALONE:
        if key not in args:continue
        s=scene()
        model=import_module(key)
        VIEWS[key]=model.VIEW
        model.build()
        if key=='bunkering':ocean(0,3200,1)
        render(s,key,save)


if __name__=='__main__':
    main(sys.argv[1:] or [*VIEWS,*STANDALONE])
