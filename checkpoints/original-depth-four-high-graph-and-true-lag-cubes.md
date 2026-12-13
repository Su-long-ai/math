# A genuine low-digit high spectrum and simultaneously high shifted overlaps

**Proved in the critical near-sixth low-fold model only. The unrestricted eighth moment remains open.** At \(p\asymp n^{2/3}\), one can make the first digit of a \(p^4\) frequency genuinely vary while keeping the same real joint displacement and a near-unit-scale peak \(n^{1-o(1)}\). The resulting high graph has a large small-growth subset. This in turn supplies many **real nonzero displacements** at which the two-peak correlation is itself \(n^{6-o(1)}\), jointly with the original translated correlations; it is not merely a statement about moving both peaks without changing their difference.

## 1. Actual graph at depth four

Let \(X\subset[-M,M]\) have size \(n\), \(M=n^{2+o(1)}\), and let \(S=f(X)\) for a fixed integral cubic. Assume
\[
                  |k S|\le n^{2+o(1)}\qquad (k\text{ fixed}).
\]
Write \(L=n^{o(1)}\) for changing subpower factors, \(F(v)=\sum_{x\in X} e(v f(x))\), \(H(d)=\int |F(v)|^4|F(v+d)|^4\,dv\), and \(D=p^4,\ D_0=p^3\), \(p\asymp n^{2/3}\). Use [the sharp critical grid and exact-comb checkpoint, §§1,5](https://github.com/Su-long-ai/math/blob/872954c8c7ad55028c21804f01d1fddd2b2a1214/checkpoints/original-exact-mixed-combs-and-true-high-digit-supply.md) and its cited whole-set physical extrapolation. For typical \(p\), both whole kernels
\[
               (4S-4S)\cap D_j\mathbb Z \quad (D_j=D,D_0)
\]
have at most \(L\) integers, since \(p^3=n^{2+o(1)}\) is already at the full support-cardinality scale. The little \(o(1)\) in this selectivity follows from the fixed-exponent statements by a slowly refining choice of the good mass threshold. No extra hash denominator is used here.

Fix actual real \(\theta,d\), possibly after \(p\), with
\(|F(\theta)|, |F(\theta+d)|\ge n/L\). As in the discrete bottom-digit argument, set
\[
 G(v)=|F(v)|^4|F(v+d)|^4,\qquad
 U_b=\frac{1}{p^3}\sum_{j\bmod p^3}G\big(\theta+(b+pj)/p^4\big),
       \quad b\bmod p .
\]
This is nonnegative with \(\max U_b\le L n^6\), because the coarse comb keeps only the \(L\) genuine frequencies in the \(p^3\) kernel and every coefficient has modulus at most \(H(d)\le T_8\le Ln^6\). The central tooth gives \(U_0\ge n^6/L\). The \(b\)-function has at most \(L\) discrete Fourier modes, so Parseval and Cauchy give \(\mathbb E_b U_b^2\ge n^{12}/L\), and consequently \(\mathbb E_b U_b\ge n^6/L\). In the fine \(p^4\) grid the contribution where either \(F\) modulus is below \(n/L_1\) is at most \(2L n^6/L_1^4\): bound the other fourth power using the same fine positive comb with at most \(L\) frequencies and total moment \(T_4\le L n^2\). Take \(L_1=n^{o(1)}\) sufficiently large. The cap on each \(U_b\) then supplies \(p^{1-o(1)}\) different \(b\)'s with a representative \(a_b\in\mathbb Z/D\mathbb Z\) satisfying
\[
 a_b\equiv b\pmod p,\qquad
 |F(\theta+a_b/D)|,\ |F(\theta+d+a_b/D)|\ge n^{1-o(1)}.         \tag{1}
\]
Choose one such representative per retained digit. Write \(E=\{a_b\}\). In particular it is a graph over a subset of the *first* \(p\)-digit, not an assertion that all the upper digits are constant. The same argument also works when \(d=\theta=0\).

## 2. The true-score Gram creates an additively structured high graph

For \(s\bmod D\) let \(r(s)\) count actual ordered pairs with score \(f(x)+f(y)\equiv s\bmod D\). Thus \(r(s)\ge0\), \(\sum_s r(s)=n^2\). On the nonempty residue columns form
\[
 K_{u,s}=\sqrt{r(s)}\,e_D(us) \quad(u\in E),\qquad
 v_s=\frac{1}{\sqrt{r(s)}}\sum_{x,y:f(x)+f(y)\equiv s}
                           e\big(\theta[f(x)+f(y)]\big).
\]
Here \(e_D(u)=e(u/D)\). The actual score phases, including any multiple integer lifts at each residue, are in \(v_s\) unchanged. We have \(\|v\|_2^2\le n^2\) and \((Kv)_u=F(\theta+u/D)^2\); hence \(\|K\|_{\mathrm{op}}^2\ge |E|n^2/L\) by (1). The complete Gram is the **physical** pair-score sum,
\[
   (KK^*)_{u,u'}=F((u-u')/D)^2,\qquad
   \sum_{u,u'\in E}|F((u-u')/D)|^4
           =\|KK^*\|_{\mathrm{HS}}^2
           \ge |E|^2n^4/L.                                    \tag{2}
