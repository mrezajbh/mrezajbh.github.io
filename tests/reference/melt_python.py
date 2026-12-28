"""Writes tests/data/melt-python.json: numbers of the Python code of the page "Melting a phase change material in the sun"
(assets/code/pcm-solar-melting.py), with which tests/transport-checks.mjs compares the version in the browser.
Run from the folder of the site:  python tests/reference/melt_python.py   (needs numpy and scipy)"""
import importlib.util
import pathlib

root = pathlib.Path(__file__).resolve().parents[2]
spec = importlib.util.spec_from_file_location("melt", root / "assets" / "code" / "pcm-solar-melting.py")
melt = importlib.util.module_from_spec(spec)
spec.loader.exec_module(melt)
(root / "tests" / "data" / "melt-python.json").write_text(melt.reference() + "\n", encoding="utf-8")
print("written tests/data/melt-python.json")
