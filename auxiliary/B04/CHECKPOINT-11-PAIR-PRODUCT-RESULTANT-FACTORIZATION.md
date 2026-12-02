# B04 checkpoint 11 — nontrivial C4 multiplier resonance splits into six closing-edge curves

**Status: PROVED exact factorization and bounded-degree closing-edge reduction.**
Checkpoint 10 removed the all-μ=1 exact-lift branch from the algebraically difficult cases. The remaining characteristic-zero C4 identity mechanism is an **extra** common leading product, beyond the unavoidable product 1. This checkpoint factors that condition into small exact resultants.

For a fixed three-edge prefix, either a resonance is already present before the closing edge is chosen, or the closing edge lies on one of only **six** exact rational shape curves. After clearing the physical gap denominator, each curve becomes a bounded-degree exact integer polynomial, of total degree at most 24.

## 1. Remove the unavoidable z-1 factor

For edge i, let
\[ q_i(z)=z^2-S_i z+P_i \]
be the monic quadratic whose roots are the two nontrivial leading multipliers, and let \(\Pi_{ij}(z)\) be the pair-product quartic.

The full degree-nine pair-product polynomial is
\[ \widehat\Pi_{ij}(z)=(z-1)q_i(z)q_j(z)\Pi_{ij}(z). \]
Define
\[ \widetilde\Pi_{ij}(z)=q_i(z)q_j(z)\Pi_{ij}(z). \]
Then an extra common leading product is present iff
\[ \operatorname{Res}_z(\widetilde\Pi_{13},\widetilde\Pi_{24})=0. \]

## 2. Multiplicativity gives nine small factors

By multiplicativity of the resultant,
\[
\operatorname{Res}(\widetilde\Pi_{13},\widetilde\Pi_{24})
=
\prod_{F\in\{q_1,q_3,\Pi_{13}\}}
\prod_{G\in\{q_2,q_4,\Pi_{24}\}}
\operatorname{Res}(F,G).
\]

Fix edges 1,2,3. The three factors
\[
\operatorname{Res}(q_1,q_2),\quad
\operatorname{Res}(q_3,q_2),\quad
\operatorname{Res}(\Pi_{13},q_2)
\]
are constants. If one vanishes, the three-edge prefix is already early-resonant.

Otherwise the closing edge is resonant only on the union of six equations:
\[
\operatorname{Res}(q_1,q_4)=0,\ 
\operatorname{Res}(q_3,q_4)=0,\ 
\operatorname{Res}(\Pi_{13},q_4)=0,
\]
\[
\operatorname{Res}(q_1,\Pi_{24})=0,\ 
\operatorname{Res}(q_3,\Pi_{24})=0,\ 
\operatorname{Res}(\Pi_{13},\Pi_{24})=0.
\]

## 3. Uniform closing-shape degree bounds

Write the closing shape as \((\alpha,L)\). Its raw leading quadratic is
\[
Q_{\alpha,L}(z)=A_2(z-1)^2+3A_1(z-1)+3(\alpha-1),
\]
with
\[ A_1=2\alpha L+\alpha^2-1,\qquad A_2=3\alpha L^2+3\alpha^2L+\alpha^3-1. \]
Thus every coefficient of the raw q4 has total shape degree at most 3.

After making q4 monic, multiplying the pair-product quartic \(\Pi_{24}\) by \(A_2^2\) clears all closing-edge denominators. The cleared quartic has coefficient degree at most 6. Since a resultant with a fixed degree-m polynomial is homogeneous of degree m in the coefficients of the variable polynomial, the six closing conditions have degree bounds

| condition | degree in (alpha,L) |
|---|---:|
| Res(q_fixed,q4) | <= 6 |
| Res(Pi13,q4) | <= 12 |
| Res(q_fixed,Pi24) | <= 12 |
| Res(Pi13,Pi24) | <= 24 |

So a fixed three-edge prefix produces at most six bounded-degree exact closing-shape curves, with absolute maximum degree 24.

## 4. Exact pullback to integer physical gaps

For a native closing record \(e_4=(D,C,A,B)\), put
\[ r=C-D,\qquad j=A-B. \]
Then
\[ \alpha=j/r,\qquad L=(B-D)/r. \]

Let \(R(\alpha,L)\in\mathbf Q[\alpha,L]\) be any denominator-cleared factor above of total degree \(d\le24\). Clear the fixed rational coefficients from the first three edges, substitute the physical shape, and multiply by \(r^d\):
\[
H(D,C,A,B)=r^d R\!\left((A-B)/r,(B-D)/r\right).
\]
Every monomial becomes \((A-B)^u(B-D)^v r^{d-u-v}\), so H is an **exact integer polynomial** of total degree at most d.

This is an equality over the integers/rationals, not a congruence modulo p. Thus checkpoint 08's main quantifier problem is removed for the nontrivial multiplier resonance: once the three-edge prefix is fixed, the resonance is contained in a finite menu of supplied bounded-degree exact polynomials.

The rooted tracker is not automatic. Each irreducible factor still has to be checked for nonverticality, nonzero zero-gap specialization, and absence of the rooted cubic as a factor. The three early-resonant prefix classes also require a separate count.

## 5. Checkpoint-07 exact regression

On the fully A05-rainbow checkpoint-07 C4, all nine pairwise exact resultants are nonzero. Their product equals the direct degree-8 versus degree-8 resultant exactly. Hence the only common factor of the full degree-nine pair-product polynomials is the unavoidable z-1, in agreement with checkpoint 09.

The dependency-free regression auxiliary/B04/experiments/b04_pair_product_resultant_factorization.py uses only fractions.Fraction and an exact Sylvester determinant.

## 6. Updated live target

The exact identity program is now split into:
1. all-unity branch: additive path voltage and bounded closing multiplicity (checkpoint 10);
2. early nontrivial resonance: one of three fixed-prefix resultants vanishes;
3. closing-edge nontrivial resonance: one of six exact integer curves of degree at most 24.

Next: factor the six pullbacks in B03/support-integration rooted gap coordinates, certify the tracker hypotheses component-by-component, and bound the three early-resonant prefix classes. The scalar eighth remains open.