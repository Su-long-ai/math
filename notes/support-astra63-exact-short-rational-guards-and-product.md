# Genuine exact rational shifts for short guards, and disjoint CRT product angles

**Two proved suppliers in the critical near-sixth low-fold model; these do not resolve the unrestricted scalar problem.** Let \(M=n^{2+o(1)}\), \(X\subset[1,M]\) be the actual root stock of size \(n\), and \(S=f(X)\) for a fixed integral cubic. We use the near-sixth regime \(\int |F|^8=n^{6-o(1)}\), \(|kS-\ell S|\le n^{2+o(1)}\) at the fixed folding orders being used, and a **single** actual high angular subset of \(n^{4-o(1)}\) genuine sufficiently fine grid labels, with \(|F|\ge n^{1-o(1)}\), itself having \(n^{4+o(1)}\) labels in each required fixed signed fold. These are the two respective near-sixth low-fold score and angular hypotheses; no claim of such inputs at arbitrary excess above five is made. We work on the monotone cubic tail (discard bounded exceptions) and write \(L=n^{o(1)}\) for changing factors.

## 1. Actual short guards and their true quadratic inventory

Fix \(1<\tau<2\), \(R=n^\tau\), and partition actual roots into their consecutive physical length-\(R\) cells. Put
\[
 U_R(\theta)=\sum_{\text{cells }C}\left|\sum_{x\in C\cap X}e(\theta f(x))\right|^2,
 \qquad V_R(\theta)=U_R(\theta)-n.
\]
Thus \(V_R\) is real with nonnegative Fourier coefficients \(c_d\) on **nonzero true score chords**. Its support and every fixed signed fold of this support lie in the actual short stock
\[
             Y_R=(S-S)\cap[-C_fM^2R,C_fM^2R]
\]
or its fixed dilates. The [true all-grid estimates](https://github.com/Su-long-ai/math/blob/d17bd17b18c52c8f617f8f4e71f350ecf102d0bd/checkpoints/original-critical-all-grids-and-raw-square-lifting.md) and the binary divisor bound give
\[
        |kY_R-\ell Y_R|\le LR,\quad
        \sum c_d\le LR,\quad \sum c_d^2\le LR,\quad
        H_R\asymp_f M^2R,\quad \|V'_R\|_\infty\le L H_R R.             \tag{1}
\]
The last inequality uses the original physical frequency support, not a reduced score word. Cauchy on the at most \(O(M/R+1)\) occupied cells gives \(U_R\ge |F|^2/O(M/R+1)\); at every actual original high angle \(V_R\ge R/L\), since \(R\) exceeds \(n\) by a fixed power.

A real arc of width \(O(1/H_R)\) contains at most \(L\) of the fixed true high points. Indeed use a positive Fejér majorant of the arc on \(|F|^4\). Its true coefficient bound is \(L n^2\), and only the physical score lags \(|d|\ll H_R\) are read; the all-grid short mixed score-fold bound gives at most \(LR\) such lags. The integral on the arc is thus \(O(L n^2R/H_R)=n^{-2+o(1)}\), so its part above \(n^{4-o(1)}\) fourth amplitude has measure at most \(n^{-6+o(1)}\). High grid points may be thickened into disjoint stable arcs of radius \(n^{-6-o(1)}\): the grid can initially be chosen that fine, and the physical Lipschitz bound of \(F\) is \(O(nM^3)\). This gives the claimed grid count, also after the rounding below.

## 2. Exact short shifts from the same original high-angle alphabet

Fix \(\tau<\beta<2\) and a dyad \(P\asymp n^\beta\). For all but a power-small fraction of primes \(p\asymp P\), reduction modulo \(p\) is injective on the true short score support: \((Y_R-Y_R)\setminus\{0\}\) has at most \(LR\) members and each bounded-height nonzero value has \(O(1)\) prime divisors in the dyad. Consequently on **every true base** \(\theta\),
\[
       \sum_{a\bmod p}|V_R(\theta+a/p)|^2
                           =p\sum_d c_d^2\le LpR.                    \tag{2}
\]
The list of \(a\)'s with \(V_R(\theta+a/p)\ge R/L\) has at most \(L p/R\) entries, uniformly in the base.

Write \(H_p=p q_p=n^{6+o(1)}\) for a common finer physical grid, allowing different \(H_p\)'s but the same real intercept. Transfer the fixed original angular alphabet by nearest-grid rounding to \(H_p\), chosen sufficiently fine to retain all high values and injection of the original labels. Fixed-fold cardinalities change by at most an \(O(1)\) factor: a real sum of a fixed number of rounded labels differs from the scaled original integer sum by a bounded integer error. We write a transferred label uniquely as \(i+q_p a\), \(0\le i<q_p,\ 0\le a<p\). Let \(T=\lfloor H_p/(L_* H_R)\rfloor\), where the fixed subpower \(L_*\) is taken sufficiently large relative to the earlier factors in (1). Partition the integer indices \(i\) into consecutive blocks of length \(T\); for a block \(b\) fix its actual real left base \(\theta_b\), and let \(A_b\) be its occupied vertical digits \(a\).

The actual angles above that block differ from \(\theta_b+a/p\) by at most \(T/H_p\). The derivative bound in (1) shows
\[
                       V_R(\theta_b+a/p)\ge R/L
                              \quad (a\in A_b).                      \tag{3}
\]
Each such digit has at most \(L\) original points in its own block by the real short-arc cap in §1; (2) bounds \(|A_b|\) by \(Lp/R\). There are \(\ll L H_R/p\) blocks and \(n^{4-o(1)}\) true points, so some block has \(|A_b|\ge p/(LR)\). In fact, if \(m_b\) counts all its real points, then
\[
          \sum_b m_b^2\ge L^{-1}|E|\,p/R
\]
by Cauchy. Discarding pairs with equal vertical digits costs \(\le L|E|\), power-small since \(p/R\) is a fixed power. For each remaining directed pair, let \(\theta\) be the **original** real angle of the first point and \(a\ne0\bmod p\) the second digit minus the first. The second original angle differs from \(\theta+a/p\) by at most \(T/H_p+O(1/H_p)\). Thus on the same original \(\theta\) we have both the original high \(|F(\theta)|\) and
\[
                           V_R(\theta+a/p)\ge R/L.
\]
Each such pair \((\theta,a)\) is represented at most \(L\) times, again by the local cap for the second point with the prescribed digit. Thus, on the **same** fixed original \(E\), for every typical prime \(p\),
\[
  \left|\{(\theta,a)\in E\times(\mathbb Z/p)^\times:
                 V_R(\theta+a/p)\ge R/L\}\right|
                \ge |E|\,p/(LR),                                     \tag{4}
\]
with the per-\(\theta\) upper \(Lp/R\). Averaging this across primes gives \( |E|/L\) original angles each with at least \(P/L\) typical primes having at least \(p/(LR)\) such exact nonzero short-guard shifts, after enlarging \(L\). This uses only accounting on an explicit positive test, not an assertion that two selected shifts add to another high angle.

An alternate pinned displacement form is available if the **full** score orbit has the typical shallow kernel bound \(|(4S-4S)\cap p\mathbb Z|\le Ln^2/p\), from typical prime projection of \(2S\) and adding actual residue representatives. It gives at most \(L\) actual high points on each coarse residue \(i\bmod q_p\), by expanding the genuine eighth power along a \(p\)-orbit and \(C_8(d)\le Ln^6\). For fixed genuine coarse difference \(h\), the list of exact differences \(h+q_p a\) in the angular alphabet has size \(\le L\): translate that row by genuine representatives of its \(n^{4-o(1)}\) coarse classes to inject into \(2E-E\). Pigeonholing the original directed pairs above over \(|h|\le T\) and its \(L\) differences gives at least \(p n^2/L\) true pairs with one real \(a/p+h/H_p\) on the transferred grid, and \(p n^2/L\) old high anchors with the same **exact** \(a/p\) short guard. It does not imply exact high \(F(\theta+a/p)\).

## 3. One common numerator bank independent of the block base

For each typical \(p\) define
\[
              B_p=\{c\bmod p:\ V_R(c/p)\ge R/L\},
\]
with a suitably enlarged \(L\). This is one true bank, not an independent frequency choice for each block. For \(A=A_b\) from (3), set \(\widehat\mu_A(d)=|A|^{-1}\sum_{a\in A}e(da/p)\). From (3) and positivity of \(c_d\), Cauchy gives
\[
 \frac1{|A|^2}\sum_{a,a'\in A}V_R((a-a')/p)
    =\sum_d c_d|\widehat\mu_A(d)|^2
    \ \ge\
     \frac{\big|\sum_d c_d e(d\theta_b)\widehat\mu_A(d)\big|^2}{\sum_d c_d}
    \ \ge\ R/L.
\]
Together with the supremum in (1), this says at least \(|A|^2/L\) pairs have difference in \(B_p\). In particular a true digit anchor from each block covers at least \(|A_b|/L\) distinct digits by its translate of the **same** \(B_p\). For a large block, \(|A_b|\ge p/(LR)\), and the one zero difference is negligible. By (2),
\[
                       p/(LR)\le |B_p\setminus\{0\}|\le Lp/R.        \tag{5}
\]
No restriction on the least integer representatives of the nonzero numerators follows.

