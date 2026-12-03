# C03 checkpoint 19 — row-normalized zero-mode excess forces cross-affine-center wedges

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED normalization bridge using C04 checkpoint 14. Scalar eighth remains OPEN.

C03 checkpoint 18 reduces the harmonic obstruction to the single switching zero mode \(\gamma=0\). C04 checkpoint 14 now proves that, for one source record on a fixed exact level, the exact affine-center color

\[
\boxed{
\kappa(r,s)
=
\bigl(
\tau(r,s),\,
\Delta\Tau(r,s),\,
\Theta_{\mathbf Q}(r,s)
\bigr)
}
\]

has absolute physical fibre at most \(96\), and the reverse degree is also at most \(96\).

This checkpoint inserts that theorem into the genuine row-normalized Cartesian amplification.

The result is:

> a supercritical fixed-\((p,t)\) endpoint-disjoint cell cannot obtain its quadratic two-step mass from repeated use of one affine-center color. A power-scale portion is carried by wedges whose two arms have **different**
> \[
> (\tau,\Delta\Tau,\Theta_{\mathbf Q})
> \]
> colors.

Thus the switching zero-mode obstruction is converted into a physical **cross-affine-center coherence** problem with the original reciprocal row weights intact.

## 1. Fixed first-prime / exact-level cell

Fix one genuine first prime \(p\) and one nonzero exact carry \(t\).

For each score row \(g\), let

\[
\mathcal R_g(t)
\]

be the retained four-distinct physical records at level \(t\), and let

\[
N_g=|\mathcal R_g|
\]

be the original A01 row population before fixing \(t\).

Use the integrated fixed-level row bound

\[
\boxed{
C_g(t):=|\mathcal R_g(t)|
\le
D N_g,
\qquad
D=M^{o(1)}.
}
\tag{1}
\]

Also

\[
\boxed{
\sum_gN_g=n^2.
}
\tag{2}
\]

For \(g\ne h\), let \(A_{g,h}\) count ordered endpoint-disjoint pairs

\[
(r,s)\in
\mathcal R_g(t)\times\mathcal R_h(t).
\]

Define

\[
Q_{g,h}
=
\frac{A_{g,h}}{N_gN_h}
\]

and total endpoint-disjoint normalized mass

\[
\boxed{
S
=
\sum_{g\ne h}Q_{g,h}.
}
\tag{3}
\]

This is the same genuine row-normalized quantity used in C04 checkpoint 12.

## 2. Reciprocal-row neighbour load

For one center record

\[
r\in\mathcal R_g(t),
\]

put

\[
L(r)
=
\sum_{h\ne g}
\sum_{\substack{s\in\mathcal R_h(t)\\s\cap r=\varnothing}}
\frac1{N_h}.
\tag{4}
\]

Let

\[
d_g=\sum_{h\ne g}Q_{g,h}.
\]

Then

\[
\sum_{r\in\mathcal R_g(t)}L(r)
=
N_gd_g.
\tag{5}
\]

Cauchy plus (1) gives

\[
\sum_{r\in\mathcal R_g(t)}L(r)^2
\ge
\frac{N_gd_g^2}{D}.
\tag{6}
\]

Hence the weighted Cartesian two-step mass

\[
\mathcal P
=
\sum_g
\frac1{N_g^2}
\sum_{r\in\mathcal R_g(t)}
L(r)^2
\]

satisfies

\[
\boxed{
\mathcal P
\ge
\frac{S^2}{Dn^2}.
}
\tag{7}
\]

Every monomial is a genuine physical wedge

\[
s-r-u
\]

with exact weight

\[
\boxed{
\frac1{N_g^2N_{h(s)}N_{h(u)}}.
}
\tag{8}
\]

No dyadic row replacement or crossed-row normalization is used.

## 3. Resolve each atom edge by the exact affine-center color

For an ordered endpoint-disjoint pair \((r,s)\) on the same level \(t\), define

\[
\kappa(r,s)
=
\left(
\tau(r,s),
z(r,s),
\Theta(r,s)
\right),
\tag{9}
\]

where

\[
\tau(r,s)
=
T(U_s)-T(U_r),
\]

\[
z(r,s)
=
\Tau(s)-\Tau(r),
\]

and

\[
\Theta(r,s)
=
\Theta_{\mathbf Q}(r,s)
\]

is C04/A05's exact rational affine center.

C04 checkpoint 14 proves

\[
\boxed{
r,\ t,\ \kappa
\text{ fixed}
\Longrightarrow
\#\{s:\kappa(r,s)=\kappa\}
\le96.
}
\tag{10}
\]

The same theorem holds in reverse.

For fixed \(r\), resolve

\[
L(r)=\sum_\kappa L_\kappa(r),
\]

where

\[
L_\kappa(r)
=
\sum_{\substack{
s\cap r=\varnothing\\
\kappa(r,s)=\kappa
}}
\frac1{N_{h(s)}}.
\tag{11}
\]

Since every \(N_h\ge1\), (10) gives

\[
\boxed{
L_\kappa(r)\le96.
}
\tag{12}
\]

All first-prime, row, endpoint-disjoint and support restrictions only thin the fibre.

## 4. Same-affine-center wedges are only linear in the original mass