\]
In particular, no Fourier transform of an unweighted residue support is substituted for the true pair representation weight.

Use a slightly wider subpower threshold to infer from (2) that \(\gg |E|^2/L\) pairs have differences in
\[
          B=\{b\bmod D:\ |F(b/D)|\ge n/L_2\}.
\]
The same fine $p^4$ average of the fourth power gives \(|B|\le L D/n^2\le Lp\). Cauchy in these actual differences gives
\[
            \mathcal E(E)=\sum_{\Delta\bmod D}r_{E-E}(\Delta)^2
                              \ge |E|^3/L.
\]
Ordinary additive Balog–Szemerédi–Gowers and Plünnecke in the finite cyclic group therefore yield a subset \(E'\subset E\), with \(|E'|=p^{1-o(1)}\), injective in its first \(p\)-digit, and
\[
                  |kE'-\ell E'|\le p^{1+o(1)}
                             \qquad(k,\ell\ \text{fixed}).      \tag{3}
\]
Every frequency in \(E'\) is still simultaneously high at the two original real angles of (1). This is a conclusion about the genuine $p^4$ spectral graph in addition to the time-side low-fold hypothesis, not a replacement of one by the other.

## 3. True nonzero high shifts and joint high shifts at the original \(d\)

By (3) a fixed proportion of the \(|E'|^2\) actual pairs have differences with multiplicity at least \(p/L\) (make \(L\) larger than \(|E'-E'|p/|E'|^2\)). Remove the diagonal. Since the first digit is injective on \(E'\), every remaining difference has a **nonzero** first digit, and for each given first digit the total number of pairs is at most \(|E'|\). Thus there are \(p^{1-o(1)}\) distinct first digits represented by popular genuine differences \(\Delta\).

