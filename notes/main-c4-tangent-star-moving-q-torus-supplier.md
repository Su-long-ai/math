# Fixed tangent-label star blocks admit an independent moving-scale \(q\)-torus supplier

**Branch:** \`research/c4-three-switch-star-kernel-20261204\`  
**Date:** 2026-12-04  
**Status:** PROVED transverse-prime supplier directly on the three-switch
star state space.  Unlike the existing long parallel-ladder theorem, this
does not require an A2/B09 full-label word.  A polynomial-size block with one
fixed bank-first tangent-label triple already contains a dense ordered pair
set carrying an independent prime
\[
q\mid(h'-h)
\]
and a nondegenerate \(q\)-torus relation at all three star positions.

This is additional provenance on the surviving scalar-principal /
label-centered branch.  It does not by itself identify the \(q\)-torus phase
with the native \(p_0\)-tangent/Ceva phase.

---

## 1. Fixed tangent-label star block

Work on the bank-first short-\(C_4\) carrier at

\[
p_0\asymp n,
\]

with all physical roots in the globally \(p_0\)-root/score-injective set
\(A_{p_0}\).

Fix

- two nonzero score offsets \(r,s\), with
  \[
  r,\ s,\ s-r\ne0;
  \]
- one ordered distinct projective tangent-label triple
  \[
  \ell=(\tau_0,\tau_1,\tau_2)
  \in
  \mathbf P^1(\mathbf F_{p_0})^3.
  \]

A star state

\[
\sigma
\]

in this block has three actual ordered chords

\[
e_0,e_1,e_2
\]

with exact scores

\[
d_0(\sigma)=h(\sigma),
\]

\[
d_1(\sigma)=h(\sigma)+r,
\]

\[
d_2(\sigma)=h(\sigma)+s,
\tag{1}
\]

and projective tangent labels \(\tau_0,\tau_1,\tau_2\), respectively.

Let

\[
\mathscr S_\ell
\]

be any retained physical subfamily of size

\[
K=|\mathscr S_\ell|.
\]

The bank-first endpoint/tangent receiver gives

\[
K\le M^{o(1)}n,
\tag{2}
\]

because one endpoint of one role determines its chord and then the other
two exact score/label chords have bounded fibres.

Assume

\[
\boxed{
K\ge n^\kappa
}
\tag{3}
\]

for one fixed \(\kappa>0\).

---

## 2. Equal exact base scores have only subpower multiplicity

Fix one exact integer base score \(h\).

Then all three exact chord scores in (1) are fixed, and all three tangent
labels are fixed.

For a fixed nonzero cubic score and fixed projective tangent label, the
actual ordered chord fibre is \(M^{o(1)}\).

Therefore

\[
\boxed{
\#\{\sigma\in\mathscr S_\ell:h(\sigma)=h\}
\le
M^{o(1)}.
}
\tag{4}
\]

Consequently the number of ordered equal-base pairs is

\[
\boxed{
\#\{(\sigma,\sigma'):h(\sigma)=h(\sigma')\}
\le
K M^{o(1)}.
}
\tag{5}
\]

---

## 3. Moving transverse prime bank

Fix

\[
0<\eta<\kappa/4
\]

and put

\[
\boxed{
Q=K n^{-\eta}.
}
\tag{6}
\]

Then

\[
Q\ge n^{3\kappa/4},
\]

so \(Q\) is a fixed-power prime scale.

Choose a prescribed positive-density prime bank

\[
\mathcal Q
\subset[Q,2Q]
\]

avoiding

- the native prime \(p_0\);
- the boundedly many coefficient-bad primes;
- the prime divisors of
  \[
  r\,s\,(s-r).
  \]

Since the three displayed integers have polynomial height, only
\(M^{o(1)}\) primes in this bank are removed.

Thus

\[
\#\mathcal Q
=
Q^{1-o(1)}.
\tag{7}
\]

---

## 4. Cauchy on the exact base score

For one \(q\in\mathcal Q\), partition the star states by

\[
h(\sigma)\bmod q.
\]

If the residue occupancies are \(m_a(q)\), then

\[
\sum_a m_a(q)=K
\]

and

\[
\sum_a m_a(q)^2
\ge
{K^2\over q}.
\tag{8}
\]

The left side counts ordered pairs with

\[
q\mid\delta,
\qquad
\delta=h(\sigma')-h(\sigma).
\]

Subtract the exact-equal pairs (5):

\[
\#\{
(\sigma,\sigma'):
\delta\ne0,\ q\mid\delta
\}
\ge
{K^2\over q}
-
K M^{o(1)}.
\tag{9}
\]

By (6),

\[
{K^2\over q}
\asymp
K n^\eta,
\]

so the first term dominates by a fixed power:

\[
\boxed{
\#\{
(\sigma,\sigma'):
\delta\ne0,\ q\mid\delta
\}
\ge
M^{-o(1)}{K^2\over Q}
}
\tag{10}
\]

uniformly over the retained bank.

Summing over \(q\),

\[
\boxed{
\sum_{q\in\mathcal Q}
\#\{
(\sigma,\sigma'):
\delta\ne0,\ q\mid\delta
\}
\ge
K^{2-o(1)}.
}
\tag{11}
\]

A fixed nonzero polynomial-height integer \(\delta\) has only \(M^{o(1)}\)
prime divisors in the fixed-power interval \([Q,2Q]\).

Therefore (11) already gives

\[
K^{2-o(1)}
\]

distinct ordered star pairs with at least one genuine transverse mark
\(q\mid\delta\).

---

## 5. Remove \(q\)-score-degenerate star states without a root-energy theorem

For a prime \(q\in\mathcal Q\), let

\[
B_q
=
\#\{
\sigma\in\mathscr S_\ell:
q\mid d_j(\sigma)
\text{ for some }j=0,1,2
\}.
\tag{12}
\]

Each one star state has only three nonzero polynomial-height scores.
Each such score has only \(M^{o(1)}\) prime divisors in the moving bank.

Hence

\[
\boxed{
\sum_{q\in\mathcal Q}B_q
\le
K M^{o(1)}.
}
\tag{13}
\]

This is enough; no pointwise root-residue energy at scale \(Q\) is needed.

Fix a small constant

\[
0<\theta<1/4
\]

and call \(q\) **regular** when

\[
\boxed{
B_q
\le
K Q^{-1/2-\theta}.
}
\tag{14}
\]

By (13), the number of nonregular primes is at most

\[
M^{o(1)}Q^{1/2+\theta}.
\tag{15}
\]

Since

\[
1/2+\theta<1,
\]

this is a fixed-power smaller subset of the bank (7).

So the regular primes still satisfy

\[
\sum_{\substack{q\in\mathcal Q\\q\text{ regular}}}{1\over q}
=
Q^{-o(1)}.
\tag{16}
\]

Thus the marked-pair lower (11) survives on regular primes.

---

## 6. Degenerate marked pairs are fixed-power negligible

Suppose

\[
q\mid\delta.
\]

Then for every star position \(j\),

\[
d'_j-d_j=\delta,
\]

so

\[
d'_j\equiv d_j\pmod q.
\tag{17}
\]

Hence if one member of the pair has a \(q\)-divisible score at one position,
the other does too.

For one regular \(q\), the number of contaminated marked pairs is therefore
at most

\[
B_q^2
\le
K^2 Q^{-1-2\theta}.
\tag{18}
\]

Summing over the \(Q^{1-o(1)}\) regular primes,

\[
\boxed{
\sum_{q\text{ regular}}
\#\{\text{degenerate marked pairs at }q\}
\le
K^2 Q^{-2\theta+o(1)}.
}
\tag{19}
\]

This is a fixed-power fraction of the \(K^{2-o(1)}\) marked attachments
from (11).

Therefore we retain

\[
\boxed{
K^{2-o(1)}
}
\tag{20}
\]

ordered star pairs with an independent prime \(q\asymp Q\) such that

\[
\boxed{
q\mid\delta,
\qquad
q\nmid d_jd'_j
\quad(j=0,1,2).
}
\tag{21}
\]

By construction,

\[
q\nmid r\,s\,(s-r).
\tag{22}
\]

---

## 7. Three genuine \(q\)-torus relations

For one physical chord \(e=(x,y)\), write

\[
j(e)=x-y,
\]

\[
Q_\kappa(e)=x^2+xy+y^2+\kappa.
\]

Then exactly

\[
d(e)
=
P(x)-P(y)
=
j(e)Q_\kappa(e).
\tag{23}
\]

For a marked star pair, (17) and (21) give

\[
j'_jQ'_j
\equiv
j_jQ_j
\ne0
\pmod q.
\]

Therefore

\[
\boxed{
\lambda_j
:=
{j'_j\over j_j}
=
{Q_j\over Q'_j}
\in\mathbf F_q^\times,
}
\tag{24}
\]

or equivalently

\[
\boxed{
{j'_j\over j_j}
{Q'_j\over Q_j}
=
1
\pmod q,
\qquad
j=0,1,2.
}
\tag{25}
\]

The same \(q\) acts on all three positions because it divides the single
common base displacement \(\delta\).

Thus every retained marked pair carries a three-position torus word

\[
\boxed{
(\lambda_0,\lambda_1,\lambda_2)
\in(\mathbf F_q^\times)^3.
}
\tag{26}
\]

This is independent provenance from the native tangent labels at \(p_0\).

---

## 8. Constant and varying torus sectors

The marked pairs split into two exact sectors.

### Constant torus

\[
\boxed{
\lambda_0=\lambda_1=\lambda_2.
}
\tag{27}
\]

Then the three physical chords are vertically related modulo \(q\) by one
common natural-factor dilation

\[
(j,Q)\mapsto(\lambda j,\lambda^{-1}Q).
\]

### Varying torus

For some adjacent pair of star positions,

\[
\lambda_{j+1}\ne\lambda_j.
\]

Then

\[
\boxed{
\omega_j
=
{\lambda_{j+1}\over\lambda_j}
\ne1
}
\tag{28}
\]

is a genuine nontrivial \(q\)-multiplicative transition coordinate.

No B09 holonomy is asserted at \(q\).

---

## 9. Same physical pair carries two independent-prime structures

Every marked star pair now has simultaneously:

### Native bank-first relation at \(p_0\)

For every position \(j\),

\[
\tau(e'_j)=\tau(e_j)
\in\mathbf P^1(\mathbf F_{p_0}),
\tag{29}
\]

with globally \(p_0\)-root/score-injective physical endpoints.

### Transverse score-torus relation at \(q\)

Equations (24)--(25), with

\[
q\asymp K n^{-\eta}.
\]

The primes are distinct by construction.

Thus a polynomial-size fixed tangent-label star block cannot remain a
pure one-prime object: on a dense ordered pair set it automatically carries
a second arithmetic comparison.

This conclusion is obtained directly on the short-\(C_4\) star states,
without importing the long-necklace full-label extraction.

---

## 10. Updated scalar-principal frontier

The bank-first tangent/CDW operator bridge proves that any unclosed
scalar-principal × label-centered component must be broad in the
characteristic-zero six-root defect \(H\).

The present theorem adds a different dichotomy.

If an exponent-relevant fixed tangent-label block has polynomial size

\[
K\ge n^\kappa,
\]

then a dense pair subset has an independent moving-scale \(q\)-torus word.

Therefore a surviving principal block must now support simultaneously

1. root-scale breadth in the CDW defect \(H\);
2. the native \(p_0\)-tangent/Ceva label;
3. a dense pair set with a second-prime torus word
   \[
   (\lambda_0,\lambda_1,\lambda_2).
   \]

The next arithmetic target is the two-prime classification:

> bound or classify a fixed tangent-label block which is broad in \(H\)
> and whose dense pair set carries either a constant \(q\)-torus dilation
> or a nontrivial varying ratio \(\omega_j\).

This is now a strictly smaller residual than the original rank-one
principal cross term.

**Main scalar eighth remains OPEN.**
