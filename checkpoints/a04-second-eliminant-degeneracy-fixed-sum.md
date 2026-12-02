# A04 checkpoint: second-eliminant degeneracy is negligible

**PROVED.**

For three distinct outer pairs (U_i), the map from an inner pair
(V=(y,z)), in coordinates (u=y+z,v=yz), to the two achieved
resultant differences
[
Phi(u,v)=(D_{01}(u,v),D_{02}(u,v))
]
is dominant unless the three outer pair sums coincide:
[
Phi	ext{ non-dominant}
iff s_0=s_1=s_2.
]

Proof:
- If ((s_1-s_0,p_1-p_0)) and
  ((s_2-s_0,p_2-p_0)) are independent, the (u^2)-coefficient of
  the Jacobian is (2((s_1-s_0)(p_2-p_0)-(p_1-p_0)(s_2-s_0))
e0).
- If the outer coefficient points are collinear, parameterize their line
  by (t).  The two differences are an invertible linear transform of
  the linear and quadratic coefficients (L,Q) of (R(U(t),V)).
  Their Jacobian has (v)-coefficient (-alpha^3), nonzero unless
  the line is vertical in ((s,p)), i.e. all (s_i) coincide.
- If all (s_i) coincide, both differences are affine functions of the
  single inner scalar (W=-u^2+s_0u+2v-2p_0).

Since the second eliminant (mathcal K_{012}) is a nonzero polynomial,
its pullback can vanish identically only on the fixed-sum locus
(s_0=s_1=s_2).

There are at most
[
sum_s m_s^3le n^4
]
ordered outer triples with a common pair sum, because (m_sle n) and
(sum_s m_s=n^2).

The marked graph forces (n^{6-o(1)}) rich three-row fans, so after
deleting all degenerate fans there are still (n^{6-o(1)}) generic
fans.  The second-eliminant prime-modulus transfer is therefore generic
at the full forced scale.

Proof:
[notes/a04-second-eliminant-degeneracy-fixed-sum.md](../notes/a04-second-eliminant-degeneracy-fixed-sum.md).
Regression:
[experiments/a04_second_eliminant_dominance.py](../experiments/a04_second_eliminant_dominance.py).
