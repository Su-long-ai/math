# A counterexample can be taken raw-additive-energy deficient

**Unconditional reduction, not a proof of the unrestricted scalar bound.** A hypothetical fixed-power excess for a cubic can be passed to an actual subset that still carries essentially the full original cubic eighth excess and has genuinely reduced additive energy of the **raw roots**. This uses ordinary additive energy, not energy of their cubic score image. It improves the ordinary-mark diagonal budget after a real calibration of the input, not by assuming arbitrary \(A\) is pseudorandom.

Let \(n=|A|\), \(M\le n^{O(1)}\). For a physical subset \(B\subseteq A\), write \(T_8(B)=\int_0^1|\sum_{x\in B}e(\alpha f(x))|^8\,d\alpha\) for the cubic scalar moment and \(E_{\rm raw}(B)\) for the ordinary additive energy of \(B\) in \(\mathbb Z\). Assume \(T_8(A)\ge n^{5+\delta-o(1)}\) on a hypothetical subsequence with fixed \(\delta>0\). For every fixed \(0<\zeta<2\delta/11\), there is a residual actual subset \(A_*\subseteq A\), of cardinality \(n_*\), with
\[
 T_8(A_*)\ge (1-o(1))T_8(A),\qquad
 E_{\rm raw}(A_*)<n_*^{3-\zeta}.
\]
The height and fixed polynomial are unchanged, and \(M\) is still polynomial in \(n_*\).

## 1. A true small raw difference footprint pays the cubic moment

