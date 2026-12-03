# C01 checkpoint — B_h return subtheta has diagonal weighted 2h-th moment

**Status: PROVED arbitrary fixed even-moment strengthening of the higher-return theta. Scalar eighth remains OPEN.**

C01 checkpoint \`4cbc4c8\` proves that for every fixed integer
\[
h\ge2
\]
the C08 fixed-order common-boundary theta contains a physical subtheta
\[
\mathcal S_h=\{F_i\}_{i\in I}
\]
of size
\[
\boxed{
|I|
\ge
n^{\gamma/[16(2h-1)]-o(1)}
}
\tag{1}
\]
such that the order-\(m\) coefficients
\[
a_i=c_m(F_i)
\]
form a \(B_h\)-set:
\[
a_{i_1}+\cdots+a_{i_h}
=
a_{j_1}+\cdots+a_{j_h}
\]
forces equality of the two multisets of indices.

For arbitrary complex physical arm coefficients
\[
w_i,
\]
put
\[
A(\xi)
=
\sum_{i\in I}w_i e_p(\xi a_i).
\]

Then
\[
\boxed{
\frac1p
\sum_{\xi\in\mathbf F_p}
|A(\xi)|^{2h}
\le
h!
\left(
\sum_i|w_i|^2
\right)^h.
}
\tag{2}
\]

Thus every fixed even trace in the genuine physical higher-return coordinate
is already at diagonal/Wick scale on a polynomial-size subtheta.

For \(h=2\), (2) recovers the sharp fourth-moment bound in C01 checkpoint
\`48fd18b\`.

---

## 1. Character expansion

By additive character orthogonality,
\[
\frac1p\sum_\xi|A(\xi)|^{2h}
=
\sum_{\substack{
i_1,\ldots,i_h\\
j_1,\ldots,j_h\\
a_{i_1}+\cdots+a_{i_h}
=
a_{j_1}+\cdots+a_{j_h}
}}
\left(
\prod_{\nu=1}^h w_{i_\nu}
\right)
\overline{
\left(
\prod_{\nu=1}^h w_{j_\nu}
\right)
}.
\tag{3}
\]

The \(B_h\) property says every surviving pair of ordered \(h\)-tuples has
the same underlying multiset.

Fix one ordered tuple
\[
I=(i_1,\ldots,i_h).
\]

The number of ordered tuples \(J\) with the same multiset is at most
\[
h!.
\]

Moreover
\[
\left|
\prod_{\nu=1}^h w_{i_\nu}
\overline{\prod_{\nu=1}^h w_{j_\nu}}
\right|
=
\prod_{\nu=1}^h|w_{i_\nu}|^2
\]
for every such permutation \(J\).

Therefore
\[
\frac1p\sum_\xi|A(\xi)|^{2h}
\le
h!
\sum_{i_1,\ldots,i_h}
\prod_{\nu=1}^h|w_{i_\nu}|^2.
\tag{4}
\]

The last sum factorizes:
\[
\sum_{i_1,\ldots,i_h}
\prod_{\nu=1}^h|w_{i_\nu}|^2
=
\left(\sum_i|w_i|^2\right)^h.
\]

This proves (2).

---

## 2. Exact physical return interpretation

All arms in \(\mathcal S_h\) have one common lower Laurent prefix below
order \(m\).

Hence, in the filtered tangent-to-identity quotient,
\[
c_m(F_i^{-1}F_j)=a_j-a_i,
\]
and more generally the order-\(m\) coefficient of a balanced alternating
word is the signed sum of the corresponding \(a_i\)'s.

Checkpoint \`4cbc4c8\` already shows that every reduced balanced word of
length at most \(2h\) has nonzero order-\(m\) coefficient.

Equation (2) is the weighted trace version of exactly the same fact:
the only zero-frequency \(2h\)-tuples are the trivial multiset pairings.

Thus no nontrivial bounded-length exact-return identity contributes to the
order-\(m\) trace on \(\mathcal S_h\).

---

## 3. Reciprocal-row weights are allowed without regularization

The estimate is valid for arbitrary complex \(w_i\).

Therefore \(w_i\) may contain the actual path amplitude inherited from:

- original \(1/N_g\) row weights;
- exact-level and lift coefficients;
- deterministic B03/C02 path-code restrictions;
- finite orientation signs;
- Hilbert-valued scalar coefficients after all already-orthogonal labels
  have been fixed.

No dyadic equal-weight reduction is needed for (2).

This matters because the rooted-fan branch still has a genuine unweighted
versus reciprocal-row mismatch; the common-boundary \(B_h\) branch does not.

---

## 4. Fixed-length trace consequence

Suppose a later path/return argument produces a fixed trace length
\[
2h_0.
\]

Apply checkpoint \`4cbc4c8\` with
\[
h=h_0.
\]

The retained physical theta still has polynomial size
\[
n^{\gamma/[16(2h_0-1)]-o(1)}.
\]

On this subtheta, the entire order-\(m\) \(2h_0\)-th moment is bounded by
\[
h_0!
\left(\sum_i|w_i|^2\right)^{h_0}.
\]

Therefore a Janzer/trace endgame at any **fixed** cycle length cannot lose a
polynomial factor through repeated higher-return relations once the physical
\(c_m\) coordinate is retained.

The only possible remaining loss is operator order: whether the scalar/path
trace forgets \(c_m\) before this moment can be applied.

---

## 5. Relation to the clean-supercycle branch

C08 checkpoint 36 chooses one fixed
\[
k>2/\gamma
\]
and extracts a clean physical cycle of bounded length \(6k\).

The present theorem does not automatically transfer the common-boundary
theta coefficients to that distinct supercycle carrier.

It does show the exact analytic target if a fixed-order return coordinate
is transported there:

> once the \(6k\)-cycle blocks are placed in one common filtered return
> chart and their active coefficient is a \(B_h\) coordinate for the
> relevant fixed \(h=O(k)\), the complete fixed-length trace is diagonal
> scale by (2).

So no new generic high-moment theorem would be needed after such a
transport.

---

## 6. Updated branch-B frontier

The common-boundary fixed-order branch now has, simultaneously:

1. polynomial arm count;
2. no nontrivial exact return identity of any prescribed fixed length;
3. diagonal weighted return-colour energy;
4. diagonal weighted \(2h\)-th additive moments for every prescribed fixed
   \(h\).

Thus the remaining branch-B problem is **purely an operator/intertwining
problem**:

\[
\boxed{
\text{retain the already-physical }c_m
\text{ coordinate before the scalar/path trace loses it.}
}
\]

Further fixed-colour fibre counting, additive-energy estimates, or higher
moments on this theta are no longer the bottleneck.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
