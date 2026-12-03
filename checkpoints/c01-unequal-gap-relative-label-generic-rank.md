# C01 checkpoint — unequal-gap two-source relative-label map is always generically finite

**Status: PROVED generic-rank theorem for the final C04 CP69 unequal-gap source-pair case. Scalar eighth remains OPEN only on special contracted target fibres / critical curves.**

C04 checkpoint 69 proves the two-source physical relative-label map
\[
d\longmapsto
\left(
\Delta\zeta(d),
\frac{\theta(c_2,d)}{\theta(c_1,d)}
\right)
\]
has bounded fibres when the two source chords have the same oriented gap.

Its stated remaining local gap is
\[
j_1\ne j_2.
\]

This checkpoint proves that for **every** live unequal-gap source pair, the
same map has nonzero Jacobian as a rational map of the target midpoint-gap
plane.

Thus no unequal-gap source pair can make the whole two-dimensional map
rank-one.

Equivalently:

\[
\boxed{
j_1\ne j_2
\Longrightarrow
(u,r)\mapsto
\left(
\Delta\zeta,
\theta_2/\theta_1
\right)
\text{ is generically finite.}
}
\]

There is no normalized-row, equal-score, or other source-side exceptional
hypersurface in this generic-rank statement.

The only unresolved fibres are special positive-dimensional fibres contained
in the bounded-degree **critical target divisor** of this generically finite
map.

---

## 1. Midpoint-gap coordinates

Work with the depressed cubic
\[
P_\kappa(X)=X^3+\kappa X.
\]

Write the two fixed source chords as
\[
c_i=
\left(
m_i+\frac{j_i}{2},
m_i-\frac{j_i}{2}
\right),
\qquad
j_i\ne0,
\qquad i=1,2.
\]

Their cubic scores are
\[
G_i
=
j_i\left(
3m_i^2+\frac{j_i^2}{4}+\kappa
\right).
\]

Write the moving target chord as
\[
d=
\left(
u+\frac r2,
u-\frac r2
\right).
\]

On the live B04 chart
\[
r\ne0,\qquad r\ne j_1,j_2.
\]

Put
\[
G_d
=
r\left(
3u^2+\frac{r^2}{4}+\kappa
\right).
\]

The two physical voltages are
\[
\zeta_i(d)
=
\frac{r(G_i-G_d)}{j_i-r}.
\]

Hence
\[
H(u,r)
:=
\Delta\zeta(d)
=
\zeta_1(d)-\zeta_2(d).
\]

Let
\[
R(u,r)
:=
\frac{\theta(c_2,d)}{\theta(c_1,d)}
\]
be the genuine B09 quotient-phase ratio.

---

## 2. Leading asymptotic of the voltage difference

Keep \(r\) fixed and let
\[
u\to\infty.
\]

Since
\[
G_d=3ru^2+O_r(1),
\]
we get
\[
\begin{aligned}
H(u,r)
&=
-3r^2u^2
\left(
\frac1{j_1-r}-\frac1{j_2-r}
\right)
+O_r(1)\\
&=
\boxed{
\frac{3r^2(j_1-j_2)}
{(j_1-r)(j_2-r)}
u^2
+O_r(1).
}
\end{aligned}
\]

Therefore
\[
\boxed{
\partial_u H
=
\frac{6r^2(j_1-j_2)}
{(j_1-r)(j_2-r)}
u
+O_r(1).
}
\tag{1}
\]

In particular the leading \(u\)-dependence is nonzero precisely when
\[
j_1\ne j_2.
\]

---

## 3. Leading asymptotic of one physical quotient phase

C04 CP69 gives the exact midpoint-gap formula
\[
\theta(m,j;u,r)
=
\frac{N_m(u)}{D_m(u)},
\]
where
\[
\deg_uN_m=5,
\qquad
\deg_uD_m\le2.
\]

Reading the leading coefficients from that exact formula gives
\[
N_m(u)
=
96j\,u^5+O_r(u^4),
\]
while
\[
D_m(u)
=
-8j
\bigl(j^2+4\kappa+12m^2\bigr)
(2j+r)\,
u^2
+O_r(u).
\]

Thus, away from the already-separated finite denominator lanes,
\[
\boxed{
\theta(m,j;u,r)
=
-\frac{12}{
\bigl(j^2+4\kappa+12m^2\bigr)(2j+r)
}
u^3
\left(1+O_r(u^{-1})\right).
}
\tag{2}
\]

Put
\[
A_i
=
j_i^2+4\kappa+12m_i^2.
\]

