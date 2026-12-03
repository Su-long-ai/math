# C02 correction — exact-shift arithmetic closes L2, but the scalar lower is the beta=0 zero mode

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** CORRECTION / scope sharpening of the exact-\(\Delta T\) closure. Scalar eighth remains OPEN.

C02 checkpoint
\`c02-exact-outer-shift-closes-fixed-level-energy.md\`
proves the target-scale square function
\[
\boxed{
\sum_{\Delta T\ne0}\sum_{c\ne0}
|\mathcal N_{\Delta T,c}|^2
\ll
\frac{n^{-2+o(1)}}{(GG')^2}
}
\tag{1}
\]
at one genuine fixed nonzero level \(t\), for every good prime.

A02 also proves that exact \(\Delta T\) is the genuine real-Fourier
frequency of the signed same-level factorization.

However this does **not** by itself close the physical scalar lower.

The character-preserving signed lower amplification of C04 starts from
\[
\mathcal S_\chi
=
\sum_{q,r}
a_q\overline{a_r}\,
\phi_\chi(q,r)
\]
with all exact outer shifts summed coherently.  In A02 notation this is the
single additive Fourier point
\[
\boxed{\beta=0.}
\]

Equivalently, after resolving the secondary modular labels,
\[
\boxed{
\mathcal S_{\chi,\rho}
=
\sum_{\Delta T}
\nu_\chi(\Delta T,\rho),
}
\tag{2}
\]
whereas (1) controls
\[
\sum_{\Delta T,\rho}
|\nu_\chi(\Delta T,\rho)|^2.
\]

There is no abstract inequality from the latter to the former with a
power saving.  Constant-phase exact-shift fibres make Cauchy sharp.

Thus the exact remaining C02/C03 interface is:

\[
\boxed{
\text{target-scale exact-\(\Delta T\) L2}
\quad+\quad
\text{physical scalar evaluates the exact-\(\Delta T\) zero mode}.
}
\tag{3}
\]

No arithmetic broad-plane obstruction remains at L2 resolution; the only
live obstruction is coherent synthesis across distinct exact shifts.

---

## 1. The relevant signed objects

At fixed exact \(t\), let \(\rho\) contain every modular/physical secondary
label retained before the A02 hybrid transform, including the centered
product residue and any C01/C04 colours.

Write
\[
\nu_\chi(\Delta T,\rho)
=
\sum_{\substack{q,r\\
T(U_r)-T(U_q)=\Delta T\\
\rho(q,r)=\rho}}
a_q\overline{a_r}\,
\phi_\chi(q,r).
\tag{4}
\]

A02's exact-shift theorem and the C02 bounded-degree bucket argument give a
square-function estimate of the form
\[
\boxed{
\sum_{\Delta T,\rho}
|\nu_\chi(\Delta T,\rho)|^2
\le E_t
}
\tag{5}
\]
with
\[
E_t\ll n^{-2+o(1)}
\]
after the genuine row normalization, uniformly in unit physical phases.

The additive Fourier transform is
\[
F_{\chi,\rho}(\beta)
=
\sum_{\Delta T}
\nu_\chi(\Delta T,\rho)
e(\beta\Delta T).
\tag{6}
\]

Parseval controls
\[
\int_0^1
|F_{\chi,\rho}(\beta)|^2\,d\beta.
\]

The scalar signed covariance uses
\[
\boxed{
F_{\chi,\rho}(0)
=
\sum_{\Delta T}\nu_\chi(\Delta T,\rho).
}
\tag{7}
\]

This is the precise zero-mode mismatch.

---

## 2. Why fixed t itself is not the issue

The endpoint-disjoint positive row covariance is already a positive sum over
exact levels:
\[
\mathcal Q_{\rm cov}
=
\sum_{t\ne0}\mathcal Q_t.
\]

A fixed-power failure localizes to one genuine hard level \(t_*\) by the
exact \(L^1\)--\(L^\infty\) argument.

So there is no need to keep all \(t\)'s orthogonal simultaneously at this
stage.

The unresolved coherent sum is **inside one already-selected \(t_*\)** and
runs over the exact outer pair-score shifts \(\Delta T\).

---

## 3. Why exact-ΔT Parseval is still useful

Although (1) does not directly bound the zero mode, it makes the obstruction
quantitative.

For one secondary label \(\rho\), put
\[
L_\rho
=
\left|
\sum_{\Delta T}
\nu(\Delta T,\rho)
\right|,
\qquad
E_\rho
=
\sum_{\Delta T}
|\nu(\Delta T,\rho)|^2.
\]

Let
\[
R_\rho
=
\#\{\Delta T:\nu(\Delta T,\rho)\ne0\}.
\]

Cauchy gives
\[
\boxed{
L_\rho^2\le R_\rho E_\rho.
}
\tag{8}
\]

Hence any zero-mode excess
\[
L_\rho^2\ge n^\eta E_\rho
\]
forces
\[
\boxed{
R_\rho\ge n^\eta.
}
\tag{9}
\]

So a power-large beta-zero obstruction must be genuinely broad in exact
outer shifts.

This is a structural inverse, not a bound on the zero mode.

---

## 4. Phase alignment inverse

Write
\[
\nu(\Delta T,\rho)
=
b_{\Delta T}e^{i\theta_{\Delta T}},
\qquad
b_{\Delta T}\ge0,
\]
and
\[
B_\rho=\sum_{\Delta T}b_{\Delta T}.
\]

If
\[
L_\rho\ge\eta_0 B_\rho
\]
for some fixed \(\eta_0>0\), rotate by the phase of the sum.  Then
\[
\sum_{\Delta T}
b_{\Delta T}
\cos(\theta_{\Delta T}-\theta_0)
\ge
\eta_0 B_\rho.
\]

For any
\[
0<\eta_1<\eta_0,
\]
a positive fraction of the \(b\)-mass must satisfy
\[
\cos(\theta_{\Delta T}-\theta_0)\ge\eta_1.
\]

Thus a genuinely coherent zero mode contains a large exact-shift subfamily
whose physical phases lie in one fixed arc of the unit circle.

Combined with (9), the live obstruction is:

\[
\boxed{
\text{many distinct exact }\Delta T
\quad+\quad
\text{phase alignment across them}.
}
\tag{10}
\]

This is exactly the type of object for which the retained B09/cofactor
chirps or a non-coboundary return phase can act.

---

## 5. Correct reading of the existing A02 beta-zero no-go

C08 checkpoint
\`c08-a02-hybrid-absorbs-zeta-but-not-beta-zero.md\`
already proves abstractly that an exact-\(\Delta T\) L2 estimate with
arbitrary secondary labels does not control
\[
\beta=0.
\]

The present checkpoint does not contradict it.

Instead it combines that no-go with C02's much sharper physical
exact-\(\Delta T\) arithmetic to show that the only possible scalar failure
is broad-and-coherent in the **actual exact shifts**, rather than a hidden
large fibre at one shift.

---

## 6. Updated interface to C03

C03 no longer needs to audit whether exact \(\Delta T\) is a legitimate
frequency.  It is.

The precise remaining question is:

> in the fixed hard-level signed coefficient, what physical phase varies
> nontrivially with exact \(\Delta T\) strongly enough to control the
> \(\beta=0\) evaluation?

Candidate already-retained phases include:

- the paired B09 quotient phase;
- the cofactor Mellin/chirp phase;
- a B04 non-coboundary return phase on the rooted carrier.

A new positive fibre theorem cannot remove the zero mode.

---

## 7. Verdict

**PROVED**
- target-scale exact-\(\Delta T\) square function at fixed \(t\);
- exact \(\Delta T\) is a genuine real-Fourier coordinate;
- a power zero-mode excess forces power-many exact shifts;
- genuine zero-mode coherence forces phase alignment on a large exact-shift
  subfamily.

**CORRECTED**
- exact-\(\Delta T\) Parseval alone does **not** close the scalar lower,
  because the physical signed covariance is the \(\beta=0\) evaluation.

**NEXT**
Attack the broad exact-shift / phase-aligned zero-mode carrier with an
already-physical nonseparable phase.  Do not return to fixed-shift fibre
counting.

No global STATUS.md or HANDOFF.md edit is made.
