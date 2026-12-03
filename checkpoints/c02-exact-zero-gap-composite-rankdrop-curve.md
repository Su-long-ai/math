# C02 checkpoint — exact one-parameter full-rank-drop curve collapses to the universal zero-gap cubic translation

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED an exact all-orders common-unit-germ merging curve inside the genuine full-jet rank-drop locus. Scalar eighth remains OPEN.

The preceding checkpoint refuted the proposed shared-base
\[
J_{11}=J_{14}=J_{17}=0
\]
codimension-three test and redirected the exact-jet problem to the full
Jacobian
\[
D(c_2,c_5,c_8,c_{11},c_{14},c_{17}).
\]

Finite-field regression of the true full-rank-drop points revealed a
one-parameter family with a very simple shape relation.

It is not merely a low-order Jacobian accident.

For every live parameter
\[
\alpha\ne0,1,
\]
put
\[
\boxed{
(\alpha_1,L_1)=(\alpha,1-\alpha),
\qquad
(\alpha_2,L_2)=(\alpha^{-1},0).
}
\tag{1}
\]

Equivalently, with
\[
B_i=\alpha_i-1,
\]
\[
\boxed{
B_1=B,\quad L_1=-B,
\qquad
B_2=-\frac{B}{B+1},\quad L_2=0.
}
\tag{2}
\]

Then the canonical unit-unit composite germ is **independent of \(B\) to
all orders**.

More precisely, for the depressed cubic coordinate
\[
P_D(W)=W^3+3DW
\]
and fixed nonzero exact edge parameter
\[
K=9a^2t,
\]
the two-edge canonical unit composite \(F\) satisfies
\[
\boxed{
P_D(F(W))=P_D(W)-3K.
}
\tag{3}
\]

Thus the entire one-parameter family (1) has the same exact unit composite.

Equation (3) is precisely the formal unit branch of the non-live
zero-companion-gap shape
\[
\alpha_{\rm eff}=0,
\qquad
B_{\rm eff}=-1.
\]

So the true rank-drop curve has a clean geometric meaning:

> two individually live B04 edges can factor one fixed boundary/zero-gap
> cubic-translation germ in a one-parameter family.

This is exactly the kind of global common-branch merging which the
full-correspondence factorization theorem allows but the selected unit-germ
colour does not eliminate.

---

## 1. One-edge unit equation

For one B04 edge write
\[
B=\alpha-1,
\]
\[
A_1=(L+\alpha)^2-L^2-1,
\]
\[
A_2=(L+\alpha)^3-L^3-1.
\]

The canonical unit branch
\[
U=W+\Delta
\]
satisfies
\[
\boxed{
A_2\Delta^3
+3A_1W\Delta^2
+3B(W^2+D)\Delta
=
3K.
}
\tag{4}
\]

Work on the live chart
\[
B\ne0,\qquad B+1=\alpha\ne0.
\]

---

## 2. First shape \((\alpha,1-\alpha)\)

Put
\[
L_1=1-\alpha=-B.
\]

Then
\[
L_1+\alpha=1,
\]
so
\[
\boxed{
A_{1,1}=-B^2,
\qquad
A_{2,1}=B^3.
}
\tag{5}
\]

Let the first unit branch be
\[
U=W+\Delta.
\]

Its equation becomes
\[
\boxed{
B^3\Delta^3
-3B^2W\Delta^2
+3B(W^2+D)\Delta
=
3K.
}
\tag{6}
\]

Set
\[
s=B\Delta.
\]
Then (6) is
\[
s^3-3Ws^2+3(W^2+D)s=3K.
\tag{7}
\]

But
\[
P_D(W)-P_D(W-s)
=
s^3-3Ws^2+3(W^2+D)s.
\]

Hence
\[
\boxed{
P_D(W)-P_D(W-B\Delta)=3K.
}
\tag{8}
\]

---

## 3. Second reciprocal shape

Now take
\[
\alpha_2=\alpha^{-1},
\qquad
L_2=0.
\]

Then
\[
B_2
=
\alpha^{-1}-1
=
-\frac{B}{B+1}.
\tag{9}
\]

Its shape coefficients are
\[
\boxed{
A_{1,2}
=
-\frac{B(B+2)}{(B+1)^2},
}
\tag{10}
\]
\[
\boxed{
A_{2,2}
=
-\frac{B(B^2+3B+3)}{(B+1)^3}.
}
\tag{11}
\]

Let the second edge start at
\[
U=W+\Delta.
\]

Claim that its canonical unit increment is
\[
\boxed{
\Delta_2=-(B+1)\Delta=-\alpha\Delta.
}
\tag{12}
\]

