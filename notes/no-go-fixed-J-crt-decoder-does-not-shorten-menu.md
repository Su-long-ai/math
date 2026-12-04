# No-go: a fixed number of CRT marks does not by itself shorten the rational menu

Date: 2026-12-04.  This is an abstract arithmetic obstruction, not a counterexample made of genuine cubic rows.  Its purpose is to prevent the current decoder from being used as a menu theorem.

Fix distinct integer labels
[
                    lambda_1,ldots,lambda_J
]
with (J) fixed.  Let (P	oinfty), with all labels (o(P)).  Split the primes in ([P,2P]) into (J) disjoint subbanks (mathcal P_j), each of cardinality (P^{1-o(1)}).

For every vector
[
                   mathbf q=(q_1,ldots,q_J),
                   qquad q_jinmathcal P_j,
]
the Chinese remainder theorem gives a unique class (h(mathbf q)mod Q(mathbf q)), (0le h<Q(mathbf q)), with
[
                   hequiv-lambda_jpmod{q_j},
                   qquad Q(mathbf q)=prod_jq_j .
]
Take the reduced rational
[
                              s_{mathbf q}=h(mathbf q)
]
with denominator (1).  Then every chosen name is a genuine divisor of its required linear value:
[
                         q_jmid h+lambda_j.
]
Thus (mathbf q) satisfies exactly the conditional arithmetic interface of the true secant decoder:
[
                         q_jmid h+lambda_j z,qquad q_j
mid z
]
with (z=1).  The height is only
[
                         0le h<(2P)^J,
]
hence polynomial in (P) for fixed (J).

The number of distinct resulting rationals is still polynomially large.  Indeed, for one fixed integer (h), a name in slot (j) must be a prime divisor of the fixed nonzero integer (h+lambda_j).  Hence one (h) has at most
[
                         prod_j	au(|h+lambda_j|)=P^{o(1)}
]
preimage vectors.  Since the number of vectors is
[
                         prod_j|mathcal P_j|=P^{J-o(1)},
]
the number of distinct exact rational supports satisfies
[
                    oxed{#{s_{mathbf q}}ge P^{J-o(1)}.}         	ag{1}
]

The identical construction applies to the own-quadratic interface
[
                         p_jmid r+lambda_j w,qquad p_j
mid w
]
by taking (w=1).

## Consequence

For fixed (J), the statements

- every true name vector decodes an exact rational, and
- after that rational is fixed the remaining name multiplicity is only divisor-many,

are perfectly compatible with a polynomially large rational menu.  Therefore no proof may infer a subpower support for the occurring (ho)'s or secants from the fixed-(J) CRT mechanism alone.

Any successful entropy closure must insert a genuinely **physical** input absent from this model: moment-plane incidence, original-weight concentration, a divisor-packet restriction such as the asymmetric denominator law, a growing family of mutually coupled marks with a quantified cost, or a signed/global transfer.

This no-go does not assert that the codebook (1) is realizable by true cubic rows.  Precisely that missing physical realization constraint is where a valid successor theorem must gain its power.  The unrestricted scalar eighth remains OPEN.
