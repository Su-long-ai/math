# Checkpoint: pure-cube unit pair gcds give cubic CRT fibres

**A07 status: PROVED.**

For every physical pair edge (e={x,y}) in a sorted pure-cube unit
record, let
[
g_e=gcd(x,y)
]
and let (P_e) be its positive cubic sum/difference score.

For complementary edges (e,ar e),
[
(g_e,g_{ar e})=1,
]
and
[
g_e^3mid P_e,qquad
g_{ar e}^3mid P_{ar e},qquad
P_e-P_{ar e}=pm1.
]
Hence (P_e) lies in one CRT class modulo
[
(g_eg_{ar e})^3.
]

Therefore, for fixed exact pair gcds (g,h) on one perfect matching,
[
oxed{
m_{pm1;g,h}^{m(match)}
ll
M^eta
left(1+rac{M^3}{(gh)^3}ight).
}
]
In particular (gh>M^{1+o(1)}) gives a subpower fibre.

Prime support is also exact: a prime dividing physical pair gcds occurs on
either one private edge (exactly two roots divisible) or one full triangle
(exactly three roots divisible); four roots are impossible at unit level.

After removing all triangle-prime support, the six private edge gcds
(gamma_e) are pairwise coprime and satisfy
[
oxed{
prod_egamma_e^2mid abcd,
qquad
prod_egamma_ele M^2.
}
]

Thus the non-triangle pure-cube gcd structure is six edge-private coprime
cubic moduli with a total (M^2) product budget.

Proof:
`notes/a07-unit-pair-gcd-cubic-crt.md`.

Regression:
`experiments/a07_unit_pair_gcd_cubic_crt_checks.py`.
