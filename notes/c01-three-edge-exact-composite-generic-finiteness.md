# C01 checkpoint — three-edge exact all-unity composition has generically finite shape fibre

**Status: PROVED six-dimensional generic factorization theorem on the B03
three-edge scale. Scalar eighth remains OPEN.**

This extends the two-edge exact-composite Jacobian theorem to the exact
three-edge path length used by B03's four-coordinate turn code.

Fix
\[
P(X)=aX^3+bX^2+cX+d,\qquad a\ne0,
\]
one exact nonzero level
\[
t_*\ne0,
\]
and put
\[
K=9a^2t_*\ne0,\qquad D_c=3ac-b^2.
\]

For three all-unity simple B04 edge germs with shape parameters
\[
(B_i,L_i),\qquad B_i=\alpha_i-1,\qquad i=1,2,3,
\]
write
\[
F_{\rm comp}=F_3\circ F_2\circ F_1
=
W+\sum_{m\ge2}c_mW^{-m}.
\]

Define the six-coordinate composite-jet map
\[
\mathcal J_3:
(B_1,L_1,B_2,L_2,B_3,L_3)
\longmapsto
(c_2,c_5,c_8,c_{11},c_{14},c_{17}).
\tag{1}
\]

Then
\[
\boxed{
\det D\mathcal J_3\not\equiv0.
}
\tag{2}
\]

In fact at the explicit shape point
\[
\boxed{
(B_1,L_1,B_2,L_2,B_3,L_3)
=
(1,1,2,1,3,1)
}
\tag{3}
\]
one has the exact formula
\[
\boxed{
\det D\mathcal J_3
=
\frac{
K^{17}
\left(
-A D_c^6
+B D_c^3K^2
+C K^4
\right)
}{R},
}
\tag{4}
\]
with
\[
A=599037745682880,
\]
\[
B=1924973545465152,
\]
\[
C=10534262751768115,
\]
\[
R=198359290368.
\]

The quadratic
\[
A y^2-By-C
\tag{5}
\]
has discriminant
\[
\boxed{
\Delta
=
28947207195741892495736387867904
}
\tag{6}
\]
with prime factorization
\[
\boxed{
\Delta
=
2^8\,3^4\,7\,191\,
91831783\,
54047789\,
210367831.
}
\tag{7}
\]

In particular \(\Delta\) is not a rational square.  Since
\[
y=\frac{D_c^3}{K^2}\in\mathbf Q
\]
for every fixed integer/rational cubic and nonzero rational exact level,
the bracket in (4) can never vanish.

Therefore the single point (3) is a full-rank point for **every** fixed
cubic and every \(t_*\ne0\).

Consequently every positive-dimensional fibre of a prescribed exact
three-edge composite germ is contained in one nonzero bounded-degree
Jacobian hypersurface in the six physical shape variables.

This is exactly the dimension needed for the B03 three-edge code.

---

## 1. Unit-edge coefficient recursion

For one edge write
\[
B_0=\alpha-1,\qquad
A_1=(L+\alpha)^2-L^2-1,
\]
\[
A_2=(L+\alpha)^3-L^3-1.
\]

The exact unit-branch relation is
\[
A_2\Delta^3
+3A_1W\Delta^2
+3B_0(W^2+D_c)\Delta
=3K.
\tag{8}
\]

Writing
\[
\Delta=\sum_{m\ge2}d_mW^{-m}
\]
determines every \(d_m\) recursively as a bounded-degree rational function
of
\[
(B_0,L;K,D_c).
\]

The first coefficients are those recorded in the two-edge checkpoint:
\[
d_2=\frac K{B_0},\qquad
d_5=-A_1\frac{K^2}{B_0^3},
\]
and the recursion continues uniquely through \(d_{17}\).

No truncation is used as a converse.  These coefficients are merely exact
coordinates extracted from a full exact branch germ.

---

## 2. Three-fold composition and the six shape variables

Form
\[
F_3(F_2(F_1(W)))
\]
as a Laurent series through \(W^{-17}\).

Because each edge shape contributes two algebraically free coordinates,
the natural first dimension test for a three-edge factorization is the
six-by-six Jacobian in (1).

All entries are rational functions with denominators supported only on the
already-excluded
\[
B_1B_2B_3=0
\]
charts.

Exact first-order differentiation and truncated composition at the point
(3) give (4).

The calculation is purely rational arithmetic.  A standard-library
dual-number regression accompanies this checkpoint.

---

## 3. Why the determinant is never zero for a fixed physical cubic

Factor \(K^{21}\) from (4) conceptually and set
\[
y=\frac{D_c^3}{K^2}.
\]