On a live nonzero source row,
\[
A_i
=
4G_i/j_i
\ne0.
\]

Equation (2) yields
\[
R(u,r)
=
R_0(r)
\left(1+O_r(u^{-1})\right),
\]
with
\[
\boxed{
R_0(r)
=
\frac{
A_1(2j_1+r)
}{
A_2(2j_2+r)
}.
}
\tag{3}
\]

Differentiate:
\[
\boxed{
R_0'(r)
=
\frac{
2A_1(j_2-j_1)
}{
A_2(2j_2+r)^2
}.
}
\tag{4}
\]

So for
\[
j_1\ne j_2,
\]
the limiting phase ratio is already nonconstant in the target gap \(r\).

No source score relation is needed.

---

## 4. Jacobian leading term

Let
\[
J(u,r)
=
\det
\frac{\partial(H,R)}{\partial(u,r)}
=
H_uR_r-H_rR_u.
\]

From (1)--(4),

- \(H_u\asymp u\);
- \(R_r=R_0'(r)+O(u^{-1})\);
- \(H_r=O(u^2)\);
- \(R_u=O(u^{-2})\).

Therefore the second product contributes only \(O(1)\), while the first
has a genuine linear term.

Explicitly:
\[
\boxed{
J(u,r)
=
-\frac{
12r^2(j_1-j_2)^2A_1
}{
A_2
(j_1-r)(j_2-r)
(2j_2+r)^2
}
u
+O_r(1).
}
\tag{5}
\]

Every displayed denominator is part of the standard finite B04/B09 bad
menu, and every numerator factor is nonzero on the live unequal-gap,
nonzero-row chart.

Hence
\[
\boxed{
J(u,r)\not\equiv0
}
\tag{6}
\]
for every live source pair with
\[
j_1\ne j_2.
\]

---

## 5. Consequence: generic finite fibres for all unequal-gap source pairs

The map
\[
\Phi_{c_1,c_2}:
(u,r)
\mapsto
(H,R)
\]
is a bounded-degree rational map between two-dimensional varieties.

Equation (6) proves its differential has full rank on a nonempty Zariski-open
set.

Therefore
\[
\boxed{
\Phi_{c_1,c_2}
\text{ is generically finite}
}
\tag{7}
\]
for every live unequal-gap source pair.

Since all defining rational functions have fixed degree, the generic fibre
has
\[
O_P(1)
\]
geometric points.

At physical resolution this is
\[
M^{o(1)}.
\]

---

## 6. No source-side exceptional family remains at generic rank

This is stronger than a statement of the form

> generic source pairs are fine, except a bounded-degree source locus.

There is no such source locus.

The full source-side split is now:

### Same gap
\[
j_1=j_2
\]
handled by C04 CP69, with only the signed-reflection ambient obstruction,
already excluded by canonical signed-root injectivity.

### Unequal gap
\[
j_1\ne j_2
\]
the map is always generically finite by (5).

So the final CP69 local problem is no longer source classification.

It is only:

\[
\boxed{
\text{can a generically finite unequal-gap map have a special
positive-dimensional fibre carrying the physical book?}
}
\tag{8}
\]

---

## 7. Critical target divisor

Clear the fixed denominators in the Jacobian \(J\).

Because the formulas have bounded degree, the critical locus
\[
\mathcal K_{c_1,c_2}
=
\{(u,r):J(u,r)=0\}
\]
is one bounded-degree algebraic curve (plus the already-deleted denominator
components).

Any positive-dimensional fixed-\((H,R)\) fibre must lie inside
\[
\mathcal K_{c_1,c_2}.
\]

Thus the unresolved unequal-gap branch is reduced to a bounded-degree
**target-side contracted-curve problem**.

This is substantially smaller than the previous unrestricted two-source
problem.

---

## 8. Exact next acceptance gate

To complete C04 CP69 it is enough to prove one of:

1. no irreducible component of
   \[
   \mathcal K_{c_1,c_2}
   \]
   is simultaneously a level set
   \[
   H=H_0,\qquad R=R_0;
   \]
2. every such contracted component belongs to an already-paid physical menu
   (shared root, zero/constant phase, signed reflection, etc.);
3. the canonical synchronized CRT outer-book support meets every contracted
   component in only \(M^{o(1)}\) points.

No further generic source-pair algebra is needed.

If one of these holds, the unequal-gap port also has \(M^{o(1)}\) relative
fibres, and CP69's own Section 9 yields the desired
\[
K^{-1+o(1)}
\]
delocalization of the complete CRT reservoir.
