#!/usr/bin/env python3
"""C04 checkpoint 32: holonomy synthesis norm is sharp even with fibre one."""

import math

for L in (1,2,3,8,31):
    cells=[1.0]*L

    analysis_energy=sum(abs(x)**2 for x in cells)
    scalar=abs(sum(cells))**2

    assert analysis_energy==L
    assert scalar==L*L
    assert abs(math.sqrt(scalar/analysis_energy)-math.sqrt(L))<1e-12

print("fibre_one_analysis_energy=L")
print("coherent_scalar_energy=L^2")
print("synthesis_operator_norm=sqrt(L)")
print("C04 checkpoint 32 regression: PASS")
