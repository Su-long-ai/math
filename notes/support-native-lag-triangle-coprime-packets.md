# Three mutually coprime packets on one real native-lag triangle

This is a consequence and extension of the two-head squareclass estimate in [main 11bf2554](https://github.com/Su-long-ai/math/blob/11bf2554/checkpoints/original-single-native-lag-quadratic-twist-menu.md). It is not a proof of the unrestricted eighth moment. Keep the eight physical slots and their original exact cubic score equality. Write \(f\) for the fixed integral cubic, \(T_j=\int_{\mathbb T}|F|^j\) for \(F(\theta)=\sum_{x\in A}e(f(x)\theta)\), \(T=T_8\), \(n=|A|\), and \(L=M^{o(1)}\). For a nonzero integer \(z\), \(m_D(z)\) is the product of the primes not dividing \(D\) at which \(z\) has odd valuation.

## 1. Three packets, each at the two-head scale

Take one common signed raw triple, for example \(S=f(x_1)-f(y_1)-f(y_2)\), and take the three remaining positive roots \(a_1=x_2,a_2=x_3,a_3=x_4\) as the swappable heads. The three physical \(2+2\) lags are
\[
 t_i=S+f(a_i),\qquad c_{ij}=t_i-t_j=f(a_i)-f(a_j).
\]
Other triangles of pairwise adjacent cuts give the same cyclic argument. Omit zero lags and equal pivot scores. For each fixed lag, the former have mass \(T_4^2\ll Ln^4\); for each fixed equal-score same-sign pivot pair, there are \(O_f(n)\) possible pairs and the resulting complete scalar count is at most \(O_f(n)T_6\ll Ln^5\). The claim below is about actual excess above those costs.

For \(B=n^{(1+\delta)/2-\epsilon}\) and \(T\ge n^{5+\delta}\), main 11bf2554 applied separately in the cyclic order gives, on the same original stock outside a power-small exception,
\[
 m_1=m_{c_{12}}(t_1)>B,\qquad
 m_2=m_{c_{23}}(t_2)>B,\qquad
 m_3=m_{c_{31}}(t_3)>B.
\]
These three integer moduli are pairwise coprime: if a prime divides two of the corresponding lags it divides their difference, and **one** of those two selections excludes precisely that difference. Each of the three requirements involves only the indicated two swapped physical heads, one on each complementary quartet for its own lag. Applying the theorem to three fixed tests uses a union bound on the original octets, not a product of densities or a choice of new weights. One may also remove an arbitrary nonzero polynomial-height \(D_i(a_i,a_{i+1})\) in that cyclic test (indices modulo three).

Thus \(Q=m_1m_2m_3>B^3\) from those **same three lags of the same eight roots**. At \(M\asymp n^2\) this passes raw height when \(\delta>1/3\), upon choosing \(\epsilon<(3\delta-1)/6\). This does not say each \(m_i>M\), that all of \(Q\) divides one lag, that individual primes are large, or that the labels are early known.

## 2. The actual overheight receiver is valid even when only the PRODUCT is named

Suppose a proposed name \(Q>2M\) is known together with the three actual pivots. There are at most \(3^{\omega(Q)}\le L\) assignments of its primes to the three pairwise-coprime factors. Each assignment imposes \(S\equiv-f(a_i)\pmod {m_i}\), giving exactly one residue \(S\pmod Q\). No assignment that fails the actual cyclic exclusions needs to be used; allowing it only enlarges the receiver.

Read two actual heads of the common triple. The third now satisfies a known congruence \(f(z)\equiv v\pmod Q\) (with its original sign). Outside the fixed primes dividing every nonconstant coefficient of \(f\), every prime admits at most three solutions. Those fixed primes contribute only a constant factor (they can instead be removed in the original tests). CRT hence gives at most \(L\) residue classes \(z\bmod Q\), each containing at most one actual raw candidate in \([-M,M]\). With the resulting six roots fixed, the last two solve a true signed binary score equation; apart from its single standard exceptional score, this has \(\ll L\) lifts by the integer cubic difference/sum factorization. All octets at that exceptional score for the chosen two slots cost \(O(Ln^5)\) globally, independently of any menu: the exceptional binary has \(O_f(n)\) physical pairs and the complementary equation costs at most \(T_6\) by Fourier absolute value.

Hence an arbitrary \(J\)-element product menu rooted at these five actual heads captures at most \(L(n^5+n^5J)\) original octets on this overheight branch. At four heads (three pivots and one common-triple root) the same bound follows by exposing a further common-triple root, not by claiming a bounded true binary fibre modulo \(Q\). No short product menu or physical phase lower bound is supplied here.

## 3. If each packet must avoid BOTH other complete lags

This is stronger privacy, but with a smaller unconditional size. The following extension to three genuine early heads is useful. For one \(2+2\) lag read \(r\) actual roots on its first complementary quartet and \(s\) on the second, \(r+s\le4\), with signed partial sums \(\alpha_i,\beta_j\) in the same orientation of the lag. At each physical ordered head pair of tuples \((i,j)\) let \(S_{ij}\) allow \(J\ge1\) squareclasses, with arbitrary polynomial-height support \(D_{ij}\) removed. The old two-kernel norm bound shows uniformly, for any two such menus and every nonzero shift, at most \(LJ^2\) possible pairs of accepted integer lags at that difference. Sign choices and exceptional head scores are allowed.

The two true residual multiplicity vectors \(u,v\) have squares of norms \(T_{8-2r},T_{8-2s}\). Define
\[
 K_{\ell,\ell'}=\sum_{i,j}{\bf1}_{\ell+\alpha_i=\ell'+\beta_j\in S_{ij}}.
\]
The original count is exactly \(\langle u,Kv\rangle\). In \(KK^*\), separate pairs of terms whose target head scores \(\beta_j,\beta_{j'}\) agree. For a fixed physical tuple \(j\), transpose its matrix and re-index the row by \(t=\ell'+\beta_j\). The diagonal of the resulting lag-Gram is at most \(T_{2r}\), by grouping repeated source scores. Off each nonzero difference \(d\), entries are at most \(C_r(d)=\#\{(i,i'):\alpha_i-\alpha_{i'}=d\}\) and sum at most \(LJ^2 C_r(d)\). Thus its off-diagonal Hilbert–Schmidt norm is at most \(LJ\sqrt{T_{4r}}\). If \(r=0\) it is simply a partial shift and the same bound uses \(T_0=1\). Grouping \(j\)'s by equal \(\beta\), triangle inequality then bounds the same-score part of \(KK^*\) by \(LJ T_{2s}\sqrt{T_{4r}}\). Here \(\sum_\beta(\#j:\beta_j=\beta)^2=T_{2s}\), **including** any centered binary exceptional score. The inequality \(T_{2s}\sqrt{T_{4r}}\le \sqrt{T_{4(r+s)}}\) follows by Cauchy for \(T_{2s}\) and positive correlation of two increasing powers of the same nonnegative variable \(|F(\theta)|\) on probability Haar.

For different target scores, a fixed four head-tuples force a nonzero difference between the two true lags at a common middle index \(\ell'\). The count is at most \(LJ^2\), including when the difference of the two output indices is zero. If \(C(d)\) counts the four true head-tuples at output difference \(d=(\beta_j-\alpha_i)-(\beta_{j'}-\alpha_{i'})\), each entry is at most \(C(d)\) and its sum along that difference at most \(LJ^2C(d)\). Parseval gives \(\sum C^2=T_{4(r+s)}\). Therefore
\[
 W_{r,s}\ll L\sqrt J\,(T_{8-2r}T_{8-2s})^{1/2}T_{4(r+s)}^{1/4}.
\]
For \(r=1,s=2\), use \(T_4\ll Ln^2\), \(T_6\le\sqrt{T_4T}\), and \(T_{12}\le n^4T\). The result is \(W_{1,2}\ll L n^{5/2}\sqrt{JT}\), so \(J=n^{\delta-\epsilon}\) is power-small at the original \(T\ge n^{5+\delta}\). In the triangle, take the first head to be \(a_i\) and the second-shore ordered pair to be the remaining two \(a_j\)'s, and remove both \(c_{ij}\)'s. Thus the three actual
\[
 m_{\,\prod_{j\ne i}c_{ij}}(t_i)>n^{\delta-\epsilon}
\]
can simultaneously be made prime to **each of the other two complete integers** \(t_j\). They are contained in their own larger cyclic packets when no unrelated exclusions are introduced. One cannot replace this smaller threshold by \(n^{(1+\delta)/2-o(1)}\) merely by applying the two-head theorem twice, since the prime sets left after the two different exclusions can be largely disjoint.

## 4. Exact critical-shell arithmetic example, not an excess example

For any \(f(X)=X^3+\kappa X\), the positive quartet \((8,10,1,17)\) and negative quartet \((5,13,2,16)\) have equal cubic scores and all eight roots distinct. They are the symmetric pairs with offsets \(1,8\) and \(4,7\) about 9; both offset square-sums are 65 and both raw sums are 36. Choose \(S=f(8)-f(5)-f(13)\) and pivots \(10,1,17\). At \(\kappa=0\), the three lags are \(-810,-1809,3103\) and the above cyclic packets are \(10,201,3103\), which are pairwise coprime and have product \(6\,237\,030>34\). At \(\kappa=1\) the lags are \(-810,-1818,3110\) and the cyclic packets \(5,101,311\), whose product is \(157\,055>34\). The example verifies the actual signs, shifted residues, allocation and receiver, but says nothing about forcing a short menu or the existence of original excess.

## 5. Stronger named-product receiver: exact lag via Pell before any height comparison

The packets of §1 are **complete** stripped individual odd-valuation kernels, not arbitrary divisors of them. Consequently there is a stronger receiver than the raw-height argument of §2, for a named value of this exact product \(Q\). Given the three actual pivots and \(Q\), try its \(\ll L\) allocations among the three \(m_i\). From \(m_1,m_2\) and the known excluded supports \(c_{12},c_{23}\) (including any preregistered pivot-dependent \(D_i\)), there are \(\ll L\) possible pairs of ordinary signed kernels \(d_1,d_2\): every forgotten prime divides the corresponding polynomial-height known exclusion integer. With \(t_i=d_i u_i^2\),
\[
 d_1u_1^2-d_2u_2^2=c_{12}\ne0,\qquad
 (d_1u_1)^2-d_1d_2u_2^2=d_1c_{12}.
\]
The nonzero-norm split/Pell argument in [the original adjacent receiver](https://github.com/Su-long-ai/math/blob/e3269c06129647261f86c07860f468f9c99d3b98/checkpoints/original-adjacent-native-lag-squarefree-supplier.md) bounds the polynomial-height solutions by \(L\) even with variable \(d_i\) of either sign. In particular this reads the **exact** original \(S=t_1-f(a_1)\) to a list of size \(L\), without imposing \(Q>2M\). The remaining \(m_3\) only gives further validation of a candidate. No unproved height-uniform theorem for a family of elliptic curves is needed.

With one actual common-triple root additionally read, the other two in the triple solve a signed binary equation at this exact \(S\); the two slots outside the three pivots and the common triple solve another signed binary equation from the original scalar equality. Each has \(\ll L\) solutions unless it has the single exceptional score of its sign type. The union of these two original exceptional-pair stocks costs \(Ln^5\) independently, as in §2. This bounds a \(J\)-menu for the exact cyclic product chosen after these four physical roots by \(L(n^5+n^4J)\) on the original octets. The same bound follows if the menu sees only the three pivots: for each recovered \(S\) the common triple costs \(Ln\) by exposing any one root and using the same binary argument, and there are only \(n^3\) initial physical pivot choices. Thus at every fixed \(\delta>0\) the product label \(Q\) cannot lie in any such named menu of size \(n^{1+\delta-\epsilon}\) except on a power-small fraction of true excess. This does not remove the need to supply a name for \(Q\). The residue-only receiver in §2 remains distinct: it takes no exact-kernel hypothesis, only a proposed product of raw divisor packets and the true congruences.

## 6. A different common-strip product has a stronger two-pivot menu upper

Fix just two of the three real pivots \(a_1,a_2\). For these two early heads prescribe any nonzero polynomial-height integer \(D=D(a_1,a_2)\), for example \(D=c_{12}\). The single-lag theorem [main e3269c06](https://github.com/Su-long-ai/math/blob/e3269c06129647261f86c07860f468f9c99d3b98/checkpoints/original-single-native-lag-quadratic-twist-menu.md) and its [split-head extension](https://github.com/Su-long-ai/math/blob/11bf2554/checkpoints/original-single-native-lag-quadratic-twist-menu.md) together give
\[
 m_D(t_i)>B=n^{(1+\delta)/2-\epsilon}\quad(1\le i\le3)
\]
on the same high-excess original octets outside a power-small exception. The early pivots split \(1+1\) across the complementary quartets for \(t_1,t_2\), but are both on the complementary shore for \(t_3\), where the original same-shore estimate applies. Consider the actual integer
\[
             Q_\times=\prod_{i=1}^3 m_D(t_i).
\]
This is **not** the cyclic coprime product \(Q\) of §1. Shared primes between the factors are permitted (and actually occur). Nor is it the ordinary squarefree kernel of \(t_1t_2t_3\): even overlaps are retained as squared integer factors, not cancelled. It still satisfies \(Q_\times>B^3\).

Given \(a_1,a_2,Q_\times\), its prime multiplicities can be assigned among the three labeled squarefree factors in at most \(3^{\omega(Q_\times)}\) ways; a prime of multiplicity exceeding three is immediately impossible. All three ordinary signed kernels \(d_i\) can be restored to \(\ll L\) possibilities using the **same known support** \(D\). The two-head Pell step of §5 gives \(S\) exactly to \(\ll L\) possibilities, without knowing the third pivot. That actual raw pivot \(z=a_3\) then satisfies
\[
                   d_3u^2=f(z)+S,\qquad
                   |z|\le M,\quad |u|\ll_f M^{3/2}B^{-1/2}.
\]
This is an absolutely irreducible plane cubic, for either sign of \(d_3\): a polynomial of odd degree three is not a square in the geometric rational function field. A singular projective closure is harmless. In the homogenized coordinates \(1,z,u\), [Browning–Heath-Brown, *Plane curves in boxes*, p. 2, equation (3)](https://arxiv.org/pdf/math/0506497#page=2) applies to these primitive integer triples. Setting \(U\asymp_f \max(1,M^{3/2}B^{-1/2})\), the maximum monomial box size in (1) is at least \(M^3\) (the term \(z^3\) is always present). Thus the exponential term in (3) is at most \(U^{1/3}\). In particular there are at most
\[
              L(1+M^{1/2}B^{-1/6})
\]
candidate actual third pivots, uniformly in the polynomial heights of \(d_3,S\) (also cap by \(n\)). An independent, sometimes stronger cap is \(L(1+M/B)\) by applying the cubic congruence modulo squarefree \(|d_3|\), apart from finitely many primes killing all nonconstant coefficients. A weaker bound \(L\max(M^{1/3},M^{1/2}B^{-1/6})\) already follows from [Pila's square-box theorem, p. 1](https://people.maths.ox.ac.uk/pila/alcurves.pdf#page=1).

For each recovered \(S\), exposing one of the common-triple roots costs \(n\), and the two other true roots solve a known binary score equation. After \(a_3\) is known, the two remaining outside roots solve a second such equation using the original scalar equality. Thus an arbitrary early product menu of size \(J\) rooted at just the two pivots has price
\[
             L\bigl[n^5+n^3 J\min(n,1+M^{1/2}B^{-1/6})\bigr]
\]
(the \(n^5\) is the reusable original exceptional-binary deletion, not multiplied by \(J\)). The identical price holds if the forecaster also sees one actual common-triple root, as that replaces the later \(n\)-choice by one extra early slot. In the critical \(M\asymp n^2\) range this is
\[
 L\bigl[n^5+ n^{\,4-(1+\delta)/12+\epsilon/6}J\bigr].
\]
This is a fixed-power improvement over \(n^4J\) in the indicated receiver, for a product forced on the unweighted original excess stock. It is also valid as an absolute upper with any original weights of modulus at most one. It does not show that a small menu actually exists and cannot be applied to an arbitrary divisor of \(Q_\times\) or to the cyclic \(Q\) with its different, partly unknown exclusions.

For the \(\kappa=0\) octet of §4 and \(D=c_{12}=999\), the three same-strip kernels are \(10,67,3103\), and the missing third pivot \(17\) satisfies \(3103\cdot1^2=17^3-1810\). For \(\kappa=1\), \(D=1008\), the third same-strip kernel is \(1555=5\cdot311\) and the first is \(5\); thus the real named product contains \(5^2\), which would be lost in the squarefree kernel of the product.
