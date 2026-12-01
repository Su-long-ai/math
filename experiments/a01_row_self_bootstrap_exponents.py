"""Exponent ledger for the A01 global-eighth row self-bootstrap."""

def row_upper_exponent(global_excess, band_excess):
    # E_R <= n^(1+global_excess)/R^2 and
    # E_R >= n^(1+band_excess/2)
    return global_excess/2 - band_excess/4

for delta in (0.04,0.1,0.2,0.5,1.0):
    r = row_upper_exponent(delta,delta)
    assert abs(r-delta/4) < 1e-12
    active = 1 + delta/2 - r
    assert abs(active-(1+delta/4)) < 1e-12

# A non-maximal band gives the general two-exponent formula.
assert abs(row_upper_exponent(0.4,0.2)-0.15) < 1e-12

print("PASS: global-eighth self-bootstrap exponent ledger")
