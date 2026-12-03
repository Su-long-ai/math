# C08 checkpoint — port separation factors the true CP90 shared-normal rank drop into two explicit tangency branches

**Status: PROVED exact local factorization of the only unresolved CP90 rank-drop class. Scalar eighth remains OPEN only on power-rich tangency components of the two explicit branches below.**

The preceding C08 checkpoint rewrites true fixed-target relative-map rank drop as

\[
N_x\cap N_y\ne\{0\},
\]

where

\[
N_x=\ker d\Phi_x^T
\subset\mathbf A^5
\]

is the two-dimensional left-normal plane of the local five-output center map

\[
\Phi=(C,L_1,L_2,L_3,L_4).
\]

The actual two-port formulas have additional separation:

- \(L_1,L_2\) depend only on \((X,j)\);
- \(L_3,L_4\) depend only on \((X,k)\);
- the exact center score \(C=C(X,j,k)\) uses all three variables.

On the live chart where both one-port label maps have nonzero \(2\times2\) Jacobian, this structure gives an explicit basis of \(N_x\).

As a result, the true pair rank-drop condition is exactly the union of:

1. **label-only tangency:** the two label-image hypersurface normals are proportional;
2. **score-coupled tangency:** the difference of the two score normals lies in the span of the two label-only normals.

No opaque \(5\times5\) minors remain.

---

## 1. Port-separated local notation

Use local center variables

\[
(X,j,k).
\]

Write the two one-port label pairs as

\[
(a,b)
=
(L_1,L_2)
=
\bigl(Z_L,\log Q_L\bigr),
\]

\[
(c,d)
=
(L_3,L_4)
=
\bigl(Z_R,\log Q_R\bigr).
\]

Thus

\[
a=a(X,j),\quad b=b(X,j),
\]

\[
c=c(X,k),\quad d=d(X,k).
\]

Again, log is differential notation only:

\[
d\log Q=\frac{dQ}{Q}
\]

on the live nonzero-phase chart.

Define the one-port Jacobians

\[
\boxed{
J_L
=
a_Xb_j-a_jb_X,
}
\tag{1}
\]

\[
\boxed{
J_R
=
c_Xd_k-c_kd_X.
}
\tag{2}
\]

Assume first

\[
J_LJ_R\ne0.
\tag{3}
\]

Then each one-port label pair locally recovers its own \((X,\text{gap})\) variables.

In particular the combined four-label map

\[
L=(a,b,c,d):\mathbf A^3\to\mathbf A^4
\]

has rank three.

Hence the full five-output map

\[
\Phi=(C,L)
\]

also has rank three automatically.

So on this chart there is **no independent one-center rank-drop branch**.

The local degeneration from the previous ledger is contained in

\[
\boxed{
J_LJ_R=0
}
\tag{4}
\]

together with the standard denominator / zero-phase charts.

---

## 2. The label-only normal

Invert the left one-port differential:

\[
dX
=
\frac{b_j\,da-a_j\,db}{J_L}.
\tag{5}
\]

Invert the right one-port differential:

\[
dX
=
\frac{d_k\,dc-c_k\,dd}{J_R}.
\tag{6}
\]

The two reconstructed values of \(dX\) must agree.

Therefore the four-label image has the explicit normal covector

\[
\boxed{
h
=
\left(
\frac{b_j}{J_L},
-\frac{a_j}{J_L},
-\frac{d_k}{J_R},
\frac{c_k}{J_R}
\right).
}
\tag{7}
\]

Indeed,

\[
h\cdot(d a,d b,d c,d d)=0.
\tag{8}
\]

Thus

\[
n_0=(0,h)
\in\mathbf A^5
\]

lies in

\[
N_x=\ker d\Phi_x^T.
\]

Geometrically, \(h\) is the normal to the three-dimensional physical label image

\[
\mathcal M_L
=
\overline{L(\mathbf A^3)}
\subset\mathbf A^4.
\]

---

## 3. Express the exact score differential in label coordinates

Write

\[
C_X=\frac{\partial C}{\partial X},
\qquad
C_j=\frac{\partial C}{\partial j},
\qquad
C_k=\frac{\partial C}{\partial k}.
\]

The left inverse also gives

\[
dj
=
\frac{-b_X\,da+a_X\,db}{J_L},
\tag{9}
\]

while the right inverse gives

\[
dk
=
\frac{-d_X\,dc+c_X\,dd}{J_R}.
\tag{10}
\]

Using the left port for \(dX\),

\[
dC
=
C_XdX+C_jdj+C_kdk
\]

becomes

\[
\boxed{
dC
=
\alpha_1\,da
+\alpha_2\,db
+\alpha_3\,dc
+\alpha_4\,dd,
}
\tag{11}
\]

where

\[
\boxed{
\alpha_1
=
\frac{C_Xb_j-C_jb_X}{J_L},
}
\tag{12}
\]

\[
\boxed{
\alpha_2
=
\frac{-C_Xa_j+C_ja_X}{J_L},
}
\tag{13}
\]

\[
\boxed{
\alpha_3
=
-\frac{C_kd_X}{J_R},
\qquad
\alpha_4
=
\frac{C_kc_X}{J_R}.
}
\tag{14}
\]

Put

\[
\alpha=(\alpha_1,\alpha_2,\alpha_3,\alpha_4).
\]

Then

\[
n_1=(1,-\alpha)
\]

also lies in \(N_x\).

Because \(\dim N_x=2\),

\[
\boxed{
N_x
=
\operatorname{span}
\{(0,h_x),(1,-\alpha_x)\}.
}
\tag{15}
\]

