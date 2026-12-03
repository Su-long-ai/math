# C03 checkpoint 98 — parallel potential-line blocks have an exact maximal zero-mode TT* resonance

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED operator no-go for closing the fixed-character middle kernel from native potential-line Weil bounds alone. Scalar eighth remains OPEN; the remaining modulation/physical-support input is now unavoidable.

C01 proves that every fixed pair of natural potential lines carries a complete
native A03 character block of operator norm
\[
\ll \sqrt p
\]
after the already-paid exceptional sectors are removed.

A natural successor is to try Cotlar--Stein across many line labels.

This checkpoint shows that the **native character blocks alone have no
cross-line Cotlar decay**.

Take three distinct non-axis potential lines of the same slope
\[
\rho
\]
and write
\[
L_j:\quad B=\rho A+b_j,
\qquad j=0,0',1.
\]

For one fixed nonprincipal physical character
\[
\chi
\]
with
\[
\chi^2\ne1,
\]
the complete block from source \(L_0\) to target \(L_1\) is, after harmless
unit scalars,
\[
\boxed{
K_{\beta}(u,v)
=
\chi\!\left((v-u)(v-u-\beta)\right),
\qquad
\beta=\frac{b_0-b_1}{\rho}\ne0.
}
\tag{1}
\]

Likewise \(L_0'\to L_1\) has parameter
\[
\beta'=\frac{b_0'-b_1}{\rho}\ne0.
\]

Both are additive convolution operators.

The constant additive Fourier mode is an exact common singular direction:
\[
K_\beta {\bf 1}
=
\lambda_\beta{\bf 1},
\]
where
\[
\boxed{
\lambda_\beta
=
\chi(\beta^2)\,J(\chi,\chi),
}
\tag{2}
\]
and
\[
J(\chi,\chi)
=
\sum_{x\in\mathbf F_p}
\chi(x)\chi(1-x).
\]

Because
\[
\chi^2\ne1,
\]
the standard Jacobi identity gives
\[
\boxed{
|J(\chi,\chi)|=\sqrt p.
}
\tag{3}
\]

