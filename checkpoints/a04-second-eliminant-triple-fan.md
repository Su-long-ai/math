# A04 checkpoint: root-free prime transfer or outer algebraic degeneracy

**PROVED dichotomy.**

For a common neighbor (V) of three fixed outer pairs
(U_0,U_1,U_2), let
[
D_{0i}(V)=R(U_0,V)-R(U_i,V),quad i=1,2,
]
and use the genuine first prime on the edge (U_0V).

The one-row eliminants satisfy
[
pmidmathcal H_{01}(y,D_{01}),qquad
pmidmathcal H_{02}(y,D_{02}).
]
Eliminating the shared inner root gives
[
mathcal K_{012}(D_1,D_2)
=
operatorname{Res}_Y(mathcal H_{01}(Y,D_1),
                      mathcal H_{02}(Y,D_2)),
]
with
[
deg_{D_1}mathcal K,deg_{D_2}mathcal Kle36,
]
and
[
oxed{pmidmathcal K_{012}(D_{01}(V),D_{02}(V)).}
]

The polynomial (mathcal K) is nonzero.  Pull it back through the two
actual row-resultant differences:
[
mathcal Q_{012}(Y,Z)
=
mathcal K_{012}(D_{01}(Y,Z),D_{02}(Y,Z)),
qquad degmathcal Qle216.
]

Then:

- if (mathcal Q
otequiv0), only (O(n)) actual inner pairs have
  zero tag, so a rich fan retains (n^{2-o(1)}) nonzero polynomial
  divisibilities;
- if (mathcal Qequiv0), the six outer roots lie on a proper
  bounded-degree algebraic degeneracy locus.

The marked near-complete pair graph forces (n^{6-o(1)}) ordered outer
triples with (n^{2-o(1)}) common inner neighbors, so this dichotomy occurs
at full power scale.

**Next:** polynomial-value sparse-moduli estimate on the generic branch, or
classification/payment of the outer degeneracy locus.

Proof:
[notes/a04-second-eliminant-triple-fan.md](../notes/a04-second-eliminant-triple-fan.md)
