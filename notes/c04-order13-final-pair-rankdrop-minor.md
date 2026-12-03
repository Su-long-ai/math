# C04 checkpoint 66 — final order-13 pair minor is universal and shares no divisorial factor with R4 or R5

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED final active-state Jacobian minor and pairwise coprimality. Scalar eighth remains OPEN on a bounded-degree codimension-at-least-two six-state exceptional menu.

Checkpoint 65 proves that the five-state opposite-level two-edge map has no
divisorial rank-drop component: the four-state and order-11 minors
\[
R_4,\ R_5
\]
are coprime.

The final active generic-cubic return coordinate is the normalized order-13
state
\[
\mathcal T.
\]

Define \(R_6\) by the Jacobian minor
\[
\boxed{
\det D(\mathcal C,\mathcal E,\mathcal Z,\mathcal T)
=
-\frac{
8D_cK^{10}(B+1)(C+1)
}{
9B^{13}C^{13}
}
R_6(B,L,C,M).
}
\tag{1}
\]

Then \(R_6\) is a universal integer polynomial in the four shape variables,
independent of the particular nonzero \(D_c,K\), and

\[
\boxed{
\gcd(R_4,R_6)=1,
\qquad
\gcd(R_5,R_6)=1.
}
\tag{2}
\]

Together with checkpoint 65,
\[
\boxed{
\gcd(R_i,R_j)=1
\quad
(i\ne j,\ i,j\in\{4,5,6\}).
}
\tag{3}
\]

Thus none of the three active Jacobian minors has a common divisorial
component with another.

This does **not** by itself prove
\[
\operatorname{codim}V(R_4,R_5,R_6)\ge3;
\]
a codimension-two component of \(V(R_4,R_5)\) could still lie inside \(R_6\).
The exact safe conclusion is:

> all remaining six-state pair-product rank-drop is confined to a bounded
> finite algebraic component menu inside the already codimension-at-least-two
> locus \(V(R_4,R_5)\), and no hypersurface obstruction survives.

---

## 1. One-edge order-13 state and its high-\(D_c\) part

C08 gives
\[
T_e
=
\frac{
D_cK^2(B+1)(B+2L)
}{
27B^7
}
\mathcal R(B,L,K,D_c),
\]
where the \(D_c^3\)-part of \(\mathcal R\) is
\[
1695B^4D_c^3.
\]

Therefore the \(D_c^4\)-part of one-edge \(T_e\) is
\[
\frac{1695}{27}
D_c^4K^2
\frac{(B+1)(B+2L)}{B^3}.
\]

Using
\[
E_e
=
-
K^2
\frac{(B+1)(B+2L)}{B^3},
\]
this is
\[
\boxed{
-\frac{565}{9}D_c^4E_e.
}
\tag{4}
\]

So
\[
T_e
=
T_e^{(0)}
-\frac{565}{9}D_c^4E_e.
\]

---

## 2. The order-13 cocycle cancels the high-\(D_c\) part of X

The exact pair law is
\[
\boxed{
\mathcal T_{12}
=
T_1+T_2
+
4(C_2X_1-C_1X_2).
}
\tag{5}
\]

For one edge,
\[
X_e
=
D_c^4C_e
+
X_e^{(0)}.
\]

Hence the \(D_c^4\)-part of the cocycle is
\[
4D_c^4(C_2C_1-C_1C_2)=0.
\]

Therefore
\[
\boxed{
\mathcal T
=
\mathcal T^{(0)}
-\frac{565}{9}D_c^4\mathcal E.
}
\tag{6}
\]

Replacing the \(\mathcal T\)-row by
\[
\mathcal T+\frac{565}{9}D_c^4\mathcal E
\]
does not change the Jacobian minor.

Thus the cleared polynomial \(R_6\) is independent of \(D_c\).

---

## 3. K-homogeneity

After the row operation (6),
\[
\mathcal C\sim K,
\qquad
\mathcal E\sim K^2,
\qquad
\mathcal Z\sim K^3,
\qquad
\mathcal T^{(0)}\sim D_cK^4.
\]

