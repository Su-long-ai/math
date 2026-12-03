# C08 checkpoint 38 — a germ-rainbow theta contains a broad fixed-order first-return fan

**Status: PROVED higher-return extraction on checkpoint 35 branch B. Scalar eighth remains OPEN.**

Checkpoint 35 branch B gives a common-boundary theta with
\[
L=n^{\gamma-o(1)}
\tag{1}
\]
native alternating-level three-edge arms, pairwise disjoint in all physical
roots outside the two common boundary roots.

Checkpoint 34 gives a locally subpower six-jet colour at the fixed source
root. Therefore the theta can be thinned, with only subpower loss, so that
the full truncated Laurent jets through order \(17\) are pairwise distinct.

A finite prefix-tree argument then gives a much sharper normal form:

> for some fixed order
> \[
> 2\le m\le17,
> \]
> there is a subtheta of
> \[
> n^{\gamma/16-o(1)}
> \]
> arms whose Laurent coefficients below order \(m\) are all identical,
> while their order-\(m\) coefficients are pairwise distinct.

Consequently, after choosing one anchor arm, the relative exact returns from
the anchor to the other arms all have the same first nonzero Laurent order
\(m\), and their first nonzero coefficients are pairwise distinct.

Thus branch B forces a polynomial fan of genuinely different higher return
values at one fixed return order.  It cannot hide its exact-germ diversity
only in arbitrarily high or arm-dependent orders.

---

## 1. Full truncated jet is still a locally bounded path colour

Write the exact normalized composite germ of one three-edge arm as
\[
F(W)
=
W+\sum_{j\ge2}c_j(F)W^{-j}.
\tag{2}
\]

Let
\[
J_{17}(F)
=
(c_2(F),c_3(F),\ldots,c_{17}(F)).
\tag{3}
\]

Checkpoint 34 proves that, on the retained alternating-level decoder chart,
fixing the source graph root and the six selected coefficients
\[
(c_2,c_5,c_8,c_{11},c_{14},c_{17})
\tag{4}
\]
leaves only \(M^{o(1)}\) physical paths.

Fixing the full vector \(J_{17}\) in particular fixes (4).  Therefore
\[
\boxed{
\text{source graph root + }J_{17}
\Longrightarrow
M^{o(1)}
\text{ physical arms}.
}
\tag{5}
\]

All arms in the common-boundary theta have the same source root.  Hence the
\(L\) arms realize at least
\[
L\,M^{-o(1)}
=
n^{\gamma-o(1)}
\tag{6}
\]
different \(J_{17}\)-values.

Thin once more and retain one arm for each \(J_{17}\)-value.  We still have
\[
L_0=n^{\gamma-o(1)}
\tag{7}
\]
arms with pairwise distinct full truncated jets.

---

## 2. Prefix-tree lemma

Consider any set \(S\) of \(L_0\) distinct vectors
\[
(c_2,\ldots,c_{17}).
\]

Build the rooted prefix tree in the coefficient order
\[
c_2,c_3,\ldots,c_{17}.
\]

There are \(16\) levels.

For a node \(v\), let \(b(v)\) be the number of different next-coordinate
values among the vectors below \(v\).

If every node at every level had
\[
b(v)<L_0^{1/16},
\]
the total number of leaves would be strictly less than
\[
(L_0^{1/16})^{16}=L_0,
\]
contradiction.

Therefore there is a prefix node at some level \(m-1\), with
\[
2\le m\le17,
\]
having at least
\[
L_0^{1/16}
=
n^{\gamma/16-o(1)}
\tag{8}
\]
distinct children at coordinate \(c_m\).

Choose one arm under each child.

The resulting subtheta
\[
\Theta_m
\]
has size
\[
\boxed{
|\Theta_m|
\ge
n^{\gamma/16-o(1)}.
}
\tag{9}
\]

Every arm in \(\Theta_m\) has exactly the same coefficients
\[
c_2,\ldots,c_{m-1},
\tag{10}
\]
and the values
\[
c_m
\tag{11}
\]
are pairwise distinct.

---

## 3. Formal-group first-difference lemma

Let
\[
F(W)=W+\sum_{j\ge2}a_jW^{-j},
\qquad
G(W)=W+\sum_{j\ge2}b_jW^{-j},
\]
and suppose
\[
a_j=b_j
\qquad(2\le j<m).
\tag{12}
\]

Then
\[
\boxed{
G^{-1}\circ F(W)
=
W+(a_m-b_m)W^{-m}
+O(W^{-m-1}).
}
\tag{13}
\]

Indeed, the filtration by first nonzero Laurent order is central to first
order: if
\[
F=G+\delta W^{-m}+O(W^{-m-1}),
\]
then composing on the left by
\[
G^{-1}(W)=W+O(W^{-2})
\]
changes the \(W^{-m}\) term only at strictly lower powers of \(W\).
Thus its coefficient remains \(\delta=a_m-b_m\).

Equation (13) is purely formal and does not require any additional
arithmetic hypothesis.

---

## 4. Broad anchored higher-return fan

Choose one anchor arm
\[
F_0\in\Theta_m.
\]

For every other arm
\[
F\in\Theta_m,
\]
the relative exact return
\[
R_F=F_0^{-1}\circ F
\]
has
\[
c_j(R_F)=0
\qquad(2\le j<m),
\]
and
\[
\boxed{
c_m(R_F)
=
c_m(F)-c_m(F_0)\ne0.
}
\tag{14}
\]

Because the \(c_m(F)\) values are pairwise distinct, the nonzero values
\[
c_m(R_F)
\]
are also pairwise distinct.

Therefore one common-boundary theta contains
\[
\boxed{
n^{\gamma/16-o(1)}
}
\tag{15}
\]
anchored relative returns with:

- one fixed first nonzero Laurent order \(m\le17\);
- pairwise distinct nonzero first-return coefficients;
- pairwise internal physical-root privacy inherited from checkpoint 35.

This is a polynomially broad **single higher-return coordinate**, not merely
broad exact-germ support.

---

## 5. Updated arithmetic successor

The branch-B residual is now sharply one-dimensional.

For one fixed
\[
m\in\{2,\ldots,17\},
\]
one common physical boundary pair supports polynomially many root-private
arms whose anchored relative return has pairwise distinct nonzero
coefficient
\[
\Delta_m=c_m(F)-c_m(F_0).
\]

The next useful theorem can therefore target one fixed return order:

1. prove a fixed-\(\Delta_m\) physical fibre / divisor bound strong enough to
   charge the theta;
2. prove that the \(\Delta_m\)-values lie in an arithmetic progression,
   norm class, or resultant family already paid by the current hard-level
   budgets;
3. or insert this one actual higher-return coordinate into a signed/trace
   estimate before positivity.

No further full-germ algebra is required to expose polynomial variation on
branch B.
