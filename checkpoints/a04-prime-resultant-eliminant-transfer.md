# A04 checkpoint: a genuine polynomial modulus transfer

**PROVED.**

Fix two distinct outer pairs (U_0,U_1), put
[
D_{01}(V)=R(U_0,V)-R(U_1,V),qquad V=(y,z),
]
and let (p) be the genuine first-prime mark on ((U_0,V)).

Define
[
mathcal H_{U_0,U_1}(Y,D)
=
operatorname{Res}_Z!left(
A_0(Y)A_0(Z)-A_1(Y)A_1(Z)-D,,
P(Y)+P(Z)-T(U_0)
ight),
]
where (A_i(Z)=(Z-x_i)(Z-w_i)).

For every marked completion,
[
oxed{
pmid
mathcal H_{U_0,U_1}(y,D_{01}(V)).
}
]
Moreover
[
deg_Dmathcal H=3,qquad
deg_Ymathcal Hle12,
]
and its integer coefficients have polynomial height.

The branch where the actual integer eliminant vanishes has only (O(n))
inner pairs for fixed (U_0,U_1).  Indeed the exact row-difference equation
has the actual (z) as one root and at most one virtual mate
[
z^ast=C(y)-z;
]
because the actual scalar level is nonzero, the common-root condition must
use that mate, and for fixed (y) it gives a nonzero cubic equation in
(z).

Hence every A04 rich double star retains (n^{2-o(1)}) nonzero divisibility
incidences
[
p(V)mid
mathcal H_{U_0,U_1}(y,D_{01}(V)),
qquad p(V)asymp n^{2-o(1)}.
]

**Impact.**  This is the first actual modulus transfer between the heavy
first-prime mark and an achieved resultant-difference coordinate.  It is
not (pmid D); it is a fixed bounded-degree polynomial divisibility.
The existing adaptive curve-selector theorem does not already pay it,
because that theorem treats polynomial equalities, whereas the main branch
here is the nonzero congruence.

Proof:
[notes/a04-prime-resultant-eliminant-transfer.md](../notes/a04-prime-resultant-eliminant-transfer.md)

Exact integer regression:
[experiments/a04_prime_resultant_eliminant.py](../experiments/a04_prime_resultant_eliminant.py)
