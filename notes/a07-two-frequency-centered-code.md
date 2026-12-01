# A07 — subpower exact \((\delta,W,\alpha)\) switching code

**Status: PROVED.**  This sharpens the A02 linear
\((t,\delta,W_\square)\)-fibre by retaining one exact ordinary-sum switching
coordinate.

Work in depressed coordinates
\[
f(u)=u^3+\kappa u
\]
and one prescribed nonzero scalar level
\[
t=f(u_1)-f(u_2)-f(u_3)+f(u_4).
\]

For a record write the same-sign outer and inner pairs
\[
U=(u_1,u_4),\qquad V=(u_2,u_3),
\]
with
\[
T(U)=f(u_1)+f(u_4),\qquad
Q(U)=u_1^2+u_4^2,\qquad
s(U)=u_1+u_4,
\]
and similarly for \(V\).

For two records \(r_0,r_1\) on the same level put
\[
\delta=T(U_1)-T(U_0)=T(V_1)-T(V_0),
\]
\[
\xi=3\,[Q(U_1)-Q(U_0)],
\qquad
\zeta=3\,[Q(V_1)-Q(V_0)],
\]
\[
W_\square=-\xi\zeta,
\]
and retain the exact outer ordinary-sum shift
\[
\alpha=s(U_1)-s(U_0).
\]

## 1. Fixed \((t,\delta,W,\alpha)\) has subpower fibre

Assume
\[
\delta\ne0,\qquad W_\square\ne0.
\]

Factor
\[
\xi\zeta=-W_\square.
\]
There are only \(M^{o(1)}\) signed integer factorizations.

For one fixed factor \(\xi\), the outer pair-pair has the complete exact
three-coordinate moment shift
\[
\left(
\Delta s(U),\,
\Delta Q(U),\,
\Delta T(U)
\right)
=
\left(
\alpha,\,
\xi/3,\,
\delta
\right).
\]

A07's theorem
\`notes/a07-fixed-level-moment-shift-code.md\`
already proves that a fixed nonzero outer moment shift has only
\[
M^{o(1)}
\]
**full same-level record-pair** lifts: the outer four endpoints have fixed
ordinary, square and cubic defects, hence fixed resultant; after choosing
them, the fixed scalar level pins the two inner pair scores separately.

Therefore, after summing the divisor-many choices of \(\xi\),
\[
\boxed{
N_t(\delta,W_\square,\alpha)
\ll_{P,\eta}M^\eta,
\qquad
\delta W_\square\ne0.
}
\tag{1}
\]

The same argument with the two sides exchanged gives the identical inner
code
\[
\boxed{
N_t(\delta,W_\square,\beta)
\ll M^\eta,
\qquad
\beta=\Delta s(V).
}
\tag{2}
\]

This improves A02's
\[
N_t(\delta,W_\square)\ll M^\eta n
\]
by the full exposed-root factor responsible for that linear bound.

## 2. Equivalent unsigned/ordinary-defect formulation

For one record define
\[
\Sigma=s(U)+s(V),\qquad
h=s(U)-s(V).
\]
For a pair of records,
\[
\alpha=\frac{\Delta\Sigma+\Delta h}{2},
\qquad
\beta=\frac{\Delta\Sigma-\Delta h}{2}.
\tag{3}
\]

Hence either one of the exact combinations
\[
\Delta\Sigma+\Delta h
\quad\text{or}\quad
\Delta\Sigma-\Delta h
\]
may replace \(\alpha\) or \(\beta\) in (1)--(2), up to the harmless factor
two and the automatic parity constraint.

In particular
\[
\boxed{
N_t(\delta,W_\square,\Delta\Sigma,\Delta h)
\ll M^\eta.
}
\tag{4}
\]

## 3. Almost quadratic exact three-label support on a bad level

Let a marked fixed nonzero level contain \(m\) records.

A07 already proved
\[
\#\{\delta=0\}
+
\#\{W_\square=0\}
\ll M^\eta m.
\]
For a fixed-power bad level
\[
m\ge n^{1+\delta_0},
\]
this is \(o(m^2)\).

Apply (1) to the remaining ordered record pairs.  We obtain
\[
\boxed{
\#\operatorname{supp}_{\mathbf Z^3}
(\delta,W_\square,\alpha)
\gg
M^{-\eta}m^2.
}
\tag{5}
\]

Likewise
\[
\boxed{
\#\operatorname{supp}_{\mathbf Z^3}
(\delta,W_\square,\beta)
\gg
M^{-\eta}m^2.
}
\tag{6}
\]

The corresponding exact energies are near minimal:
\[
\boxed{
\sum_{\delta,W,\alpha}
N_t(\delta,W,\alpha)^2
\ll
M^\eta m^2,
}
\tag{7}
\]
and identically for \(\beta\).

Thus the previous \(m^2/n\) support in \((\delta,W)\) was losing exactly
the ordinary-sum switching coordinate.

## 4. Fourier significance

The new code is not merely another algebraic support statement.

The coordinate
\[
\delta
\]
is the exact cubic Fourier switching frequency already identified by A02
and A01.

The coordinate
\[
\alpha=\Delta(u_1+u_4)
\]
is simultaneously an exact ordinary-linear Fourier switching frequency for
the outer pair.  The inner ordinary shift is \(\beta\), and (3) relates the
two to the record-level ordinary defect and unsigned sum.

Therefore the natural signed successor is a **two-phase exact-frequency
decomposition**: preserve \((\delta,\alpha)\) through real Fourier
orthogonality first, and only then Mellin/Fourier analyze the centered
coordinate \(W_\square\) modulo an assigned prime when such a color exists.

Folding either \(\delta\) or \(\alpha\) modulo the first prime before using
their exact orthogonality discards a genuine full-power code.

## 5. What remains open

For the positive unweighted A07 count, the near-maximal support (5) is not
itself a contradiction: the ambient exact \((\delta,\alpha,W)\) range is
large.

Its value is that the last linear fibre in A02 has now been completely
resolved geometrically.  Any surviving obstruction is signed aggregation
over many individually subpower exact two-frequency cells, or the all-
integer rooted-cycle fallback when no useful prime color exists.