The total rational bank \(B=\bigcup_{p\asymp P}(B_p\setminus\{0\})/p\) has \(W\asymp P^2/R\) up to subpower factors and consists of true high short-guard values. Cauchy with the same positive coefficients implies at least \(W^2/L\) differences of bank elements also have \(V_R\ge R/L\), and same-prime pairs are negligible. Their reduced denominators are genuine products of two distinct primes. This does not bound physical near-collisions of those rational differences at scale \(1/H_R\). A simple four-prime count illustrates the gap: after fixing the two old nonzero prime-denominator fractions and an integer residual numerator \(|t|\ll P^4/H_R\), the old two moduli fix the product of the two new prime denominators modulo the product of the old primes. There are \(O(1)\) integer lifts in the actual dyad and divisor-many partner fractions. On distinct denominators the resulting bound \(L W^2(1+P^4/H_R)\) is too large to contradict the required energy \(W^4/M^2\). Exact rational equality does not follow at that physical resolution in the interesting range. Confinement of many numerator menus to a common small real chart would be useful, but (5) does not supply it.

## 4. Actual dense products with disjoint denominator factors

There is a different exact CRT product supplier, at a finer grid. Take four independent distinct primes \(p_j=n^{2+o(1)}\), above the fixed real score fold \(4S-4S\) by enough of a subpower factor to avoid all its nonzero divisible values. Put \(H=\prod_j p_j=n^{8+o(1)}\). Transfer the same true high angular alphabet to this grid and thicken each old high point to an actual consecutive grid packet of length \(H/n^{6+o(1)}=n^{2-o(1)}\). Choose a sufficiently small packet radius so packets do not overlap and the actual \(F\) stays high by its physical Lipschitz bound. The resulting genuine high grid subset has \(n^{6-o(1)}\) elements and fixed-fold size \(n^{6+o(1)}\), by the bounded rounding error and the interval packet sum.

