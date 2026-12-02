# A04: the A01 row covariance is exactly cross-row transition energy

Status: **PROVED (exact Parseval identity).**

The opposite-residue switching identity has a simpler Fourier normal form.
It converts the row covariance into the squared \(\ell^2\) norm of one
cross-row transition sequence.  This is the cleanest interface for the
remaining A01 chirp/Bessel estimate.

## 1. Row lift polynomials

For a fixed prime \(p\) and residue row \(g\), let
\[
F_g(\beta)=\sum_{c\in\mathcal R_g}z_c e(\beta k(c)),
\qquad
z_c=w_x\overline{w_y}
\]
for \(c=(x,y)\), where
\[
\omega(c)=P(x)-P(y)=g+pk(c).
\]

Define the within-row autocorrelation
\[
C_g(K)
=
\sum_{\substack{c,c'\in\mathcal R_g\\k(c)-k(c')=K}}
z_c\overline{z_{c'}}
\]
and the cross-row transition correlation
\[
B_{g,h}(m)
=
\sum_{\substack{c\in\mathcal R_g,\ d\in\mathcal R_h\\
k(c)-k(d)=m}}
z_c\overline{z_d}.
\]

Then \(C_g(K)\) is the \(K\)-th Fourier coefficient of
\(|F_g(\beta)|^2\), while \(B_{g,h}(m)\) is the \(m\)-th Fourier
coefficient of \(F_g(\beta)\overline{F_h(\beta)}\).

## 2. Exact covariance/transition-energy identity

Parseval gives
\[
\begin{aligned}
\sum_K C_g(K)\overline{C_h(K)}
&=\int_{\mathbb T}|F_g(\beta)|^2|F_h(\beta)|^2\,d\beta\\
&=\int_{\mathbb T}|F_g(\beta)\overline{F_h(\beta)}|^2\,d\beta\\
&=\boxed{\sum_m|B_{g,h}(m)|^2.}
\end{aligned}
\tag{1}
\]

Equivalently, expanding both sides,
\[
\boxed{
\sum_{\substack{c,c'\in\mathcal R_g,\ d,d'\in\mathcal R_h\\
k(c)-k(c')=k(d)-k(d')}}
z_c\overline{z_{c'}}\overline{z_d}z_{d'}
=
\sum_m|B_{g,h}(m)|^2.
}
\tag{2}
\]

The zero-sum opposite-row switch is exactly the regrouping behind (2):
\[
k(c)-k(d)=k(c')-k(d')=m.
\]
The two cross transitions have the same quotient-lift difference, or,
when oriented oppositely, residues \(\delta,-\delta\) and lift sum zero.

For the nonzero-carry part,
\[
\boxed{
\sum_{K\ne0}C_g(K)\overline{C_h(K)}
=
\sum_m|B_{g,h}(m)|^2
-C_g(0)\overline{C_h(0)}.
}
\tag{3}
\]
The \(K=0\) term must be kept separate; (3) does not assert that the
nonzero-carry covariance is itself nonnegative.

## 3. The normalization is unchanged

The A01 off-diagonal row covariance is normalized by \(1/(N_gN_h)\).
Equation (1) gives the exact rewrite
\[
\frac1{N_gN_h}
\sum_K C_g(K)\overline{C_h(K)}
=
\boxed{
\frac1{N_gN_h}\sum_m|B_{g,h}(m)|^2.
}
\tag{4}
\]
No crossed-row normalization appears.  In particular, the row sizes in
(4) are the original \(N_g,N_h\), not the sizes of the difference-residue
classes \(\delta,-\delta\).

The A01 target
\[
\sum_{p,t}|W_p(t)|^2
\]
can therefore be written exactly as a sum of normalized cross-row
transition energies:
\[
\frac1{n^4}
\sum_p\sum_{g,h}
\frac1{N_gN_h}
\sum_m|B_{g,h}(m)|^2,
\]
with the appropriate zero-carry and diagonal-row terms removed according
to A01's existing pruning.

## 4. Why this is the right chirp/Bessel input

The remaining problem is no longer phrased as an arbitrary four-chord
covariance.  For each pair of small rows, it is the energy of the
one-dimensional quotient-lift difference measure
\[
B_{g,h}(m)
=
\sum_{k(c)-k(d)=m}z_c\overline{z_d}.
\]

In endpoint coordinates \(h=x-y\) and
\(\xi=\phi(x)-\phi(y)\), the exact cubic identity gives
\[
12ah\bigl(g+pk(c)\bigr)
=
\xi^2+(12ac-4b^2)h^2+3a^2h^4.
\tag{5}
\]
Thus \(F_g(\beta)\) is a row-restricted quadratic-chirp sum in \(\xi\),
with the physical coefficient \(w_x\overline{w_y}\) still depending
on both \(h\) and \(\xi\).

A01's complete-field chirp frame is already orthogonality-scale, and
the unrestricted physical rank-one bound is known false.  The exact
remaining theorem is now sharply stated:

> Bound the normalized cross-row transition energy
> \[
> \frac1{N_gN_h}\int_{\mathbb T}
> |F_g(\beta)|^2|F_h(\beta)|^2\,d\beta
> \]
> for the actual tiny first-prime rows, using the mutual-Sidon potential
> geometry and the shared physical rank-one coefficients, without
> discarding the quotient-lift Fourier variable \(\beta\).

This formulation retains all three indispensable structures:
the row normalization, the exact integer lift, and the physical
coefficient matrix.
