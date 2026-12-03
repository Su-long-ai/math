# C03 checkpoint 15 — fixed outer pair + one canonical full label has constant all-carry inner fibre

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED dual all-carry bounded-charge theorem and application to the collision-biased theta. Scalar eighth remains OPEN.

C01 checkpoint 11 proves the following orientation:

> fixed cross anchors \((y,z)\) + one canonical B03 single full label \((a,U,V)\) \(\Rightarrow\) at most two moving \((x,w)\) across all exact carries.

The collision-biased theta from C03 checkpoints 13--14 has the **outer pair vertices fixed** and the common inner pair \(V_{\rm pair}\) moving. The exact dual statement also holds:

\[
\boxed{
\text{fixed outer pair }(x,w)
+
\text{fixed }(a,U,V)
\Longrightarrow
\le2\text{ inner pairs }(y,z)
}
\tag{1}
\]

with no exact carry fixed.

Consequently each arm of the polynomial theta is automatically full-label-rich.

## 1. Canonical label convention

For a physical signed four-root transition
\[
r=(x,y,z,w)
\]
write
\[
j=x-y,
\qquad
j'=z-w,
\]
\[
q=P[x,y],
\qquad
q'=P[z,w].
\]

Use the deterministic canonical B03 direction
\[
(1,a),
\qquad
a\in\{1,\dots,p-1\},
\]
with exact lifts
\[
\boxed{
U=\frac{j-a j'}p,
}
\tag{2}
\]
\[
\boxed{
V=\frac{q'-a q}p.
}
\tag{3}
\]

On the live nonzero-cofactor generic branch,
\[
a\ne1.
\]

The exact carry
\[
t=P(x)-P(y)-P(z)+P(w)
\]
is **not** fixed in this theorem.

## 2. Fixing the outer pair gives one exact affine line for the inner pair

Fix
\[
x,\quad w,\quad a,\quad U.
\]

Equation (2) is
\[
x-y-a(z-w)=pU.
\]

Therefore
\[
\boxed{
y+a z
=
x+a w-pU
=:c.
}
\tag{4}
\]

Equivalently,
\[
\boxed{
y=c-a z.
}
\tag{5}
\]

Thus the moving inner pair \((y,z)\) lies on one exact integer affine line.

This is the outer-pair dual of C01 checkpoint 11's relation
\[
x=c'-aw
\]
when the cross anchors \((y,z)\) are fixed.

## 3. The second lift is a genuine quadratic in the inner parameter

Let
\[
P(X)=A X^3+B X^2+C X+D,
\qquad A\ne0.
\]

The cubic divided difference is
\[
P[r,s]
=
A(r^2+rs+s^2)+B(r+s)+C.
\tag{6}
\]

With \(y=c-a z\), define
\[
q'(z)=P[z,w],
\qquad
q(z)=P[x,c-a z].
\]

The second lift equation is
\[
\boxed{
q'(z)-a q(z)=pV.
}
\tag{7}
\]

The coefficient of \(z^2\) in \(q'(z)\) is
\[
A.
\]

The coefficient of \(z^2\) in \(q(z)\) comes from \(y^2=(c-a z)^2\) and is
\[
Aa^2.
\]

Hence the coefficient of \(z^2\) in the left side of (7) is
\[
\boxed{
A(1-a^3).
}
\tag{8}
\]

Because \(a\) is the least positive integer representative and
\[
a\ne1,
\]
the integer \(1-a^3\) is nonzero.

Thus (7) is a genuine quadratic polynomial equation in \(z\).

Therefore
\[
\boxed{
\#\{z\in\mathbf Z:(7)\text{ holds}\}\le2.
}
\tag{9}
\]

For each such \(z\), equation (5) fixes \(y\).

This proves (1).

No divisor estimate and no exact-carry restriction is used.

## 4. Exact carry is a genuine cubic on a fixed outer first line

Fix only the outer pair and the canonical **first line**
\[
(x,w,a,U),
\]
so \(y=c-a z\) but allow the second lift \(V\) to vary.

The exact carry is
\[
t(z)
=
P(x)-P(c-a z)-P(z)+P(w).
\tag{10}
\]

Its cubic coefficient is
\[
A a^3-A
=
\boxed{
A(a^3-1).
}
\tag{11}
\]

Hence for \(a\ne1\),
\[
\boxed{
\deg_z t=3.
}
\tag{12}
\]

So one exact carry occurs at most three times on a fixed outer first line:
\[
\boxed{
t(z)=t_0
\Longrightarrow
\#\{z\}\le3.
}
\tag{13}
\]

Together with §3:

- fixed full label \((a,U,V)\): at most \(2\) inner pairs;
- fixed first line \((a,U)\) and exact carry \(t\): at most \(3\) inner pairs.

## 5. Apply to one arm of the collision-biased theta

Checkpoint 14 gives fixed distinct outer pair vertices
\[
U_0,\quad U_1
\]
and a common-neighbour set
\[
\mathcal V
\]
with weighted/support scale
\[
|\mathcal V|
\ge
L
=
n^{2\eta-o(1)}
\tag{14}
\]
after the unit edge-cap bookkeeping.

For each
\[
V_{\rm pair}\in\mathcal V,
\]
the first arm
\[
U_0\leftrightarrow V_{\rm pair}
\]
has one deterministic canonical label
\[
\ell_0(V_{\rm pair})
=
(a_0,U_0^{\rm lift},V_0^{\rm lift}).
\]

By (1), one fixed label occurs on at most two common neighbours.

Therefore
\[
\boxed{
\#\{\ell_0(V_{\rm pair}):V_{\rm pair}\in\mathcal V\}
\ge
L/2.
}
\tag{15}
\]

The symmetric argument on the second fixed outer pair gives
\[
\boxed{
\#\{\ell_1(V_{\rm pair}):V_{\rm pair}\in\mathcal V\}
\ge
L/2.
}
\tag{16}
\]

Even stronger, one fixed **joint** label pair
\[
(\ell_0,\ell_1)
\]
has fibre at most \(2\), because fixing \(\ell_0\) already has fibre at most \(2\). Hence
\[
\boxed{
\#\{
(\ell_0(V),\ell_1(V)):
V\in\mathcal V
\}
\ge
L/2.
}
\tag{17}
\]

Thus the collision-energy theta is full-label-rich on **both arms simultaneously**.

## 6. Phase / first-lift / second-lift trichotomy on each fixed outer arm

Consider one arm and suppress the arm index.

Let
\[
R
=
\#\{\text{distinct full labels }(a,U,V)\}.
\]

Put
\[
L_1
=
\#\{\text{distinct first lines }(a,U)\}.
\]

Choose the threshold
\[
R^{2/3}.
\]

### Case A — many first lines

If
\[
L_1\ge R^{2/3},
\]
then
\[
\#\{a\}\cdot\#\{U\}
\ge
R^{2/3}.
\]

The cofactor phase
\[
\lambda=a-a^{-1}
\]
has fibres at most \(2\) in \(a\). Therefore
\[
\boxed{
\max(
\#\{\lambda\},
\#\{U\}
)
\ge
R^{1/3-o(1)}.
}
\tag{18}
\]

So the arm is phase-rich or first-lift-rich.

### Case B — one first line is second-lift-rich

If
\[
L_1<R^{2/3},
\]
some fixed first line \((a,U)\) supports more than
\[
R^{1/3}
\]
distinct full labels.

Since \(a,U\) are fixed, their distinctness is exactly distinct second lifts \(V\):
\[
\boxed{
\#\{V\}
\ge
R^{1/3}.
}
\tag{19}
\]

By the cubic carry fibre (13), the same subfamily realizes
\[
\boxed{
\gg R^{1/3}
}
\tag{20}
\]
distinct exact carries up to an absolute factor \(3\).

Hence every fixed outer arm of the collision-biased theta contains a polynomial substructure that is

\[
\boxed{
\text{phase-rich}
\quad\text{or}\quad
\text{first-lift-rich}
\quad\text{or}\quad
\text{fixed-line second-lift/carry-rich}.
}
\tag{21}
\]

With
\[
R\ge L/2=n^{2\eta-o(1)},
\]
the guaranteed richness scale is
\[
\boxed{
n^{2\eta/3-o(1)}.
}
\tag{22}
\]

## 7. Relation to C04's two-axis replication theorem

C04 checkpoint 09 proves that, for one fixed canonical full label, the incidence graph between

- compressed cross-anchor;
- exact carry

has Schur norm \(M^{o(1)}\).

The present theorem is complementary:

- C04 fixes the **label** and varies the anchors/carry;
- C03 fixes the **outer pair** and varies the inner pair/carry.

Both axes are bounded-charge.

Therefore a polynomial collision-biased theta cannot hide its size in repeated use of one canonical full label on either arm.

The remaining power must lie in coherence **between distinct labels**, exactly the phase/lift lanes isolated by C04.

## 8. Updated two-arm object

Combining checkpoints 14--15, the live theta may be assumed to have:

- fixed \(U_0,U_1\);
- nonzero
  \[
  \Delta=T(U_0)-T(U_1);
  \]
- polynomially many distinct exact carries
  \[
  t_1=t_0-\Delta;
  \]
- on the standard heavy-deletion scale, distinct genuine arm primes
  \[
  p_0\ne p_1;
  \]
- polynomially many distinct canonical full labels on **each** arm;
- polynomial phase / first-lift / second-lift spread on each arm.

This is now strictly stronger than the generic multi-carry theta required by the current C01/C04 successor tree.

## 9. Next

The highest-value successor is a **joint two-arm phase/lift correspondence**.

For fixed outer pair vertices \(U_0,U_1\) and common inner \(V_{\rm pair}\), the two canonical labels are not independent: they are computed from the same two inner roots.

The next theorem should eliminate those inner roots and derive an exact algebraic relation between
\[
(a_0,U_0^{\rm lift},V_0^{\rm lift})
\quad\text{and}\quad
(a_1,U_1^{\rm lift},V_1^{\rm lift}),
\]
together with
\[
t_0-t_1=\Delta.
\]

A bounded-degree joint correspondence would turn (17) into genuine two-line codegree rigidity; an identity family would identify the next obstruction explicitly.