Use standard CRT coordinates \((i,j,k,\ell)\in\prod\mathbb Z/p_j\). Along any actual single-coordinate line the eighth-moment sum is exactly \(p_j T_8\): its physical angular steps are multiples of \(1/p_j\), and there are no nonzero aliases in the true eighth score fold. Hence every such line contains at most \(L\) high points. Keeping one actual label over each projected triple gives a genuine table \(\ell=g(i,j,k)\) on a subset \(W_0\) of the first three coordinates of density \(L^{-1}\). Its fixed signed folds are still small. Its true vertical kernel in every fixed fold has \(\le L\) elements, by translating the kernel by actual representatives of the \(n^{6-o(1)}\) projected triples.

The ordinary three-dimensional box Cauchy inequality gives at least \(L^{-1}(p_1p_2p_3)^2\) boxes whose eight corners all belong to \(W_0\). Choose one common real corner \((i_0,j_0,k_0)\) with \(n^{6-o(1)}\) completions. For those completions the five-entry defect
\[
 g(i,j,k)-g(i,j_0,k_0)-g(i_0,j,k_0)-g(i_0,j_0,k)
                               +2g(i_0,j_0,k_0)
\]
lies in one of the \(\le L\) actual vertical kernel values of a fixed signed fold. Keep one defect. Thus \(n^{6-o(1)}\) genuine highs satisfy the exact separable formula \(\ell=A_i+B_j+C_k+c\) in \(\mathbb Z/p_4\), where \(A_i,B_j,C_k\) are the actual anchor edges. The one-coordinate line cap shows each label of each of these three functions has at most \(L\) arguments (e.g. fix \((j_0,k_0,\ell)\) for \(A_i\)).

Pigeonhole the single value \(u=A_i+C_k+c\), retaining \(n^{4-o(1)}\) actual high completions in the product of
\[
     \mathcal A_u=\{(i,k):A_i+C_k+c=u\},\qquad
     \mathcal B_u=\{(j,u+B_j)\}.
\]
Both sets have size \(n^{2+o(1)}\) up to a lower subpower factor, since \(|\mathcal A_u|\le Lp_1\), \(|\mathcal B_u|\le p_2\), and the high product count proves the corresponding lower bounds. The real angular read of \(\mathcal A_u\) is on denominator \(p_1p_3\), and that of \(\mathcal B_u\) on the **coprime** denominator \(p_2p_4\), using the fixed CRT coefficients. Their product therefore supplies a positive subpower fraction of genuine high values of the same original \(F\) on \(\theta_*+\alpha+\beta\), with disjoint denominator factors. Unused product entries have no high guarantee.

Writing \(\mu_{\mathcal A},\mu_{\mathcal B}\) for normalized measures on these actual two-angle factors, positivity of the unshifted \(|F|^2\) (or \(U_R\)) and the lower on that many actual product entries yield
\[
  \sum_{d\ne0} r(d)\,|\widehat\mu_{\mathcal A}(d)
                           \widehat\mu_{\mathcal B}(d)|
         \ \ge\ \frac{n^2}{L}\quad\text{or respectively}\quad \frac R L,
\]
where \(r(d)\) is the original chord multiplicity or the original short chord multiplicity. Diagonal \(n\) is negligible. Thus \(n^{2-o(1)}\) true ordinary chords, or \(R/L\) true short chords, have both factor coefficients at least \(1/L\). These are **actual true score readings**, not replacement modular roots. In each factor, after fixing the frequency residue of one coordinate, Parseval in the other leaves at most \(L\) frequency choices, since the probe factor has \(n^{2-o(1)}\) addresses and every coordinate fibre has at most \(L\) points. This dual spectrum statement is useful but still at natural capacity: each factor may have a different adaptive list for each fixed residue, and no small real common affine menu has been shown. It is not legitimate to infer that these two score menus multiply as independent random restrictions.

Finite verification exercises the exact guard transfer and CRT arithmetic; neither supplier gives the generic fifth-scale bound.