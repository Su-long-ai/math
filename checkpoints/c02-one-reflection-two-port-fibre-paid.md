# C02 checkpoint — any one-port reflection makes the fixed-output two-port fibre subpower

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED closure of every fixed-relative-output component containing one nontrivial one-port reflection. Scalar eighth remains OPEN only on the fully immersive nonreflection tangency branches.

Use:

- \`c02-dual-source-gap-label-curve-reflection.md\`;
- \`c02-double-reflection-fixed-translation-paid.md\`;
- C08 \`c08-cp90-port-separated-rankdrop-split.md\`;
- the uniform exact pair-score theorem.

Fix two literal target chords
\[
d_L=(z_L,w_L),\qquad d_R=(z_R,w_R)
\]
and one fixed relative output cell
\[
\Psi(x,y)=\psi_*,
\]
including the exact center translation
\[
T_*=C(y)-C(x)\ne0
\]
and the left/right physical one-port relative labels.

Let
\[
x=(X,j_1,j_2),\qquad
y=(Y,\ell_1,\ell_2).
\]

Assume the **left port** lies on the nontrivial reflection carrier.  Then
C02's one-port classification gives
\[
Y=2r_L-X,\qquad
\ell_1=2r_L-j_1,
\qquad
r_L=z_L-w_L,
\tag{1}
\]
together with the two fixed-target equations
\[
(X-r_L)^2=w_Lz_L,
\tag{2}
\]
\[
X^2+4Xw_L-5Xz_L+\kappa
+4w_L^2-10w_Lz_L+7z_L^2=0.
\tag{3}
\]

Because the target and \(\kappa\) are fixed, (2)--(3) leave only
\[
O_P(1)
\]
possible anchor pairs \((X,Y)\).

Now look at the **right** fixed relative-label equations in the two variables
\[
(j_2,\ell_2).
\]

By the same one-port birational/reflection theorem, for each fixed anchor
pair \(X,Y\) there are only two possibilities:

1. the right relative-label fibre is zero-dimensional, hence contains only
   \(O_P(1)\) pairs \((j_2,\ell_2)\);
2. it is positive-dimensional, in which case it is either the one-port
   identity lane or the one-port reflection lane.

The identity lane is incompatible with the live left reflection:
right identity forces
\[
Y=X,
\]
while left reflection gives
\[
Y=2r_L-X.
\]
Thus \(X=r_L\), and (2) gives
\[
w_Lz_L=0,
\]
excluded on the retained positive one-sign target chart.

The right reflection lane is exactly the already-paid
double-reflection sector.

Therefore, outside already-paid/deleted branches, the right gap pair
\[
(j_2,\ell_2)
\]
lies in an absolute finite menu.

For each such pair, the fixed exact translation \(T_*\) determines the
remaining reflected left gap \(j_1\) by a genuine cubic equation.

Indeed (1) implies
\[
Y-\ell_1=j_1-X=-(X-j_1),
\]
so
\[
P_\kappa(Y-\ell_1)
=
-P_\kappa(X-j_1).
\]
Hence
\[
\begin{aligned}
T_*
&=
C(y)-C(x)\\
&=
-2P_\kappa(X-j_1)
+
P_\kappa(Y-\ell_2)
-
P_\kappa(X-j_2).
\end{aligned}
\tag{4}
\]

All terms except \(j_1\) are now fixed.  Therefore
\[
\boxed{
P_\kappa(X-j_1)=\text{one prescribed constant},
}
\tag{5}
\]
which has at most three algebraic solutions and only \(O_P(1)\) physical
integer solutions on the retained injective tail.

Thus:

\[
\boxed{
\text{one nontrivial reflection port}
+
\text{fixed two-port relative output}
+
T_*\ne0
\Longrightarrow
M^{o(1)}
\text{ physical center pairs}.
}
\tag{6}
\]

The same proof applies with left/right interchanged.

Consequently every power-rich fixed-output CP90/C08 rank-drop component may
be assumed to satisfy simultaneously:

- both one-port Jacobians are nonzero;
- neither port lies on the nontrivial reflection translated-coincidence
  carrier;
- the pair rank drop comes only from the genuinely two-port
  label-only or score-coupled tangency equations.

This removes the entire reflection part of the finite carrier ledger.

---

## 1. Fixed target makes the reflection anchors finite

Equation (2) alone is quadratic in \(X\):
\[
X=r_L\pm\sqrt{w_Lz_L}.
\]

So even before imposing (3), there are at most two algebraic choices of the
source anchor.

Equation (3) only deletes choices.

Therefore the reflection carrier is large only in its source-gap parameter;
it is **not** large in the anchor parameter once the literal target chord is
fixed.

This distinction is exactly what makes the two-port assembly rigid.

---

## 2. Right-port fibre at fixed anchors

Fix one surviving pair \((X,Y)\).

The right one-port maps are
\[
j_2\mapsto F_X^R(j_2),
\qquad
\ell_2\mapsto F_Y^R(\ell_2).
\]

The fixed relative output requires
\[
F_Y^R(\ell_2)
=
(H_R,R_R)\cdot F_X^R(j_2)
\tag{7}
\]
for prescribed \((H_R,R_R)\).

C02 proves that both one-variable label curves are birational on the live
chart.  Hence an infinite/positive-dimensional solution set of (7) forces
the unique Möbius coincidence classified there:

- identity; or
- reflection.

All other components are zero-dimensional of bounded degree, hence contain
only \(O_P(1)\) residue pairs.

---

## 3. Mixed identity/reflection is impossible

If the right port is identity,
\[
Y=X.
\]

Combining with the left reflection equation
\[
Y=2r_L-X
\]
gives
\[
X=r_L.
\]

The left reflection condition
\[
(X-r_L)^2=w_Lz_L
\]
then gives
\[
w_Lz_L=0.
\]

On the physical positive tail,
\[
z_L,w_L>0,
\]
so this is impossible.

Before the tail reduction it is a fixed target-zero chart exception, already
part of the finite/deleted ledger.

---

## 4. Double reflection was already paid

If the right port is also reflection, the previous checkpoint proves
\[
r_L=r_R,
\]
\[
C(y)=-C(x),
\]
and hence
\[
C(x)=-T_*/2.
\]

The uniform exact pair-score theorem then gives only \(M^{o(1)}\) physical
center pairs.

Thus every positive-dimensional right-port alternative is already harmless.

---

## 5. Fixed T closes the remaining left gap

Once \((X,Y,j_2,\ell_2)\) is fixed, equation (4) is a single cubic equation
for
\[
u=X-j_1.
\]

Because \(P_\kappa\) is fixed of degree three,
\[
P_\kappa(u)=K_0
\]
has at most three algebraic roots.

On the standard monotone/injective physical tail it has at most one physical
integer root.

Then
\[
\ell_1=2r_L-j_1
\]
is fixed as well.

No new divisor or Fourier estimate is needed.

---

## 6. Updated rank-drop frontier

C08's port-separated ledger contains:

1. local one-port degeneration \(J_LJ_R=0\);
2. label-only tangency \(h_x\parallel h_y\);
3. score-coupled tangency
   \[
   \alpha_x-\alpha_y\in\operatorname{span}\{h_x,h_y\}.
   \]

The one-port translated-coincidence theorem had left one explicit
nontrivial reflection carrier.

This checkpoint shows that **any occurrence of that reflection carrier in a
fixed two-port relative-output fibre is already paid**.

Therefore the genuinely new P0 may be restricted to the chart where both
one-port maps are locally immersive and neither fixed relative-label
relation is reflection/identity-degenerate.

The next calculation should classify only the remaining two-port tangency
surfaces on that clean chart.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
