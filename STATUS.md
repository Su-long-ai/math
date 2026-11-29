# STATUS

Last updated: 2026-11-30 (UTC+8)

## Primary target

\`L-goldbach-cut-5b31165ddb202c44682a5942\`

Recovered state from the latest research checkpoint:

- Lean main file: **1 remaining \`sorry\`**.
- Closed regimes: large \(\varepsilon\), sparse \(A\), and ultra-dense \(A\).
- Remaining regime:
  \[
  0<\varepsilon\le \frac12,\qquad
  M^{\varepsilon/2}<|A|<M^{1-\varepsilon/2}.
  \]
- Fixed ordinary-defect \(h\) fibers admit a uniform divisor-type bound; the unresolved loss is the global sum over \(h\).
- Degenerate single/double \(P\)-subsum cases were previously separated (\`#4972\` in the recovered checkpoint).
- The surviving core was further reduced (\`#5737\`) to 12 distinct endpoints and six full-length cubic chords
  \[
  v_i=a_i^3-b_i^3,\qquad |a_i-b_i|>M^{1-\sigma},
  \]
  with recorded relations
  \[
  v_1-v_2=v_4,\qquad
  v_1+v_3=v_5,\qquad
  v_1-v_2+v_3=v_6.
  \]
  The exact \(\sigma\)-to-\(\varepsilon\) bookkeeping still needs to be recovered from the working proof.

## New deductions in this repository

### A. A useful conditional reduction

For a cubic-difference level \(l\), let \(c(l,h)\) count admissible four-variable blocks with linear defect \(h\). Put
\[
r(l)=\sum_h c(l,h).
\]
Whenever the eight-variable count is bounded by
\[
T_{\mathrm{nd}}\le \sum_l r(l)^2,
\]
the following two estimates would finish the desired exponent:

1. fixed-fiber multiplicity:
   \[
   \max_{l,h}c(l,h)\ll M^\eta;
   \]
2. defect-support bound:
   \[
   \#\{h:c(l,h)>0\}\ll M^\eta |A|
   \quad\text{uniformly in }l.
   \]

Indeed,
\[
r(l)\ll M^{2\eta}|A|,
\]
and since \(\sum_l r(l)\le |A|^4\),
\[
T_{\mathrm{nd}}
\le (\max_l r(l))\sum_l r(l)
\ll M^{2\eta}|A|^5.
\]
After replacing \(\eta\) by \(\varepsilon/2\), this is the target shape.

This is a **conditional reduction**, not yet a proof: the exact admissible block definition has to be matched against the private Lean statement.

### B. 12-distinctness alone does not kill the six-chord system

For \(A=\{1,\dots,24\}\), with every chord length at least \(5\), the following twelve endpoints are all distinct:

\[
\begin{aligned}
v_1&=24^3-10^3=12824,\\
v_2&=22^3-16^3=6552,\\
v_3&=4^3-23^3=-12103,\\
v_4&=20^3-12^3=6272,\\
v_5&=9^3-2^3=721,\\
v_6&=1^3-18^3=-5831.
\end{aligned}
\]

They satisfy
\[
v_1-v_2=v_4,\qquad
v_1+v_3=v_5,\qquad
v_1-v_2+v_3=v_6.
\]

Therefore any proof that tries to conclude the six-chord core is empty from 12-distinctness alone is false.

### C. Long-chord threshold remains promising, but only empirically

For interval tests \(A=[1,M]\), the experiment in \`experiments/six_chord_scan.py\` finds 12-distinct solutions at moderate chord thresholds, while none were found in the tested small range once the threshold was near \(M^{0.8}\). This is only a computational lead. It must not be used as a theorem.

## Current highest-value next steps

1. Recover the exact private Lean residual and the precise definition of the \`#5737\` fiber.
2. Identify the exact \(\sigma\) coming from \`CubicShortIntervalRigidity\`.
3. Try to prove the defect-support lemma above, or show by computation that it is false under the exact local nondegeneracy conditions.
4. For the six-chord core, exploit **full-length**, not merely 12-distinctness.
5. Keep zero-branch and nonzero-branch arguments separate; do not reintroduce the already-known \(O(M)\) foliation loss.
