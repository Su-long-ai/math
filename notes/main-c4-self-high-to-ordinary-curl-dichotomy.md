# Self-high scalar parallelograms force broad physical ordinary curls

**Branch:** \`research/main-c4-high-compatible-books-20261204\`  
**Date:** 2026-12-04  
**Status:** PROVED exact bridge from the new self-high scalar popular core to the existing broad Hamiltonian-curl frontier. Main scalar theorem remains OPEN.

This note connects the two strongest private-\(C_4\) reductions which were
previously stated in different languages:

1. the new **self-high chord popular core**
   \[
   \mathcal K_V=\{q\ne0:r(q)>0,\ R_q\ge V\};
   \]
2. the existing **Hamiltonian ordinary-curl** decomposition used with the
   Lai--Wu two-dimensional cubic restriction theorem.

The bridge is exact.

Every rooted six-high hollow \(C_4\) produces one additive parallelogram
inside \(\mathcal K_V\),
\[
q_2-(q_2-h)=q_3-(q_3-h)=h,
\]
using the four actual non-anchor physical chords of the two faces adjacent
to the rooted edge.  Their ordinary chord gaps have one signed curl
\[
\Delta_J
=
J(q_2)-J(q_2-h)-J(q_3)+J(q_3-h),
\]
which is exactly the Hamiltonian ordinary curl of those four physical
edges (up to the fixed orientation convention).

For every prescribed \(\Delta_J\), Lai--Wu pays the entire eight-root
family.  Therefore any private-\(C_4\) counterfamily above target must be
broad in **actual ordinary curl** by an explicit amount.

No canonical chord representative is substituted for the actual selected
edge roots.

---

## 1. Actual four-chord parallelogram from one rooted hollow \(C_4\)

Root a twelve-score-distinct hollow tetrahedron at the actual selected edge
\[
01,
\qquad
h=v_1-v_0=P(y_{01})-P(x_{01})\ne0.
\]

Let the two other physical vertices be \(2,3\), and put
\[
q_2=v_2-v_0,
\qquad
q_3=v_3-v_0.
\]

Then the four non-anchor physical edge scores are
\[
q_2,\quad q_2-h,\quad q_3,\quad q_3-h.
\tag{1}
\]

On the six-high compatible-book core, all four values belong to
\[
\mathcal K_V.
\tag{2}
\]

They satisfy the exact additive parallelogram identity
\[
\boxed{
q_2-(q_2-h)-q_3+(q_3-h)=0.
}
\tag{3}
\]

Crucially, every term in (3) comes with the **actual selected ordered
two-root chord** from the hollow lift.

---

## 2. Ordinary curl of the same four actual chords

For an actual selected ordered chord \(e=(x_e,y_e)\), write
\[
J_e=y_e-x_e.
\]

Orient the four non-anchor edges as
\[
02,\ 12,\ 03,\ 13.
\]

Their ordinary Hamiltonian curl is
\[
\boxed{
\Delta_J
=
J_{02}-J_{12}-J_{03}+J_{13}.
}
\tag{4}
\]

This is exactly the degree-one signed moment of the same eight physical
roots whose cubic signed moment is zero by (3).

Thus one rooted \(C_4\) supplies an ordered eight-root system
\[
z_1,z_2,z_3,z_4;\ z_5,z_6,z_7,z_8
\]
with
\[
\boxed{
z_1+z_2+z_3+z_4
-z_5-z_6-z_7-z_8
=
\Delta_J,
}
\tag{5}
\]
and
\[
\boxed{
P(z_1)+P(z_2)+P(z_3)+P(z_4)
-
P(z_5)-P(z_6)-P(z_7)-P(z_8)
=
0.
}
\tag{6}
\]

After the standard affine depression of the cubic, the linear term in
\(P(X)=X^3+\kappa X\) is absorbed by (5), so prescribing \(\Delta_J\)
gives exactly the shifted two-dimensional cubic-curve \(L^8\) coefficient.

---

## 3. Fixed ordinary curl is paid by Lai--Wu

Let
\[
\eta_{\rm LW}=1/47500.
\]

The 2026 Lai--Wu theorem for the cubic curve
\[
m\mapsto(m,m^3)
\]
gives, for every \(\varepsilon>0\),
\[
I_8
\ll_\varepsilon
M^{1/2-\eta_{\rm LW}+\varepsilon}n^4.
\tag{7}
\]

A prescribed value of the linear signed moment (5) is one Fourier
coefficient of the same nonnegative \(L^8\) density.  Therefore the number
of actual ordered eight-root systems satisfying (5)--(6) for one fixed
\(\Delta_J\) is at most
\[
\boxed{
M^{1/2-\eta_{\rm LW}+o(1)}n^4.
}
\tag{8}
\]

The hollow/private/root-disjoint restrictions only reduce this count.

Once the four non-anchor edge chords are fixed, the rooted anchor edge and
the remaining diagonal edge \(23\) have only \(M^{o(1)}\) compatible
physical lifts under the current nonzero-score/hollow conventions.  Thus
(8) remains the correct bound for rooted canonical hollow lifts with one
prescribed ordinary curl, up to \(M^{o(1)}\).

This reproduces the existing fixed-curl terminal, now directly on the
self-high compatible-book core.

---

## 4. A curl-menu bound

Let
\[
\mathcal D_J
\]
be any set of allowed actual ordinary-curl values.

Then
\[
\boxed{
\#\{
\text{six-high rooted hollow lifts with }
\Delta_J\in\mathcal D_J
\}
\ll
M^{1/2-\eta_{\rm LW}+o(1)}
n^4|\mathcal D_J|.
}
\tag{9}
\]

To be below the private-\(C_4\) target
\[
M^{o(1)}nU^2,
\]
it suffices that
\[
\boxed{
|\mathcal D_J|
\le
M^{-1/2+\eta_{\rm LW}-o(1)}
\frac{U^2}{n^3}.
}
\tag{10}
\]

Thus the surviving bad family must use more than this many **actual**
ordinary-curl values.

No menu is selected after reading neighboring atlas records: \(\Delta_J\)
is a genuine physical label of the rooted \(C_4\) itself.

---

## 5. Exact compatibility with the self-high additive-energy reduction

The self-high reduction bounded the six-high family by additive
parallelograms in
\[
\mathcal K_V.
\]

For one scalar parallelogram
\[
q_1-q_2=q_3-q_4,
\qquad
q_i\in\mathcal K_V,
\tag{11}
\]
each nonzero score \(q_i\) has only
\[
M^{o(1)}
\]
actual ordered cubic-chord representations.  Therefore the set of possible
ordinary curls obtained by choosing actual physical representatives of
the four \(q_i\)'s has subpower multiplicity per physical four-chord
choice.

Conversely every rooted hollow \(C_4\) contributes exactly one such actual
choice.

So the scalar energy decomposition
\[
E^+(\mathcal K_V)
\]
may be refined without loss into actual ordinary-curl fibres
\[
\boxed{
E^+_{\rm phys}(\mathcal K_V)
=
\sum_{\Delta}
E_{\Delta},
}
\tag{12}
\]
where
\[
E_\Delta
\ll
M^{1/2-\eta_{\rm LW}+o(1)}n^4
\tag{13}
\]
for every \(\Delta\).

This is the exact information discarded by the pure scalar bounds
\[
E^+(\mathcal K_V)\ll n^6
\]
at critical height.

---

## 6. Critical-scale interpretation

At
\[
M\asymp n^2,
\qquad
U\asymp n^2,
\]
the threshold (10) becomes
\[
\boxed{
|\mathcal D_J|
\le
n^{2\eta_{\rm LW}-o(1)}
}
\tag{14}
\]
for the paid short-menu branch.

Therefore a top-scale bad private-\(C_4\) family must spread over at least
\[
\boxed{
n^{2/47500-o(1)}
}
\tag{15}
\]
distinct actual ordinary Hamiltonian curls.

The saving is tiny but fixed-power and genuine.

This is exactly where the new self-high scalar normal form reaches the
older broad-curl frontier.

---

## 7. Why this still does not close the broad branch

Equation (15) alone is not enough.

The existing generic coupled-curl recovery needs all three ordinary curls
and all three quadratic curls (or an equivalent bounded-degree critical
carrier split).  A single ordinary curl may vary broadly while the full
six-curl tuple still occupies a large support.

Likewise the Lai--Wu theorem gains its power precisely by retaining the
ordinary coordinate.  Summing \(\Delta_J\) over a support as large as
(15) may consume that gain.

So the next theorem must exploit **simultaneous curl information**, e.g.

1. prove that broadness in the three rooted self-high parallelograms forces
   broadness of the full six-curl tuple and then use generic finite
   recovery;
2. couple one broad ordinary curl to the corresponding quadratic face
   label via the rooted face-label convolution;
3. show that a power-large family with broad \(\Delta_J\) lies on the
   already-isolated coupled-curl critical determinant.

---

## 8. Updated private-\(C_4\) normal form

After all current payments, a hypothetical bad short-\(C_4\) family may be
assumed to have simultaneously:

- all six scalar differences in the self-high chord set \(\mathcal K_V\);
- every one of the six differences popular in \(\mathcal K_V\) with
  codegree \(>M^{-o(1)}U/\sqrt n\);
- broad actual ordinary Hamiltonian curl support beyond (10) for each
  rooted Hamiltonian orientation;
- broad joint ordinary/quadratic face-label convolution unless it falls in
  the already-paid short joint-curl menu;
- generic finite recovery from the full six-curl tuple away from the
  bounded-degree coupled-curl critical carrier.

This is the current narrowest positive private-\(C_4\) residual.

**Main scalar theorem remains OPEN.**