For any such difference choose its \(p/L\) different pairs \((u,u')\). Put \(d'=\Delta/D\). At the \(p/L\) distinct actual grid points \(\theta+u'/D\), (1) has simultaneous high peaks at displacements \(d'\) and \(d+d'\). Interchange \(u,u'\) for \(d-d'\). For **any** nonnegative \(G_\eta(v)=|F(v)|^4|F(v+\eta)|^4\), its fine p-adic average at every real center is bounded above by \(L H(\eta)\): its support is in \(4S-4S\), only the \(D\)-kernel survives the average, and every Fourier coefficient has modulus at most its positive integral. The selected teeth give a lower bound \(p n^8/(LD)=n^6/L\) for the same averages, with the respective real centers unchanged. Consequently
\[
     H(d'),\quad H(d+d'),\quad H(d-d')\ \ge n^{6-o(1)}           \tag{4}
\]
for \(p^{1-o(1)}\) different nonzero bottom digits of these *actual* displacements. The proof also gives the individual actual joint witness angles, not just abstract residue numerators. It does not identify any of these displacements with a genuine secant read of an original word. In particular the old need for a source-early relation, or a way to bound the central numerator at the same physical displacement, remains.

Neither (3) nor (4) asserts high values at a \(p^3\) denominator, or on a fully unrestricted excess. A low-growth graph with distinct bottom digits may resemble a true interval of consecutive numerators, so leaving the first digit zero is not an algebraic consequence of (3) alone. The finite regression below checks the exact Gram and the upper comb against genuine integer \(H\), not the asymptotic low-fold hypothesis.


## 4. Finite genuine spectral boxes with independent prime directions

The argument at a single \(p\) works with any fixed list \(\mathcal D=(d_1,\ldots,d_m)\) of real shifts for which one actual angle \(\theta\) already has every \(|F(\theta+d_j)|\ge n/L\). Repetitions are allowed; pad the list if needed to have \(m\ge4\). Use \(G(v)=\prod_{j=1}^m |F(v+d_j)|^2\), with its genuine frequency support \(mS-mS\). The only extra input is
\[
    \int G \le \int |F|^{2m}\le L n^{2m-2},\qquad
    \int\prod_{j\ne i}|F(v+d_j)|^2\le L n^{2m-4}.
\]
For \(m\ge5\) these follow from Hölder and the eighth moment bound; for \(m=4\) use \(T_6\le\sqrt{T_4 T_8}\le Ln^4\) for the second. The same positive comb applies to the product without one low factor. The actual joint central tooth gives \(U_0\ge n^{2m-2}/L\); the uniform cap and the sparse \(b\)-Parseval proof are unchanged. One obtains \(E\) with (1) holding for *each* shift in \(\mathcal D\). In §2 use any one of these shifts in place of \(\theta\); every element of the extracted \(E'\) still bears the whole list.

Now for every popular \(\Delta\) from §3, the true angle \(\theta+u'/D\) in each witness pair is simultaneously high for the enlarged list
\[
                      \mathcal D\cup(\mathcal D+\Delta/D).
\]
There are \(p^{1-o(1)}\) distinct nonzero lower digits of choices at this step. For every *fixed* \(r\) one may repeat with \(r\) distinct typical primes \(p_i\asymp n^{2/3}\), choosing them typical simultaneously for the finite set of fold sizes needed up to \(2^{r+1}|\mathcal D|\). At each step keep any one of its supplied genuine anchors. Starting from \(\{0,d\}\), this supplies an actual angle at which **all** shifts
\[
       \{0,d\}+\left\{\sum_{i=1}^r \epsilon_i\Delta_i/p_i^4:
                          \epsilon_i\in\{0,1\}\right\}
\]
are genuine \(n^{1-o(1)}\) peaks with nonzero first digits \(\Delta_i\bmod p_i\). In particular the \(2^r\) spectral displacement values are distinct by CRT. This is a real box, not merely unrelated edges or a numerical interpolation of the amplitudes. There are \(p_i^{1-o(1)}\) choices of the lower digit at each branch; no quantitative growth of \(r\) with \(n\) is asserted.

For every fixed selected box, the same construction at one further typical prime gives jointly high witnesses on enough new teeth that **every difference of two shifts from the box** has real \(H\ge n^{6-o(1)}\), by the positive fine-comb argument of §3. In particular \(H(\sum_{i} \varepsilon_i\Delta_i/p_i^4)\) is large for every \(\varepsilon_i\in\{0,1\}\), with all the translated \(d\) versions as well.

One also has a common global lag bank at each prime \(p\): the set of \(\Delta\bmod p^4\) for which \(H(\Delta/p^4)\ge n^6/L_2\) has size at most \(L p\). Indeed \(\int H=T_4^2\le Ln^4\); its nonnegative Fourier coefficients are supported on \(2S-2S\), and exactly the fine kernel contributes on averaging \(\Delta\). Thus many simultaneous high \(p\)-branches share true high *lag* labels from the same small bank even if their high absolute numerator graphs are different. This does not by itself place one of those common labels in the early menu of a specified original secant or show that the unshifted signed center is already small.

[Finite literal score and comb regression](../experiments/original_depth_four_high_graph.py).


## 5. Arbitrarily small fixed scales and one common actual score alphabet

The proof is not tied to four. For any **fixed** \(h\ge4\), take \(p\asymp n^{2/(h-1)}\), \(D=p^h\), and \(D_0=p^{h-1}\asymp n^2\). In every argument above the coarse central tooth and the count of surviving frequencies are unchanged; the fine candidate count \(D/n^2\) is still \(p\) up to subpower factors. This gives actual high graphs on arbitrarily small fixed positive power scales, with varying exponents \(h\), not a fixed-depth claim on those scales.

Take \(r\) fixed independent primes \(p_i\) from any such finite list of scales, with \(D_i=p_i^{h_i}\). Fix deterministic subpower thresholds large enough for the finite construction uniformly in previously chosen anchors. Let \(\mathcal B_i\) be the **whole** real lag bank
\[
     \mathcal B_i=\{a\bmod D_i:H(a/D_i)\ge n^6/L_0\}.
\]
Each has at most \(L p_i\) entries by the fine \(H\)-comb. Remove the lower digits \(b\bmod p_i\) with more than \(L^C\) entries from this whole bank, with \(C\) sufficiently large after the previous losses are fixed. At most \(p_i/L^{C-1}\) digits are lost. At each extension of the actual joint cube the popular difference construction gives \(p_i/L\) different allowed digits and hence still that many choices from the pruned global bank. At the *final* actual joint anchor apply a further typical comb to all shifts, as in §4. Consequently there is a subset of \(\prod_i \mathcal B_i\), of cardinality at least \(\prod_i p_i/L\), for which
\[
                       H\!\left(\sum_i a_i/D_i\right)\ge n^6/L .       \tag{5}
\]
Every such tuple has the actual high-angle witnesses; (5) is not derived by treating individual lag values as if they add linearly.

The banks in (5) may all be assumed to have small fixed-fold growth. To see this, let \(\nu(v)=C_4(v)^2/T_8\), where \(C_4(v)\) is the number of genuinely signed four-root score readings at exact integer \(v\). Then \(\widehat\nu=H/T_8\ge0\). On a still substantial portion of \(\mathcal B_i\) use the Gram of (2), now with nonnegative weights \(r(s)=\sum_{v\equiv s\bmod D_i}\nu(v)\) and input vector \(\sqrt r\). Its entries are the true \(H((a-a')/D_i)/T_8\), and all frequencies in that portion have large absolute inner product with this input. Trace, the fine \(H\)-comb and BSG return a part of size \(p_i/L\) and doubling at most \(L\). Iterate only while the remaining bank is large enough to intersect a subpower fraction of the edges of (5). At most \(L\) parts are extracted, with a harmless adjustment of \(L\), and the small remainder in each coordinate can be deleted without emptying (5). Choose one part per coordinate by pigeonhole over the \(L\) part combinations. Thus (5) remains true with subpower losses while each retained \(\mathcal B_i\) has \(p_i^{1+o(1)}\) fixed-fold growth and at most \(L\) elements per lower digit.

Let \(\mu_i\) be uniform on these parts. Average the **actual nonnegative** \(H/T_8\) in (5), and use its positive Fourier measure:
\[
 \mathbb E_{a_i\sim\mu_i}\frac{H(\sum_i a_i/D_i)}{T_8}
       =\sum_v\nu(v)\prod_i
                         \mathbb E_{a_i\sim\mu_i} e(a_i v/D_i)
       \ \ge L^{-1}.                                               \tag{6}
\]
It follows that there is \(\nu\)-mass at least \(1/L\) of **one and the same actual integer** \(v\) satisfying all dual tests
\[
         |\mathbb E_{\mu_i}e(a_i v/D_i)|\ge1/L .
\]
For each \(i\) the dual set \(\mathcal C_i\) here has only \(L\) top lifts over any fixed \(v_0\bmod p_i^{h_i-1}\). Indeed, writing \(v=v_0+p_i^{h_i-1}w\), exact Parseval over \(w\bmod p_i\) gives
\[
 \sum_w |\mathbb E_{\mu_i}e(a_i(v_0+p_i^{h_i-1}w)/D_i)|^2
  =p_i\sum_{b\bmod p_i}\left|
      \sum_{a_i\equiv b}\mu_i(a_i)e(a_i v_0/D_i)\right|^2\le L .
\]
This pays the upper digits without any assumption of pointwise root lifting. Since \(\|\nu\|_\infty\le L n^{-2}\), the common actual subset of signed scores has cardinality \(n^{2+o(1)}\) and inherits small fixed folds from the original time-side host. Also \(\max C_4\le L n^2\), so (6) concerns at least \(n^4/L\) actual ordered score words. Fix one true ordered triple of their endpoints. The fourth root gives at least \(n/L\) actual roots whose scores, after the **same** fixed literal signed translation in every coordinate, lie in all the \(\mathcal C_i\). None of the high-frequency rows was substituted for a raw Prouhet defect; the common score alphabet is the rigorous output of the product argument.

## 6. Conditional dual convex compression and its limit

There is a further precise compression if the corresponding high product banks have efficient convex addresses. For clarity suppose each \(\mathcal B_i\) has a chosen address in an integer box with \(r_i=o(\log n)\) sides of lengths \(U_{ij}\), total volume \(V_i\le L|\mathcal B_i|\), maps to the physical frequencies by integer strides \(v_{ij}\), and has a chosen common origin. Differences are read using the same strides; lifts need not be unique beyond choosing one address per actual frequency. Suppose additionally that the high product *difference* count from §4 is covered in these address banks: on at least \(\prod_i V_i/L\) actual address differences \((k_{ij})\), their true displacement \(\sum_{i,j}k_{ij}v_{ij}/D_i\) has \(H\ge n^6/L\). In one bank this hypothesis is automatic by the popular differences of §3; it is not asserted for every independently selected family of multi-prime banks.

Apply product Fejér weights in each address difference with parameter \(2U_{ij}\). The positive weights on all the listed differences are at least \(e^{-O(\sum_i r_i)}/\prod_i V_i=n^{-o(1)}/\prod_i V_i\), so the same genuine \(\nu\) has mass at least \(1/L\) at
\[
               \prod_{i,j}\min(1,(U_{ij}\|v_{ij}v/D_i\|)^{-2})
                            \ge 1/L .
\]
Use the normalized kernel \(\left|(2U_{ij})^{-1}\sum_{0\le k<2U_{ij}}e(kx)\right|^2\), bounded by \(\min(1,(4U_{ij}\|x\|)^{-2})\); this is why the test has no sign issue. The resulting budget is
\(\sum_{i,j}\log_+(U_{ij}\|v_{ij}v/D_i\|)\le O(\log L)\).
Dyadically round these logarithms up. There are at most
\(\exp(O(\log L+\sum_i r_i))=n^{o(1)}\) possible budget compositions. One box retains subpower mass and has product of its angular widths at most \(L/\prod_i V_i\), capped at one coordinate at a time. This is a true small-volume **angular** box of the original score measure, not a claim about the number of real integer points or a claim that one coordinate already has power width for growing rank.

For bounded rank a coordinate of any such single-prime box has power width; for general rank an efficient spectral cover and an actual lattice/CRT count on its dual remain separate missing steps. Counting volume alone is invalid for integer readings in the actual real height range. These statements give neither a closure of the near-sixth model nor a force of a nonzero old-secant numerator at the balanced \(p\asymp n\).
