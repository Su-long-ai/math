# Canonical heavy-strip positive lower survives a nontrivial exact secant-Haar refinement

**Branch:** research/global-secant-code-pricing  
**Date:** 2026-12-04  
**Status:** proved same-atom positive-to-signed refinement on the canonical
root-private heavy strip. The existing genuine q-native nonprincipal lower
may be refined by the exact characteristic-zero secant code without losing
its pair-\(\ell^2\) scale. Thus one obtains a joint mode carrying both the
physical nonprincipal B09/A01 character and a nontrivial rational secant
Haar character.

This is a bridge between C01's canonical heavy-strip nonprincipal lower and
this branch's complete-projector/canonical-secant Haar upper. It keeps the
same ordered leaf-pair atoms, the same reciprocal-row weights, the same
native prime, and the same projection order. No extra pair population is
copied.

Let \(L=M^{o(1)}\).

## 1. Canonical heavy-strip input

Use one canonical globally root-private q-native heavy strip
\[
                \mathcal B=\{R_1,\ldots,R_K\}.
\]
The actual second prime satisfies
\[
                q\ge n,
\]
and root privacy gives
\[
                4K\le n.
\]
Hence
\[
                {K\over q-1}\le {1\over4}+o(1).                       \tag{1}
\]

Let \(\mathcal P\) be the live ordered pair atoms after the existing
coordinate-axis deletions. Give each atom \(e\in\mathcal P\) its genuine
nonnegative coefficient
\[
                a_e\ge0,
\qquad
                Q_2:=\sum_{e\in\mathcal P}a_e^2 .
\]
On the reciprocal-row dyadic source these are the actual pair atoms up to
the already-fixed common scalar factor.

Each pair has the genuine q-native labels
\[
       \tau_e\in\mathbf F_q,\qquad
       H_e\in\mathbf F_q,\qquad
       c_e\in\mathbf F_q^\times ,
\]
where \(c\) is the native multiplicative/B09 product label.

C01's matching-refined Parseval theorem proves
\[
\boxed{
 \mathcal V_{\rm np}
 \ge
 Q_2\left(1-{K\over q-1}\right)
 \ge \left({3\over4}-o(1)\right)Q_2 .
}                                                                       \tag{2}
\]

## 2. Add the exact characteristic-zero secant label on the same pair atoms

Every ordered pair \(e=(R_j,R_k)\) is also one pair of genuine fixed-level
moment rows. Remove the already-paid vertical branch
\[
                d(R_j)=d(R_k).
\]
Define its exact rational moment secant
\[
 s_e
 =
 {\rho(R_j)-\rho(R_k)\over d(R_j)-d(R_k)}.
\]

Fix the global projector tuple
\[
                \Lambda=(\lambda_1,\ldots,\lambda_J)
\]
used by the canonical secant theorem, and define
\[
 \boxed{
 Z_e=\mathcal S_\Lambda(s_e)
     :=\prod_{\ell=1}^J(s_e+\lambda_\ell)
     \in\mathbf Q^\times .
 }                                                                      \tag{3}
\]

The finitely many exact slope classes
\[
                s_e=-\lambda_\ell
\]
are removed before (3). Each is one exact secant class with rooted physical
degree \(L\). On a polynomial canonical dyadic heavy strip their total
pair mass is \(K^{-1+o(1)}\) of the full square; globally they are already
in the exact-line fifth-scale ledger. Thus this deletion does not alter the
exponent-scale positive source.

Let
\[
 \eta:\mathbf Q^\times\to S^1
\]
be a full rational Haar character, chosen independently of the q-native
Fourier/Mellin variables.

For
\[
 \gamma,\xi\in\mathbf F_q,
 \qquad
 \chi\in\widehat{\mathbf F_q^\times},
\]
put
\[
 \boxed{
 S_{\gamma,\xi,\chi,\eta}
 =
 \sum_{e\in\mathcal P}
 a_e\,
 e_q(\gamma\tau_e+\xi H_e)\,
 \chi(c_e)\,
 \eta(Z_e).
 }                                                                      \tag{4}
\]

No observable in (4) is auxiliary at the level of its argument:
\(\tau,H,c\) are the already-physical C01 pair labels and \(Z_e\) is an
exact characteristic-zero function of the genuine two-row secant.

## 3. Full joint Parseval after the secant refinement

For exact label values write
\[
 A_{\tau,H,c,Z}
 =
 \sum_{\substack{e\in\mathcal P\\
       (\tau_e,H_e,c_e,Z_e)=(\tau,H,c,Z)}} a_e .
\]
All these cell masses are nonnegative.

Finite Fourier orthogonality in \((\tau,H,c)\) and full rational Haar
orthogonality in \(Z\) give
\[
 \boxed{
 \mathbb E_\eta\,
 {1\over q^2(q-1)}
 \sum_{\gamma,\xi}\sum_\chi
 |S_{\gamma,\xi,\chi,\eta}|^2
 =
 \sum_{\tau,H,c,Z}A_{\tau,H,c,Z}^2 .
 }                                                                      \tag{5}
\]

Because the \(a_e\)'s are nonnegative, every cell square contains its
diagonal atom squares, so
\[
 \boxed{
 \sum_{\tau,H,c,Z}A_{\tau,H,c,Z}^2
 \ge
 \sum_ea_e^2
 =
 Q_2 .
 }                                                                      \tag{6}
\]

Thus adjoining the exact secant code does not destroy the positive
pair-\(\ell^2\) floor.

## 4. The principal native-character subtraction can only decrease

