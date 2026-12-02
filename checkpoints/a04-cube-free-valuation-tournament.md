# A04 checkpoint: valuation triangle in the unequal cube-free branch

**PROVED.**

For (X_i=T_i-S=arepsilon_i c_i p_i r_i^3) and a prime
(ellmid c_0c_1c_2), put
(e_i=v_ell(c_i)in{0,1,2}) and
(w_i=e_i+3v_ell(r_i)).  Since (ell
mid p_i),
(v_ell(X_i)=w_i).

Whenever (e_i
e e_j), the two term valuations differ modulo 3, hence
[
v_ell(T_i-T_j)=min(w_i,w_j).
]

If ((e_0,e_1,e_2)) is a permutation of ((0,1,2)), the three (w_i)
are pairwise distinct.  The fixed outer differences must therefore have
exactly two equal minimal valuations, on the two edges meeting at the
unique minimum vertex; the opposite edge has strictly larger valuation.
The minimum also fixes the corresponding (v_ell(r_i)).

This is an exact outer-triple rejection test for the unequal-cube-free
branch.  It is not yet a power-saving count; accumulation across the
prime support of the (c_i)'s is the next task.

Proof:
[notes/a04-cube-free-valuation-tournament.md](../notes/a04-cube-free-valuation-tournament.md).
Regression:
[experiments/a04_valuation_tournament.py](../experiments/a04_valuation_tournament.py).
