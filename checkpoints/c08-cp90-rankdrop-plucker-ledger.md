# C08 checkpoint — CP90 determinant-zero splits into a paid score-tangent lane and one explicit shared-normal incidence locus

**Status: PROVED exact linear-algebra factorization and physical payment of the rank-five part. Scalar eighth remains OPEN only on the true relative-map rank-drop locus (plus already-separated local denominator/zero-phase degeneracies).**

C04 CP90 and the integrated C01 fixed-target theorem study two center states

\[
x=(X,j_1,j_2),\qquad y=(Y,k_1,k_2)
\]

against two literal fixed physical target chords.

On the live chart, write the four one-center label functions as

\[
L_1=Z_1,\qquad
L_2=\log Q_1,\qquad
L_3=Z_2,\qquad
L_4=\log Q_2,
\]

where log is differential notation only:

\[
d\log Q_i=\frac{dQ_i}{Q_i}.
\]

Let

\[
C=C(x)
\]

be the exact upper pair score.

Define the local five-output map

\[
\Phi(x)
=
\bigl(C(x),L_1(x),L_2(x),L_3(x),L_4(x)\bigr).
\tag{1}
\]

The fixed-target relative map is

\[
\Psi(x,y)
=
\bigl(
C(y)-C(x),
L_1(y)-L_1(x),
\dots,
L_4(y)-L_4(x)
\bigr).
\tag{2}
\]

The CP90 augmented map is equivalent by an invertible output change to

\[
\widetilde\Psi(x,y)
=
\bigl(
C(x),C(y),L_1(y)-L_1(x),\dots,L_4(y)-L_4(x)
\bigr).
\tag{3}
\]

This checkpoint proves two things.

1. The CP90 \(6\times6\) determinant is exactly the Klein/Plücker pairing of the two **score-tangent label planes**.
2. On the locus where
   \[
   \operatorname{rank}d\Psi=5,
   \]
   the CP90 determinant-zero sector is physically harmless: a power-rich fixed relative fibre would force one exact score \(C(x)\), hence only \(M^{o(1)}\) physical center pairs by the uniform exact pair-score theorem.

Therefore the only genuinely new rank-drop branch is

\[
\boxed{
\operatorname{rank}d\Psi\le4.
}
\tag{4}
\]

On the local immersion chart this branch has an explicit coordinate-free description:

\[
\boxed{
\ker d\Phi_x^{\,T}
\cap
\ker d\Phi_y^{\,T}
\ne\{0\}.
}
\tag{5}
\]

Equivalently, the two two-dimensional normal planes to the local center images share one nonzero covector.

This is the finite carrier ledger requested by the current C04/C08 routing: the opaque determinant-zero set has been reduced to a paid rank-five lane plus one explicit Grassmann/Schubert incidence locus.

---

## 1. Local score-tangent Plücker coordinates

Let

\[
c_x=dC_x\in (\mathbf A^3)^*,
\qquad
\ell_{i,x}=dL_i|_x.
\]

For \(1\le i<j\le4\), define

\[
\boxed{
p_{ij}(x)
=
\det
\begin{pmatrix}
c_x\\
\ell_{i,x}\\
\ell_{j,x}
\end{pmatrix}.
}
\tag{6}
\]

Define \(p_{ij}(y)\) analogously.

If \(c_x\ne0\), the score tangent plane

\[
T_x^0:=\ker c_x
\]

is two-dimensional. The differential of the four label coordinates maps it to a two-plane

\[
\mathcal P_x
=
dL_x(T_x^0)
\subset \mathbf A^4.
\]

On the live rank-two tangent chart, the six numbers \(p_{ij}(x)\) are exactly the Plücker coordinates of \(\mathcal P_x\), up to one common nonzero scalar.

Hence they satisfy the Klein quadric relation

\[
\boxed{
p_{12}p_{34}
-p_{13}p_{24}
+p_{14}p_{23}
=0.
}
\tag{7}
\]

The same holds at \(y\).

---

## 2. Exact factorization of the CP90 determinant

Order the augmented Jacobian rows as

\[
C(x),\ C(y),\
L_1(y)-L_1(x),\dots,L_4(y)-L_4(x).
\]

Then the \(6\times6\) matrix has the block form

\[
\begin{pmatrix}
c_x&0\\
0&c_y\\
-\ell_{1,x}&\ell_{1,y}\\
-\ell_{2,x}&\ell_{2,y}\\
-\ell_{3,x}&\ell_{3,y}\\
-\ell_{4,x}&\ell_{4,y}
\end{pmatrix}.
\tag{8}
\]

Laplace expansion in the first three columns gives the exact identity

\[
\boxed{
\begin{aligned}
\mathfrak J_6(x,y)
={}&
p_{12}(x)p_{34}(y)
-p_{13}(x)p_{24}(y)
+p_{14}(x)p_{23}(y)\\
&+
p_{23}(x)p_{14}(y)
-p_{24}(x)p_{13}(y)
+p_{34}(x)p_{12}(y).
\end{aligned}
}
\tag{9}
\]

