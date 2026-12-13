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
