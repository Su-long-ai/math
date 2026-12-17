"""Check the S01 Lean *reductions* at the pinned versions; no network lookup.

Run from a checkout whose dependencies were prepared by Lake.
This is not an audit of an unconditional solution of the open target.
"""
from hashlib import sha256
from pathlib import Path
import re
import subprocess

ROOT = Path(__file__).resolve().parents[1]
MODULE = "GoldbachResearch.SmoothEnergy"
MATHLIB = "fc4f59e577feb1a4956671bc04ac18aaaf8cd842"
# UTF-8 of the task API's statement field, excluding trailing LF, 17 December 2026.
GOAL = "875e8019cd441a820234fd0d84d2c3e1f476f590eb748567628f00ea519113f4"
NAMES = (
    "FrozenGoal", "energy_eq_gap", "mass_subpower", "sum_dilates_sq_le",
    "gapRep_weighted_le", "energy_le_primitive", "primitiveEnergy_le_tail",
    "of_primitive_bound", "of_tail_bound", "of_primitive_count",
    "window_cover", "stock_prime_subpower", "card_le_real_scale", "of_dyadic_bound",
    "card_short_le_mass", "multiples_short_le_mass", "card_divisors_subpower",
    "energy_le_bins", "addRep_le_near", "energy_le_near_weighted",
    "sum_bins_gcd_le", "sum_multiples_le", "nearPairs_short_le", "energy_le_cells",
    "window_budget", "promote_near_bound", "of_midpoint_bound", "of_midpoint_620",
    "crowded_midpoint_of_not_goal",
    "weightedModEnergy_eq_sumResidue", "weightedModEnergy_eq_signedGapSum",
    "weightedModEnergy_eq_nonzero_add_diag", "weightedNonzeroModEnergy_div_le",
)
STANDARD = {"propext", "Classical.choice", "Quot.sound"}


def run(*args, source=None):
    result = subprocess.run(args, cwd=ROOT, input=source, text=True,
                            stdout=subprocess.PIPE, stderr=subprocess.STDOUT)
    if result.returncode:
        raise SystemExit(result.stdout)
    return result.stdout


def require(ok, message):
    if not ok:
        raise SystemExit(message)


def main():
    lean = run("lake", "env", "lean", "--version").strip()
    require("version 4.36.0," in lean, "Wrong Lean: " + lean)
    rev = run("git", "-C", ".lake/packages/mathlib", "rev-parse", "HEAD").strip()
    require(rev == MATHLIB, "Wrong mathlib revision: " + rev)
    src = (ROOT / "GoldbachResearch/SmoothEnergy/Reduction.lean").read_text(encoding="utf-8")
    marker = "def FrozenGoal : Prop := "
    require(src.count(marker) == 1, "Cannot locate the literal goal")
    statement = src.split(marker, 1)[1].split("\n\n", 1)[0]
    require(sha256(statement.encode("utf-8")).hexdigest() == GOAL, "Frozen statement changed")
    print(lean, "\nmathlib", rev, "\ngoal SHA-256", GOAL)
    print(run("lake", "build", MODULE + ".Tail", MODULE + ".Midpoint", MODULE + ".MarkedProjection").strip())

    source = f"import {MODULE}.Tail\nimport {MODULE}.Midpoint\nimport {MODULE}.MarkedProjection\nopen {MODULE}\n"
    source += "\n".join("#print axioms " + n for n in NAMES)
    source += "\n#check of_tail_bound\n#check of_primitive_count\n"
    source += "#check of_midpoint_bound\n#check of_midpoint_620\n"
    out = run("lake", "env", "lean", "--stdin", source=source)
    print(out.strip())
    for name in NAMES:
        key = re.escape("'" + MODULE + "." + name + "'")
        hits = re.findall(key + r" depends on axioms: \[([^\]]*)\]", out)
        require(len(hits) == 1, "Missing/ambiguous audit for " + name)
        actual = {ax.strip() for ax in hits[0].split(",")}
        require(actual <= STANDARD, f"Unexpected axioms in {name}: {actual - STANDARD}")
    print(f"PASS: pinned reductions and {len(NAMES)} axiom checks; "
          "the primitive tail and midpoint estimates are open.")


if __name__ == "__main__":
    main()