The only omitted factors are the already-live nonzero \(Q_1,Q_2\) units used when replacing \(dQ_i\) by \(d\log Q_i\).

Thus CP90 rank-six failure is not an unstructured degree-18/17 determinant. It is the polarization of the Klein quadric form.

In particular, on the live score-tangent chart,

\[
\boxed{
\mathfrak J_6(x,y)=0
\iff
\mathcal P_x\cap\mathcal P_y\ne\{0\}.
}
\tag{10}
\]

So the augmented rank-drop is exactly a tangent-plane incidence.

---

## 3. The rank-five part of \(\mathfrak J_6=0\) is already paid

Fix one actual relative output cell

\[
\Psi(x,y)=\psi_*.
\tag{11}
\]

Suppose an irreducible component

\[
\Gamma\subset \Psi^{-1}(\psi_*)
\]

lies on the open set

\[
\operatorname{rank}d\Psi=5.
\]

Then \(\Gamma\) is a bounded-degree algebraic curve locally.

Its tangent kernel is one-dimensional. Let

\[
(u,v)\ne0
\]

span

\[
\ker d\Psi_{(x,y)}.
\]

Because \(T=C(y)-C(x)\) is one coordinate of \(\Psi\),

\[
dC_y(v)=dC_x(u).
\tag{12}
\]

Now

\[
\mathfrak J_6=0
\]

is exactly the statement that adding the extra row \(dC_x\) does not raise the rank from five to six. Hence

\[
\boxed{
dC_x(u)=0.
}
\tag{13}
\]

By (12),

\[
dC_y(v)=0
\]

as well.

Therefore, if \(\mathfrak J_6\) vanishes identically on the curve \(\Gamma\),

\[
d(C(x)|_\Gamma)=0
\]

on the smooth dense open subset of \(\Gamma\). In characteristic zero,

\[
\boxed{
C(x)\ \text{is constant on }\Gamma.
}
\tag{14}
\]

Since \(T_*\) is fixed,

\[
C(y)=C(x)+T_*
\]

is also constant.

C08's uniform exact pair-score theorem gives, at the fixed exact nonzero level \(h\),

\[
C(x)=S_0
\Longrightarrow
M^{o(1)}
\]

physical first-center records, uniformly in every exact integer \(S_0\); the same holds for \(y\).

Consequently

\[
\boxed{
\#\bigl(\Gamma\cap\text{physical synchronized strip}\bigr)
\le M^{o(1)}.
}
\tag{15}
\]

If \(\mathfrak J_6\) does **not** vanish identically on \(\Gamma\), bounded degree gives only \(O_P(1)\) intersections with \(\mathfrak J_6=0\).

Hence:

\[
\boxed{
\text{no fixed-power physical family can hide in }
\{\mathfrak J_6=0,\ \operatorname{rank}d\Psi=5\}.
}
\tag{16}
\]

This removes the entire “score not transverse to the generic relative curve” lane.

---

## 4. True relative-map rank drop

It remains to classify

\[
\operatorname{rank}d\Psi<5.
\]

Let

\[
A_x=d\Phi_x
\]

be the \(5\times3\) local Jacobian of (1), and similarly \(A_y\).

On the local immersion chart

\[
\operatorname{rank}A_x
=
\operatorname{rank}A_y
=
3.
\tag{17}
\]

Define the two-dimensional left-normal planes

\[
\boxed{
N_x:=\ker A_x^T\subset \mathbf A^5,
\qquad
N_y:=\ker A_y^T\subset \mathbf A^5.
}
\tag{18}
\]

The relative Jacobian is

\[
d\Psi
=
\begin{pmatrix}
-A_x&A_y
\end{pmatrix}.
\tag{19}
\]

Therefore

\[
\operatorname{rank}d\Psi<5
\]

iff there exists a nonzero row covector

\[
\lambda\in\mathbf A^5
\]

annihilating both blocks:

\[
A_x^T\lambda=0,
\qquad
A_y^T\lambda=0.
\]

Equivalently,

\[
\boxed{
\operatorname{rank}d\Psi<5
\iff
N_x\cap N_y\ne\{0\}.
}
\tag{20}
\]

This is the exact true rank-drop condition.

---

## 5. Explicit Plücker equations for the shared-normal branch

Let

\[
n_{ij}(x),
\qquad
0\le i<j\le4,
\]

be Plücker coordinates of the two-plane \(N_x\). They may be chosen as the signed complementary \(3\times3\) minors of \(A_x\).

Likewise define \(n_{ij}(y)\).

Then

\[
N_x\cap N_y\ne\{0\}
\]

iff

\[
n(x)\wedge n(y)=0
\in
\Lambda^4\mathbf A^5.
\tag{21}
\]

For every four-element subset

\[
\{a,b,c,d\}\subset\{0,1,2,3,4\},
\]

the corresponding coefficient is the explicit bilinear form

