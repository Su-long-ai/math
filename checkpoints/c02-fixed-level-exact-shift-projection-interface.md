> **CORRECTION / SUPERSEDED by `c02-exact-shift-beta-zero-correction.md`.**
> The statement below that the original real \(\alpha\)-integration separates exact \(\Delta T\) inside one fixed scalar level is false. After fixing \(t\), the outer/inner switching phases are \(-\Delta T,+\Delta T\) at the same \(\alpha\) and cancel identically. A02's exact-shift Parseval uses an auxiliary variable \(\beta\); the physical same-level coefficient is precisely \(\beta=0\). The exact-shift arithmetic bound remains valid, but its insertion requires a separate zero-frequency transfer theorem. Use `checkpoints/c02-exact-shift-beta-zero-correction.md` as the current interface.

# C02 checkpoint — fixed t and exact outer shift are both genuine pre-collapse coordinates

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED projection-order interface assembled from already-audited positive exact-level localization and A02 real-Fourier orthogonality. Scalar eighth remains OPEN only at the map from the fixed-level positive covariance to the signed four-state coefficient.

This checkpoint records the exact interface between the C02 arithmetic closure
\[
\mathcal E_t^{\rm exact}
\ll n^{-2+o(1)}
\]
and the C03 normalization audit.

There are two separate projection questions:

1. may one localize the positive row covariance to one exact nonzero level \(t\)?
2. inside that fixed-\(t\) cell, may one retain the exact integer outer shift
   \[
   \Delta T
   \]
   before the modular centered-product/Mellin step?

Both answers are already **yes** in the current repository.

Therefore the remaining projection-order issue is strictly narrower:

\[
\boxed{
\text{positive fixed-}t\text{ covariance}
\longrightarrow
\text{signed four-state coefficient before }\Delta T\text{-Parseval}.
}
\tag{1}
\]

If this map is norm-compatible with the original \(1/(N_gN_h)\) weights,
then C02's exact-shift theorem closes the nonzero four-state branch at that
hard level for every good prime.

No further \(t\)-placement or \(\Delta T\)-placement loss is available.

---

## 1. Exact t is already a positive coordinate of the scalar row covariance

After the shared-root sector is paid, C03's normalization ledger writes the
live endpoint-disjoint row covariance as
\[
\boxed{
\mathcal Q_{\rm cov}
=
\sum_{g\ne h}\sum_{t\ne0}
\frac{C_g(t)C_h(t)}{N_gN_h}.
}
\tag{2}
\]

Define
\[
A_t=\sum_g\frac{C_g(t)}{N_g}.
\]

Up to the removed same-row/overlap pieces, the positive covariance is bounded
by
\[
\sum_{t\ne0}A_t^2.
\tag{3}
\]

The exact global budget is
\[
\sum_tA_t\le n^2.
\tag{4}
\]

Hence a fixed-power failure
\[
\sum_tA_t^2\ge n^{3+\delta-o(1)}
\]
forces one actual exact nonzero level
\[
\boxed{
A_{t_*}\ge n^{1+\delta-o(1)}.
}
\tag{5}
\]

This is a positivity/pigeonhole statement on the original covariance itself.
No Fourier coordinate is introduced and no endpoint coefficient is copied
into several \(t\)-slices.

Thus the structural inverse may and does begin on one genuine \(t_*\).

---

## 2. Exact ΔT is a genuine real-Fourier coordinate inside one fixed t

For same-level records
\[
r_i=(U_i,V_i),
\qquad
T(U_i)-T(V_i)=t_*,
\]
A02 defines the exact outer pair-score shift
\[
\boxed{
\Delta T
=
T(U_1)-T(U_0)
=
T(V_1)-T(V_0)
\in\mathbf Z.
}
\tag{6}
\]

The same-prime switching factorization is
\[
E_{U_0,V_0}\overline{E_{U_1,V_1}}
=
(B_{U_0}\overline{B_{U_1}})
(B_{V_1}\overline{B_{V_0}}).
\tag{7}
\]

The two factors in (7) carry exact integer Fourier frequencies
\[
-\Delta T,
\qquad
+\Delta T.
\]

A02 proves explicitly that the true real \(\alpha\)-integration separates
distinct exact \(\Delta T\)'s **before** the modular Mellin/Kloosterman step.

Thus, after the fixed \(t_*\) cell has been selected,
\[
\boxed{
\sum_{\Delta T}
|\mathcal N_{\Delta T,\bullet}|^2
}
\tag{8}
\]
is a genuine Parseval square function of the existing scalar transform.