Therefore
\[
\boxed{
\|K_\beta K_{\beta'}^\ast\|_{2\to2}
\ge
|\lambda_\beta\overline{\lambda_{\beta'}}|
=
p.
}
\tag{4}
\]

But separately
\[
\|K_\beta\|,\|K_{\beta'}\|
\ll\sqrt p,
\]
so the trivial product upper bound is already
\[
O(p).
\]

Hence (4) saturates the natural scale:
\[
\boxed{
\|K_\beta K_{\beta'}^\ast\|
\asymp p.
}
\tag{5}
\]

Distinct parallel source lines are therefore **maximally coherent** in the
native complete-line model.

So no theorem of the form

> fixed line-block Weil \(O(\sqrt p)\) + abstract Cotlar over line labels

can close C01's multi-line middle operator.

Any closing theorem must use structure absent from the native complete-line
model:

1. the genuine B09/cofactor modulation in
   \(\mathcal K^{\rm true}\);
2. the actual sparse physical compression of each potential line;
3. original row-weight / determinant incidence;
4. or a structural inverse which routes the zero-mode coherent book to an
   already-paid branch.

## 1. Derivation of the parallel-line kernel

For a natural potential line
\[
L_j:\quad B=\rho A+b_j,
\]
parameterize by
\[
A=u.
\]

For source point
\[
P_0=(u,\rho u+b_0)
\]
and target point
\[
P_1=(v,\rho v+b_1),
\]
the native split product is
\[
-(A_1-A_0)(B_1-B_0).
\]

Up to the global unit
\[
-\rho,
\]
\[
(A_1-A_0)(B_1-B_0)
=
(v-u)\left(v-u-\frac{b_0-b_1}{\rho}\right).
\]

Thus, after absorbing the constant character factor,
\[
K_\beta(u,v)
=
\chi((v-u)(v-u-\beta)).
\]

This depends only on
\[
d=v-u,
\]
so it is an additive convolution.

## 2. Exact zero-frequency multiplier

The additive Fourier multiplier at frequency \(0\) is
\[
\lambda_\beta
=
\sum_{d\in\mathbf F_p}
\chi(d(d-\beta)).
\]

Since
\[
\beta\ne0,
\]
put
\[
d=\beta x.
\]

Then
\[
d(d-\beta)
=
\beta^2x(x-1),
\]
so
\[
\lambda_\beta
=
\chi(\beta^2)
\sum_x
\chi(x)\chi(x-1).
\]

Changing \(1-x\) to \(x-1\) contributes only the unit
\[
\chi(-1).
\]
Hence, up to a unit,
\[
\lambda_\beta
=
\chi(\beta^2)J(\chi,\chi).
\]

For nonprincipal \(\chi\) with \(\chi^2\ne1\), the classical Jacobi identity
gives
\[
|J(\chi,\chi)|=\sqrt p.
\]

Thus the normalized constant vector
\[
e_0=p^{-1/2}{\bf1}
\]
satisfies
\[
K_\beta e_0
=
\lambda_\beta e_0
\]
with
\[
|\lambda_\beta|=\sqrt p.
\]

## 3. Exact TT* resonance across distinct source lines

For two distinct source intercepts \(b_0,b_0'\), fix one target intercept
\(b_1\) distinct from both so
\[
\beta,\beta'\ne0.
\]

Then
\[
K_{\beta'}^\ast e_0
=
\overline{\lambda_{\beta'}}e_0
\]
and therefore
\[
K_\beta K_{\beta'}^\ast e_0
=
\lambda_\beta\overline{\lambda_{\beta'}}e_0.
\]

Its modulus is
\[
p.
\]

This proves (4).

No common-support or repeated-root degeneracy is involved.  The three lines
may be geometrically disjoint as affine lines in the relevant physical
parameterization; the resonance is purely spectral.

## 4. Why the live-character assumption is exactly right

Checkpoint 95 pays:

- the principal character;
- the unique quadratic character.

Thus the live fixed-character book may assume
\[
\chi\ne1,\qquad \chi^2\ne1.
\]

That is precisely the range in which (3) holds.

So the parallel-line zero-mode obstruction is not an artifact of the paid
quadratic branch.  It survives for the genuine live nonquadratic characters.

## 5. Relation to C01's existing same-slope exit

C01 already proves that on a heavy same-slope / neutral-plane carrier,
concentration in one fixed cofactor phase is target-scale; broad mass must
spread across cofactor phases.

Checkpoint 98 explains why that extra phase is genuinely necessary.

The native product character alone leaves the zero additive mode maximally
coherent across all parallel line intercepts.

Therefore the correct same-slope operator is not the bare block
\[
K_\beta.
\]
It must retain the additional physical cofactor/B09 modulation before line
synthesis.

This exactly matches the current fixed-\((\chi_*,\tau_*)\) handoff.

## 6. Physical compression caveat

A surviving physical potential line contains only \(M^{o(1)}\) actual
records after the current cleanups.

Thus checkpoint 98 is **not** a physical cubic counterexample to the desired
middle-kernel bound.

It proves a narrower but important statement:

> the complete-line extension used to prove each local \(O(\sqrt p)\) block
> cannot also supply cross-line almost orthogonality.

The physical sparse support or the extra B09/cofactor phase must enter the
multi-line step.

In particular, one must not square the complete-line block theorem and
claim an automatic \(p^{-1/2}\) Cotlar gain between distinct line labels.

## 7. Exact successor

Return to the actual refined middle kernel
\[
\mathcal K^{\rm true}_{G,H}
\]
at fixed
\[
(\chi_*,\tau_*).
\]

On a same-slope parallel line family, isolate the constant additive Fourier
mode of the native factor explicitly.

Then insert the **actual** B09/cofactor modulation carried by the physical
records.

The next falsifiable theorem is:

> on the native zero-mode subspace of one fixed potential slope, the genuine
> B09/cofactor modulation has subpower synthesis norm across line
> intercepts; otherwise a fixed-power zero-mode excess forces a polynomial
> family with one fixed cofactor phase, which is already target-scale by
> C01's fixed-slope/fixed-phase theorem.

This is now the smallest operator target.  Distinct-slope blocks and
nonzero additive modes need not be reopened before this zero-mode lane is
settled.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