\[
\boxed{
\begin{aligned}
R_{abcd}(x,y)
={}&
n_{ab}(x)n_{cd}(y)
-n_{ac}(x)n_{bd}(y)
+n_{ad}(x)n_{bc}(y)\\
&+
n_{bc}(x)n_{ad}(y)
-n_{bd}(x)n_{ac}(y)
+n_{cd}(x)n_{ab}(y).
\end{aligned}
}
\tag{22}
\]

Thus the true rank-drop locus is cut out, on the local immersion chart, by the five bounded-degree equations

\[
\boxed{
R_{abcd}(x,y)=0
\qquad
(\{a,b,c,d\}\in{\binom{\{0,\dots,4\}}4}).
}
\tag{23}
\]

No giant determinant factorization is required.

Geometrically this is the pullback of the standard Schubert incidence

\[
\{(N_x,N_y)\in \operatorname{Gr}(2,5)^2:
N_x\cap N_y\ne0\}.
\tag{24}
\]

The abstract Schubert incidence has codimension two inside

\[
\operatorname{Gr}(2,5)^2.
\]

So any unexpectedly large source component is precisely a degeneracy of the physical normal-plane map, not generic Jacobian failure.

---

## 6. Equivalent common first-order invariant

Equation (20) also gives a useful scalar parameterization.

A true rank-drop point admits

\[
[\lambda_0:\cdots:\lambda_4]\in\mathbf P^4
\]

such that the same scalar combination

\[
\boxed{
F_\lambda
=
\lambda_0 C
+\lambda_1L_1
+\lambda_2L_2
+\lambda_3L_3
+\lambda_4L_4
}
\tag{25}
\]

is critical at **both** centers:

\[
\boxed{
\nabla F_\lambda(x)=0,
\qquad
\nabla F_\lambda(y)=0.
}
\tag{26}
\]

Thus the only genuine rank-drop mechanism is a shared first-order invariant of the two fixed-target center maps.

This is substantially more specific than “the CP90 determinant vanishes.”

---

## 7. Physical component ledger

After the standard denominator / zero-phase charts are removed, every power-rich CP90 exceptional family lies in one of the following finite types.

### I. Local center degeneration

\[
\operatorname{rank}A_x<3
\quad\text{or}\quad
\operatorname{rank}A_y<3.
\tag{27}
\]

This is a one-center bounded-degree critical locus.

### II. Rank-five augmented degeneration

\[
\operatorname{rank}d\Psi=5,
\qquad
\mathfrak J_6=0.
\tag{28}
\]

This lane is **PAID** by Section 3: on every fixed relative curve either the determinant has only \(O_P(1)\) zeros, or the exact score is constant and the uniform exact-score fibre gives \(M^{o(1)}\) physical points.

### III. Shared-normal / Schubert incidence

\[
\operatorname{rank}A_x
=
\operatorname{rank}A_y
=
3,
\qquad
N_x\cap N_y\ne0.
\tag{29}
\]

Equivalently, all five equations (23) hold, or there is one common projective covector \(\lambda\) satisfying (26).

This is the **only genuinely unresolved rank-drop component class**.

---

## 8. Endpoint projection routing

Now also impose one fixed CP89/CP90 relative output

\[
\Psi(x,y)=\psi_*.
\]

Let \(Z\) be a positive-dimensional irreducible physical component inside the shared-normal branch.

- If one endpoint projection is constant, the fixed exact translation \(T_*\) fixes the other endpoint score, and the uniform exact-score theorem gives only \(M^{o(1)}\) physical points.
- If an endpoint projection is one-dimensional and power-rich, it is one exact bounded-degree center curve and is immediately routed to the integrated terminal-curve / cross-prime payment.
- Therefore a genuinely new unpaid component must have
  \[
  \boxed{
  \dim\overline{\pi_x(Z)}\ge2,
  \qquad
  \dim\overline{\pi_y(Z)}\ge2.
  }
  \tag{30}
  \]

Such a component is now explicit: it is a positive-dimensional fixed-translation overlap of the local threefold image \(\Phi(\mathbf A^3)\subset\mathbf A^5\) whose two normal planes share a line everywhere.

That is the exact object which still needs classification.

---

## 9. Updated P0

Do **not** factor the full CP90 numerator blindly.

The finite rank-drop ledger is now:

1. denominator / zero-phase: existing ledgers;
2. local one-center Jacobian degeneration: bounded-degree one-center critical locus;
3. augmented rank-five determinant-zero: **paid** by exact-score constancy;
4. true pair rank-drop:
   \[
   \boxed{
   N_x\cap N_y\ne0
   }
   \]
   with explicit equations (23).

The highest-value successor is therefore:

> classify fixed-relative-output components of the shared-normal incidence (23) with two-dimensional endpoint projections.

Any one-dimensional exact projection is already paid; any remaining dimension-\(\ge2\) component must exhibit an actual common critical linear combination (25) across a surface of center states and is a concrete algebraic carrier/symmetry candidate.

No global STATUS.md or HANDOFF.md edit is made.