Choosing the right port instead to reconstruct \(dX\) changes \(\alpha_x\) only by a multiple of \(h_x\), so the plane (15) is intrinsic.

---

## 4. Exact pair rank-drop split

Take two centers \(x,y\) on the live chart (3).

Their normal planes are

\[
N_x
=
\operatorname{span}
\{(0,h_x),(1,-\alpha_x)\},
\]

\[
N_y
=
\operatorname{span}
\{(0,h_y),(1,-\alpha_y)\}.
\]

We need

\[
N_x\cap N_y\ne\{0\}.
\]

There are exactly two cases.

### A. Label-only shared normal

The common vector has first coordinate zero.

Then

\[
t h_x=s h_y
\]

for some nonzero pair \((t,s)\), hence

\[
\boxed{
h_x\parallel h_y.
}
\tag{16}
\]

Equivalently, all \(2\times2\) minors vanish:

\[
\boxed{
h_i(x)h_j(y)-h_j(x)h_i(y)=0
\qquad
1\le i<j\le4.
}
\tag{17}
\]

This is the tangency branch of the physical three-dimensional label hypersurface and its fixed translate.

### B. Score-coupled shared normal

The common vector has nonzero first coordinate. Normalize that coordinate to one.

Then there exist \(t,s\) with

\[
(1,-\alpha_x+t h_x)
=
(1,-\alpha_y+s h_y).
\]

Therefore

\[
\boxed{
\alpha_x-\alpha_y
\in
\operatorname{span}\{h_x,h_y\}.
}
\tag{18}
\]

Equivalently, the \(4\times3\) matrix

\[
\begin{pmatrix}
|&|&|\\
h_x&h_y&\alpha_x-\alpha_y\\
|&|&|
\end{pmatrix}
\]

has rank at most two:

\[
\boxed{
\text{all four }3\times3\text{ minors vanish.}
}
\tag{19}
\]

Thus on the live one-port immersion chart,

\[
\boxed{
\operatorname{rank}d\Psi<5
\iff
\text{(16) or (18).}
}
\tag{20}
\]

This is an exact factorization of the true shared-normal incidence.

---

## 5. Geometry of Branch A

Fix one relative label translation

\[
L(y)-L(x)=\delta_L.
\tag{21}
\]

Both label points lie on the physical label hypersurface

\[
\mathcal M_L\subset\mathbf A^4.
\]

Equation (21) says

\[
L(x)\in
\mathcal M_L
\cap
(\mathcal M_L-\delta_L).
\]

The normal at \(L(x)\) is \(h_x\); the normal at the translated second point is \(h_y\).

Hence

\[
h_x\parallel h_y
\]

means exactly that the two hypersurfaces are tangent at the intersection point.

So Branch A is not a mysterious center-pair degeneracy. It is the bounded-degree tangency locus

\[
\boxed{
\operatorname{Tang}
\bigl(
\mathcal M_L,
\mathcal M_L-\delta_L
\bigr).
}
\tag{22}
\]

If a power-rich component of (22) has one-dimensional endpoint projection, it is already paid by the terminal-curve theorem.

The only new possibility is a tangency component with two-dimensional center projection.

---

## 6. Geometry of Branch B

The covector

\[
(1,-\alpha_x+t h_x)
\]

is the differential normal of one scalar graph relation involving the exact score and the four physical labels.

Equation (18) therefore says:

> after allowing the unique label-only normal ambiguity on each center, the two exact-score graph normals coincide.

Equivalently, the translated threefolds

\[
\Phi(\mathbf A^3)
\quad\text{and}\quad
\Phi(\mathbf A^3)-\psi_*
\]

have a common normal covector whose score coefficient is nonzero.

Thus Branch B is the **score-coupled tangency** locus of the two fixed-target center images.

Again, one-dimensional exact endpoint projections are already paid.

A new component must carry a two-dimensional endpoint projection and a common score-bearing normal on a Zariski-dense set.

---

## 7. Finite carrier ledger

The CP90/fixed-target exceptional set now has the following explicit finite decomposition.

### 0. Standard chart exceptions

Denominator / zero-phase / excluded-gap loci.

### 1. One-port local degeneration

\[
J_L=0
\quad\text{or}\quad
J_R=0.
\tag{23}
\]

These are one-center bounded-degree loci.

### 2. Label-hypersurface tangency

\[
h_x\parallel h_y.
\tag{24}
\]

Exact equations: (17).

### 3. Score-coupled tangency

\[
\alpha_x-\alpha_y
\in
\operatorname{span}\{h_x,h_y\}.
\tag{25}
\]

Exact equations: (19).

The rank-five CP90 determinant-zero lane outside 1–3 has already been paid by exact-score constancy in the previous checkpoint.

Therefore there is no fourth generic rank-drop mechanism.

---

## 8. Highest-value successor

For each of Branches 2 and 3, impose the actual fixed relative output

\[
\Psi(x,y)=\psi_*.
\]

Then:

1. eliminate components with constant endpoint projection using the uniform exact-score fibre;
2. route every one-dimensional power-rich endpoint projection to the integrated terminal-curve/cross-prime theorem;
3. classify only components with two-dimensional endpoint projection.

A successful closure may show:

- the label-hypersurface tangency surface is contained in the existing pole/alignment/reflection families;
- the score-coupled tangency surface forces one rational \(k=4\)/isogeny carrier;
- or one explicit genuinely new two-dimensional component survives, in which case its equations (17) or (19) provide the required countermodel/carrier for the next owner pass.

No global STATUS.md or HANDOFF.md edit is made.
