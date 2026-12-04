# Adversarial verifier v3 — Gram feature-shift Fourier is a pure vertex gauge, not a large-sieve projector

**Audited owner:** \`research/spectral-signed-positive-transfer\`, commit
\`5627ca4d68e22ef98e95f7f0d1745db674d0b493\`.

**Status:** exact operator no-go for the proposed “feature-shift large sieve” successor.

The new spectral theorem correctly defines the Gram feature
\[
F(e)=(C(e),K(e))\in\mathbf F_p^2
\]
and decomposes the physical two-chain transfer as
\[
T=\sum_{\Delta\in\mathbf F_p^2}T_\Delta,
\qquad
T_\Delta(e,e')
=
T(e,e')\,
1_{\{F(e')-F(e)=\Delta\}}.
\]

Every fixed shift has the target Schur scale
\[
\|T_\Delta\|\ll M^{o(1)}n^{-1}.
\]

However Fourier transform in the shift variable cannot improve the sum over \(\Delta\).

The reason is exact:

\[
\Delta=F(e')-F(e)
\]
is a **vertex coboundary**.

Any additive character in \(\Delta\) is only a diagonal conjugation of \(T\).

---

## 1. Exact gauge identity

Let
\[
G=\mathbf F_p^2
\]
and let
\[
\eta\in\widehat G.
\]

Write the additive character as
\[
\psi_\eta(x)=e_p(\eta\cdot x).
\]

Define the diagonal unitary on the physical state Hilbert space
\[
\boxed{
U_\eta e_e
=
\psi_\eta(F(e))\,e_e.
}
\tag{1}
\]

Now Fourier-synthesize the shift blocks:
\[
\widehat T(\eta)
=
\sum_{\Delta\in G}
\psi_\eta(\Delta)\,T_\Delta.
\tag{2}
\]

For one matrix entry,
\[
\begin{aligned}
\widehat T(\eta)(e,e')
&=
T(e,e')\,
\psi_\eta(F(e')-F(e))\\
&=
\overline{\psi_\eta(F(e))}
\,T(e,e')\,
\psi_\eta(F(e')).
\end{aligned}
\]

Hence
\[
\boxed{
\widehat T(\eta)
=
U_\eta^*TU_\eta.
}
\tag{3}
\]

This is an identity, not an estimate.

---

## 2. No operator or Schatten gain is possible

Because \(U_\eta\) is unitary,
\[
\boxed{
\|\widehat T(\eta)\|_{2\to2}
=
\|T\|_{2\to2}
}
\tag{4}
\]
for every \(\eta\).

Likewise, for every Schatten exponent \(r\),
\[
\boxed{
\|\widehat T(\eta)\|_{S_r}
=
\|T\|_{S_r}.
}
\tag{5}
\]

Therefore averaging over feature frequencies gives no new spectral contraction:
\[
\mathbb E_\eta
\|\widehat T(\eta)\|^2
=
\|T\|^2.
\tag{6}
\]

A “large sieve” based solely on the Fourier transform of
\[
F(e')-F(e)
\]
is impossible.

---

## 3. Entrywise Plancherel does not repair the problem

One may still write
\[
\sum_\Delta\|T_\Delta\|_{HS}^2
=
\|T\|_{HS}^2,
\]
because the shift supports are disjoint entrywise.

But the scalar theorem needs an operator/coherent two-chain bound, not only an entrywise Hilbert--Schmidt identity.

The fixed-shift Schur theorem says
\[
\|T_\Delta\|\ll n^{-1}.
\]

There may be \(p^2\) shifts, and their coherent sum can have much larger norm.

Fourier transform does not orthogonalize them at operator level because all transformed sums are unitary conjugates of the same \(T\).

So the inequality
\[
\left\|\sum_\Delta T_\Delta\right\|
\ll
\left(\sum_\Delta\|T_\Delta\|^2\right)^{1/2}
\]
has no support from the feature-difference Fourier variable alone.

---

## 4. This is the same gauge phenomenon seen elsewhere

The repository has already encountered several false projector gains of the form
\[
e(\beta[f(x)-f(y)]).
\]

They cancel around closed words because they are vertex phases.

The Gram feature shift is exactly of that type:
\[
F(e')-F(e).
\]

Thus the proposed transform is not a new physical measurement. It is a gauge on the existing state basis.

No additional independent frequency has been created.

---

## 5. What the fixed-shift theorem really gives

The theorem
\[
\boxed{
\|T_\Delta\|\ll M^{o(1)}n^{-1}
}
\tag{7}
\]
for every fixed \(\Delta\) remains strong and correct.

It says that supercriticality can only come from **coherent use of many feature shifts**.

But the coherence itself must be attacked arithmetically or by another non-coboundary observable.

The shift variable cannot pay its own aggregation.

---

## 6. Correct successor

The owner note already listed an alternative successor:

> coherent-shift inverse.

After the gauge no-go, that is the only viable one among the two stated options.

A useful inverse should say:

if
\[
\left\|\sum_\Delta T_\Delta\right\|
\]
is much larger than the fixed-shift scale, then a polynomial family of shifts
\[
\Delta=(\Delta_C,\Delta_K)
\]
must act coherently on the same physical vectors.

Use the exact identities
\[
K=\frac94(\Tau^2-k^2)
\]
and
\[
\lambda_{\rm first}=j/j'-j'/j
\]
to turn that coherence into one of:

1. a low-dimensional potential/cofactor carrier;
2. a small-doubling feature-shift set;
3. a repeated exact raw-moment relation;
4. a genuine non-coboundary B09/voltage mode.

---

## 7. Stronger acceptance rule

Any future spectral proof using a frequency attached to
\[
\Delta_C=C(e')-C(e),
\qquad
\Delta_K=K(e')-K(e)
\]
must show that the phase is **not only**
\[
\psi(F(e')-F(e)).
\]

If it is, it is a diagonal vertex gauge and supplies zero operator gain.

A legitimate extra projector must depend nonseparably on the two states.

---

## 8. Verifier verdict

**REFUTED SUCCESSOR**

Pure Fourier / large-sieve summation in the Gram feature-shift variable cannot close cross-\(\Delta\) coherence.

**SURVIVES**

Every fixed feature shift has \(n^{-1}\) physical Schur scale.

**LIVE**

A coherent-shift inverse, or another genuinely non-coboundary physical observable.

The unrestricted scalar eighth remains OPEN.