Substitute (9)--(12) into the second-edge unit equation
\[
A_{2,2}\Delta_2^3
+3A_{1,2}U\Delta_2^2
+3B_2(U^2+D)\Delta_2
-3K.
\]

Exact simplification gives
\[
\boxed{
B^3\Delta^3
-3B^2W\Delta^2
+3B(W^2+D)\Delta
-3K,
}
\tag{13}
\]
which is **identically the first-edge equation** (6).

Therefore every solution \(\Delta\) of the first equation produces a
solution (12) of the second equation.

For the canonical unit branches this is the correct solution: the first
branch has leading term
\[
\Delta
=
\frac KBW^{-2}+O(W^{-4}),
\]
while the second edge has
\[
\frac{K}{B_2}U^{-2}
=
-\frac{(B+1)K}{B}W^{-2}+O(W^{-4}),
\]
exactly the leading term of (12).

Uniqueness of the formal unit branch at infinity therefore proves (12) to
all orders.

---

## 4. Exact composite

The two-edge output is
\[
F(W)
=
U+\Delta_2
=
W+\Delta-(B+1)\Delta.
\]

Thus
\[
\boxed{
F(W)=W-B\Delta.
}
\tag{14}
\]

Insert (14) into (8):
\[
\boxed{
P_D(F(W))=P_D(W)-3K.
}
\tag{15}
\]

No \(B\) remains.

This proves the all-orders independence.

---

## 5. Identification with the zero-gap boundary germ

Formally put
\[
B_{\rm eff}=-1,
\qquad
\alpha_{\rm eff}=0.
\]

For \(\alpha=0\),
\[
A_1=-1,\qquad A_2=-1
\]
independently of \(L\).

The effective edge equation is
\[
-\Delta_{\rm eff}^3
-3W\Delta_{\rm eff}^2
-3(W^2+D)\Delta_{\rm eff}
=
3K.
\]

Equivalently,
\[
P_D(W+\Delta_{\rm eff})-P_D(W)=-3K.
\]

This is exactly (15).

Therefore
\[
\boxed{
F
=
F_{\alpha_{\rm eff}=0},
}
\tag{16}
\]
the universal zero-companion-gap boundary germ.

The effective shape is non-live, but both factors in (1) are live whenever
\[
\alpha\ne0,1.
\]

---

## 6. Consequence for the full exact-jet Jacobian

Every Laurent coefficient
\[
c_m(F)
\]
is constant along the one-parameter family (1).

Hence the tangent vector to this family lies in the kernel of the Jacobian
of **every finite jet map** and indeed of the full exact unit-germ map.

Therefore
\[
\boxed{
\operatorname{rank}
D(c_2,c_5,c_8,c_{11},c_{14},c_{17})
\le3
}
\tag{17}
\]
on this curve.

This gives a genuine codimension-three component of the full rank-drop
locus.

For example at \(K=1,D=0\) the common coefficients begin
\[
c_2=-1,
\qquad
c_5=-1,
\qquad
c_8=-\frac53,
\]
\[
c_{11}=-\frac{10}{3},
\qquad
c_{14}=-\frac{22}{3},
\qquad
c_{17}=-\frac{154}{9},
\]
independently of \(\alpha\).

For arbitrary \(D\) the values change with \(D\), but remain independent of
\(\alpha\).

---

## 7. Relation to existing shortest-theta factorization results

C01 proves:

- one prescribed **full exact correspondence** has only \(O(1)\) ordered
  live shape factorizations;
- a fixed canonical unit composite germ has subpower forward/reverse degree
  only after one leaf/edge is rooted.

The family (1) explains why the second statement is the correct quantifier.

Globally, one selected unit germ can have a one-parameter family of live
two-edge factorizations even though the full correspondences are different.

Fixing the first factor fixes \(B\), hence fixes the second factor
uniquely by (2).  So the rooted forward/reverse degree remains one, fully
consistent with the C03 Schur theorem.

Thus (1) is a concrete model for the **selected-branch merging** which
remains after full-correspondence rainbow extraction.

---

## 8. Updated exact-jet frontier

The previous shared-base codimension-two locus was a coordinate artefact:
higher non-shared rows restore full rank there.

The curve (1) is different.  It is a genuine exact all-orders rank-drop
component caused by a true factorization symmetry.

The next full-Jacobian task is therefore:

1. classify whether every codimension-three component of the full
   rank-drop locus is a finite menu of such exact factorization symmetries;
2. in particular search for the reciprocal/role-reversed analogues of
   (1);
3. separate these exact common-unit-germ curves from any remaining
   accidental finite-jet critical set.

If the full rank-drop locus is exhausted by finitely many explicit
factorization curves, the shortest-theta selected-unit-germ obstruction
becomes a concrete algebraic carrier rather than an unclassified Jacobian
exception.

No global STATUS/HANDOFF edit is made.
