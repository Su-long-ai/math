# One common centered auxiliary mode across genuine five-coordinate slices

This is an aggregation of the [bounded \(V\)-fibre shifted slice theorem](https://github.com/Su-long-ai/math/blob/3e005b521d5d9be751bf5d3a8d2fe7f71d20db3c/notes/support-shifted-slice-phase-differences.md). It avoids a possible principal-axis failure when different slice frequencies are added. At one fixed actual auxiliary prime \(q\), it uses **one same pair** \((\xi,\chi)\) on the whole retained true population, and subtracts the complete actual native-state diagonal. The masks are on physical rows/edge states, chosen before any mode is selected. They keep a fixed fraction of the genuine positive mass with the original weights; no new Jensen lower is applied after choosing a mask. It remains a small-conductor statement, with an explicitly needed offdiagonal mass parameter.

Let \(\mathcal S\) index all actual \((p,t,\Lambda,m,m',S)\) slices at this same \(q\) which survive the preceding regular gates. For \(s\in\mathcal S\), write \(b_{sj}\ge0\) for the old actual edge weight pooled at its native state \(j\), with literal \(H_{sj},V_{sj}\). In each slice \(H\) is injective and each \(V\)-fibre has size at most a fixed \(C\), already proved on the actual carrier. Do not assume that the two field values are globally injective across different slices. Define
\[
 W=\sum_{s,j}b_{sj},\qquad
 D=\sum_{s,j}b_{sj}^2,\qquad
 A_*=\sum_s\sum_{V_{sj}\ne V_{sj'}} b_{sj}^2b_{sj'}^2,\qquad
 P_*=\sum_s\sum_{V_{sj}\ne V_{sj'}} b_{sj}b_{sj'} .
\]
Pairs in these sums are genuinely different native states within the same actual tag slice; each includes its actual physical lift weights. In particular tuple copies within one native state are not being called offdiagonal.

There are legitimate static masks retaining a constant fraction of \(W\), with resulting \(\widetilde b_{sj}\), and a common nonzero additive \(\xi\) and Mellin character \(\chi^{\gcd(6,q-1)}\ne1\), such that, for all sufficiently large \(q\),
\[
 \boxed{\ \sum_s
        \left(\left|\sum_j \widetilde b_{sj}
              e_q(\xi H_{sj})\chi(V_{sj})\right|^2
               -\sum_j\widetilde b_{sj}^2\right)
       \gg \frac{\max\{A_*,\, P_*^2/q^2\}}{D}.\ }              \tag{1}
\]
When \(D=0\) the bin is empty and not used. In particular the lower is strictly positive if there are any two genuinely different \(V\)-states in a real slice. Amount \(P_*\gg qD\), for example where most of \(D\) is on slices with order-\(q\) balanced variable states, would give a centered lower of order \(D\). Such a broad-slice supply is not inferred from the present full-exponent positive stock.

## 1. Static masks and the two short difference supports

Within each slice and each actual \(V\) retain just a state \(j\) of greatest pooled weight with that \(V\). Each retained weight is the exact sum of its old physical edge weights, not a redistributed weight. This keeps at least \(W/C\), and at least \(A_*/C^2,\ P_*/C^2\), since per \(V\)-class the maximum weight dominates its sum divided by \(C\), and its squared maximum dominates its sum of squares divided by \(C\). In the new live states both \(H\) and \(V\) are injective **per slice**.

Fix one generator of \(\mathbb F_q^\times\), independent of any mode. Divide the representatives of \(H\) in the additive cyclic group into \(K\) consecutive intervals of length at most \(\lceil q/K\rceil\); do the same for \(\log V\) in the other cyclic group of size \(q-1\). Here \(K\) is a sufficiently large absolute constant. They give at most \(K^2\) fixed joint phase boxes. Some union of two boxes keeps at least \(K^{-4}\) of the offdiagonal squared-pair sum, by testing the two ordered box labels of every pair; some union of two boxes similarly keeps that fraction of the offdiagonal ordinary-pair sum. Add a box of maximum positive mass and keep the union of these at most five boxes across **every** slice at this \(q\). This is still a fixed finite family of physically checked masks, independent of the ultimately selected \(\xi\) and \(\chi\). The surviving positive mass, actual squared-pair sum and actual ordinary-pair sum are at least fixed multiples of \(W,A_*,P_*\). The surviving squared weight \(\widetilde D\) is at most the original \(D\).

After these masks all \(H\)-differences occur in one fixed union of at most \(25\) additive intervals of length \(\le 2\lceil q/K\rceil+1\), and all \(\log V\)-differences likewise in one union of at most \(25\) intervals modulo \(q-1\). These two short supports now hold **across all slices together**, avoiding the previous failure of spending a short within-slice support once per slice after summing. All masks affect only original genuine edge weights; all literal phases, the same exact levels and the original old p row charges remain unchanged.

## 2. Exact centered Fourier ledger

Let \(Y\) be the sum on the left of (1) as a function of \((\xi,\chi)\), before selecting the mode. Its additive--multiplicative Fourier coefficients are
\[
 c_{\delta,\tau}=\sum_s\sum_{\substack{j\ne j'\\
              H_{sj}-H_{sj'}=\delta,\ V_{sj}/V_{sj'}=\tau}}
                      \widetilde b_{sj}\widetilde b_{sj'}\ge0 .
\]
Only \(\delta\ne0,\tau\ne1\) can occur. Reversing the pair shows \(Y\) is real, and full Haar gives
\[
 \mathbb E |Y|^2
       =\sum_{\delta,\tau}c_{\delta,\tau}^2
       \gg \max\{A_*,\,P_*^2/q^2\}.
\]
The first lower is the sum of true squared pair weights; the second is Cauchy on the at most \(q(q-1)\) phase-difference labels. These lower bounds are valid even when several slices contribute to the same phase label, since there is no sign between their coefficients.

At the excluded \(\xi=0\), multiplicative Parseval and Cauchy in the short additive difference support bound its portion of the full Haar second moment by
\[
 \frac{1}{q}\sum_{\tau} \left|\sum_\delta c_{\delta,\tau}\right|^2
       \ \ll K^{-1}\sum_{\delta,\tau} c_{\delta,\tau}^2 .
\]
For each excluded \(\chi\), additive Parseval and Cauchy in the short \(\log\tau\) support give the same bound up to absolute constants. There are at most six excluded \(\chi\)'s. Choosing \(K\) sufficiently large, their combined contribution is at most half the full second moment. This argument is on the already aggregated coefficients, not on separately chosen per-slice exceptional frequencies.

On the good modes, the exact mean is **nonnegative**. For each \(\delta\ne0\), the average additive factor over \(\xi\ne0\) is \(-1/(q-1)\). For \(\tau\ne1\), putting \(d=\gcd(6,q-1)\), the average multiplicative factor over \(\chi^d\ne1\) is
\[
                 -\frac{d}{q-1-d}\,1_{\tau\in(\mathbb F_q^\times)^d},
\]
because the excluded characters form exactly the order-\(d\) subgroup of the character group. Their product is nonnegative and \(O(q^{-2})\) for large \(q\), and \(c_{\delta,\tau}\ge0\). Also \(\sum c_{\delta,\tau}\le q\widetilde D\) by Cauchy on each slice of at most \(q\) native states. Consequently the good mean \(\mu\) satisfies \(0\le\mu\ll\widetilde D/q\). If \(L\) is the largest actual \(Y\) on the good modes, then \(Y\ge-\widetilde D\) gives
\[
 \mathbb E_{\rm good}Y^2 \ \le\
       L(\widetilde D+\mu)-\mu\widetilde D
       \ \ll D\,L .
\]
Together with the retained second moment this proves (1).

This is precisely a shared-\((\xi,\chi)\) centered version of the **same three permissible linear gauge frequencies** measured in Haar second moment: orthogonality in \((\mu,\mu',\eta)\) for tags \((m,m',S)\) gives the sum of the within-slice squared tests on each true old bin, with the same \((\xi,\chi)\) common to all old bins at this \(q\). A finite exact slice with distinct \(V\)-states is given in the preceding note; it tests existence, not near-full-size \(A_*\) or \(P_*\). Neither original old-prime phase transport, weight-preserving supply of deep \(P_*\), nor the unrestricted scalar eighth estimate follows.
