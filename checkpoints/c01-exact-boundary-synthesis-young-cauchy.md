# C01 checkpoint — exact boundary-synthesis inequality and sharp coherence obstruction

**Status: PROVED exact weighted Young--Cauchy theorem. Scalar eighth remains OPEN.**

Let
\[
\mu_\beta(g)\ge0,
\qquad
\beta=(a,b),
\qquad
g=(Z,Q)\in G:=\mathbf F_p\times\mathbf F_p^\times
\]
be the genuine center-synthesized two-port walk measure of C02/C08 on one ordered graph boundary.

Put
\[
P_\beta=\|\mu_\beta\|_1,
\qquad
P=\sum_\beta P_\beta,
\]
and
\[
C_{\rm syn}
=
\sum_\beta\|\mu_\beta\|_2^2.
\]

For one boundary define the physical relative-label autocorrelation
\[
\rho_\beta(h)
=
(\mu_\beta*\widetilde\mu_\beta)(h)
=
\sum_g\mu_\beta(g)\mu_\beta(gh^{-1}).
\]
The C08 joint word mass is
\[
M(h)=\sum_\beta\rho_\beta(h),
\]
and its collision energy is
\[
E_{\rm C08}
=
\sum_h M(h)^2.
\]

Also let
\[
\Theta
=
\sum_\beta P_\beta^2,
\]
the genuine positive common-boundary word mass.

Then
\[
\boxed{
E_{\rm C08}\le \Theta\,C_{\rm syn}.
}
\tag{1}
\]

This is the exact boundary-coherence inequality. In particular there is no
intrinsic factor equal to the number of ordered boundaries.

## 1. Weighted Cauchy across boundaries

For every fixed relative label \(h\),
\[
M(h)=\sum_\beta\rho_\beta(h).
\]
Ignore empty boundaries. Weighted Cauchy with weights \(P_\beta^2\) gives
\[
M(h)^2
\le
\left(\sum_\beta P_\beta^2\right)
\left(
\sum_\beta
\frac{\rho_\beta(h)^2}{P_\beta^2}
\right).
\]
Summing in \(h\),
\[
E_{\rm C08}
\le
\Theta
\sum_\beta
\frac{\|\rho_\beta\|_2^2}{P_\beta^2}.
\tag{2}
\]

## 2. Young on each physical boundary

Since
\[
\rho_\beta=\mu_\beta*\widetilde\mu_\beta,
\]
Young's inequality gives
\[
\|\rho_\beta\|_2
\le
\|\mu_\beta\|_1\|\widetilde\mu_\beta\|_2
=
P_\beta\|\mu_\beta\|_2.
\]
Therefore
\[
\frac{\|\rho_\beta\|_2^2}{P_\beta^2}
\le
\|\mu_\beta\|_2^2.
\]
Insert this in (2):
\[
E_{\rm C08}
\le
\Theta
\sum_\beta\|\mu_\beta\|_2^2
=
\boxed{\Theta C_{\rm syn}}.
\]

No Fourier normalization, character count, center direct sum, or boundary
cardinality is used.

## 3. Fourier form

Plancherel gives the equivalent identity
\[
E_{\rm C08}
=
\mathbb E_{\gamma\in\widehat G}
\left(
\sum_\beta|\widehat\mu_\beta(\gamma)|^2
\right)^2.
\]
For every \(\gamma\),
\[
|\widehat\mu_\beta(\gamma)|\le P_\beta,
\]
so
\[
\sum_\beta|\widehat\mu_\beta(\gamma)|^2
\le
\Theta.
\]
Averaging one remaining copy yields again
\[
E_{\rm C08}
\le
\Theta
\mathbb E_\gamma
\sum_\beta|\widehat\mu_\beta(\gamma)|^2
=
\Theta C_{\rm syn}.
\]

Thus (1) is exactly an \(L^\infty_\gamma\times L^1_\gamma\) estimate for the
boundary spectral density.

## 4. Insert the edge-\(L^2\) synthesized walk theorem

C02 proves
\[
C_{\rm syn}
\ll
M^{o(1)}K_tP,
\]
where \(K_t\) is the true covariance-edge \(L^2\) energy and \(P\) the
retained two-port walk mass. Hence
\[
\boxed{
E_{\rm C08}
\ll
M^{o(1)}\Theta K_tP.
}
\tag{3}
\]

On the edge-uniform branch
\[
K_t/P\le n^{-2+\varepsilon+o(1)},
\]
so
\[
\boxed{
E_{\rm C08}
\le
n^{-2+\varepsilon+o(1)}
\Theta P^2.
}
\tag{4}
\]

This proves that the physical \(p^{-1}\)-scale walk-label delocalization is
not destroyed merely by summing different boundaries. The old crude bound
\[
E_{\rm C08}\le N_\beta E_{\rm bdry},
\qquad N_\beta\le n^2,
\]
is not the correct coherence ledger.

Equation (4) still does **not** contradict the C08 lower for small excess:
the joint-cell lower loses \(p(p-1)\asymp n^4\), so an additional genuine
relative-word arithmetic/operator saving remains necessary.

## 5. Sharpness: no theorem using only \((P_\beta,C_{\rm syn})\) can improve (1)

Choose one common label \(g_0\in G\) and arbitrary nonnegative boundary
masses \(P_\beta\). Put
\[
\mu_\beta=P_\beta\,\delta_{g_0}.
\]
Then
\[
C_{\rm syn}
=
\sum_\beta P_\beta^2
=
\Theta.
\]
Also
\[
\rho_\beta=P_\beta^2\,\delta_e,
\]
so
\[
M(e)=\sum_\beta P_\beta^2=\Theta,
\qquad
M(h)=0\ (h\ne e).
\]
Therefore
\[
\boxed{
E_{\rm C08}=\Theta^2=\Theta C_{\rm syn}.
}
\tag{5}
\]

Hence (1) is sharp even with completely nonnegative measures.

This sharp model is the exact boundary version of the center-synthesis
coherence obstruction: state/label collision delocalization can coexist with
perfect relative-label coherence.

## 6. Consequence for the frontier

The boundary variable itself is no longer the object to attack.

The remaining gain must use information that is invisible in the triple
\[
(P_\beta,\Theta,C_{\rm syn}),
\]
for example:

1. a stronger bound on one genuine relative-word cell
   \[
   M_{H,\nu},
   \]
   using the new two-independent-walk aggregate-center codegree;
2. a same-frequency physical invariant which prevents all boundary measures
   from concentrating on one common relative label;
3. a higher-order/path constraint on the actual four-walk provenance.

In particular, another boundary Cauchy/Young rearrangement cannot improve the
exponent: (5) is already extremal.

No global STATUS.md or HANDOFF.md edit is made.
