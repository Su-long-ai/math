# C04 checkpoint 19 — affine-center factorization exposes the missing \(\Sigma\)-difference Jacobi phase

**Status.** PROVED exact identity and aggregation refactor.  
This connects the current C01 natural-bucket \(\beta=0\) operator to the A05 affine-center coordinate.

The key identity is

\[
\boxed{
W_\square
=
6\,\Delta\Sigma\,
\bigl(\Theta_{\mathbf Q}-\Delta C_+\bigr).
}
\]

Thus, on the live nonzero branch,

\[
\boxed{
\chi_p(W_\square)
=
\chi_p(6)\,
\chi_p(\Delta\Sigma)\,
\chi_p(\Theta_{\mathbf Q}-\Delta C_+).
}
\]

So the Jacobi phase is **not** intrinsically blind to the coarse
\(\Sigma\)-bucket difference.  Checkpoint 23 fixes \(\Delta\Sigma=u\) before
estimating one natural-bucket block, which turns the first factor into a
constant.  For global bucket aggregation, retaining the affine center
restores a genuine multiplicative phase in \(u\).

## 1. Exact identities

Use the current pure-cubic / depressed-cubic natural shift notation

\[
u=\Delta\Sigma,
\qquad
z=\Delta\Tau,
\qquad
y=\Delta k,
\qquad
\tau=\Delta C_+.
\]

The integrator identity for the assigned-prime square coordinate is

\[
\boxed{
W_\square
=
\frac94(y^2-z^2).
}
\tag{1}
\]

A05's exact affine center is

\[
\boxed{
\Theta_{\mathbf Q}
=
\tau
+
\frac{3(y^2-z^2)}{8u},
}
\qquad
u\ne0.
\tag{2}
\]

Rearranging (2),

\[
y^2-z^2
=
\frac{8u}{3}
(\Theta_{\mathbf Q}-\tau).
\tag{3}
\]

Substitute (3) into (1):

\[
W_\square
=
\frac94\cdot\frac{8u}{3}
(\Theta_{\mathbf Q}-\tau)
=
\boxed{
6u(\Theta_{\mathbf Q}-\tau).
}
\tag{4}
\]

No congruence or asymptotic estimate is involved.

## 2. Jacobi phase factorization

For every retained odd assigned prime \(p\), on the live branch

\[
p\nmid
6u(\Theta_{\mathbf Q}-\tau),
\]

equation (4) gives

\[
\boxed{
\chi_p(W_\square)
=
\chi_p(6)\,
\chi_p(u)\,
\chi_p(\Theta_{\mathbf Q}-\tau).
}
\tag{5}
\]

The constant
\[
\chi_p(6)
\]
is harmless.

Thus the current physical phase naturally has two nonconstant factors:

1. a **bucket-difference phase**
   \[
   \chi_p(u)
   =
   \chi_p(\Sigma_1-\Sigma_0);
   \]
2. an **affine-center / exact-shift phase**
   \[
   \chi_p(\Theta_{\mathbf Q}-\tau).
   \]

Checkpoint 23's blockwise kernel

\[
\chi_p(y^2-z^2)
\]

and (5) are the same phase written in two different coordinate systems.

## 3. Why the \(u\)-factor is arithmetically preferable to the exact \(y\)-factor

Every physical natural sum has linear height

\[
|\Sigma|=O(M).
\]

Therefore

\[
|u|=|\Sigma_1-\Sigma_0|=O(M).
\tag{6}
\]

On the current critical first-prime cell,

\[
\boxed{
M/p=M^{o(1)}.
}
\tag{7}
\]

Consequently one residue class

\[
u\equiv \bar u\pmod p
\]

has only

\[
\boxed{
M^{o(1)}
}
\tag{8}
\]

possible exact integer lifts.

This is fundamentally different from

\[
y=\Delta k,
\]

which has quadratic height and may have polynomially many exact lifts in one
residue class before the natural-coordinate level equation is used.

So if the global operator can be reorganized with \(u\) as the character
difference variable, there is no large exact-to-modular folding loss in that
coordinate.

## 4. Interaction with C04 checkpoint 14

Checkpoint 14 proves that, after one source record is fixed,

\[
\boxed{
(\tau,z,\Theta_{\mathbf Q})
\text{ fixed}
\Longrightarrow
\#\{\text{physical targets}\}\le96,
}
\tag{9}
\]

and the reverse degree is also at most \(96\).

Thus the edge color

\[
c=(\tau,z,\Theta_{\mathbf Q})
\tag{10}
\]

is already a two-sided bounded-degree physical color.

Inside one fixed color, the Jacobi phase is

