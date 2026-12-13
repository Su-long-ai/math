# Stretched-logarithmic dispersion at every genuine excess level

**Proved for arbitrary original cubic input and real dominant level sets.** It rules out angular additive energy parametrically closer to its maximum than a stretched power of the logarithm. It is stronger than a fixed contraction in the [physical Fourier gap](original-level-physical-fourier-gap.md), but weaker than the [power dispersion](original-true-level-chord-return-cascade.md#2-dispersion-and-a-sharper-self-consistent-upper) in the lower range \(V^6\le T n^{-\eta}\). No original central value or supplied high-frequency graph is silently replaced.

Let \(A\subset[-M,M]\cap\mathbb Z\), \(n=|A|\), \(M\le n^{C_*}\), \(f\) a fixed integral cubic, \(F(v)=\sum_{x\in A}e(vf(x))\), and \(T=\int |F|^8\ge n^{5+\delta}\) with fixed \(\delta>0\). Let \(E\) lie in \(\{|F|\ge V\}\), with \(V\le n\), and write \(C=V^8/T\). Assume \(|E|\ge 1/(L C)\) with \(L=n^{o(1)}\), as for a dominant actual level. With \(\lambda_E=1_E/|E|\), there is a constant \(c>0\), depending only on \(f,C_*,\delta\), such that for all sufficiently large \(n\)
\[
 \boxed{\ |E|\sum_{d\in\mathbb Z}|\widehat{\lambda_E}(d)|^4
   =\Pr_{u_1,u_2,u_3\sim\lambda_E}[u_1+u_2-u_3\in E]
   \ \le \exp\big(-c(\log n)^{1/4}\big). \ }                   \tag{1}
\]
The variables on the left are independent and physical. The size requirement is on the actual real set, not on its projection into a lower-digit group.

## 1. An actual fine-grid subset with small doubling would violate the physical Fourier gap

Use the following finite input in \(\mathbb Z/D\): a set \(B\) of actual bright teeth \(j/D\) with \(|F(j/D)|\ge V/2\), \(|B|/D\ge 1/(LC)e^{-O(\log(2K))}\), and \(|B+B|\le K|B|\). Suppose \(\log(2K)\le c_0(\log n)^{1/4}\), with \(c_0\) sufficiently small. We may take \(D>\operatorname{diam} f(A)\) and also \(D\) so large that all disjoint intervals of length \(1/(10D)\) about the selected teeth remain in \(\{|F|\ge V/3\}\), by \(\|F'\|_\infty\ll_f nM^3\).

Let \(m_B\) be uniform counting probability on \(B\) and \(h=1_{B+B}*m_{-B}\) in the finite group. Then \(h=1\) on \(B\). By [Sanders, *On the Bogolyubov–Ruzsa lemma*, Proposition 4.2](https://msp.org/apde/2012/5-3/apde-v5-n3-p05-s.pdf), the Croot–Sisask almost-period statement with all three inputs equal to \(B\), there is a symmetric set \(X\) with
\[
 |X|\ge |B|\exp(-O(k^2\log^2(2K))),\qquad
        (m_{-B}*h)(x)\ge \tfrac12\quad (x\in kX).               \tag{2}
\]
Here \(k\) may be any positive integer, fixed after \(K\) is known. This uses the almost-period statement, not extraction of a proper progression. Integrating (2) against \(m_X^{*k}\), using its symmetry, and then finite Cauchy–Schwarz yields
\[
 \frac12\le \langle h,m_X^{*k}*m_B\rangle
       \le |B+B|^{1/2}\|m_X^{*k}*m_B\|_{\ell^2}.                \tag{3}
\]
The last inequality uses \(\|h\|_{\ell^2}\le|B+B|^{1/2}\); all finite \(\ell^2\) norms here use counting.

On the circle take \(G\) to be the indicator of the actual bright intervals about \(B\), and let \(\mu_X\) be the counting probability on \(X/D\) as a measure on the circle. Integer grid translation shifts entire intervals without moving any tooth within its interval, so disjointness gives the **exact** norm identity
\[
 \frac{\|\mu_X^{*k}*G\|_2^2}{\|G\|_2^2}
              = |B|\|m_X^{*k}*m_B\|_{\ell^2}^2
              \ge \frac1{4K}.                                  \tag{4}
\]
There is no discretization of the physical frequency labels on the left.

Fix a small constant \(\beta>0\) relative to \(\delta\). The [enlarged-density version of the physical gap, §2](original-level-physical-fourier-gap.md#2-strip-one-actual-slot-before-counting-the-physical-frequencies) applies if \(D/|X|\le C n^\beta\). It yields some fixed \(u,\gamma>0\), depending on the allowed density loss and the excess, with
\[
 \frac{\|\mu_X^{*k}*G\|_2^2}{\|G\|_2^2}
               \le n^{-\gamma}+(1-u)^{2k}.                       \tag{5}
\]
This follows directly from the gap on the near-unit spectrum by Parseval, using the \(k\)-th power of the **same** multiplier. Use \(k=\lceil C_u\log(2K)\rceil\) so that the second term is smaller than \(1/(16K)\). The first is smaller than \(1/(16K)\) for large \(n\) since \(K=n^{o(1)}\). Now (2) incurs at most \(O_u(\log^4(2K))\) in log cardinality, so \(D/|X|\le C n^\beta\) follows from the size of \(B\) by taking \(c_0\) small enough. Equations (4) and (5) contradict each other.

## 2. From genuine return probability to the grid

For an original dyadic set \(E\) its boundary has measure zero: \(|F|^2\) is a real trigonometric polynomial, and each of two prescribed values has finitely many preimages unless it is constant. In the constant case the cubic excess itself is impossible for large \(n\) by \(\int |F|^2\le 3n\). Thus the grid cardinality and modular additive-energy Riemann sums converge to \(|E|\) and its true additive energy respectively: the boundaries in three variables lie on finitely many coordinate or additive hyperplanes. If \(E\) is an arbitrary measurable trim, one may first approximate \(1_E\) in \(L^1\) by the indicator of a finite union of intervals lying in the open set \(\{|F|>V/2\}\), with error arbitrarily small relative to \(|E|\) and to its unnormalized energy. Energy is continuous here by bounding the other three indicators by one and telescoping the four integrals. This harmless replacement keeps all chosen exact teeth bright. For either version we can take \(D\) arbitrarily large.

If the right side of (1) fails, the grid set has normalized additive energy at least \(\frac12\exp(-c(\log n)^{1/4})\). Apply the polynomial [Balog–Szemerédi–Gowers theorem in energy form](https://link.springer.com/article/10.1007/s00493-024-00092-5) to the finite cyclic set. It gives a subset \(B\) of size at least the original grid cardinality times a fixed power of the normalized energy, with doubling bounded by a fixed inverse power of that energy. Equivalently we can use a common parameter \(K\) with \(\log(2K)=O(1+c(\log n)^{1/4})\) for both losses. This is precisely the prohibited grid configuration in §1, by reducing \(c\) if needed. This proves (1).

The identity in (1) is Parseval for the genuine real return and does not depend on the grid chosen in its proof. For any probability \(\lambda\) pointwise comparable to \(\lambda_E\) by a fixed constant, its additive-energy norm \(\sum|\widehat\lambda|^4\) is at most a constant times \(|E|^{-1}\exp(-c(\log n)^{1/4})\), by the nonnegative real convolution identity. In particular it applies to the natural \(|F|^4\)-weighted measure on a true dyadic set. Also, for independent probability densities \(\lambda_1,\lambda_2\) each with squared \(L^2\) norm at most \(K_0/|E|\), any fixed sign and real shift satisfy
\[
 \Pr[u_1\pm u_2+\alpha\in E]
       \ll K_0^{3/4}\exp\big(-\tfrac14c(\log n)^{1/4}\big).
\]
Indeed expand the three Fourier transforms, put one operand in \(\ell^2\) and the other and the target in \(\ell^4\), and use \(\|\widehat{\lambda_2}\|_4^4\le\|\lambda_2\|_2^2\). This last bound only gives a decay when the displayed density penalty is sufficiently small; there is no absorption of an arbitrary subpower penalty into a stretched logarithm.


## 3. Two concrete interfaces for a supplied real comb

The same argument admits asymmetric finite input. If \(B\) is the genuine bright set, and \(S,U\) are arbitrary nonempty grid sets with
\[
             |B+S|\le K|B|,\qquad |U+S|\le K'|S|,
\]
put \(h=1_{B+S}*m_{-S}\). Then \(h=1\) on \(B\) as before. Sanders's Proposition 4.2 gives \(X\) of size at least \(|U|\exp(-O(k^2\log(2K)\log(2K')))\), and (3)--(5) still hold. Choosing \(k\simeq_u\log(2K)\) contradicts such input whenever the resulting \(D/|X|\) is at most \(C n^\beta\) and \(K n^{-\gamma}\) is small. This does not require \(B+B\) to be small. In particular the loss is controlled by \(O_u(\log^3(2K)\log(2K'))\), not the larger symmetric surrogate when \(K'\) and \(K\) are different.

There is a direct power expansion if a progression of actual grid displacements is already given. Let \(S\) be a proper symmetric generalized progression of rank \(r\) in \(\mathbb Z/D\) with \(r\log\log(3n)=o(\log n)\) and \(D/|S|\le L C\) (or \(C n^{\beta/2}\)). Shrink each nonnegative coordinate length by the factor \(k=\lceil C_u\log n\rceil\), rounding down, to obtain \(S_-\), so that \(kS_-\subset S\) and \(|S_-|\ge|S|/(3k)^r=|S|/n^{o(1)}\). Apply (5) with \(X=S_-\), and use the support lower bound instead of (3):
\[
 \frac{\|\mu_{S_-}^{*k}*G\|_2^2}{\|G\|_2^2}
                  \ge |B|/|B+S|.
\]
Indeed the convolution retains the \(L^1\) mass of \(G\) and is supported on the disjoint small intervals indexed by \(B+S\). Consequently \(|B+S|\ge n^{\gamma'}|B|\) for a fixed \(\gamma'>0\). Equivalently a translate of such a supplied chart cannot contain true bright teeth at relative density \(n^{-o(1)}\), since in that case use \(B\) equal to the intersection and \(|B+S|\le |2S|\le2^r|S|\). This requires a common physical progression, not independently selected moving centers for its fibers.


**Remaining gap.** The forced same-level return from the genuine one-chord cascade is \(T/(Ln^6)\), which is typically a fixed negative power when \(T=n^{5+\delta}\) with \(\delta<1\), and therefore can lie below (1). The result does not make a dense lower-digit graph additive, or extract a source-only menu for the general eighth moment.
