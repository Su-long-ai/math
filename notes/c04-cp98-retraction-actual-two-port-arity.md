# C04 checkpoint 100 — retraction of CP98: CP95 is the correct scalar operator ledger

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** CORRECTION / RETRACTION of checkpoint 98's operator-placement claim. Scalar eighth remains OPEN.

Checkpoint 98 adopted a then-new C02 claim that the same-record product
\[
W_e(s)=\ell_e(s)^{\varepsilon_L}\rho_e(s)^{\varepsilon_R}
\]
was the existing physical two-port walk label and therefore made CP94-B's companion derivative dispersion visible to the scalar joint Fourier transform.

That identification is false for the actual CP20 carrier.

The genuine polarized two-port walk has arity
\[
\boxed{
W=(s,e,u),
\qquad
s\in L_e,\quad
u\in R_e,
}
\tag{1}
\]
with **two independent outer records**.  Its physical word invariant is
\[
\boxed{
\Lambda(W)
=
\ell_e(s)^{\varepsilon_L}
\rho_e(u)^{\varepsilon_R}.
}
\tag{2}
\]

CP94-B instead evaluates
\[
c(s)
=
\rho_e(s+d)\rho_e(s)^{-1}
\tag{3}
\]
on the **same left record pair**
\[
(s,s+d).
\]

The diagonal substitution
\[
u=s
\]
is not part of the actual polarized support and is generally excluded by the cross-code condition.

Therefore CP94-B's collision estimate is an arithmetic same-record delocalization statement, not a block of the existing scalar joint Fourier energy.

Checkpoint 95 is the correct operator ledger.

Checkpoint 98 is superseded in full on operator placement.

---

## 1. Correct actual walk typing

The C02/C08 CP20 walk chooses
\[
s\in L_e,\qquad u\in R_e.
\]

The additive and multiplicative physical labels combine as
\[
(Z,Q)
=
\ell_e(s)^{\varepsilon_L}
\rho_e(u)^{\varepsilon_R}.
\]

For two actual walks
\[
(s,e,u),\qquad
(s',e,u'),
\]
their relative joint label is
\[
\ell_e(s')\ell_e(s)^{-1}
\quad\text{together with}\quad
\rho_e(u')\rho_e(u)^{-1}
\]
with the fixed orientation signs.

A same-left-record companion quantity
\[
\rho_e(s')\rho_e(s)^{-1}
\]
is not one of these right-role factors unless the independent right records satisfy
\[
u=s,\qquad u'=s'.
\]

The carrier does not assert this.

---

## 2. Why a constant-norm role copy still does not fix the support

One might formally duplicate each physical outer record into both role copies.

That gives an auxiliary Hilbert space with labels
\[
(\ell_e(s),\rho_e(s)).
\]

But the scalar walk support is not the complete Cartesian product of the two role copies.

The cross-code condition selects actual pairs
\[
(s,u)
\]
and excludes the same-code/diagonal configurations.

Thus even a constant-norm copy map does not identify the auxiliary same-record product with an actual submatrix of
\[
K_{\xi,\chi}=X_{\xi,\chi}DY_{\xi,\chi}.
\]

The obstruction is support/arity, not only operator norm.

---

## 3. What remains valid from CP94

CP94's arithmetic dichotomy remains correct.

On one heavy first-port derivative fibre
\[
\partial_d\ell_e(s)=b,
\]
either:

1. one companion derivative
   \[
   \partial_d\rho_e(s)=c_*
   \]
   is near-linearly popular on the **same physical record pairs**; or

2. the companion derivative has fixed-power effective support.

Branch 1 is a legitimate companion-complete two-record arithmetic carrier.

Branch 2 is genuine arithmetic delocalization.

What is retracted is only the claim that Branch 2 already supplies scalar Fourier cancellation.

---

## 4. Correct successors for Branch B

A legal scalar use of the broad same-record companion derivative needs one of:

### A. Actual-right-leaf synchronization

Produce many actual polarized configurations
\[
(s,e,u),\qquad(s+d,e,u+d_R)
\]
in which the right-role derivative
\[
\rho_e(u+d_R)\rho_e(u)^{-1}
\]
is coupled to the broad same-record companion values.

### B. Intertwining theorem

Construct a bounded operator from the auxiliary same-record label space into the genuine CP20 walk space and prove its norm/support multiplicity.

The map must preserve:
- original reciprocal row weights;
- cross-code deletion;
- actual left/right role assignment.

### C. Pure arithmetic expansion

Use broadness of
\[
\rho_e(s+d)\rho_e(s)^{-1}
\]
only as an exact physical constraint on cubic records, without claiming spectral cancellation.

Checkpoint 92's translated four-record synchronization is an example of a type-correct route.

---

## 5. Relation to CP99

Checkpoint 99 is unaffected.

Its claim concerns the arithmetic/modulus separation in C02's four-divisor normal form:
- exact integer divisor/gcd data;
- native q-field derivative equations;
- all four divisor codes are q-units after deleting one exceptional q-column.

That remains valid independently of CP98's operator mistake.

---

## 6. Verdict

\[
\boxed{
\text{CP98 operator placement is retracted.}
}
\]

\[
\boxed{
\text{CP95 is reinstated as the correct scalar operator ledger.}
}
\]

The next C04 work should use actual right leaves or exact arithmetic; it must not treat the same-record companion label as a free CP20 Fourier coordinate.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