For every physical \(B\), the sharper two-slot bound is
\[
                   T_8(B)\ll L\,|B-B|\,|B|^4,\qquad L=M^{o(1)}.       \tag{1}
\]
This is the difference-footprint version of the two-slot idea suggested by [Flatseafly, Dec. 3 mechanism-transfer note, §1](https://github.com/Flatseafly/CubicMomentResearch/blob/02950085eb426d4031d0cb7fe02337329eb0647f/CMR_D3_LV2_TARGETED_R2_20261202/CMR_AI_MATHEMATICAL_MECHANISM_TRANSFER_01.md), which records a \(|B+B|\) bound. The same-gap factorization was already used in the local [one-side physical foliation](one-sided-physical-large-modulus.md) and the first version of this note; the improvement is to run Cauchy on **two** rather than four raw slots. Compare [Hughes–Wooley, §4](https://www.math.purdue.edu/~twooley/publ/20210304kdv.pdf) for the joint ordinary/cubic constraint.

Write \(C_j(\alpha)=\sum_{x-y=j,\ x,y\in B}e(\alpha(f(x)-f(y)))\). Then \(|F_B|^2=\sum_{j\in B-B}C_j\), so \(|F_B|^8\le |B-B|\sum_j|C_j|^2|F_B|^4\). The integrated right side divided by \(|B-B|\) is \(\sum_t D_B(t)R_B(-t)\), where \(R_B\) is the scalar signed-four representation function and \(D_B\) is its restriction to its two physical directed chords having equal integer gap \(j\). If their raw sums are \(s,s'\) and \(f(X)=aX^3+bX^2+cX+d\), then
\[
                         4t=j(s-s')\bigl[3a(s+s')+4b\bigr].
\]
For \(t\ne0\), this fixes the two raw chords up to \(L\) choices by nonzero ordered factorization and the nonsingular recovery of \(s,s'\). Thus \(\sum_{t\ne0}D_B(t)R_B(-t)\ll L|B|^4\). For \(t=0\) and \(j\ne0\), each actual first chord fixes at most two same-gap second chords, since its score is quadratic in the second raw sum. The \(j=0\) part is exactly \(|B|^2\). Also \(R_B(0)\ll L|B|^2\): each nonzero binary scalar difference has \(L\) possible chords, and the zero binary-difference fibre has at most \(3|B|\) ordered pairs, even for a noninjective fixed cubic. Hence the remaining zero cost is \(\ll L|B|^4\). This proves (1), no change to the scalar measure.

## 2. Peeling genuine raw additive structure loses negligible cubic moment

While the current remaining set \(R\) of size \(N_R\) has \(E_{\rm raw}(R)\ge N_R^{3-\zeta}\), apply [Reiher–Schoen, *Note on the Theorem of Balog, Szemerédi, and Gowers*, Theorem 1.2](https://arxiv.org/html/2308.10245#Thmtheorem1.2) at \(K=N_R^\zeta\) and a fixed constant \(\varepsilon\in(0,1/2)\). Peel an actual subset \(B\subset R\) with \(|B|\gg N_R^{1-\zeta/2}\) and \(|B-B|\ll N_R^{4\zeta}|B|\). The difference-set guarantee is already the footprint in (1), so no Plünnecke expansion is needed.

Group the removed subsets according to the dyadic scale \(N\le N_R<2N\) when removed. In a scale the subsets are disjoint, their sizes sum to at most \(2N\), and there are at most \(O(N^{\zeta/2})\) of them by the BSG size bound. From (1), Hölder on their cardinalities and Minkowski on the scalar exponential sums,
\[
 \left\|F_{\bigcup_{B\text{ in scale}}B}\right\|_8
 \le \sum_{B\text{ in scale}}\|F_B\|_8
 \ll L N^{\zeta/2}
       (N^{\zeta/2})^{3/8}N^{5/8}
 = L N^{(5+11\zeta/2)/8}.
\]
As \(N\) ranges dyadically the sum is dominated by its largest scale. If \(A_{\rm peeled}\) is the union of all removed sets, this yields \(T_8(A_{\rm peeled})\ll L n^{5+11\zeta/2}=o(T_8(A))\). The same Minkowski triangle on the disjoint sum \(F_A=F_{A_{\rm peeled}}+F_{A_*}\) gives \(T_8(A_*)^{1/8}\ge T_8(A)^{1/8}-o(T_8(A)^{1/8})\). No claim is made that cubic cross terms disappear under the partition. The residual is nonempty, the stopping rule gives its raw energy deficit, and \(T_8(A_*)\ll L n_*^6\) by the standard fourth moment and trivial supremum. Hence \(n_*\ge n^{(5+\delta)/6-o(1)}\), which retains polynomial height. As \(n_*\le n\), the same residual still has a relative excess at least \(\delta\) measured in its own cardinality.

## 3. Actual gain for the own-ordinary marks, not a new signed lower

For fixed exact nonzero cubic \(t\), the \(m=0\) actual raw rows remain divisor-bounded. On the new residual their total over all \(t\) is at most the ordinary energy \(E_{\rm raw}(A_*)\). Thus
\[
 \sum_{t\ne0}r_{t,0}^2\ll L n_*^{3-\zeta}.
\]
In the [own large ordinary prime source](original-both-ordinary-marks-and-shared-cubic-axis.md) this improves the two-zero-ordinary diagonal cost to \(LP^2 n_*^{3-\zeta}\); the one-zero and cubic-zero costs are unchanged. For the variant using [two shared raw moments modulo small \(D\)](support-shared-small-two-raw-moments.md), exponents may consequently be chosen with
\[
  \beta+2\sigma<\delta,\qquad 2\beta+2\sigma<\delta+\zeta,
  \quad P=n_*^{1+\beta},\ D=n_*^\sigma.
\]
For the ordinary-only variant use \(\sigma=0\), or include the displayed cost of a separate shared cubic bank if desired. In particular one may take \(\beta>\delta/2\) by a fixed small amount after this reduction. This is a raw-subset reduction on a hypothetical counterexample: apply the positive marking process anew to \(A_*\), not to an historically frozen marked dyad from the larger ambient palette. It neither predicts a remaining ordinary prime or its cofactor nor produces a signed mixed value. Main scalar OPEN.
