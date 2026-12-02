# A04 checkpoint: second-eliminant non-dominance is confined to fixed pair sums

**PROVED (geometric classification only).**

For three distinct outer pairs, the map from an inner pair (V=(y,z)),
in coordinates (u=y+z,v=yz), to the two achieved resultant differences
[
Phi(u,v)=(D_{01}(u,v),D_{02}(u,v))
]
is dominant unless the three outer pair sums coincide:
[
Phi	ext{ non-dominant}iff s_0=s_1=s_2.
]

Since the second eliminant (mathcal K_{012}) is nonzero, its pullback
can vanish identically only on this fixed-sum locus.  There are at most
[
sum_s m_s^3le n^4
]
ordered outer triples with a common pair sum.  The marked graph forces
(n^{6-o(1)}) rich three-row fans, so after deleting the degenerates
there remain (n^{6-o(1)}) generic fans on which the raw pullback is
nonzero.

**Important A03 correction:** the raw pullback nevertheless satisfies
[
G(Y,Z)^2midmathcal Q_{012}(Y,Z),
qquad
G(Y,Z)=P(Y)+P(Z)-T_0.
]
Since (t=-G(y,z)) and (pmid t), the raw
(pmidmathcal K_{012}(D_{01},D_{02})) is automatic and is **not** an
independent modulus transfer.  A03 has a generic fixture where the
saturated quotient is not divisible by (p).

Therefore this checkpoint closes only the algebraic non-dominance
alternative.  Do not use the raw eliminant as a second prime modulus.
The live successor is the A04-to-A01 opposite-residue, zero-sum-lift
switching interface:
[notes/a04-switching-row-covariance-midpoint.md](../notes/a04-switching-row-covariance-midpoint.md).

Proof of dominance:
[notes/a04-second-eliminant-degeneracy-fixed-sum.md](../notes/a04-second-eliminant-degeneracy-fixed-sum.md).
Regression:
[experiments/a04_second_eliminant_dominance.py](../experiments/a04_second_eliminant_dominance.py).
