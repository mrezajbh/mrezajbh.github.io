"""Writes tests/data/absorb-python.json: numbers of the Python code of the page "CO2 into an ionic liquid"
(assets/code/co2-ionic-liquid-fem.py), with which tests/transport-checks.mjs compares the version in the browser.
Run from the folder of the site:  python tests/reference/absorb_python.py   (needs numpy and scipy)"""
import importlib.util
import pathlib

root = pathlib.Path(__file__).resolve().parents[2]
spec = importlib.util.spec_from_file_location("absorb", root / "assets" / "code" / "co2-ionic-liquid-fem.py")
absorb = importlib.util.module_from_spec(spec)
spec.loader.exec_module(absorb)
(root / "tests" / "data" / "absorb-python.json").write_text(absorb.reference() + "\n", encoding="utf-8")
print("written tests/data/absorb-python.json")