It is not an auxiliary direct sum and does not carry the endpoint-to-level
replication warning from C03 checkpoint 07.

---

## 3. Why the C03 exact-K replication warning does not apply here

C03 checkpoint 07 studies the map
\[
B(V)\mapsto(B(V))_{K\in\mathcal K(V)}
\tag{9}
\]
when one tries to keep **all exact levels \(t=pK\) simultaneously** after
compressing a physical atom to a common endpoint coefficient.

That is a real replication map.

The present order is different:

1. positivity of (2)--(5) first selects one actual \(t_*\);
2. no endpoint is copied into several \(t\)-blocks;
3. only then the signed same-level factorization (7) is applied;
4. exact \(\Delta T\) is a Fourier frequency of that fixed-level coefficient,
   not an additional support slice attached to one endpoint.

Therefore the norm in (9) is not paid by retaining (8).

This distinction is exactly why
\`a02-fixed-exact-shift-centered-linear-fibre.md\`
states that the exact-\(\Delta T\) support/energy is available to the signed
route without folding modulo \(p\).

---

## 4. Insert the C02 exact-shift arithmetic theorem

C02 checkpoint
\`c02-exact-outer-shift-closes-fixed-level-energy.md\`
proves, for every good critical prime and every original row dyadic
\((G,G')\),
\[
\boxed{
\mathcal E_{t_*}^{\rm exact}(G,G')
\ll
\frac{n^{-2+o(1)}}{(GG')^2}.
}
\tag{10}
\]

The modular centered-product label
\[
c\in\mathbf F_p^\times
\]
may remain inside the coefficient Hilbert space; no exact integer lift of
\(W_\square\) is needed.

Hence after one reaches the genuine signed four-state coefficient on the
fixed \(t_*\) cell, the entire nonzero branch is already target-scale by the
existing real-\(\Delta T\) Parseval decomposition.

---

## 5. The first remaining map is now uniquely identified

What has **not** been proved by C02 is that the positive fixed-level lower
\[
A_{t_*}^2
\]
or its endpoint-disjoint refinement maps, with the required lower bound, to
the signed four-state coefficient on which the \(\alpha\)-Parseval
decomposition acts.

That map may contain:

- a Cauchy step;
- an absolute-value/Bessel step;
- subtraction of the uniform/principal sector;
- or a row-pair synthesis.

If one of those steps occurs **before** the signed coefficient is formed,
the exact-\(\Delta T\) cancellation may already be lost.

Therefore the remaining C03 audit should not ask whether \(t\) or
\(\Delta T\) are legitimate coordinates.  It should ask only:

\[
\boxed{
\text{at what exact line does the positive }A_{t_*}^2
\text{ lower become the signed coefficient }F_{t_*}
\text{ used in (7)?}
}
\tag{11}
\]

Then:

- if the map preserves the signed coefficient until (7), (10) closes it;
- if not, the first absolute-value/Cauchy map is the concrete irrecoverable
  multiplicity to attack.

---

## 6. Practical audit criterion

Write the fixed-level scalar quantity immediately before the A02/A01
Fourier--Mellin bridge as
\[
F_{t_*}(\alpha,\chi,\ldots).
\]

The desired identity is of the form
\[
\boxed{
\mathcal L_{t_*}
\le
\int_{\mathbb R/\mathbb Z}
\sum_\chi
\|F_{t_*}(\alpha,\chi,\ldots)\|_{\mathcal H}^2
\,d\alpha
+
\text{already-paid sectors},
}
\tag{12}
\]
with the original \(1/(N_gN_h)\) in the Hilbert norm.

If (12) holds before an absolute value in \(\alpha\), Parseval gives exact
\(\Delta T\) and C02 (10) applies.

If instead the first valid bound has
\[
\left(
\int
\|F_{t_*}(\alpha,\ldots)\|
\,d\alpha
\right)^2
\tag{13}
\]
or replaces \(F_{t_*}\) by a positive endpoint energy before the integral,
then the obstruction is exactly that earlier map.

This is the falsifiable projection-order test.

---

## 7. Verdict

**ALREADY LEGITIMATE**
- selection of one hard exact \(t_*\) from a power failure;
- exact integer \(\Delta T\) as the real-Fourier coordinate inside that
  fixed-\(t_*\) signed cell;
- C02 target-scale arithmetic after exact-\(\Delta T\) Parseval.

**NOT YET AUDITED**
- the one map from the positive hard-level covariance lower to the signed
  four-state coefficient before the real Fourier square function.

This is now the only projection-order interface relevant to the C02
fixed-level closure.

No global STATUS.md or HANDOFF.md edit is made.
