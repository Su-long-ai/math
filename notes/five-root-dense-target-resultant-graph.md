# High-center load forces a near-complete target-resultant graph

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** proved density upgrade of the cross-base derivative-resultant routing. On a genuinely high auxiliary-center branch, the target-side resultant obstruction is not confined to one selected base pair: a \(K^{2-o(1)}\) family of ordered base pairs must lie on the same bounded-degree modular exceptional relation. Scalar eighth remains OPEN at eliminating this dense target relation or routing it to an exact carrier.

This strengthens \`five-root-cross-base-derivative-resultant.md\`.

## 1. High-center incidence matrix

Fix one synchronized root-private book
\[
 \mathcal B,\qquad |\mathcal B|=K,
\]
one nonzero horizontal direction \(d_*\), and a dyadically localized family
\[
 \mathcal C,\qquad |\mathcal C|=L,
\]
of heavy centers.

For each \(e\in\mathcal C\), let
\[
 A_e
 =
 \{R\in\mathcal B:
   R+d_*\in\mathcal B,\ 
   \partial_{d_*}F_e(R)=b_e\}.
\]
Write one common subpower loss as
\[
 \Lambda=K^{o(1)}
\]
so that
\[
 \boxed{|A_e|\ge K/\Lambda}
 \tag{1}
\]
for every retained center.

For ordered distinct bases define the center codegree
\[
 m(R,T)
 =
 \#\{e\in\mathcal C:R,T\in A_e\}.
 \tag{2}
\]

Then
\[
\begin{aligned}
 \sum_{R\ne T}m(R,T)
 &=\sum_{e\in\mathcal C}|A_e|(|A_e|-1)\\
 &\ge
 L K^2\Lambda^{-2}(1-o(1)).
\end{aligned}
\]
Thus
\[
 \boxed{
 \sum_{R\ne T}m(R,T)
 \ge L K^{2-o(1)}.
 }
 \tag{3}
\]

## 2. Remove the finite q-column resonances

Call \((R,T)\) resonant if
\[
 C(T)-C(R)\in\{0,\pm u_q\}.
\]
For each \(R\) and each of these three prescribed q-column displacements,
there is at most one \(T\) in the synchronized strip.  Hence there are only
\[
 O(K)
 \tag{4}
\]
resonant ordered base pairs.

Their total center incidence is at most
\[
 O(LK)
 =o(LK^{2-o(1)}).
\]
So (3) remains true, with the same exponent, after restricting to
nonresonant pairs.

## 3. Resultant-exceptional target pairs

For one nonresonant ordered pair \((R,T)\), freeze the finite one-port role
choices.  Let
\[
 d_1,d_2
\]
be the two target chords from \(R,R+d_*\), and
\[
 d_3,d_4
\]
the two target chords from \(T,T+d_*\).

Use the two source-chord equality polynomials
\[
 F_{\rm add}(x,y;\mathbf d,\kappa),
 \qquad
 F_{\rm mult}(x,y;\mathbf d,\kappa)
\]
from the cross-base resultant theorem, where
\[
 \mathbf d=(d_1,d_2,d_3,d_4).
\]

Let
\[
 \mathcal R_0(\mathbf d,\kappa),\ldots,
 \mathcal R_J(\mathbf d,\kappa)
 \tag{5}
\]
be the fixed finite coefficient list of
\[
 \operatorname{Res}_y(F_{\rm add},F_{\rm mult}).
\]

Call the ordered base pair **q-exceptional** if
\[
 \boxed{
 \mathcal R_j(\mathbf d,\kappa)\equiv0\pmod q
 \quad\text{for every }j.
 }
 \tag{6}
\]

Finite role choices only multiply all counts by an absolute constant, so we
work inside one role class below.

## 4. A nonexceptional pair supports only subpower many centers

Suppose \((R,T)\) is not q-exceptional.

Then the two source-chord curves have no common positive-dimensional
component over \(\overline{\mathbf F_q}\).  Bézout gives only
\[
 O_P(1)
\]
source-chord residue solutions on the live denominator charts.

The synchronized source is q-root-injective.  Once one actual source chord
of a center is fixed, the remaining companion pair at the fixed exact
nonzero level is a binary cubic-difference fibre and has
\[
 M^{o(1)}
\]
possibilities.

The finite role refinements and denominator exceptional charts have the
same subpower/paid cost.

Therefore
\[
 \boxed{
 m(R,T)\le M^{o(1)}
 }
 \tag{7}
\]
for every nonexceptional nonresonant ordered pair.

This bound is uniform in the derivative values \(b_e\); those values were
eliminated before the resultant was formed.

## 5. Density lower for the exceptional graph

Let
\[
 E_q
 =
 \#\{(R,T):
      R\ne T,\ 
      (R,T)\text{ nonresonant and q-exceptional}\}.
 \tag{8}
\]

Split (3) into exceptional and nonexceptional pairs.  Trivially
\[
 m(R,T)\le L
\]
on the exceptional set, while (7) applies off it.  Hence
\[
 L K^2\Lambda^{-2}(1-o(1))
 \le
 L E_q
 +
 M^{o(1)}K^2
 +
 O(LK).
 \tag{9}
\]

Thus
\[
 \boxed{
 E_q
 \ge
 K^2\Lambda^{-2}
 -
 K^2\frac{M^{o(1)}}{L}
 -
 O(K).
 }
 \tag{10}
\]

In particular, on a genuine polynomial high-center branch
\[
 L\ge K^\eta
 \tag{11}
\]
for fixed \(\eta>0\), after choosing all subpower losses smaller than
\(\eta/10\),
\[
 \boxed{
 E_q=K^{2-o(1)}.
 }
 \tag{12}
\]

So almost the maximal exponent of ordered base pairs lies on the same
bounded-degree target-side modular exceptional relation.

## 6. Exact-zero and nonzero integer labels on a dense graph

For every q-exceptional pair, all coefficients in (5) are divisible by
\(q\).

For one pair there are two possibilities.

### Exact target carrier

All coefficients are zero as integers:
\[
 \mathcal R_j(\mathbf d,\kappa)=0
 \quad(0\le j\le J).
 \tag{13}
\]
This is a characteristic-zero bounded-degree relation on the four target
chords.

### Nonzero target label

At least one coefficient is a nonzero polynomial-height integer, but
\[
 q\mid\mathcal R_j(\mathbf d,\kappa).
 \tag{14}
\]

Equation (12) says that a high-center branch cannot hide (14) on a tiny
selected set: after removing any exact-carrier pairs, the same native q
divides a nonzero bounded-degree target label on a \(K^{2-o(1)}\) pair
graph.

This is the correct object for a divisor-graph or polynomial-relation
incidence upper.

## 7. Relation to the q-bank source

The original transverse supplier is genuinely pointwise on almost every
typical root-scale pair \((p,q)\):
\[
 Z_{\rm live}(p,q)\ge n^{3+\delta-o(1)}.
\]
The q-bank is prescribed before the physical masks and contains
\(n^{1-o(1)}\) primes.

Therefore the nonzero labels (14) are legal prime-divisor marks for any
future bank-average estimate.  However this note does **not** claim a
global saving merely from the fact that one polynomial-height integer has
only \(O_P(1)\) root-scale prime divisors: the native q already divides the
literal strip level \(h\), so the normalization/attachment comparison must
be made on the actual dense target-pair graph.

The new gain is the density statement (12), not a double counting of the
existing q mark.

## 8. Strongest successor

The generalized high-center P0 is now reduced further:

> classify or bound a \(K^{2-o(1)}\)-edge graph on one root-private
> synchronized book for which every edge satisfies the bounded-degree
> target subresultant conditions (6).

There are two legal exits.

1. **Characteristic-zero lift.**  
   Show a power-dense part has all \(\mathcal R_j=0\) exactly; then apply the
   private-divisor boundary test and the existing exact-carrier ledger.

2. **Modular dense-graph saving.**  
   Prove that the nonzero q-divisibility branch of (6) has
   \(o(K^2)\) edges unless it lies on one of the exact carriers.

The problem is no longer a sparse selected-prime menu or a single modular
critical curve.  It is a near-complete bounded-degree relation graph on the
actual synchronized physical book.
