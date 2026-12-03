# C04 checkpoint 94 — companion derivative dichotomy inside one heavy fixed-lift fibre

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED lossless routing from a heavy one-port derivative fibre to either a same-pair companion-complete fibre or broad genuine companion-label dispersion. Scalar eighth remains OPEN on the two resulting branches.

Fix the newest flat-branch data:

- one physical center \(e\);
- one nonzero canonical CRT translation \(d\);
- one genuine one-port derivative value
  \[
  b\in G_q;
  \]
- one physical strip set
  \[
  A
  =
  \{s\in\mathcal B:
  s+d\in\mathcal B,\ 
  \partial_d\ell_e(s)=b\}
  \]
  with
  \[
  |A|=K^{1-o(1)}.
  \tag{1}
  \]

Checkpoint 91 proves that this one-port fibre is not curve-scale by itself.

Now evaluate the **other physical port on the same ordered record pair**:
\[
\boxed{
c(s)
=
\partial_d\rho_e(s)
=
\rho_e(s+d)\rho_e(s)^{-1}
\in G_q.
}
\tag{2}
\]

This is not a new spectral coordinate.  It is an already-existing physical one-port label, read on the same two outer records.

Fix any small constant
\[
0<\delta<1/10.
\]

Then one of the following holds.

### A. Companion-complete concentration

There exists one genuine companion derivative value
\[
\boxed{c_*}
\]
such that
\[
\boxed{
\#\{s\in A:c(s)=c_*\}
\ge
K^{1-\delta-o(1)}.
}
\tag{3}
\]

On those **same physical record pairs**,
\[
\boxed{
\partial_d\ell_e(s)=b,
\qquad
\partial_d\rho_e(s)=c_*.
}
\tag{4}
\]

This is exactly the companion-complete two-record fixed-lift fibre identified by C04 checkpoint 91 and C08's CP92 scope correction.

Its characteristic-zero ambient source has dimension five before labels, and the two genuine \(G_q\)-valued derivative equations contribute four scalar coordinates.  Thus it is dimensionally curve-scale.

The generic/rank-drop analysis belongs to the existing two-port algebraic ledger; no additional matching synchronization is required.

### B. Broad companion derivative dispersion

The effective support of the genuine companion derivative on the same heavy one-port fibre satisfies
\[
\boxed{
R_{\rm comp}^{\rm eff}
=
\frac{|A|^2}
{\sum_c n(c)^2}
\ge
K^\delta,
}
\tag{5}
\]
where
\[
n(c)=\#\{s\in A:c(s)=c\}.
\]

Equivalently the fixed exact translation \(d\) and fixed first-port derivative \(b\) coexist with a polynomial menu of **actual second-port derivative values** on the same physical pairs.

This is a new two-port dispersion branch, not an abstract colour split.

The two alternatives are exhaustive and cost no exponent beyond the chosen arbitrarily small \(\delta\).

---

## 1. Effective-support identity

Partition
\[
A
=
\bigsqcup_{c\in G_q}A_c,
\qquad
A_c=\{s\in A:c(s)=c\}.
\]

Put
\[
n(c)=|A_c|.
\]

Then
\[
\sum_cn(c)=|A|.
\tag{6}
\]

Define
\[
R_{\rm comp}^{\rm eff}
=
\frac{|A|^2}{\sum_cn(c)^2}.
\tag{7}
\]

If (5) holds we are in Branch B.

Otherwise
\[
\sum_cn(c)^2
>
K^{-\delta}|A|^2.
\tag{8}
\]

Using
\[
\sum_cn(c)=|A|,
\]
\[
\max_cn(c)
\ge
\frac{\sum_cn(c)^2}{|A|}
>
K^{-\delta}|A|
=
K^{1-\delta-o(1)}.
\tag{9}
\]

Choose a maximizing
\[
c_*.
\]

This proves Branch A.

---

## 2. Branch A is truly same-pair companion completion

The important point is not merely that the second port has one popular value.

For every
\[
s\in A_{c_*},
\]
the **same ordered physical pair**
\[
(s,s+d)
\]
satisfies both (4).

