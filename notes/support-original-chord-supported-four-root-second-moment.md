# Restricting the four-score second moment to genuine one-chord lags

This calculation introduces no new modulus supply. It does not prove the unrestricted eighth moment or the general target on the restricted trace.

Let \(B=f(A)\), \(n=|A|\), for a fixed integral cubic and actual integer roots of height at most \(M\). Work initially with an injective score alphabet (the finitely many distinct raw roots having duplicate score can be removed, or one can use bounded score multiplicities throughout). Write \(v(d)=r_{B-B}(d)\), \(D=\{d\ne0:v(d)>0\}\), \(R=v*v\) and \(X=\sum_{d\in D}R(d)^2\). By convolution associativity this is the same \(R\) as the autocorrelation of the ordered two-score sum representation function in the question. The nonzero cubic difference factorization gives \(v(d)\ll L=M^{o(1)}\) for \(d\ne0\). Use \(T_j=\int |F|^j\) on the ordinary torus, \(F=\sum_{b\in B}e(b\theta)\).

## Improving the elementary \(R_\infty T_6\) bound

Define the actual score incidence matrix \(P_{d,s}={\bf1}_{B}(s-d)\), \(d\in D\), and the signed triple multiplicity \(u(s)=(v*{\bf1}_B)(s)\). Then \(P u=R|_D\), by evaluating the other physical root of the signed score; \(\|u\|_2^2=T_6\). Moreover
\[
     (PP^*)_{d,d'}=v(d-d'),\qquad (PP^*)_{d,d}=n,\qquad
     \sum_{d,d'\in D,\ d\ne d'}v(d-d')^2
                 \ll L\sum_{d,d'\in D}v(d)v(d')v(d-d')\le L T_6 .
\]
The indicators of \(D\) are bounded by the actual multiplicities \(v\), and the nonzero squared coefficients use their uniform divisor bound. Therefore
\[
                         X\ll L(nT_6+T_6^{3/2}).
\]
In particular \(T_6\ll L n^{10/3}\) suffices for \(X\ll L n^5\). More generally if \(T=T_8\asymp n^{5+\delta}\) and \(T_6\ll L n^{10/3+2\delta/3-\epsilon}\), then \(X=o(T)\) by a fixed power. The ordinary Cauchy \(T_6\ll Ln\sqrt T\) only gives \(X\ll L n^{3/2}T^{3/4}\), still not strictly smaller than \(T\) when \(0<\delta<1\). We have not proved the missing sixth-moment hypothesis for the arbitrary critical sparse alphabet. Conversely
\[
                         X\gg (T_6-nR(0))^2/(L n^2),
\]
using \(\sum_D v(d)R(d)=T_6-nR(0)\), \(v(d)\ll L\), and \(|D|\le n^2\). In particular a fixed-power saving \(X=o(T)\) necessarily breaks interpolation \(T_6\asymp n\sqrt T\) by a power. On this question the unknown part is a genuine chord-restricted second moment or stronger spectral/degree control of \(v(d-d')\) on \(D\), not a missing zero-score diagonal convention.

## Ten physically distinct roots form the remaining stock

For each \(d\in D\) choose one actual opposite-sign pair of roots realizing it. The graph degree \(R(d)\) is the number of two-plus/two-minus quartets at its score. Fixing any one slot of such a quartet leaves a signed triple at one specified score, with at most \(Ln\) true representations: fix another actual root so that the final equation has one positive and one negative term; the exceptional zero binary value can arise for only \(O_f(1)\) choices of that root. Thus quartets touching either fixed pivot root cost \(Ln\) per \(d\). An internal opposite-sign repetition similarly costs \(Ln\); for an internal same-sign repetition fix the repeated root and use the binary sum/difference divisor bound, with a singleton exceptional score and boundedly many choices of the fixed root when that score is met. A pair of quartets meeting in any physical root costs at most \(LnR(d)\): fix the slot on the first quartet and sum the anchored \(Ln\) completions of the other. Summing over \(D\) gives \(LnT_6\ll Ln^5\) by \(T_4\ll Ln^2,T_8\ll Ln^6\). Hence counting only ten distinct raw roots loses at most \(Ln^5\).

## Genuine planar menus, sharply separated from supply

Fix a nonconstant real polynomial \(Q\) of degree at most two, and let \(R_Q(d,h)\) count those same actual four-root rows of scalar defect \(d\) and exact signed \(Q\)-defect \(h\). The [uniform joint planar sixth estimate](https://github.com/Su-long-ai/math/blob/331d4710142db20b606520447b224221a8658b88/checkpoints/original-cubic-eighth-actual-moment-plane-lattice.md), plus the two trivial factors, gives \(\sum_{d,h}R_Q(d,h)^2\ll L n^5\). Choose any menu of \(J\) exact \(h\)-values after reading the whole \(d\), or its canonical true representing pair. Then the \(R(d)^2\) count with one side honoring this menu costs \(\ll L n^{5/2}\sqrt{JT}\). If both sides carry menus of sizes \(J,K\), the price is \(\ll L n^5\sqrt{JK}\) by Cauchy across \(d\). Menus may also be chosen by the entire opposite real quartet in the bilateral formulation: apply the same row/column count and Cauchy as in the [actual bilateral forecast argument](https://github.com/Su-long-ai/math/blob/331d4710142db20b606520447b224221a8658b88/checkpoints/original-cubic-eighth-raw-projection-slices.md). This fixes the chart \(Q\), not a new arbitrarily fitted chart at every lag. Likewise for any \(J\) **globally named** values of the genuine six-root signed \(Q\)-defect, including the marked actual \(x,y\), the one-side count summed over \(d\) is at most \(Ln^3J\) by the same joint sixth estimate, hence its product with unrestricted \(R(d)\) is at most \(Ln^5J\). This includes matching the raw sum or square-sum defect of the marked chord. The old lifted Hua and source-conditioned chart theorems price such supplied reads, not the general chord-lag restriction.

## Why the divisor/Sidon argument alone cannot finish

Here is an exact abstract model, **not a cubic-image counterexample**. For an odd prime \(p=n\), take \(B=\{2pi+(i^2\bmod p):0\le i<p\}\subset[0,2p^2]\). Each nonzero directed difference has multiplicity one: its \(2p\)-part fixes \(i-j\), and reduction modulo \(p\), using \(i-j\not\equiv0\), fixes \(i+j\bmod p\). The three-score sums occupy \(O(n^2)\) integers, so \(T_6(B)\gg n^4\). The zero-lag contribution in the formula for \(T_6\) is \(n R(0)\ll n^3\); all other difference weights are identically one. Consequently \(\sum_D R(d)\gg n^4\) and \(X\gg n^6\). Also \(T_8\le (\sup R)\sum R\ll n^6\), so even relative saving fails in this abstract Sidon model. This is prevented for the genuine cubic set inside a fixed-length integer progression by the [genuine rank-one root occupancy estimate](https://github.com/Su-long-ai/math/blob/331d4710142db20b606520447b224221a8658b88/checkpoints/original-fixed-rank-cubic-score-prime-quotient.md), since a length-\(O(n^2)\) score progression cannot house \(n\) such roots at polynomial ambient height. It nevertheless rules out arguments which use only the nonzero difference divisor multiplicity and positive abstract operators.

As external checks on possible shortcuts, [Maynard §3.1](https://londmathsoc.onlinelibrary.wiley.com/doi/10.1112/jlms.70554) reports Vaughan's \(P^{13/4+\epsilon}\) for the **smooth** cubic sixth count, not the needed arbitrary sparse physical alphabet. [Parsell, Lemma 5.2.1](https://www.wcupa.edu/sciences-mathematics/mathematics/sParsell/documents/publications/thesis.pdf#page=111) records a nonzero four-cube inhomogeneous fixed-level estimate \(M^{11/6+\epsilon}\) on the complete height box, implicit in Hooley. At \(M\asymp n^2\) this exceeds the elementary actual \(Ln^2\) pointwise bound; there is no justified substitution of \(n\) for the ambient height. The unresolved remainder is ten private actual roots with both true quartets at a common genuine chord lag and with no small supplied lower-degree defect menu.
