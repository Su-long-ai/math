# C03 checkpoint 11 — unit-torus reduction for the scalar eighth moment

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED coefficient-normalization reduction. Scalar eighth remains OPEN.

The scalar target is uniform over coefficients
\[
|u_x|\le1.
\]
For the purpose of proving the worst-case upper bound, there is no need for a separate dyadic amplitude regularization:

\[
\boxed{
\sup_{|u_x|\le1}
\int_{\mathbf T}
\left|
\sum_{x\in A}u_x e(\alpha P(x))
\right|^8\,d\alpha
=
\sup_{|u_x|=1}
\int_{\mathbf T}
\left|
\sum_{x\in A}u_x e(\alpha P(x))
\right|^8\,d\alpha.
}
\tag{1}
\]

Thus the extremal coefficient problem may be reduced to the unit torus.

This is useful for the current A01/C01 interface because every physical root monomial then has exactly its nominal normalisation magnitude: the only variability is phase.

## 1. One-coordinate subharmonicity

Fix all coefficients except one, say \(u_{x_0}=z\). Write
\[
F_z(\alpha)
=
z\,e(\alpha P(x_0))
+
G(\alpha),
\]
where \(G\) is independent of \(z\).

For each fixed \(\alpha\),
\[
z\longmapsto |F_z(\alpha)|^8
\]
is subharmonic on \(\mathbf C\): it is \(|f(z)|^8\) for an affine holomorphic function \(f\).

Integrating a locally bounded family of subharmonic functions against the positive measure \(d\alpha\) preserves subharmonicity. Hence
\[
\Phi(z)
=
\int_{\mathbf T}|F_z(\alpha)|^8\,d\alpha
\]
is subharmonic on the unit disk.

By the maximum principle for subharmonic functions,
\[
\boxed{
\sup_{|z|\le1}\Phi(z)
=
\sup_{|z|=1}\Phi(z).
}
\tag{2}
\]

## 2. Iterate over the finite coefficient polydisc

Apply (2) to one coordinate at a time.

Starting from any coefficient vector in
\[
\mathbb D^A,
\]
replace \(u_{x_1}\) by a unit-modulus boundary value that does not decrease the moment; then do the same for \(u_{x_2}\), and so on.

Because \(A\) is finite, after finitely many steps all coordinates lie on the unit circle and the moment has not decreased.

This proves (1).

The same argument works for every even moment \(2k>0\), and more generally for any positive measure in the Fourier variable.

## 3. Exact normalised-root consequences

Put
\[
w_x=\frac{u_x}{\sqrt n}.
\]

On the unit torus,
\[
\boxed{
|w_x|=n^{-1/2}
\quad\text{for every }x,
}
\tag{3}
\]
and
\[
\boxed{
\sum_x|w_x|^2=1.
}
\tag{4}
\]

Therefore every physical pair coefficient has exact magnitude
\[
|w_xw_y|=n^{-1},
\]
every four-root coefficient has exact magnitude
\[
n^{-2},
\]
and every eight-root coefficient has exact magnitude
\[
n^{-4}.
\]

This makes the “normalised-root convention” literal rather than merely an upper bound.

## 4. Row-normalised positive energies become exact on complete rows

For one score row \(\mathcal R_g\),
\[
\sum_{(x,y)\in\mathcal R_g}|w_x|^2
=
\frac{N_g}{n},
\]
and similarly for the second endpoint.

Hence the unrestricted positive one-transition row factor in C03 checkpoint 10 is exactly
\[
\boxed{
\frac1{N_g^2}
\left(\frac{N_g}{n}\right)
\left(\frac{N_g}{n}\right)
=
n^{-2}.
}
\tag{5}
\]

So the positive-row barrier is not caused by highly nonuniform coefficient magnitudes. It persists in the extremal unit-modulus coefficient class.

## 5. Physical atom phases

Every physical atom coefficient may now be written
\[
\boxed{
c_r=\lambda_r\,\zeta_r,
\qquad
|\zeta_r|=1,
}
\tag{6}
\]
where \(\lambda_r\) is exactly the positive base/row normalisation attached to that atom.

Examples:

- a four-root first-prime conditional atom has the nominal base magnitude \(n^{-2}\) times its conditional row factor;
- an eight-root covariance atom has nominal magnitude \(n^{-4}/(N_gN_h)\) in the unnormalised-root convention, or \(1/(N_gN_h)\) times the normalised eight-root product.

All remaining discrepancy between positive and signed transfer is therefore a **phase** issue, not an amplitude issue.

## 6. Scope

This reduction does not say the phases may be discarded. Arbitrary unit phases are precisely where the signed large-sieve problem lives.

It only proves that a future transfer theorem may assume
\[
|u_x|=1
\]
without loss when seeking the worst scalar eighth moment.

In particular, if a positive conditional atom weight is defined from the true physical root monomial rather than from a looser envelope, then its modulus agrees with the actual coefficient after this reduction.

## 7. Successor

Use the unit-torus reduction to phase-sector the actual same-\((p,t)\) collision coefficients.

The correct norm is the \(\ell^2\) norm over cells
\[
\left(
\sum_{p,t}
\left|
\sum_{r\in\mathcal C_{p,t}}c_r
\right|^2
\right)^{1/2}.
\]
A constant-sector decomposition of the unit phases should preserve a constant fraction of this norm and convert it into a positive cell-mass square, without changing the genuine prime/carry labels.