# A counterexample can be taken raw-additive-energy deficient

**Unconditional reduction, not a proof of the unrestricted scalar bound.** A hypothetical fixed-power excess for a cubic can be passed to an actual subset that still carries essentially the full original cubic eighth excess and has genuinely reduced additive energy of the **raw roots**. This uses ordinary additive energy, not energy of their cubic score image. It improves the ordinary-mark diagonal budget after a real calibration of the input, not by assuming arbitrary \(A\) is pseudorandom.

Let \(n=|A|\), \(M\le n^{O(1)}\). For a physical subset \(B\subseteq A\), write \(T_8(B)=\int_0^1|\sum_{x\in B}e(\alpha f(x))|^8\,d\alpha\) for the cubic scalar moment and \(E_{\rm raw}(B)\) for the ordinary additive energy of \(B\) in \(\mathbb Z\). Assume \(T_8(A)\ge n^{5+\delta-o(1)}\) on a hypothetical subsequence with fixed \(\delta>0\). For every fixed \(0<\zeta<2\delta/35\), there is a residual actual subset \(A_*\subseteq A\), of cardinality \(n_*\), with
\[
 T_8(A_*)\ge (1-o(1))T_8(A),\qquad
 E_{\rm raw}(A_*)<n_*^{3-\zeta}.
\]
The height and fixed polynomial are unchanged, and \(M\) is still polynomial in \(n_*\).

## 1. A true small raw difference footprint pays the cubic moment

For every physical \(B\),
\[
                    T_8(B)\ll L\,|2B-2B|\,|B|^4,
       \qquad L=M^{o(1)}.                              \tag{1}
\]
This is the exact ordinary-defect foliation behind [Hughes–Wooley, §4](https://www.math.purdue.edu/~twooley/publ/20210304kdv.pdf) and the project's [one-side physical foliation](one-sided-physical-large-modulus.md), using the actual number of possible integer defects rather than the interval length.

For completeness, expand \(T_8(B)\) by the first quartet's exact signed raw sum \(m\in2B-2B\). Its coefficient is the \(m\)-coefficient in the raw frequency of the nonnegative product \(|F_B(\alpha,\beta)|^4 |F_B(\alpha,0)|^4\), integrated in the scalar frequency \(\alpha\). Its magnitude is bounded by the zero coefficient. At nonzero exact scalar \(t\) and raw \(m=0\), the paired first chords have equal gap \(h\); the exact nonzero factorization \(4t=h(s-s')[3a(s+s')+4b]\) for \(f(X)=aX^3+bX^2+cX+d\) reads both chord sums at divisor cost. Thus the zero-raw coefficient off \(t=0\) is \(\ll L\sum_t R_B(t)\ll L|B|^4\). The exact \(t=0\) binary difference diagonal is \(\ll L|B|^2\) tuples and costs \(\ll L|B|^4\) after pairing two sides. This proves (1), with original signs and original scalar measure.

## 2. Peeling genuine raw additive structure loses negligible cubic moment

While the current remaining set \(R\) of size \(N_R\) has \(E_{\rm raw}(R)\ge N_R^{3-\zeta}\), apply [Reiher–Schoen, *Note on the Theorem of Balog, Szemerédi, and Gowers*, Theorem 1.2](https://arxiv.org/html/2308.10245#Thmtheorem1.2) at \(K=N_R^\zeta\) and a fixed constant \(\varepsilon\in(0,1/2)\). Peel an actual subset \(B\subset R\) with \(|B|\gg N_R^{1-\zeta/2}\) and \(|B-B|\ll N_R^{4\zeta}|B|\). The [Plünnecke–Ruzsa bound, Petridis §2](https://arxiv.org/abs/1101.3507), applied with input set \(-B\) and summand \(B\), gives \(|2B-2B|\ll N_R^{16\zeta}|B|\). The minus sign on the input matters: the BSG statement bounds the **difference** set, and no extra conversion into a sumset doubling estimate is needed.

Group the removed subsets according to the dyadic scale \(N\le N_R<2N\) when removed. In a scale the subsets are disjoint, their sizes sum to at most \(2N\), and there are at most \(O(N^{\zeta/2})\) of them by the BSG size bound. From (1), Hölder on their cardinalities and Minkowski on the scalar exponential sums,
\[
 \left\|F_{\bigcup_{B\text{ in scale}}B}\right\|_8
 \le \sum_{B\text{ in scale}}\|F_B\|_8
 \ll L N^{2\zeta}
       (N^{\zeta/2})^{3/8}N^{5/8}
 = L N^{(5+35\zeta/2)/8}.
\]
As \(N\) ranges dyadically the sum is dominated by its largest scale. If \(A_{\rm peeled}\) is the union of all removed sets, this yields \(T_8(A_{\rm peeled})\ll L n^{5+35\zeta/2}=o(T_8(A))\). The same Minkowski triangle on the disjoint sum \(F_A=F_{A_{\rm peeled}}+F_{A_*}\) gives \(T_8(A_*)^{1/8}\ge T_8(A)^{1/8}-o(T_8(A)^{1/8})\). No claim is made that cubic cross terms disappear under the partition. The residual is nonempty, the stopping rule gives its raw energy deficit, and \(T_8(A_*)\ll L n_*^6\) by the standard fourth moment and trivial supremum. Hence \(n_*\ge n^{(5+\delta)/6-o(1)}\), which retains polynomial height. As \(n_*\le n\), the same residual still has a relative excess at least \(\delta\) measured in its own cardinality.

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