\[
\chi_p(6)\,
\chi_p(\Theta_{\mathbf Q}-\tau)\,
\chi_p(\Sigma_1-\Sigma_0),
\tag{11}
\]

so after removing the color-dependent unit scalar the only remaining
Jacobi factor is exactly

\[
\boxed{
\chi_p(\Sigma_1-\Sigma_0).
}
\tag{12}
\]

This is the complete one-dimensional multiplicative-character difference
kernel in the coarse \(\Sigma\) coordinate.

The color graph itself is sparse / bounded-degree, so one must **not**
replace it by the complete \(\Sigma\)-convolution without an explicit
physical-mask argument.  Equation (12) identifies the correct variable for
that argument.

## 5. Relation to C01 checkpoint 23

C01 checkpoint 23 fixes endpoint buckets

\[
(\Sigma_0,\Tau_0)
\longrightarrow
(\Sigma_1,\Tau_1)
\]

and obtains the complete \(k\)-difference kernel

\[
\chi_p((k_1-k_0)^2-z^2).
\]

That is the optimal **within-bucket-pair** completion and already sums all
exact outer-score shifts \(\tau\).

Its remaining frontier is aggregation over many exact
\[
(\Sigma,\Tau)
\]
buckets.

Equation (5) shows that a useful global refactor should not regard those
\(\Sigma\)-blocks as unphased copies.  Once the A05 affine center is retained,
the missing \(\Sigma\)-difference phase is explicit.

Therefore the coarse aggregation problem can be restated as:

> control the physical mask after decomposing edges by
> \[
> (z,\tau,\Theta_{\mathbf Q}),
> \]
> where each color has two-sided degree at most \(96\), and the residual
> bucket phase on that color is
> \[
> \chi_p(\Sigma_1-\Sigma_0).
> \]

This is strictly more structured than an arbitrary block matrix.

## 6. The exact-\(u\) fibre is already constant once the center color is fixed

Fix a source record and exact

\[
u,\ z,\ \eta,
\qquad
\eta:=\Theta_{\mathbf Q}-\tau.
\]

Equation (3) fixes

\[
y^2=z^2+\frac{8u}{3}\eta.
\tag{13}
\]

Hence there are at most two exact rational/integer possibilities for \(y\).

The target natural values

\[
\Sigma_1=\Sigma_0+u,
\qquad
\Tau_1=\Tau_0+z,
\qquad
k_1=k_0+y
\]

are then fixed.  The exact level equation is cubic in the remaining defect
coordinate \(h_1\), so there are at most three \(h_1\)'s.  The natural
coordinate physical lift is at most four.

Therefore on the exact nondegenerate chart,

\[
\boxed{
q_0,\ u,\ z,\ \eta
\text{ fixed}
\Longrightarrow
\#\{q_1\}\le24.
}
\tag{14}
\]

This is a simpler companion to checkpoint 14.  It emphasizes that the only
possible large aggregation after the refactor is over **many different
exact \(u\)** and/or many different \(\eta\), not within one
\((u,z,\eta)\)-cell.

## 7. What is and is not solved

**Proved.**

- The Jacobi coordinate factors exactly as
  \[
  W_\square=6u(\Theta-\tau).
  \]
- The missing coarse bucket difference carries a genuine factor
  \[
  \chi_p(u).
  \]
- Exact \(u\) has only linear height, so modular folding in \(u\) is
  \(M^{o(1)}\) at the critical prime.
- Fixed source + exact \((u,z,\eta)\) has absolute physical fibre at most
  \(24\).
- Fixed source + exact \((\tau,z,\Theta)\) has the existing absolute
  \(96\)-fibre from checkpoint 14.

**Not proved.**

- A signed norm bound after summing many \(\eta\)-colors.
- A complete \(\Sigma\)-convolution estimate on the actual sparse physical
  mask.
- The full scalar eighth.

## 8. Highest-value successor

The natural next object is the physical edge graph at fixed

\[
(z,\eta),
\qquad
\eta=\Theta-\tau,
\]

with edge phase

\[
\chi_p(\Sigma_1-\Sigma_0).
\]

For each exact \(u\) the rooted fibre is \(O(1)\), and one residue class of
\(u\bmod p\) has only \(M^{o(1)}\) exact lifts.  The remaining question is
therefore genuinely **multi-source / multi-\(\eta\)**:

1. prove a bounded-codegree theorem for the fixed-\((z,\eta)\) source-to-\(u\)
   physical curves, then apply an averaged-character \(C_4\) trace as in
   C01 checkpoint 19; or
2. show that a supercritical fixed-\((z,\eta)\) mask forces one of the
   already-paid shared-root / affine-center collision branches.

Do not sum the checkpoint-23 natural-bucket norms by triangle inequality.
