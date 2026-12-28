"""Writes tests/data/chip-python.json: numbers of the Python code of the page "Heat in a GPU chip"
(assets/code/gpu-chip-heat-fem.py), with which tests/transport-checks.mjs compares the version in the browser.
Run from the folder of the site:  python tests/reference/chip_python.py   (needs numpy and scipy)"""
import importlib.util
import pathlib

root = pathlib.Path(__file__).resolve().parents[2]
spec = importlib.util.spec_from_file_location("chip", root / "assets" / "code" / "gpu-chip-heat-fem.py")
chip = importlib.util.module_from_spec(spec)
spec.loader.exec_module(chip)
(root / "tests" / "data" / "chip-python.json").write_text(chip.reference() + "\n", encoding="utf-8")
print("written tests/data/chip-python.json")
