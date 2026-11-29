# Goldbach checkpoint — 2026-11-30

## Task

\`L-goldbach-cut-5b31165ddb202c44682a5942\`

## Recovered formal progress

The latest recovered state says the main Lean file has one remaining \`sorry\`. The remaining parameter regime is
\[
0<\varepsilon\le \frac12,\qquad
M^{\varepsilon/2}<|A|<M^{1-\varepsilon/2}.
\]

Previously closed:

- \(\varepsilon>1/2\);
- sparse \(A\);
- ultra-dense \(A\);
- several small-defect / structural subcases.

A recovered fixed-defect result (\`b056\`) gives a bound of the required divisor type for every fixed ordinary defect \(h\), uniformly in \(h\). Directly summing over all \(O(M)\) possible defects loses an unacceptable factor \(M\).

A recovered degeneration step (\`#4972\`) removes single/double \(P\)-subsum degeneracies. The remaining cubic core has distinctness and cross-side ordinary/square-sum exclusions.

A later recovered reduction (\`#5737\`) reaches 12 distinct endpoints and six full-length cubic chords
\[
v_i=a_i^3-b_i^3,\qquad |a_i-b_i|>M^{1-\sigma},
\]
with the recorded couplings
\[
v_1-v_2=v_4,\qquad
v_1+v_3=v_5,\qquad
v_1-v_2+v_3=v_6.
\]

The precise definition of the square-sieve diagonal \(u=v\), the exact fiber parameters, and the numerical relation between \(\sigma\) and \(\varepsilon\) were not preserved in the cross-conversation summary and must be recovered before a final Lean patch.

## Literature anchor

Hughes--Wooley, *Discrete Restriction for \((x,x^3)\) and Related Topics*:

- The fixed simultaneous linear/cubic defect is controlled by factorization into three integer factors.
- For a nonzero cubic defect \(l\), the proof uses
  \[
  (x_1+x_2)(x_1-y_1)(x_2-y_1)=-l/3
  \]
  after imposing zero linear defect.
- Their global one-dimensional eighth-moment bound still pays a factor \(N\) from foliating over the missing linear equation. Hence their theorem does not by itself close the present residual.

## New research from this checkpoint

See \`notes/fiber-support-reduction.md\` and \`experiments/six_chord_scan.py\`.

The most useful new organizational observation is that a support bound for the number of possible linear defects \(h\) at a fixed cubic level \(l\) would convert the already-known fixed-\((l,h)\) divisor bound into the target \(|A|^5\) exponent.

The six-chord system is not empty under 12-distinctness alone; an explicit counterexample is recorded in \`STATUS.md\`. Therefore the remaining proof must use the full-length hypothesis and/or additional hidden equations from the exact \`#5737\` reduction.
