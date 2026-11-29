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

## Recovered residual refinements

A later cross-conversation recovery restored two conditions that were missing from the first checkpoint:

- the small-additive-structure branch is already closed, so the final residual may assume
  [
  |2A-2A|>M^{\varepsilon/2}|A|;
  ]
- the small ordinary-defect branch is already closed by summing the uniform fixed-(h) estimate over
  (|h|\le M^{\varepsilon/4}), so the final residual may assume
  [
  |h|>M^{\varepsilon/4}.
  ]

The small-(|2A-2A|) branch uses
[
T(A)\ll M^\eta |A|^4|2A-2A|,
]
with (eta=\varepsilon/2).

These are important constraints on any new proof: the remaining case is simultaneously middle-density, additively expanding, and large-defect.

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


## Update — 2026-11-30 03:3x CST

### D. Exact four-point cubic resultant identity

For one ordered block ((a,b;c,d)), define
[
h=(a+b)-(c+d),quad
q=(a^2+b^2)-(c^2+d^2),quad
ell=(a^3+b^3)-(c^3+d^3).
]
Then the exact identity
[
oxed{h^4+3q^2-4hell
=12(a-c)(a-d)(b-c)(b-d)}
]
has been proved algebraically and added to `notes/four-point-cubic-resultant.md`.

Consequences already proved on paper:

- the left-hand side is invariant under a common translation of all four endpoints;
- if (h
e0) and the cross-side endpoints are distinct, fixing ((h,q,ell)) leaves only (M^{o(1)}) endpoint quadruples, by factoring the nonzero resultant;
- fixing (h), the two internal pair differences, and (ell) leaves at most two endpoint quadruples.

A Lean formalization of the polynomial identity and its translation formulas is now in
`GoldbachResearch/Resultant.lean`, pinned to mathlib v4.36.0; CI is being used as the kernel check.

### E. Exact meaning of the fixed-(h) barrier

The recovered `b056` result is a bound for the **whole eight-variable slice at fixed ordinary defect (h)**, not a pointwise four-variable fiber theorem.

Fixing (x_4,y_4), the remaining six variables are two triples. With the whole ordinary defect fixed, they have both a fixed linear-sum difference and a fixed cubic-sum difference. The triple identity
[
s^3-v=3(x_1+x_2)(x_1+x_3)(x_2+x_3)
]
then yields the (M^{o(1)}) representation bound and hence the successful
[
M^eta |A|^5
]
fixed-(h) slice.

After summing over (h), the linear condition disappears. The residual becomes the nonzero shifted cubic sixth correlation
[
sum_v r_3(v)r_3(v-L),qquad L=y_4^3-x_4^3
e0.
]
A hypothetical uniform bound
[
sum_v r_3(v)r_3(v-L)ll M^eta |A|^3
]
would close the target immediately, but this is essentially a sharp shifted cubic sixth-moment problem and cannot be assumed from standard theory. See `notes/fixed-h-to-shifted-sixth-moment.md`.

### F. Highest-priority route now

The best current route is to keep the lower-moment/resultant information through the energy/square-sieve reduction and then use the new Lai--Wu 2026 chord machinery, rather than collapsing to a generic cubic sixth moment.

In particular:

1. use the nonzero resultant to control local vertical/chord fibers;
2. recover or redo the pre-`#5737` quantitative extraction of a large chord set with anomalously small difference set;
3. localize full-length chord horizontal coordinates;
4. apply Lai--Wu Proposition 5.5 to the vertical diagonal and Proposition 5.9 to force difference-set expansion.

The remaining missing datum is quantitative, not conceptual: the exact pre-`#5737` exponents (set size, difference-set ratio, and (sigma(arepsilon))).