The only possible additional zero would satisfy
\[
Ay^2-By-C=0.
\tag{9}
\]

Its discriminant is (6).  Equation (7) contains several primes to odd
exponent, so
\[
\Delta\notin(\mathbf Q^\times)^2.
\]

Thus both roots of (9) are irrational.

But
\[
D_c=3ac-b^2
\]
and
\[
K=9a^2t_*
\]
are rational on the exact integer problem.  Hence
\[
y=D_c^3/K^2\in\mathbf Q.
\]

Therefore (9) is impossible and
\[
\boxed{
\det D\mathcal J_3(1,1,2,1,3,1)\ne0
}
\tag{10}
\]
for every fixed physical cubic and nonzero exact level.

This removes the possibility that the three-edge rank theorem fails for a
special depressed coefficient such as the pure cube.

---

## 4. The sample shapes lie on the algebraic same-level path variety

The full-rank test point is compatible with three consecutive same-level
physical edges over the algebraic closure.

Start with shape
\[
(B_1,L_1)=(1,1).
\]
Choose any nonzero first graph scale.  Since \(B_1\ne0\), its exact level
equation is a genuine quadratic in the base graph root, hence has an
algebraic solution.

Use its terminal graph root as the base of the second edge with
\[
(B_2,L_2)=(2,1).
\]
Viewed as an equation in the second graph scale, the exact level polynomial
has positive degree and takes value \(-t_*\ne0\) at scale zero.  Hence it
has a nonzero algebraic root.

Repeat with
\[
(B_3,L_3)=(3,1).
\]

Thus (3) occurs on the algebraic incidence variety of three consecutive
edges sharing graph roots and carrying the same exact nonzero level.
The nonzero Jacobian is not an artefact of treating three unrelated edges.

---

## 5. Generic three-edge exact factorization is finite

Clear denominators from
\[
\det D\mathcal J_3
\]
and denote the resulting nonzero polynomial by
\[
\Delta_3(B_1,L_1,B_2,L_2,B_3,L_3).
\]

On
\[
\Delta_3\ne0
\]
the map (1) is locally finite/étale in characteristic zero and at every
sufficiently good retained prime.

Since the coordinate equations have bounded degree, the algebraic fibre of
a prescribed six-jet is uniformly finite on this open set.

Exact equality of complete three-edge germs implies equality of the six
coefficients in (1).  Therefore
\[
\boxed{
\text{positive-dimensional exact three-edge factorization}
\Longrightarrow
\Delta_3=0.
}
\tag{11}
\]

The finite coefficients are used only as necessary invariants of exact
equality.

---

## 6. Direct interface with B03's augmented three-edge code

B03/C06 use a root-private three-edge path with augmented code
\[
(X_2,D_1,Q_1,D_2,Q_2),
\]
together with common boundary and exact signed edge levels.

The full path decoder has bounded residue branching.  On every decoder
branch, the six edge-shape coordinates in (11) are algebraic
bounded-degree functions of the augmented physical code and boundary data.

Hence the pullback of
\[
\Delta_3=0
\]
is a bounded-degree algebraic condition on the same short-path state.

The theorem proves that the Jacobian condition is not a universal identity
of three-edge same-level B04 geometry.  Thus any decoder component on which
it vanishes identically is a genuine exceptional component, rather than a
normalization or endpoint-copy artefact.

This is the first exact/full-series obstruction whose natural dimension
matches the existing B03 hypersurface-avoidance theorem exactly.

---

## 7. Consequence for the long hard theta

A fixed long theta arm can be partitioned into consecutive three-edge
blocks plus at most two boundary edges.

On every block outside
\[
\Delta_3=0,
\]
its exact composite germ has a finite algebraic fibre in the six edge-shape
coordinates.

Thus any positive-dimensional exact identity family of long arms must
either

1. place at least one varying three-edge block inside the Jacobian
   exceptional locus \(\Delta_3=0\); or
2. vary the exact three-edge block germs themselves in a coordinated
   relation across multiple blocks.

The first branch is now in the precise bounded-degree form targeted by
B03 avoidance.  The second is a lower-dimensional block-composition problem
rather than the original six-root physical factorization problem.

---

## 8. Successor

Push the pulled-back \(\Delta_3\) through each finite C06 decoder branch.

For every branch:

- if the pullback is nonzero, add it to B03's anchor-augmented avoidance
  menu before extracting the short-path family;
- if it is identically zero, classify that decoder component using the
  exact edge selector / turn equations.

After the generic blocks are replaced by their six composite-germ
coordinates, repeat the composition-rank test at the block level.

No global STATUS.md or HANDOFF.md edit is made.
