# Checkpoint: ordinary cubic-moduli large sieve leaves an exact entropy deficit

A04's full exact residue-class large sieve applies directly to the A07
pure-cube triangle moduli (G^3).  On a dyadic family
[
mathcal Gsubset[R,2R],quad K=|mathcal G|,
]
it gives
[
sum_G C_G^2
ll
rac{M}{R^3}
K^{1/2+o(1)}
left[
1+left(1+rac{R^6}{M}ight)^{1/4}
ight]n.
]

There is no denominator or primitive/imprimitive mismatch.

However, on the balanced critical rich profile
[
M=n^2,quad
T=n^{1+delta},quad
K=n^{1-delta},quad
N_Gasymp C_Gasymp n^delta,quad
R^3asymp n^{2-delta},
]
the large-sieve upper is only
[
n^{2+o(1)},
]
whereas the rich-family lower is
[
sum C_G^2asymp n^{1+delta}.
]
The exact remaining gap is
[
n^{1-delta},
]
the modulus-family entropy.

Thus the missing theorem must use the **same-modulus coupling**
[
Gmid y,qquad x^3equivpm1pmod{G^3}
]
(and ideally the final binary cubic completion), not just a one-sided
residue-class large sieve.

Proof/audit:
`notes/a07-triangle-cubic-large-sieve-audit.md`.
