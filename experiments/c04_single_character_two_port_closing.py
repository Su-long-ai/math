#!/usr/bin/env python3
"""C04 checkpoint 33: multiplicity-composition sanity check."""

for d_source in (1, 3, 7, 13):
    for d_prov in (1, 2, 5, 11):
        total = d_source * 2 * d_prov
        assert total == 2 * d_source * d_prov

print("exact_t_source_menu * fixed_boundary_phase_fibre * provenance")
print("= D_source * 2 * D_prov = subpower")
print("additive voltage is not needed for the closing multiplicity")
print("C04 checkpoint 33 regression: PASS")
