# A01 — positive marker refinement cannot beat the scalar-atom barrier

Status: **PROVED obstruction.**

The A01 branch now has several strong auxiliary labels: the two pair gaps,
the nonzero slope determinant, and the primitive conductor.  A natural
idea is to insert one of these labels into the *second positive
conditioning* of the nested heavy-mass argument, hoping that the
subpower local multiplicity makes the second diagonal cheap.

That idea is false in complete generality.

## 1. Abstract marker-refinement lemma

Let a positive-base Fourier walk have records with scalar frequency
\(t\), marker \(m\), and positive atom masses
\[
A_{m,t}\ge0.
\]
Write
\[
A_t=\sum_mA_{m,t},
\qquad
\Delta=\max_tA_t.
\]
If one refines the next conditional step by the marker \(m\), the
zero-frequency subtraction is controlled by
\[
\Delta_{\rm ref}
=
\sum_m\max_tA_{m,t}.
\tag{1}
\]
But for every fixed \(t_0\),
\[
\sum_m\max_tA_{m,t}
\ge
\sum_mA_{m,t_0}
=
A_{t_0}.
\]
Taking \(t_0\) with \(A_{t_0}=\Delta\),
\[
\boxed{
\Delta_{\rm ref}\ge\Delta.
}
\tag{2}
\]

Thus **no deterministic refinement of the positive partition can reduce
the scalar diagonal parameter**.  It can only leave it unchanged or make
it larger.

## 2. Conditional-walk consequence

Suppose the next modulus is \(q\).  With no extra marker, the standard
nonzero conditional-walk inequality pays a zero-mode loss of size
\[
q\Delta.
\]
If the groups are instead indexed by both \(m\) and the residue modulo
\(q\), the corresponding bound is
\[
q\Delta_{\rm ref}
=
q\sum_m\max_tA_{m,t},
\]
which by (2) is never smaller than \(q\Delta\).

This applies to every positive marker available on A01:

- exact gap \(j\);
- gap pair \((j,j')\);
- ordinary or cross-sign defect;
- determinant \(\Delta\);
- primitive conductor;
- any deterministic tuple of these labels.

Even if every fixed \((t,m)\) fibre is \(M^{o(1)}\), a large number of
markers can make the sum of markerwise maxima as expensive as, or more
expensive than, the original scalar maximum.

## 3. Why the new A01 structure is still useful

The obstruction concerns only **positive refinement** of the existing
conditioning operator.  It does not say that the labels are useless.
They remain available for:

- signed character twists;
- vector-valued large sieve estimates;
- determinant / conductor orthogonality;
- cross-cell cancellation before absolute values;
- an arithmetic theorem such as the active-row criterion.

In particular the exact cofactor orthogonality and the nonzero slope
determinant must enter through a signed mechanism.  Simply adding them as
more conditioning keys cannot produce a better second-prime range.

## 4. Strategic consequence

Do not pursue a proof of the form

> "fixed \((t,j,j')\) or fixed \((t,\Delta)\) has subpower multiplicity,
> therefore condition on that marker and take a second modulus of size
> \(n^2\)."

The implication is invalid for the reason above.

The next viable A01 routes are now sharply separated:

1. prove the active-row theorem (or its weighted version), which improves
   the scalar atom *before* a second conditioning; or
2. build a genuinely signed transform in the gap/determinant/conductor
   coordinate and prove cancellation there.

This removes a substantial false-positive route from the workstream.
