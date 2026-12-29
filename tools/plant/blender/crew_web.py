"""Export the two foreground operators in render.site() to the live plant.

Run with Blender's Python package and NumPy, optionally passing --check.
The WebGL vertex buffer stores positions in units of the packed model scale.
Quantising on that grid keeps them exact even after conversion to Float32.
"""
import argparse
from base64 import b64encode
from pathlib import Path

import bpy
import numpy as np

import crew


OUT = Path(__file__).resolve().parents[3] / "src/plant-crew.js"
POSES = (
    ((-4.49, -3.43, .261), -17, .214, "tablet", True),
    ((-4.26, -3.26, .261), 14, .205, "signal", False),
)
SCALE = 14  # plant-2.bin header.sc
GRID = 1 << 20


def paint(material):
    # Invert the live campus palette's power-law conversion to linear RGB.
    rgb = material.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value
    return "#" + "".join(f"{round(255 * c ** (1 / 2.2)):02x}" for c in rgb[:3])


def triangles(pose):
    worker = crew.worker(*pose)
    modifier = worker.modifiers.new("Web silhouette", "DECIMATE")
    modifier.ratio = .047
    modifier.use_collapse_triangulate = True
    obj = worker.evaluated_get(bpy.context.evaluated_depsgraph_get())
    mesh = obj.data
    colors = [paint(m) for m in mesh.materials]
    points = np.array([tuple(obj.matrix_world @ v.co) for v in mesh.vertices])
    quantized = np.rint(points * (GRID / SCALE)).astype(np.int64)
    faces = np.array([tuple(t.vertices) for t in mesh.loop_triangles])
    # Test the emitted coordinates, including the normalization and rounding
    # performed by geometry() in src/plant-campus.js.
    web = ((quantized * (SCALE / GRID)) / SCALE).astype(np.float32)
    if not np.array_equal(web.astype(np.float64) * GRID, quantized):
        raise ValueError("Position changed during Float32 conversion")
    a, b, c = web[faces].astype(np.float64).transpose(1, 0, 2)
    areas = np.linalg.norm(np.cross(b - a, c - a), axis=1)
    for tri, indices, area in zip(mesh.loop_triangles, faces, areas):
        if area > 1e-10:
            yield colors[tri.material_index], [tuple(quantized[i]) for i in indices]


def module():
    vertices, batches, seen = {}, {}, set()
    for pose in POSES:
        for color, corners in triangles(pose):
            # Collapsing tiny fittings can leave coincident pairs of triangles.
            # The live renderer draws both sides, so retain just one copy.
            face = tuple(sorted(corners))
            if face in seen:
                continue
            seen.add(face)
            group = batches.setdefault(color, [])
            group.extend(vertices.setdefault(p, len(vertices)) for p in corners)
    xyz = np.array(list(vertices))
    origin = xyz.min(axis=0)
    if (xyz - origin).max() > 65535 or len(vertices) > 65536:
        raise ValueError("Crew exceeds the 16-bit index or coordinate range")
    offsets = (xyz - origin).astype("<u2").tobytes()
    indices = b"".join(np.array(batch, dtype="<u2").tobytes() for batch in batches.values())
    encoded = b64encode(offsets + indices).decode("ascii")
    groups = ",\n  ".join(f"['{color}',{len(batch) // 3}]" for color, batch in batches.items())
    x, y, z = origin
    return f"""// Generated from crew.py by tools/plant/blender/crew_web.py.
// Little-endian unsigned 16-bit XYZ offsets, then triangle indices by colour.
const mesh='{encoded}';
const groups=[
  {groups}
];

export function crew(g){{
  const data=atob(mesh);
  let offset=0;
  const read=()=>data.charCodeAt(offset++)|(data.charCodeAt(offset++)<<8);
  const unit={SCALE}/{GRID};
  const points=Array.from({{length:{len(vertices)}}},()=>[
    ({x}+read())*unit,({y}+read())*unit,({z}+read())*unit
  ]);
  for(const [color,count] of groups){{
    for(let i=0;i<count;i++)g.tri(points[read()],points[read()],points[read()],color);
  }}
}}
""", len(seen)


if __name__ == "__main__":
    args = argparse.ArgumentParser(description=__doc__)
    args.add_argument("--check", action="store_true", help="Compare without writing")
    check = args.parse_args().check
    source, count = module()
    if check:
        if OUT.read_text(encoding="ascii") != source:
            raise SystemExit("Regenerate src/plant-crew.js")
    else:
        OUT.write_text(source, encoding="ascii", newline="\n")
    print(f"{OUT.name}: {count} triangles, {len(source)} bytes")
