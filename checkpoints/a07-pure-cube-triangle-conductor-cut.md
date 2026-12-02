# Checkpoint: large pure-cube conductor triangles are target-sized

**A07 status: PROVED.**

In the pure-cube unit sector, if an odd prime (ell) divides the three
conductors on a (K_4) triangle, then the three triangle roots are all
(0modell).  The missing fourth root therefore satisfies
[
x^3equivpm1pmod{ell^3}.
]

Let
[
N_ell=#(Acapellmathbf Z).
]
For fixed (ell), after choosing the missing root and one triangle root,
the remaining two roots solve one prescribed binary cubic sum/difference.
Hence
[
oxed{
T_ellll M^eta N_ell(1+M/ell^3).
}
]

Since
[
sum_ell N_ellll M^eta n,
]
for every (Lge5),
[
oxed{
T_{m tri,ge L}
ll
M^eta n(1+M/L^3).
}
]

Consequences:

1. all triangle primes (ellge M^{1/3}) cost only (M^eta n);
2. if (Masymp n^2) and a unit level has
   (mge n^{1+delta}), then after (o(m)) deletion every surviving
   triangle prime satisfies
   [
   ellle
   n^{(2-delta)/3+o(1)}
   =
   M^{1/3-delta/6+o(1)}.
   ]

Thus every large surviving conductor prime in the six-lane unit skeleton has
star/private endpoint provenance.  Only genuinely small pure-cube triangle
primes remain exceptional.

Proof:
`notes/a07-pure-cube-triangle-conductor-cut.md`.

Regression:
`experiments/a07_pure_cube_triangle_checks.py`.
