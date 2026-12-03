#!/usr/bin/env python3
"""C03 normalization exponent ledger.

This is intentionally a bookkeeping regression, not a proof of the scalar eighth.
It catches accidental mixing of the scalar raw n^5 target with the displayed
row-covariance quantity carrying an explicit n^-4 normalization.
"""

from dataclasses import dataclass


@dataclass(frozen=True)
class Scale:
    name: str
    exponent: float


OUTER_NORMALIZATION = Scale("explicit row-covariance factor", -4)
NORMALIZED_COV_TARGET = Scale("normalized row covariance target", -1)
RAW_COV_TARGET = Scale(
    "raw row covariance target",
    NORMALIZED_COV_TARGET.exponent - OUTER_NORMALIZATION.exponent,
)
SCALAR_RAW_TARGET = Scale("raw scalar eighth target", 5)

assert RAW_COV_TARGET.exponent == 3
assert OUTER_NORMALIZATION.exponent + RAW_COV_TARGET.exponent == -1
assert SCALAR_RAW_TARGET.exponent - RAW_COV_TARGET.exponent == 2

# Proven exponent-zero multiplicities in the current generic atom ledger.
bounded_multiplicities = {
    "finite_pairing_orientation": 0,
    "first_prime_overlap": 0,
    "B09_phase_code_fibre_le_24": 0,
    "A02_fixed_outer_code_fibre_le_8": 0,
    "lift_sign_permutation": 0,
    "phase_slice_resummation": 0,
}
assert sum(bounded_multiplicities.values()) == 0

# B09 checkpoint 8: fixed-C anti-diagonal is n^{2+o(1)}.
# Summing disjoint C-slices can recover all ordered pair-pairs, n^4.
FIXED_C_PAIRPAIR_EXP = 2
ALL_C_PAIRPAIR_EXP = 4
assert ALL_C_PAIRPAIR_EXP - FIXED_C_PAIRPAIR_EXP == 2

# Normalised-root convention: eight factors of n^{-1/2} absorb n^{-4}.
ROOT_NORMALIZATION_PER_FACTOR = -0.5
assert 8 * ROOT_NORMALIZATION_PER_FACTOR == OUTER_NORMALIZATION.exponent


def main() -> None:
    print("C03 normalization ledger: PASS")
    print(f"raw row-covariance target exponent: {RAW_COV_TARGET.exponent:g}")
    print(f"raw scalar-eighth target exponent: {SCALAR_RAW_TARGET.exponent:g}")
    print(
        "fixed-C to all-C pair-pair exponent gap:",
        ALL_C_PAIRPAIR_EXP - FIXED_C_PAIRPAIR_EXP,
    )
    print("bounded multiplicity exponent cost:", sum(bounded_multiplicities.values()))


if __name__ == "__main__":
    main()
