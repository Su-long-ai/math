# Checkpoint: pair-gcd cubic CRT does not aggregate below quadratic scale

For one pure-cube unit perfect matching, dyadically restrict the two physical
pair gcds to (gasymp G), (hasymp H).  Two rigorous bounds hold:
[
T_{G,H}
ll
M^eta nleft(1+rac{M}{max(G,H)}ight)
]
from the physical gcd tail plus binary cubic completion, and
[
T_{G,H}
ll
M^etaleft(GH+rac{M^3}{G^2H^2}ight)
]
by summing the exact fixed-((g,h)) cubic CRT fibre.

Thus
[
T_{G,H}
ll
M^eta
minleft[
nleft(1+rac{M}{max(G,H)}ight),
GH+rac{M^3}{G^2H^2}
ight].
]

At (M=n^2), writing (G=n^x,H=n^y), the CRT exponent is
[
max(x+y,6-2x-2y).
]
For every fixed (0<delta<1), it is impossible for both terms to be below
(1+delta): that would require
[
x+y<1+delta,qquad
x+y>(5-delta)/2.
]
Hence the cubic CRT cell theorem alone never pays an entire dyadic gcd box
at a genuine (n^{1+delta}) excess.

The physical tail does pay
[
max(G,H)>n^{2-delta+o(1)}.
]

After triangle support is removed, the six private gcds are pairwise coprime
with total product at most (M^2), so one of the three matching products is
always at most (M^{2/3}).  The three CRTs therefore cannot be multiplied
as independent large-modulus gains.

**Conclusion:** pair-gcd³ CRT is a gcd-rich cleanup; the genuine hard core
includes the all-pairwise-primitive sector.  Continue from the coprime
physical-gap determinant (rR-pL=pm1), not another aggregate gcd sum.

Proof:
`notes/a07-pair-gcd-cubic-crt-aggregate-audit.md`.
