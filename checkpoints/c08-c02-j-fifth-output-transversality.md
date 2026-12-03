# C08 checkpoint — C02 exact \(J\) is a legitimate transverse fifth-output candidate on the live rank-two witness

**Status: PROVED local transversality / candidate validation. Not yet a uniform critical-curve theorem. Scalar eighth remains OPEN.**

C01 proves that the four-output aggregate-center map
\[
\Psi=(Z_1,Q_1,Z_2,Q_2):\mathbf A^3\to\mathbf A^4
\]
necessarily admits positive-dimensional rank-two critical branches.  A fifth **already-retained physical** output is therefore the minimal plausible way to cut such a branch without inventing a new spectral projector.

This checkpoint verifies that C02's exact potential-difference code
\[
J
\]
is a genuinely viable fifth output.

On the fully live C08/C01 \(p=23\) rank-two witness, choose a legal fourth center root and fixed exact level.  Then the center ordinary defect \(h\), hence the existing C02 potential
\[
B_t(q)=\Psi_t(h)
=
\frac{h^4+4\kappa h^2-4th}{3},
\]
has differential transverse to the span of the four walk-label differentials.  Because a fixed outer state contributes only a constant potential,
\[
J(q,q_{\rm out})
=
B_t(q)-B_t(q_{\rm out})
\]
has the same transverse differential up to a nonzero scalar.

Thus
\[
\boxed{
(Z_1,Q_1,Z_2,Q_2,J)
}
\]
is not a formal/artificial augmentation: it is an existing C02 HBL code, and it restores full rank at an actual live rank-two point.

---

## 1. Complete the center record at fixed exact level

Use the depressed cubic
\[
P_\kappa(x)=x^3+\kappa x.
\]

The aggregate-center source ports are
\[
c_1=(X,X-j_1),\qquad
c_2=(X,X-j_2).
\]

Complete them to the signed four-root center record
\[
q_c=
\bigl(
X,\ X-j_1;\ X-j_2,\ X_2
\bigr)
\]
on one fixed exact level \(t\):
\[
\boxed{
P_\kappa(X)-P_\kappa(X-j_1)-P_\kappa(X-j_2)+P_\kappa(X_2)=t.
}
\tag{1}
\]

Its ordinary defect is
\[
\boxed{
h_c
=
X-(X-j_1)-(X-j_2)+X_2
=
j_1+j_2-X+X_2.
}
\tag{2}
\]

Assume
\[
P_\kappa'(X_2)\ne0,
\]
which is an ordinary live smooth-lift condition.

Implicit differentiation of (1) gives
\[
P_\kappa'(X_2)\,dX_2
=
\bigl(
-P_\kappa'(X)
+P_\kappa'(X-j_1)
+P_\kappa'(X-j_2)
\bigr)dX
\]
\[
\qquad
-
P_\kappa'(X-j_1)\,dj_1
-
P_\kappa'(X-j_2)\,dj_2.
\tag{3}
\]

Hence
\[
\boxed{
dh_c
=
(-dX+dj_1+dj_2)+dX_2
}
\tag{4}
\]
is an explicit physical one-form on the same three-dimensional center chart.

No extra variable is introduced.

---

## 2. Exact live \(p=23\) witness

Use C01's fully live rank-two point
\[
p=23,\qquad \kappa=1,
\]
\[
(X,j_1,j_2)=(10,17,13).
\tag{5}
\]

The three source roots are
\[
10,\qquad16,\qquad20,
\]
and the fixed outer target roots are
\[
\{1,2,3,5,7,9,11,13\}.
\]

C01/C08 compute
\[
(Z_1,Q_1,Z_2,Q_2)
=
(8,8,15,15)
\tag{6}
\]
and
\[
D\Psi=
\begin{pmatrix}
1&14&4\\
13&22&4\\
10&7&7\\
13&5&15
\end{pmatrix}
\pmod{23},
\tag{7}
\]
with
\[
\operatorname{rank}D\Psi=2.
\tag{8}
\]

Choose the fourth center root
\[
\boxed{X_2=8.}
\tag{9}
\]

It is distinct from the three center source roots and from all eight fixed target roots.

Equation (1) gives
\[
\boxed{t=1\pmod{23}.}
\tag{10}
\]

