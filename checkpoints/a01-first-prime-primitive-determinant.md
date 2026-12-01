# A01 checkpoint — first prime is primitive, not a derivative conductor

**CLAIM — PROVED specialization; main theorem OPEN.**

In A07's depressed two-sum normal form
\[
\tau=sa-rb,
\]
a genuine A01 first prime satisfies \(p\asymp M^{1-o(1)}\) and \(p\mid\tau\).

For each of the four physical factors \(s,r,a,b\), the branch \(p\mid\) that
factor contains only
\[
M^{o(1)}n
\]
level records:

- \(p\mid s\) or \(p\mid r\): one residue class for the partner root;
- \(p\mid a\) or \(p\mid b\): at most two residue classes from a quadratic
  congruence;
- in each case the opposite binary cubic sum has \(M^{o(1)}\) completions.

Hence a superlinear bad cell may impose
\[
p\nmid srab.
\]

Writing
\[
s=gs_0,\ r=gr_0,\ a=ha_0,\ b=hb_0,
\]
we then have
\[
p\nmid gh,\qquad
p\mid s_0a_0-r_0b_0,
\qquad
p\nmid s_0r_0a_0b_0.
\]

So the primitive matrix
\[
\begin{pmatrix}s_0&r_0\\b_0&a_0\end{pmatrix}
\]
has rank exactly one modulo the real first prime, while
\[
p\nmid(s,a)(r,b).
\]

**IMPACT.** The large first prime is not available as a derivative-conductor
or composite-prefix modulus on the final survivor.  The remaining arithmetic
is genuinely primitive \(p\)-adic determinant / quotient-lift structure.

**NEXT.** Combine the primitive rank-one matrix with the exact lifted-root
quotient digit.  Do not return to shared-gcd / conductor forcing at the
first prime.

**FILES.**
- \`notes/a01-first-prime-primitive-determinant.md\`