Thus this is not the forbidden CP93 situation of two heavy center fibres living on unrelated target sets.

It is also not CP92's translated four-record branch.

There are exactly two physical outer records per configuration.

Therefore C08's dimension formula has
\[
m=2,
\]
and the fixed-label ambient dimension lower bound is
\[
2m-3=1.
\]

So Branch A is the first legal place where C04 may hand the heavy discrete derivative directly to the terminal-curve/two-port rank machinery.

---

## 3. Physical typing of the companion port

For one full outer record
\[
s
\]
and one fixed center record \(e\), C02's deterministic port split defines both physical port labels
\[
\ell_e(s),
\qquad
\rho_e(s).
\]

The second label may use a different selected positive-negative chord of the same full record, but the full record is retained as Hilbert decoration.

Hence
\[
c(s)
=
\rho_e(s+d)\rho_e(s)^{-1}
\]
is deterministic once the ordered physical record pair is fixed.

No extra choice, independent character, or arbitrary companion root is introduced.

Endpoint-disjoint and role restrictions only thin \(A\).

---

## 4. Branch B is genuine new information

Branch B says:
\[
\partial_d\ell_e(s)=b
\]
is fixed on a near-linear set, yet
\[
\partial_d\rho_e(s)
\]
has polynomial effective support.

Thus the complete two-port derivative
\[
\boxed{
\partial_d W_e(s)
=
\bigl(
\partial_d\ell_e(s),
\partial_d\rho_e(s)
\bigr)
}
\tag{10}
\]
is broad even though its first component is frozen.

This is stronger than the original one-port P0.

Any later positive collapse which keeps the second physical port can charge this support.  If the actual scalar operator has already forgotten the second-port derivative before the relevant square, that forgetting is now the exact normalization obstruction and must be stated explicitly.

Branch B should **not** be called a free second-character saving.

---

## 5. Collision consequence on the companion label

On Branch B,
\[
\sum_c n(c)^2
\le
K^{-\delta}|A|^2.
\tag{11}
\]

So two independently chosen physical pairs from the heavy first-port fibre agree in their companion derivative with probability at most
\[
K^{-\delta}.
\]

This is a deterministic \(L^2\) collision saving on a genuine physical label:
\[
\boxed{
\mathbb P[c(s_1)=c(s_2)]
\le
K^{-\delta+o(1)}.
}
\tag{12}
\]

Whether that saving survives the scalar proof order is an operator-placement question, not a local arithmetic question.

---

## 6. Same \((d,b)\) heavy for two centers

The integrator supplies the same
\[
(d,b)
\]
for two distinct centers
\[
e_0,\ f.
\]

Apply the present dichotomy separately.

There are four outcomes:

1. both centers in Branch A;
2. \(e_0\) concentrated, \(f\) broad;
3. \(e_0\) broad, \(f\) concentrated;
4. both broad.

Case 1 gives two companion-complete curve-scale fibres, but still not necessarily on the same physical pairs; CP93's warning remains.

Cases 2--4 provide at least one genuine broad companion-label branch.

So no cross-center target identification is assumed anywhere.

---

## 7. Updated C04 routing

The one-port heavy derivative branch is now fully split into:

### A. same-pair two-port concentration
\[
(d,b,c_*)
\]
fixed on
\[
K^{1-\delta-o(1)}
\]
physical ordered record pairs.

Route this to:
- C08's two-record companion-complete dimension/rank ledger;
- C02's reflection/identity payments;
- terminal exact-curve payment for the remaining immersive branch.

### B. same-pair companion dispersion
\[
(d,b)
\]
fixed and second-port derivative has
\[
K^\delta
\]
effective support.

Route this to the actual two-port collision/operator before any second-port label is discarded.

No generic one-port resultant remains useful.

---

## 8. Successor

For Branch A, do not recompute another generic witness; main already has the relevant two-port rank framework.  Only classify any residual two-record rank-drop component not already paid.

For Branch B, write the true two-port scalar state at the point where the second physical port is still retained and test whether the collision saving (11) can be inserted without a copy factor or a second Fourier normalization.

If the operator has already collapsed the companion label, identify the first exact map where that information is lost.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