Also
\[
P_\kappa'(8)=3\cdot8^2+1=9\ne0\pmod{23},
\]
so the fixed-\(t\) lift is smooth.

From (2),
\[
\boxed{h_c=5.}
\tag{11}
\]

Using (3)--(4),
\[
\boxed{
dh_c=(3,5,3)\pmod{23}.
}
\tag{12}
\]

Appending this row to (7) gives
\[
\boxed{
\operatorname{rank}
\begin{pmatrix}
D\Psi\\
dh_c
\end{pmatrix}
=3.
}
\tag{13}
\]

Therefore the ordinary defect is transverse to the old four-output critical curve at this fully live point.

---

## 3. The existing C02 \(J\)-code has the same transverse direction

C02 defines the exact fixed-level record potential
\[
\boxed{
B_t(q)
=
4R(q)-k(q)^2
=
\Psi_t(h(q)),
}
\tag{14}
\]
where
\[
\Psi_t(h)
=
\frac{h^4+4\kappa h^2-4th}{3}.
\tag{15}
\]

For two same-\(t\) records,
\[
\boxed{
J(q,q')
=
B_t(q)-B_t(q').
}
\tag{16}
\]

Fix the outer/code state \(q_{\rm out}\).  Its \(B_t\)-value is constant as the center varies, so
\[
dJ
=
\Psi_t'(h_c)\,dh_c.
\tag{17}
\]

At the witness
\[
(h_c,t,\kappa)=(5,1,1),
\]
\[
\Psi_t'(h_c)
=
\frac{4h_c^3+8\kappa h_c-4t}{3}
=
10
\ne0
\pmod{23}.
\tag{18}
\]

Hence
\[
\boxed{
dJ=10\,dh_c
}
\tag{19}
\]
and therefore
\[
\boxed{
\operatorname{rank}
D(Z_1,Q_1,Z_2,Q_2,J)
=3
}
\tag{20}
\]
at the same live rank-two witness.

This is the important typing point:

> the transverse fifth coordinate is already present in the C02 exact code architecture.

It is used here only as a deterministic HBL/refinement coordinate.  No Fourier or character average in \(J\) is introduced.

---

## 4. Stress scan on all three \(\mathbf F_{23}\) full-rank-drop points

The accompanying standard-library regression starts from the three live rank-two points found by the previous C08 scan.

For every fourth-root completion \(X_2\) satisfying

- four center roots distinct;
- disjointness from the eight fixed target roots;
- \(P_\kappa'(X_2)\ne0\);
- exact level \(t\ne0\),

it computes the fixed-\(t\) differential \(dh_c\).

There are
\[
\boxed{35}
\]
such completions in total.

For
\[
\boxed{34}
\]
of them, appending \(dh_c\) raises the rank from two to three.

The sole nontransverse completion is
\[
(X,j_1,j_2,X_2)=(16,18,12,0).
\tag{21}
\]

In particular, every admissible completion with
\[
X_2\ne0
\]
in this stress set is transverse.

This finite-field scan is **not** used as a uniform proof over all critical curves.  It is evidence that the C02 defect/\(J\) coordinate attacks the correct missing differential direction and isolates only a much smaller exceptional set.

---

## 5. What is proved and what remains

**Proved:**

1. \(h_c\) is an existing deterministic coordinate of the completed physical center record at fixed \(t\).
2. C02 \(J\) is a fixed outer-state translate of the physical potential \(\Psi_t(h_c)\).
3. At a fully live rank-two aggregate-center witness, \(J\) is transverse and restores rank three.
4. No new projector is required.

**Not yet proved:**

\[
\operatorname{rank}D(Z_1,Q_1,Z_2,Q_2,J)=3
\]
at every live point of every old rank-two critical curve.

The exact successor is now sharper:

> intersect the four-output rank-two critical curve with
> \[
> dJ\in\operatorname{span}\{dZ_1,dQ_1,dZ_2,dQ_2\},
> \]
> and classify the residual component.

Because \(J=\Psi_t(h_c)-\text{const}\), this residual can only come from:

1. failure of defect transversality; or
2. the explicit stationary potential lane
   \[
   \Psi_t'(h_c)=0.
   \]

Both are bounded-degree physical conditions and are much sharper than the original four-output critical curve.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
