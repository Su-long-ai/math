# Regression for the common-base copy map in the score-Hilbert Ceva typing.
# This is a finite linear-algebra bookkeeping fixture; it does not claim a cubic realization.

L = 37

# One physical companion coefficient before lifting.
physical_companion_l2_sq = 1

# L star slices share the same (r,s) companion state but have different h.
physical_count = L

# To represent the same count in a common q=(h,r,s) direct sum,
# the companion coefficient must be copied to every h-slice.
lifted_companion_l2_sq = L

assert physical_count == L
assert lifted_companion_l2_sq == L * physical_companion_l2_sq
assert lifted_companion_l2_sq ** 0.5 > physical_companion_l2_sq ** 0.5

print({
    "h_slices": L,
    "physical_companion_l2_sq": physical_companion_l2_sq,
    "lifted_companion_l2_sq": lifted_companion_l2_sq,
    "copy_norm": L ** 0.5,
})
