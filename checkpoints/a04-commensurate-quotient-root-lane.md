# A04 checkpoint: commensurate quotient fans force a near-linear root lane

**PROVED.**

For a fixed outer pair (U) and modulus (D), define
[
mathcal V_D(U)
=
{(y,z)in A^2:
P(y)+P(z)equiv T(U)pmod D}.
]
Let
[
Q_0(D)
=
prod_{ell^eVert D}
ell^{max(0,lceil(e-v_ell(a))/3ceil)}
]
be the fixed-cubic effective congruence pitch.

The cubic congruence-lane theorem gives
[
oxed{
|mathcal V_D(U)|
ll
M^{o(1)}n
left(1+rac{M}{Q_0(D)}ight).
}
]

Conversely, if
[
|mathcal V_D(U)|ge H,
]
then some cubic score residue modulo (D) contains at least (H/n) roots,
and one actual root lane modulo (Q_0(D)) contains
[
gg M^{-o(1)}H/n
]
roots.

Therefore a near-full
[
H=n^{2-o(1)}
]
fan congruence forces
[
oxed{
Q_0(D)le n^{1+o(1)}
}
]
and one (Q_0(D))-step root lane contains
[
oxed{
n^{1-o(1)}
}
]
actual roots.

Apply this to A04's quotient-commensurate rich-fan branch.  There
[
|k_i|ge n^{1-o(1)}
]
and subpower LCM ratio implies
[
d_{ij}=gcd(k_i,k_j)ge n^{1-o(1)}.
]
Each (d_{ij}) divides the fixed outer score difference
(T(U_i)-T(U_j)), so only (M^{o(1)}) values are possible.  Pigeonholing a
near-full commensurate subfan fixes (d_{ij}), and because
(d_{ij}mid k_i) it gives the pair-score congruence required above.

Hence the live commensurate branch forces
[
oxed{
d_{ij}ge n^{1-o(1)},qquad
Q_0(d_{ij})le n^{1+o(1)}
}
]
and a near-linear physical root-lane carrier.

Proof:
[notes/a04-commensurate-quotient-root-lane.md](../notes/a04-commensurate-quotient-root-lane.md)

Regression:
[experiments/a04_commensurate_root_lane_exponents.py](../experiments/a04_commensurate_root_lane_exponents.py)
