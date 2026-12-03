# C01 checkpoint 02 — joint row/column norm criterion for the B09→A01 operator

**CLAIM.** After checkpoint 01, the generic endpoint-disjoint operator can be organized as a matrix from alternate outer anchors \(O\) to A01 inner pair vertices \(V\), with all exact \((p,t,\delta,S,\text{lift},\text{A02-code})\) labels carried as Hilbert coordinates. On each fixed \(O,p,t\) block, the A01 first-prime theorem gives support size \(n^{1+o(1)}\). Therefore a subpower weighted column degree is sufficient for the exact target by Schur.

Let \(K\) be the resulting nonnegative majorant matrix after taking the absolute values of the bounded complementary-pair fibre only (not the outer coherent sum). Suppose
\[
R:=\sup_O\sum_V K_{O,V}\le n^{1+o(1)}
\]
and
\[
D:=\sup_V\sum_O K_{O,V}\le M^{o(1)}.
\]
Then
\[
\boxed{\|K\|_{2\to2}^2\le RD\le n^{1+o(1)}.}
\]
Indeed Schur's test gives \(\|K\|^2\le(\sup_O\sum_VK_{O,V})(\sup_V\sum_OK_{O,V})\).

The row bound \(R\) is exactly the one-anchor prime-color support estimate, with the complementary pair-score fibre contributing only \(M^{o(1)}\). Thus the only new estimate is the **weighted reverse degree**
\[
D(V)
=
\sum_{O:\,O\leftrightarrow V}
K_{O,V}.
\]

**IMPACT.** This converts the C01 closure question into a one-sided projected-fibre codegree theorem. No phase-slice cardinality, character count, or B09/A01 commutator remains.

**EXPONENTS.**
- A01 row side: \(R=n^{1+o(1)}\).
- Required reverse side: \(D=M^{o(1)}\).
- Joint squared operator norm: \(n^{1+o(1)}\), exactly the normalized global threshold \(\sum_{p,t}W_p(t)^2\ll n^{1+o(1)}\).

**OBSTRUCTIONS.** A02's fixed-outer eight-to-one code alone does not prove the reverse degree, because it is a forward fibre theorem (outer fixed, code fixed). The reverse problem allows the outer anchor to vary while the compressed inner endpoint is fixed. B08/A08 matching controls have \(D=O(1)\) and therefore do not obstruct the criterion. A genuine obstruction must exhibit super-subpower reuse of one inner endpoint across many alternate outer anchors after the original reciprocal row weights are included.

**FILES.**
- notes/c01-atomwise-intertwining-and-weighted-endpoint-alias.md
- experiments/c01_atomwise_intertwining_checks.py

**NEXT.** Attack \(D(V)\) directly. Express a fixed inner pair \(V\) in A02 natural coordinates and vary the alternate outer anchor. Use the exact arbitrary-level transition code to test whether two distinct outer anchors with the same \(V\) and same native labels force a bounded-degree relation; if not, build a growing reverse-fibre counterfamily and replace pointwise \(D\) by a dyadic average Schur bound.