Define the same-color part of the Cartesian wedge energy:

\[
\mathcal P_{\rm same}
=
\sum_g
\frac1{N_g^2}
\sum_{r\in\mathcal R_g(t)}
\sum_\kappa L_\kappa(r)^2.
\tag{13}
\]

By (12),

\[
\sum_\kappa L_\kappa(r)^2
\le
96
\sum_\kappa L_\kappa(r)
=
96L(r).
\]

Therefore

\[
\begin{aligned}
\mathcal P_{\rm same}
&\le
96
\sum_g
\frac1{N_g^2}
\sum_{r\in\mathcal R_g(t)}
L(r)\\
&=
96
\sum_g\frac{d_g}{N_g}\\
&\le
96
\sum_gd_g\\
&=
\boxed{96S}.
\end{aligned}
\tag{14}
\]

Thus one exact affine-center color cannot account for the quadratic amplification.

## 5. Cross-affine-center wedges dominate every fixed-power excess

Put

\[
\mathcal P_{\rm cross}
=
\mathcal P-\mathcal P_{\rm same}.
\]

Combining (7) and (14),

\[
\boxed{
\mathcal P_{\rm cross}
\ge
\frac{S^2}{Dn^2}
-
96S.
}
\tag{15}
\]

If

\[
\boxed{
S\ge n^{2+\eta-o(1)}
}
\tag{16}
\]

for a fixed \(\eta>0\), then \(D=M^{o(1)}\) and

\[
\frac{S^2}{Dn^2}
\gg
96S
\]

by \(n^{\eta-o(1)}\).

Hence

\[
\boxed{
\mathcal P_{\rm cross}
\ge
n^{2+2\eta-o(1)}.
}
\tag{17}
\]

Every wedge counted in (17) has

\[
\boxed{
\kappa(r,s)\ne\kappa(r,u).
}
\tag{18}
\]

That is, its two physical arms have different exact

\[
(\tau,\Delta\Tau,\Theta_{\mathbf Q})
\]

colors.

## 6. Why this is the correct physical form of the gamma=0 obstruction

Checkpoint 18 identifies the switching zero mode as the loss caused by summing the pair-score shift \(\Delta C\) before exploiting an additional non-coboundary coordinate.

Here

\[
\tau=\Delta T(U)
\]

is exactly that outer pair-score shift.

If a supercritical cell were concentrated in one fixed

\[
(\tau,z,\Theta)
\]

color, C04 checkpoint 14 would make that color an absolute bounded-degree operator and (14) would keep its two-step energy linear.

Therefore any fixed-power zero-mode excess is forced into **interaction between different affine-center colors**.

This is stronger than the statement that many colors merely occur: the cross-color pairs themselves carry the quadratic row-normalized mass.

## 7. Compatibility with the C04 synchronized-book switch

C04 checkpoint 13 proves that a Cartesian wedge

\[
s-r-u
\]

switches bijectively, with the center \(r=(c,c')\) fixed, to two synchronized rooted B09 books

\[
(c,d_s),\ (c,d_u)
\]

and

\[
(c',d'_s),\ (c',d'_u),
\]

with exact crossed levels

\[
m_s,\quad m_u.
\]

The original wedge weight (8) is transported exactly.

Hence the cross-affine-center mass (17) may be carried into the synchronized B09 books without changing

- the true first prime \(p\);
- the native exact level \(t\);
- the original row populations \(N_g,N_h\);
- the two distinct affine-center colors.

No crossed-row population is introduced.

## 8. What is now eliminated

For a fixed-power supercritical cell, the following explanations are impossible:

1. **one exact switching shift \(\tau\)** carries the quadratic excess;
2. **one exact affine-center color \((\tau,z,\Theta)\)** carries the quadratic excess;
3. hidden continuation multiplicity inside one such color carries the excess.

All are at most linear in \(S\).

The surviving obstruction is genuinely cross-color.

## 9. Relation to C01 two-center exact-shift Sidon

C01's newest two-center-book theorem proves that, once a genuine induced two-center book has been extracted, one fixed exact switching shift \(\tau\) occurs only \(M^{o(1)}\) times and

\[
\sum_\tau |\nu(\tau)|^2
\le
M^{o(1)}K^2.
\]

That theorem is fully consistent with (17): the cross-color mass cannot be explained by exact-\(\tau\) collapse even after the carrier is upgraded to a two-center book.

Thus the remaining coherence is across **different exact shifts and different affine centers**, precisely the zero-mode phenomenon.

## 10. Updated successor

The next integration step should work in the **fourth trace** of the cross-color synchronized-book operator.

A large cross-color wedge family can only remain coherent if many pairs of colors

\[
\kappa_1\ne\kappa_2
\]

recombine into rectangles/cycles.

C01 has already closed the complete algebraic identity branch of the corresponding equal-voltage Jacobi traces by fixed-voltage divisor thinness.

Therefore the next falsifiable target is:

> map a power-scale portion of (17), with bounded multiplicity and exact row weights, to the globally full-label-rainbow / boundary-code-injective theta used by C01; then the only remaining term is the incomplete nondegenerate Jacobi character restriction, not another normalization or multiplicity issue.

This checkpoint supplies the normalization-safe cross-affine-center input for that step.