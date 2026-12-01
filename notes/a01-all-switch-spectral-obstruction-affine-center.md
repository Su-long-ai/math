# A01 — the all-switch character kernel has a genuine zero-score spectral obstruction

Status: **PROVED obstruction / exact replacement target.**  This rules out closing the remaining \(\tau\)-sum by a generic vector-valued interpolation of the fixed-\(\tau\) bounds.

Keep the modular three-code
\[
(C,A,B)\in\mathbf F_p^3
\]
and a nonprincipal multiplicative character \(\chi\), extended by zero at the origin.

## 1. Sum all nonzero switching residues

The fixed-switch model from the previous checkpoint has kernel
\[
1_{\Delta C=\tau}\chi(\Delta A)\chi(\Delta B).
\]
If all nonzero switching residues are summed before using further arithmetic, the ambient convolution kernel becomes
\[
k(c,u,v)
=
1_{c\ne0}\chi(u)\chi(v).
\tag{1}
\]

On the additive Fourier character
\[
e_p(\gamma C+rA+sB),
\]
the eigenvalue is
\[
\lambda(\gamma,r,s)
=
S(\gamma)G_\chi(r)G_\chi(s),
\tag{2}
\]
where
\[
S(0)=p-1,\qquad S(\gamma)=-1\quad(\gamma\ne0),
\tag{3}
\]
and
\[
G_\chi(0)=0,\qquad |G_\chi(r)|=\sqrt p\quad(r\ne0).
\tag{4}
\]

Therefore
\[
\boxed{
\|\mathcal H_{\rm all,\chi}\|_{\rm op}
=
p(p-1).
}
\tag{5}
\]

The maximum is attained exactly on the nonzero \((r,s)\) modes with
\[
\boxed{\gamma=0.}
\tag{6}
\]

So the dangerous mode is not a technical artefact of Schur or Cauchy: it is a true eigenmode which is constant in the pair-score-sum coordinate \(C\).

## 2. Why exact switching dispersion alone cannot remove it

A01 has proved for the exact integer switching distribution
\[
\rho_{\rm ex}(\tau)
\]
that
\[
\|\rho_{\rm ex}\|_\infty
\ll M^\eta n^{-2}W_p(t),
\qquad
\|\rho_{\rm ex}\|_2^2
\ll M^\eta n^{-2}W_p(t)^3.
\tag{7}
\]

But the character operator only sees
\[
\Delta C\pmod p.
\]
The \(\gamma=0\) eigenmode in (6) coherently sums all exact switching frequencies lying in the same modular direction.  Thus (7) cannot by itself control (5).

This is exactly the one-dimensional loss identified independently in A02's full Fourier--Mellin bridge:
generic three-code incidence reaches \(n^{-1}\) correlation energy while the target requires \(n^{-2+o(1)}\).

The agreement is structural:
\[
\boxed{
\text{the missing factor }n^{-1}
\text{ is the modular collapse of the exact }C\text{-coordinate}.
}
\tag{8}
\]

## 3. The collapse scale is genuinely \(n\)

On the injective first-prime root core, for one fixed residue
\[
C\in\mathbf F_p
\]
there are at most \(n\) physical ordered pair vertices \(U=(x,w)\) satisfying
\[
P(x)+P(w)\equiv C\pmod p:
\]
choose \(x\), then injectivity fixes at most one \(w\).

This \(n\)-scale is sharp in the local modular category: symmetric score cores can have a pair-sum component with linearly many vertices.  Thus no argument using only one \((p,t)\) cell, positive \(C\)-bucket sizes, and the constant-fibre three-code can replace (8) by a subpower collapse bound.

## 4. A02 supplies the only available extra phase

On the surviving pure-cubic switching sector,
\[
18\Delta_\square R
=
3abK(h,a,b)+6(a-b)\Delta_{\rm sw}+W_\square.
\tag{9}
\]
Put
\[
L=a-b,\qquad
Z=18\Delta_\square R-3abK(h,a,b).
\tag{10}
\]
The paid exceptional branch gives
\[
L\ne0\pmod p,
\]
and
\[
\boxed{
W_\square
=
Z-6L\Delta_{\rm sw}.
}
\tag{11}
\]

Hence for every nonprincipal \(\chi\),
\[
\boxed{
\chi(W_\square)
=
\chi(-6L)\,
\chi\!\left(
\Delta_{\rm sw}-\frac{Z}{6L}
\right).
}
\tag{12}
\]

This is the correct replacement for the failed all-switch spectral route:
the centered character is a **shifted multiplicative character in the switching variable**, with data-dependent center
\[
\Theta=\frac{Z}{6L}.
\tag{13}
\]

For a genuinely fixed center \(\Theta\), convolution in \(\Delta C\) by
\[
\chi(\Delta C-\Theta)
\]
has operator norm exactly \(\sqrt p\), not \(p\).  Thus (12) contains precisely the missing square-root mechanism.

## 5. What must be controlled

The center is not fixed globally.  It depends on the same pair of records through
\[
L=\Sigma_{11}-\Sigma_{00}
\]
and the mixed-resultant numerator \(Z\).

Therefore the next theorem is no longer an abstract character estimate.  It is an **affine-center energy theorem**:

> show that the actual same-\((p,t)\) collision mass cannot concentrate on too few or too energetic values of
> \[
> (L,\Theta)
> =
> \left(
> a-b,\,
> \frac{18\Delta_\square R-3abK}{6(a-b)}
> \right)
> \pmod p,
> \]
> while retaining the true conditional weights.

If the center code has near-diagonal weighted energy, (12) converts the true \(p(p-1)\) zero-score obstruction into square-root character cancellation in the switching coordinate.

If not, the concentration itself is a concrete algebraic inverse statement involving the unsigned-sum shift and mixed resultant, suitable for A02/A04/A09.

## 6. Strategic consequence

Do not spend further work on:

- summing the \(36p\) fixed-switch operator bounds abstractly;
- another positive exact-\(\tau\) atom estimate;
- another static norm of \(\Lambda_{p,t}\).

Those are now provably incapable of removing the \(\gamma=0\) mode.

The active A01 successor is the affine-center code (13), or an equivalent shared-root/mixed-resultant invariant that destroys the constant-\(C\) spectral mode.
