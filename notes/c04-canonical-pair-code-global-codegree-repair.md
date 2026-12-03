# C04 checkpoint 06 — RETRACTION of pair-code as a projected-codegree state

**Status.** **RETRACTED APPLICATION / PROVED OBSTRUCTION.**  
The canonical two-representative code from checkpoint 04 is mathematically correct and has absolute physical fibre at most four. However, using that code as the **common state** in checkpoint 01's projected-fibre codegree graph is invalid: it over-refines the state until it determines the projected vertex itself, so it deletes rather than bounds the live off-diagonal.

This note corrects the earlier version of checkpoint 06. No claim of an anchor-free global \(\Delta=4\) specialization remains.

## 1. What the canonical pair-code really determines

For a four-root record in the B03 orientation write
\[
j=x-y,\qquad j'=z-w,
\]
\[
q=P[x,y],\qquad q'=P[z,w].
\]
Checkpoint 04 attaches
\[
\mathfrak L_p(r)=(a,U_0,V_0,U_1,V_1)
\]
using the deterministic directions
\[
(1,a),\qquad(1,a-p).
\]

The exact identities are
\[
j'=U_1-U_0,\qquad q=V_1-V_0,
\]
\[
j=a(U_1-U_0)+pU_0,
\qquad
q'=a(V_1-V_0)+pV_0.
\tag{1}
\]
Hence the pair-code determines
\[
(j,j',q,q')
\tag{2}
\]
and has physical fibre at most four.

All of this remains valid.

## 2. But it also fixes the C02 projected vertex

In the C02 normalization, order the same physical block as
\[
(x,w;y,z).
\]
Its scalar cubic score is
\[
D
=
P(x)+P(w)-P(y)-P(z)
=
P(x)-P(y)-P(z)+P(w).
\]
Therefore
\[
\boxed{
D=jq-j'q'.
}
\tag{3}
\]

Its ordinary projected defect is
\[
h
=
x+w-y-z
=
(x-y)-(z-w),
\]
so
\[
\boxed{
h=j-j'.
}
\tag{4}
\]

By (1), one canonical pair-code therefore determines **both**
\[
\boxed{(D,h).}
\tag{5}
\]

The live C02 residual is precisely the same-\(D\), different-\(h\) off-diagonal:
\[
D=D',\qquad h\ne h'.
\tag{6}
\]

Thus if the checkpoint-01 incidence state is replaced by
\[
\sigma=\mathfrak L_p(r),
\]
then a fixed \(\sigma\) can only be incident to one projected defect \(h\). Consequently
\[
d(h,h')
=
\sum_\sigma a_{\sigma h}a_{\sigma h'}
=
0
\qquad(h\ne h').
\tag{7}
\]

Equation (7) is **not** a proof that the original off-diagonal is zero. It says only that the state has been refined so far that two interacting physical blocks now live in different state coordinates.

## 3. Why arbitrary refinement is not monotone for this quadratic energy

C01/B09 support restriction is safe for a **linear operator norm**: restricting a partial monomial unitary to an atomwise label remains a contraction.

Checkpoint 01 is different. Its codegree quantity contains products
\[
a_{\sigma h}a_{\sigma h'}
\]
that require the **same coarse state** \(\sigma\) to be shared by two distinct projected vertices.

Splitting one coarse state into fine states
\[
\sigma\rightsquigarrow(\sigma,\rho)
\]
can only reduce such cross-products, and may reduce them all the way to zero. Therefore a fine-state codegree cannot be substituted as an upper bound for the original positive off-diagonal unless one proves a reconstruction/charging inequality in the reverse direction.

No such reverse inequality was proved for the canonical pair-code.

This is the precise flaw in the earlier version of checkpoint 06.

## 4. Correct use of the canonical pair-code

The canonical pair-code remains useful in three ways:

1. **Physical tagging / charging.** It gives a deterministic, bounded-fibre code for one actual transition and removes arbitrary direction selection from C01 fan bookkeeping.
2. **Two-label rigidity.** It is an explicit determinant-\(p\) realization of checkpoint 02 and recovers all chord invariants.
3. **Counterexample diagnostics.** If a proposed argument tries to make a projected-codegree state globally bounded by adding enough lift coordinates, check whether those coordinates already determine \(h\). If they do, the argument has likely erased the off-diagonal instead of controlling it.

It is **not** a valid replacement for the coarse shared state in the projected-fibre codegree graph.

## 5. What a valid C04 state must preserve

A useful common state must satisfy both:

- it is coarse enough that the same state can occur at two different ordinary defects \(h\ne h'\);
- its global or charged multiplicity is still controlled strongly enough to estimate codegree.

A single full B03 label
\[
(k,m,U,V)
\]
has exactly this qualitative feature: it does not determine \(j,j'\) separately, so \(h=j-j'\) may vary. But its anchor-free global fibre is not currently integrated at subpower scale; the safe theorem is fixed-anchor/rooted \(\le4\).

Therefore the live C04 interface returns to:

> retain a coarse single B03 label (plus a legitimate physical anchor/charge), or construct a charged mixture over such labels, and prove the reverse map from the original C01/C02 off-diagonal into that coarse incidence energy before applying checkpoint 01.

This is consistent with main's current live target.

## 6. Interaction with the newest C01 direction-height theorem

Main now proves, for fixed compressed endpoint \(V\), that outside the finite split-slope lane:
- fixed projective slope \(\alpha\) has only \(M^{o(1)}\) live atoms;
- low canonical height \(H(\alpha)\le (GH)^{1/2}\) is paid in the small-row box;
- any surviving pointwise obstruction is high-direction and phase-rich.

The canonical pair-code may tag those atoms, but it cannot replace the coarse label used to compare different projected defects.

The highest-value successor is therefore **signed/charged**:
- low-height coarse labels are already paid by C01;
- high-height families must retain the genuine cofactor phase or first-lift variable before absolute values;
- any C04 \(C_4\) transfer must keep a coarse shared label that still allows \(h\)-variation.

## 7. Durable correction

**WITHDRAWN:** “canonical pair-code gives a valid global \(\Delta=4\) specialization of checkpoint 01.”

**RETAINED:** “canonical pair-code is deterministic and physical-fibre \(\le4\).”

**NEW PROVED OBSTRUCTION:** any refinement that recovers \((j,j')\) fixes
\[
h=j-j'
\]
and therefore cannot itself represent the different-\(h\) projected-fibre off-diagonal.

This correction should be used in any integrator audit of C04 checkpoint 01.