For the principal q-native multiplicative character \(\chi=1\), (5)
becomes
\[
 \mathbb E_\eta\,
 {1\over q^2(q-1)}
 \sum_{\gamma,\xi}
 |S_{\gamma,\xi,1,\eta}|^2
 =
 {1\over q-1}
 \sum_{\tau,H,Z}A_{\tau,H,Z}^2,                                        \tag{7}
\]
where
\[
 A_{\tau,H,Z}=\sum_cA_{\tau,H,c,Z}.
\]

For fixed \((\tau,H)\), splitting a nonnegative mass by the extra exact
label \(Z\) can only reduce its square:
\[
 \sum_ZA_{\tau,H,Z}^2
 \le
 \left(\sum_ZA_{\tau,H,Z}\right)^2
 =
 A_{\tau,H}^2.                                                          \tag{8}
\]

Hence the refined principal term is at most the unrefined principal term
used in C01:
\[
 \boxed{
 \mathbb E_\eta\,
 {1\over q^2(q-1)}
 \sum_{\gamma,\xi}
 |S_{\gamma,\xi,1,\eta}|^2
 \le
 {1\over q-1}\sum_{\tau,H}A_{\tau,H}^2.
 }                                                                      \tag{9}
\]

The fixed-native-shift matching theorem gives
\[
 {1\over q-1}\sum_{\tau,H}A_{\tau,H}^2
 \le
 {K\over q-1}\,Q_2.                                                     \tag{10}
\]

No new estimate is required: exact secant refinement only helps the
principal subtraction.

## 5. Same-strength joint nonprincipal lower with secant Haar

Subtract (9)--(10) from (5)--(6). Then
\[
\boxed{
 \mathbb E_\eta\,
 {1\over q^2(q-1)}
 \sum_{\gamma,\xi}
 \sum_{\chi\ne1}
 |S_{\gamma,\xi,\chi,\eta}|^2
 \ge
 Q_2\left(1-{K\over q-1}\right).
}                                                                      \tag{11}
\]

Using (1),
\[
\boxed{
 \mathbb E_\eta\,
 {1\over q^2(q-1)}
 \sum_{\gamma,\xi}
 \sum_{\chi\ne1}
 |S_{\gamma,\xi,\chi,\eta}|^2
 \ge
 \left({3\over4}-o(1)\right)Q_2.
}                                                                      \tag{12}
\]

This is exactly the old positive-to-nonprincipal lower, now with the
canonical exact secant Haar character present on the **same atoms**.

The rational Haar space is a product torus over the finitely many prime
valuations occurring in the finite source. The trivial character is a
single Haar-null point. Therefore (12) yields at least one genuinely
nontrivial rational character \(\eta_*\), together with a genuine
\[
       \chi_*\ne1,\qquad
       \gamma_*,\xi_*\in\mathbf F_q,
\]
for which the joint mode is nonzero at the normalized pair-\(\ell^2\)
scale. In averaged form no choice/pigeonhole loss is needed.

## 6. Why this is not the forbidden zero-mode inference

The previous guardrail was:

> large positive row-principal mass does not force a nontrivial secant Haar
> coefficient merely because the secant code is broad.

Equation (12) uses strictly more physical input. It starts **after** the
canonical root-private heavy-strip extraction, where C01 has already proved
a genuine q-native nonprincipal variance by a matching-refined Parseval
identity.

We do not infer secant oscillation from code entropy. Instead we refine an
already-positive collision identity by an exact label. Positivity of the
cell masses preserves the diagonal floor, while the existing principal
subtraction does not increase.

Thus the proof order is legal:
\[
\boxed{
\text{positive heavy-strip pair source}
\to
\text{native nonprincipal Parseval}
\to
\text{exact secant-Haar refinement}.
}
\tag{13}
\]

It is not
\[
\text{positive zero mode}
\to
\text{nontrivial secant mode}.
\]

## 7. Interface with the canonical secant operator upper

For fixed \((\gamma,\xi,\chi)\), the factor
\[
 e_q(\gamma\tau_e+\xi H_e)\chi(c_e)
\]
is a deterministic unit-modulus physical decoration of the secant-signed
pair kernel.

Therefore this branch's complete-projector/canonical-secant Haar operator
upper applies without changing the original weights:
\[
 \boxed{
 \|K_{\eta_*}\|_{2\to2}
 \le
 L_\varepsilon
 \sqrt{B\beta}
 \left({B\over\beta}\right)^\varepsilon
 }                                                                      \tag{14}
\]
for the relevant exact row population, with all native decorations retained.

Equations (12) and (14) now live on the same physical ordered-pair atoms
and use the same rational secant observable. This removes the earlier
**observable-selection mismatch on canonical heavy strips**.

It does not by itself finish the scalar theorem: one must still insert the
joint lower into the particular two-port/covariance operator in which
(14)'s near-square-root norm produces the required global exponent, rather
than merely bounding an all-ones scalar matrix coefficient.

## 8. New residual

After this refinement, the heavy-strip branch no longer has to prove that a
nontrivial secant-Haar observable exists on the positive source. It exists
jointly with the already-genuine q-native nonprincipal mode at full
pair-\(\ell^2\) scale.

The remaining question is narrower:

> **operator strictness / placement:** show that the joint
> \((\gamma_*,\xi_*,\chi_*,\eta_*)\) pair source enters the same
> two-port/covariance composition on which the canonical secant Haar
> near-square-root operator estimate is multiplicative rather than only an
> all-ones matrix coefficient bound.

This is downstream of global code pricing and downstream of mode selection.

**Global prime/secant code pricing upper: CLOSED.**  
**Canonical heavy-strip secant mode selection: CLOSED.**  
**Unrestricted scalar eighth: OPEN at the final operator-placement/strictness
step.**