Therefore
\[
\det D(\mathcal C,\mathcal E,\mathcal Z,\mathcal T)
\sim
D_cK^{10}.
\]

This gives the scalar factor in (1).

---

## 4. Exact polynomial normalization

Set
\[
D_c=K=1
\]
after the row operations above.

Clear the live denominators.

The primitive polynomial \(R_6\) has

- total degree \(16\);
- \(155\) nonzero monomials.

The exact normalized minors have the form

\[
\det D(\mathcal C,\mathcal E,\mathcal Z,\mathcal X)
=
-\frac{
8(B+1)(C+1)
}{
B^{10}C^{10}
}
R_4,
\]

\[
\det D(\mathcal C,\mathcal E,\mathcal Z,\mathcal Y)
=
-\frac{
4(B+1)(C+1)
}{
B^{13}C^{13}
}
R_5,
\]

and
\[
\det D(\mathcal C,\mathcal E,\mathcal Z,\mathcal T)
=
-\frac{
8(B+1)(C+1)
}{
9B^{13}C^{13}
}
R_6.
\]

Exact polynomial gcd over \(\mathbf Q\) gives (2).

---

## 5. Algebraic consequence for the full six-state pair map

The complete generic-cubic two-edge normalized state is
\[
\boxed{
(\mathcal C,\mathcal E,\mathcal Z,\mathcal X,\mathcal Y,\mathcal T).
}
\tag{7}
\]

If its differential has rank \(<4\), then in particular
\[
R_4=R_5=R_6=0.
\]

Checkpoint 65 already proves
\[
\operatorname{codim}V(R_4,R_5)\ge2.
\]

Thus the six-state rank-drop locus
\[
\mathcal R_{\rm six}
\]
satisfies
\[
\boxed{
\mathcal R_{\rm six}
\subset
V(R_4,R_5,R_6)
\subset
V(R_4,R_5),
}
\tag{8}
\]
and hence has codimension at least two.

Moreover all defining degrees are absolute. Therefore
\[
V(R_4,R_5)
\]
has only an absolute bounded number of irreducible components, each of
bounded degree.

The residual six-state obstruction is consequently a **finite algebraic
menu**, not a broad rank-drop divisor.

---

## 6. No overclaim about codimension three

Pairwise coprimality (3) does not imply that
\[
R_4,R_5,R_6
\]
form a regular sequence.

It remains possible that one codimension-two irreducible component
\[
\mathcal V\subset V(R_4,R_5)
\]
satisfies
\[
R_6|_{\mathcal V}\equiv0.
\]

So checkpoint 66 does not claim that the residual is only curves.

The correct next task is primary/component analysis of the bounded menu in
(8), not another Jacobian state.

There are no further active generic-cubic Laurent coordinates beyond
\[
m=13.
\]

---

## 7. Four-edge identity impact

Off \(\mathcal R_{\rm six}\), one prescribed full six-state pair product has
absolute bounded shape-pair fibre and hence \(M^{o(1)}\) physical two-edge
fibre.

Therefore shortest four-edge selected-unit identities are near diagonal
outside the fixed bounded menu
\[
\mathcal R_{\rm six}.
\]

The complete adjacent inverse-identity component inside that menu is already
paid by checkpoints 61--62 / C01's exact-germ Schur theorem.

Every remaining four-edge obstruction is now an explicit exceptional
component of a fixed algebraic set in four shape variables.

---

## 8. Successor

Do not derive more Laurent coordinates on the generic-cubic branch.

Instead classify
\[
\boxed{
V(R_4,R_5,R_6)
}
\]
component-by-component, starting with its positive-dimensional pieces.

For each component, test whether it is:

1. the already-paid inverse identity family;
2. a CP60 nonidentity redundancy branch already repaired generically;
3. a non-live denominator/zero-gap boundary;
4. or a genuinely new physical two-edge pair-product family.

A modular exact algebraic decomposition is acceptable if followed by a
characteristic-zero verification of every lifted component.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
