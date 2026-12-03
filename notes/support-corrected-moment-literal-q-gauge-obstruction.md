# Actual native crossed-phase obstruction: both corrected moment signs do not carry literal B09 Q

**Proved counterexample, not a failure of the individual convolution estimate.** At a single original inert \(p\), on one clean exact-\(t\) old corpus with **both ordinary sum differences nonzero**, the four corrected quadratic signs of the two actual halves are constant along each row of a genuine two-source/two-target rectangle. The literal B09 quadratic phase on this same rectangle has four-cycle product \(-1\). No recoding of those sign bits, with arbitrary separable row and column gauges, realizes the literal signed operator. A separate exact-data closing pair also rules out a universal recoding of the full physical moment-difference labels alone (not just their four bits).

## 1. A single genuine native rectangle, all flags checked

Use
\[
 p=503,\quad c=249,\quad c'=254,\quad
 \kappa=-21(c^2+cc'+c'^2)=-3985023,\quad f(X)=X^3+\kappa X,
\]
and denote a four-slot vertex in the original order by
\[
 R_c(s)=(4c+s,4c-s;\ c+2s,c-2s).
\]
Its score difference is independent of \(s\):
\[
 f(4c+s)+f(4c-s)-f(c+2s)-f(c-2s)
     =126c^3+6\kappa c=-126cc'(c+c').
\]
The same value holds with \(c'\) in place of \(c\). Thus all records below have the same **actual** \(t=-4008404988\ne0\), with \(p\mid t\). The same-corpus counterexample uses source vertices \(R_{c'}(4),R_{c'}(7)\) and target vertices \(R_c(8),R_c(15)\). These are
\[
\begin{array}{c|rrrr}
i=1&1020&1012&262&246\\
i=2&1023&1009&268&240\\
j=1&1004&988&265&233\\
j=2&1011&981&279&219
\end{array}
\]
with the first two slots upper. The sixteen roots lie within one interval where \(f\) is negative and strictly monotone. Both signed raw and signed score residues are nonzero and each injective as an unordered sign class on this **one** set. For all four edges the alternate actual upper-score difference \(h\) is nonzero mod \(p\); all actual secant gaps, graph denominators, active scores, and the two ordered \(\theta\) numerators/denominators checked in the regression are live. The two sides of the rectangle are old physical role assignments; the four eight-root edge atoms are all coefficient-bearing allowed pairs, not newly sampled endpoints or merged atomic measures.

Write \(L_\pm\) for the difference of ordinary sums of the corresponding true binary pairs on a directed edge, \(U_\pm\) for the corresponding difference of sums of squares, and
\[
  \Lambda_\pm=(L_\pm^2+2\kappa)^2+3U_\pm^2,\qquad
  c_1=4\kappa^2,\quad c_2=16\kappa^2/3\bmod p .
\]
Here \(L_+=40,L_-=10\) at all four edges, so this does not use the \(L=0\) degeneration. The four corrected signs in order \((+,c_1),(+,c_2),(-,c_1),(-,c_2)\) are
\[
 \begin{pmatrix}
 (+,+,+,-)&(+,+,+,-)\\
 (-,-,+,-)&(-,-,+,-)
 \end{pmatrix}.                                                \tag{1}
\]
No corrected value is zero on these four edges.

For comparison, compute the genuine CP50/B09 two-port formula in the [old oriented order](support-native-fixed-carry-literal-two-port-fibres.md):
\[
 Q_{ij}=\theta((x,y),(A,V))\theta((B,W),(v,u)),\qquad
 H_{ij}=(G-D)\left(1+\frac{A-x}{j-r}+\frac{W-u}{k-s}\right)
\]
with the cross upper/lower slots as in that note. Direct substitution, evaluating the two ordered quotients rather than assuming a forward cancellation, gives
\[
  Q=\begin{pmatrix}27&286\\379&250\end{pmatrix},\qquad
  H=\begin{pmatrix}198&455\\185&76\end{pmatrix}\quad\bmod503 .
\]
The literal quotient holonomy \(Q_{11}Q_{22}/(Q_{12}Q_{21})\) equals \(318\), a nonsquare, and the additive oriented cycle sum is \(137\). Thus for every additive frequency \(\xi\), the actual old phase \(e_p(\xi H)\chi_p(Q)\) has cycle holonomy
\[
                     -e_p(137\xi)\ne1,
\]
since \(p\) is odd. If the allowed additive factor \(e_p(\xi H)\) is kept separately on both sides of a proposed identity, it cancels and the same contradiction is just \(\chi_p(318)=-1\).

In contrast, **any** nonzero phase-valued function of the four sign bits in (1), not just a product of powers, is a row factor on this rectangle. Multiplication by arbitrary separately chosen row and column gauges leaves its cycle product \(1\). This rules out converting the two corrected sign kernels to the literal mixed B09 phase on the same physical corpus, even after both old gauge freedoms, regardless of the separable positive amplitudes multiplying these four allowed entries.

## 2. Exact moment-difference comparison, including arbitrary functions of their values

A complementary pair of comparisons uses four vertices \(R_c(1),R_c(2),R_c(3),R_c(4)\) (first two sources) in the first corpus and the four corresponding \(R_{c'}(s)\) in the second. The exact same \(p,t,f\) apply. Each corpus separately has the signed raw/score no-collision mask and all four old live edges. For a corresponding directed edge, both exact moment-difference pairs agree across corpora:
\[
 (L_+,U_+,L_-,U_-)=(0,2(s_i^2-s_j^2),0,8(s_i^2-s_j^2)).
\]
But their literal \(Q\) matrices are
\[
 \begin{pmatrix}18&71\\47&471\end{pmatrix},\qquad
 \begin{pmatrix}394&334\\349&153\end{pmatrix}.
\]
The holonomies \(25,403\) have opposite quadratic characters. The additive \(H\) holonomies here are both zero. Thus even an arbitrary *universal* joint function of the **full four moment-difference values** cannot, after separate vertex gauges in each corpus, give the old literal quadratic phase. This second comparison does use \(L=0\). The two corpora need **not** fit one joint global raw/score mask; the first, nonzero-\(L\) obstruction does not require combining them. Neither comparison excludes functions retaining extra information such as the signed \(h\), actual port ratios, or arbitrary coupled edge amplitudes. In particular one must not infer that a general arithmetic cross-phase Schur multiplier bound is false.

[Exact finite regression](../experiments/check_support_corrected_moment_literal_q_gauge_obstruction.js) uses the fixed roots above, checks the exact common carry and both regimes of masks, evaluates the live literal old orientations, computes corrected sign bits, and verifies both claims by modulo arithmetic. The result is a gauge/composition obstruction; it supplies no above-rank signed lower and leaves the unrestricted scalar eighth open.
