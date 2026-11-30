# Growing-rank artificial high spectra, including the full high set

This is an obstruction to a *Fourier-only* implication in the [fine-grid carrier inverse](fine-grid-cubic-spectral-carriers.md). The scores are actual integers at height \(n^6\), with divisor-scale difference multiplicity, but are **not asserted to be cubic values**. There is no counterexample to the original cubic bound here.

There are arbitrarily large \(n\) and sets \(B\subset[0,n^6]\cap\mathbb Z\), \(|B|=n\), carrying all of the following on the same input. Put \(F_B(\alpha)=\sum_{b\in B}e(b\alpha)\) and \(E_\delta=\{|F_B|\ge n^{1-\delta}\}\), and fix \(\nu=1/20\) and any sufficiently small fixed \(\delta>0\).
* Every nonzero score difference has multiplicity \(O(\log n)\); the fourth and eighth moments satisfy \(\int|F_B|^4\ll n^2\log n\), \(\int|F_B|^8\ge n^{6-o(1)}\).
* On any fine grid of order \(N\ge 10n^6\), including prime grids and arbitrary shifts \(\beta\), the **full** level set \(S_\delta=\{u\bmod N:\beta+u/N\in E_\delta\}\) has \(\mu=|S_\delta|/N\) between \(n^{-2-o(1)}\) and \(n^{-2+4\delta+o(1)}\). Its additive energy is \(\ge N^3 n^{-6-o(1)}\); it has the same lower Fourier mass on actual score differences as the generic dual-energy argument.
* No cyclic GAP of fixed rank and coefficient volume \(\le N n^{-2+\nu}\) contains \(Nn^{-2-\nu}\) points of this full level set. In fact the forbidden ranks include all \(r\le \lfloor\sqrt{\log_2 n}/10\rfloor\). No integer GAP of those ranks and volume \(\le n^{2+\nu}\) contains \(n^{1-\nu}\) scores, nor can it contain \(n^{2-\nu}\) ordered two-score sums or differences.
* Uniformly in the real shift and integer period, a comb of normalized half-width \(\le n^{-2+\nu/5}\) captures only \(n^{-2-c}\) high measure for a positive absolute \(c\) when \(\delta\) is small. Also the sharp local-interval test still holds: for every fixed small \(\rho>0\), a union of \(n^{4-\rho}\) real intervals of total length \(n^{-2+\rho'}\) captures \(O(n^{-2-c_\rho})\) high measure for sufficiently small \(\rho',\delta>0\).

Thus a combination of the actual trigonometric high-set test, its dual energy, the alias-free discrete moments, and real interval and thin-comb tests does not force a fixed-rank carrier. Even the failure of every efficient fixed-rank **score** carrier is consistent with those tests. The missing inference must use more of the arithmetic of the cubic itself.

## 1. Digital score source and random thinning

Take \(j\to\infty\), \(L=2^j\), \(d=2j\), \(n=L^j=2^{j^2}\), and base \(b=L^3\). Encode the integer digit box
\[
 B_0=\left\{\sum_{i=0}^{d-1}a_i b^i:0\le a_i<L\right\}.
\]
It has \(L^d=n^2\) elements and lies below \(b^d=n^6\). Independently retain each with probability \(1/n\). With positive probability, the result \(B\) has exactly \(n\) elements and the following three properties simultaneously:
\[
\begin{aligned}
 \max_{t\ne0}r_{B-B}(t)&\ll\log n,\\
 F_B(\alpha)&=n\prod_{i=0}^{d-1}D_L(b^i\alpha)+O(\sqrt{n}\log n)
       \quad(\alpha\in\mathbb T),\\
 \#(B\cap I)&\ll L(1+W)^{1/3}/n+\log n
         \quad(1\le W\le n^6,\ I\subset\mathbb R\text{ an interval of length }W),
\end{aligned}
\tag{1}
\]
where \(D_L(t)=L^{-1}\sum_{v=0}^{L-1}e(vt)\).

For the first property, for any fixed \(t\ne0\) the graph on \(B_0\) with edges of gap \(|t|\) is a union of paths, hence splits into two matchings. Retaining both ends of the edges in one matching gives independent Bernoulli variables with total expectation at most one. A Chernoff tail and a union bound over \(|t|<n^6\) prove this with failure probability \(O(n^{-10})\). For the second, the displayed product is the exact expectation. Bernstein's inequality, applied separately to the real and imaginary parts, handles a fine real mesh of \(O(n^{11})\) points. Between mesh points both sums are Lipschitz with bound \(O(n^8)\), even using the deterministic size bound \(|B|\le n^2\). For the third, an interval of length \(W\le b^k\) meets at most two adjacent base blocks of length \(b^k\), each fixing all higher digits, so it contains \(\ll L(1+W)^{1/3}\) ambient points. Another binomial tail and a union bound over integer endpoints give the assertion. The failure probabilities for the latter two can also be made \(O(n^{-10})\). Stirling's formula gives \(\Pr(|B|=n)\gg n^{-1/2}\), so these statements survive choosing an exactly \(n\)-point realization. No randomness is subsequently used in the carrier arguments.

The fourth moment follows by exact orthogonality and the first bound in (1). Set \(K=\lfloor b/(100dL)\rfloor\). On the real union \(E_0\) where the first \(d\) base-\(b\) digits of \(\alpha\) are in \([0,K-1]\) (the rest are unrestricted), every \(\|b^i\alpha\|\le K/b\le1/(100dL)\) for \(0\le i<d\). Every score then has phase within \(1/100\) of an integer, by its exact digit expansion. In particular \(|F_B|\ge0.9n\) there. The union consists of \(K^d\) intervals of length \(b^{-d}\), with total measure \((K/b)^d=n^{-2-o(1)}\). This gives the eighth moment lower; the standard bound by the fourth moment and the trivial supremum gives the matching upper \(O(n^6\log n)\).

On a grid of order \(N\ge10 b^d\), those intervals contain a set \(S_0\) of \(\asymp N(K/b)^d\) points. Adding two such grid points restricts their coarse digits to the sum of the boxes and one carry from the final fractional piece. Thus \(|S_0+S_0|\ll2^d|S_0|\) by counting at most \((2K)^d\) coarse sums with final intervals of length \(2b^{-d}\). Cauchy gives \(E_2(S_\delta)\ge E_2(S_0)\gg 2^{-d}|S_0|^3\). The grid fourth moment is alias-free, so the high measure upper follows from Markov. The usual expansion of \(|F_B|^2 1_{S_\delta}\) also gives the lower \(\sum_{t\in (B-B)\setminus\{0\}}|\widehat{1_{S_\delta}}(t)|^2\gg (\log n)^{-1}\mu^2 n^{2-4\delta}\), by Cauchy and the first bound in (1). These are true score differences of the same artificial input.

## 2. A no-carry growth obstruction for the full high set

Use the [Freiman–Matolcsi–Ruzsa inequality, Corollary 2](https://arxiv.org/abs/1307.6316): for a finite set \(Y_0\) of real affine dimension \(s\),
\[
 |mY_0|\ge \binom{s+m-1}{s}|Y_0|-(m-1)\binom{s+m-1}{s-1}.
\tag{2}
\]
In particular for \(|Y_0|\gg s\), this is \(\gg |Y_0|(m/s)^s\). The theorem applies in its actual affine span and with no constant depending on the dimension in the exact bound.

By (1), every \(\alpha\in E_\delta\) satisfies \(\prod_i |D_L(b^i\alpha)|\ge \tfrac12n^{-\delta}\). Round each reciprocal \(|D_L|^{-1}\) upward to a dyadic \(K_i\), so \(\prod K_i\le 2^{d+1}n^\delta\). There are at most \((O(\log n))^d=n^{o(1)}\) profiles. The geometric-series estimate yields \(\|b^i\alpha\|\le K_i/(2L)\). The next digit is therefore in the union of two end intervals each of size \(O(1+bK_i/L)\), or the entire digit range if this bound is larger. Call \(i\) bad if \(K_i>L^{1/4}\); there are at most \((2\delta+o(1))d\) bad positions, by the product bound.

Let \(m=\lfloor L^{1/2}\rfloor\). Subdivide each bad digit range into \(O(m)\) ordinary intervals of length at most \(b/(4m)\) and choose either end interval for each good digit. A profile admits in total \(n^{2\delta+o(1)}\) slices. In one slice, each digit has variation \(<b/m\) (also for good digits, since \(m L^{-3/4}=o(1)\)), so the sum of \(m\) digits in any one position ranges over an integer interval of length \(<b\).

Suppose a cyclic progression \(\mathcal P\) of coefficient volume \(\le Nn^{-2+\nu}\) captures \(\ge Nn^{-2-\nu}\) grid points of \(E_\delta\). Choose one profile and slice retaining \(Y\) of size \(\ge Nn^{-2-\nu-2\delta-o(1)}\). Absorb an integer multiple of \(1/N\) from \(\beta\) into a cyclic translation, so \(0\le\beta<1/N\). Put \(a_0=\lfloor N b^d\beta\rfloor\). For \(u\in[0,N-1]\) write
\[
 b^d u+a_0=Nw(u)+v(u),\quad 0\le v(u)<N,\quad
 \phi(u)=(\mathbf w(u),v(u)),
\]
where \(w(u)=\lfloor b^d(\beta+u/N)\rfloor\). This follows because replacing \(N b^d\beta\) by its integer floor cannot cross a multiple of \(N\) after the integer \(b^d u\) is added. Thus \(\mathbf w\) is exactly the \(d\)-digit base-\(b\) vector of the shifted grid point. A given digit vector has \(O(N/b^d)\) preimages, so \(\#\mathbf w(Y)\ge n^{4-\nu-2\delta-o(1)}\). An affine subspace of dimension \(s\) intersects \([0,b-1]^d\) in at most \(b^s\) integer points, by injective projection onto \(s\) coordinate axes. Thus the digit projection and hence \(\phi(Y)\) have affine dimension at least \(d/2\), for the losses here. They have dimension at most \(d+1\).

The reduction from integer labels to actual cyclic sums loses at most \(m+1\), notwithstanding that \(b^d\) need not divide \(N\). For any fixed \(m\)-fold sum \(U\bmod N\), the tail total \(\sum v\in[0,mN]\) is fixed modulo \(N\) by \(b^d U+ ma_0\), leaving at most \(m+1\) choices. For each, the integer digit total \(\sum w\) is then fixed modulo \(b^d\). The width \(<b\) of each sum coordinate makes base-\(b\) encoding injective on these digit totals modulo \(b^d\): strip the last digit modulo \(b\), then divide and continue. Hence \(|mY|\ge |m\phi(Y)|/(m+1)\). Formula (2), with \(d/2\le s\le d+1\), now gives
\[
 |mY|\ge |Y|n^{1/2-o(1)}
       \ge N n^{-3/2-\nu-2\delta-o(1)}.
\]
But \(|m\mathcal P|\le m^r\operatorname{vol}(\mathcal P)\le Nn^{-2+\nu+r/d}\), contradicting this for \(r\le d/20\) and small \(\delta\). The upper needs only coefficient volume, not properness. The use of the entire high set in this argument, rather than only one near-maximal core, is important.


The same result excludes genuinely real thickened carriers. Suppose
\(\mathcal P_{\mathrm{thick}}=\theta+\sum_{i=1}^r[0,L_i-1]\omega_i+[-w,w]\subset\mathbb T\),
with \(w>0\), \(w\prod_i L_i\le n^{-2+\nu}\), and with high intersection of measure at least \(n^{-2-\nu}\). Take an arbitrarily fine grid \(N\gg\max(n^6,w^{-1})\) and by averaging choose a shifted sample with at least \(Nn^{-2-\nu}\) of its points in the intersection. The same digit argument produces \(Y\) and the same lower bound for \(|mY|\). Its real points after the common shift are contained in \(m\mathcal P_{\mathrm{thick}}\), which is covered by at most \(m^r\prod L_i\) arcs of width \(2mw\). Their total number of grid points is \(O(Nm^{r+1}w\prod L_i)\); this upper has only one extra subpower factor \(m\). No generators were rounded or assumed rational. This yields the same contradiction.

## 3. Primal ranks and the real tests

If an integer progression of rank \(r\le d/20\) and volume at most \(n^{2+\nu}\) captures \(Y\subset B\) of size \(n^{1-\nu}\), the true score digit vectors have affine dimension \(s\ge(1-\nu)d/2\) by the same coordinate projection bound with alphabet size \(L\). Take \(m_0=\lfloor L^{3/2}\rfloor\) here. Their \(m_0\)-fold sums have no carries since \(m_0 L<b\). Formula (2) gives \(|m_0Y|\ge n^{(5/2)(1-\nu)-o(1)}\), whereas the progression gives at most \(n^{2+\nu+3r/d}\), a contradiction. The same bound for a progression attempting to capture \(n^{2-\nu}\) ordered sums or differences follows by fixing one actual anchor and translating.

For a real comb \(\|q\alpha-\theta\|\le\omega\), \(\omega\le n^{-2+\nu/5}\), use the nonnegative Fejér kernel at \(q\alpha-\theta\) with bandwidth \(T\asymp c n^{2-\nu/5}\), fixed \(c\) small. Its height on the comb is \(\gg T\). Expanding \(F_B\overline F_B\), orthogonality restricts score differences to \(kq\) with \(|k|<T\); for any actual first score, the second therefore lies in a rank-one progression of length \(O(T)\), with fewer than \(n^{1-\nu}\) options by the preceding result. Dropping the shift phases in the upper bound is harmless here. Thus the high measure in the comb is \(\ll T^{-1}n^{-\nu+2\delta}\le n^{-2-4\nu/5+2\delta+o(1)}\), uniformly even for arbitrary positive integer \(q\).

For interval dispersion, choose \(W=n^{6-\rho/2}\). The last bound of (1) says each score has \(\ll n^{1-\rho/6+o(1)}\) other scores in an \(O(W)\)-window. A squared-sinc majorant for a real interval \(I\) of length at most one, with physical scale comparable to \(\max(|I|,1/W)\), has Fourier support inside such a window. Expanding \(|F_B|^2\) against it gives \(\int_I |F_B|^2\ll (|I|+1/W)n^{2-\rho/6+o(1)}\). Thus at most \(n^{4-\rho}\) intervals of total length \(n^{-2+\rho'}\) capture high measure
\[
 \ll n^{-2-\rho/6+2\delta+o(1)}(n^{\rho'}+n^{-\rho/2}),
\]
as claimed for small losses. These tests do not distinguish the artificial scores from the necessary dispersion estimates for true cubic values. Arithmetic input beyond the tested data is essential.

## 4. A variant without thin branching at any small prime

The same abstract obstruction need not have the dyadic residue branching detected by [the arithmetic tree test](p-adic-score-residue-tree-cuts.md). Here is a second artificial construction, with a smaller assertion about ranks: for each fixed rank, exclude **proper** spectral carriers when the fixed losses \(\delta,\nu\) are sufficiently small in terms of that rank, or all fixed ranks with losses tending to zero. This version is not another model of actual cubes.

Retain \(L,d,n\) as above, but replace \(b^i\) by independent uniform integer generators \(g_i\in[T,2T]\), \(T=\lfloor n^6/(4dL)\rfloor\). With probability \(1-o(1)\) there is no nonzero relation
\[
 \sum_i c_i g_i=0,\qquad |c_i|\le A_1=\lfloor L^3/d^{10}\rfloor.
\]
Indeed each nonzero coefficient vector has probability at most \(1/(T+1)\), conditioning on all but one generator; the union bound costs at most \((2A_1+1)^d/(T+1)=o(1)\). The full score box \(B_0=\sum_i[0,L-1]g_i\) is then proper of size \(n^2\) and height at most \(n^6\). Its digit representation is injective on all \(m_0\)-fold sums for \(m_0=\lfloor A_1/(2L)\rfloor=L^{2-o(1)}\).

This supplies the local interval cap without any positional digit geometry. If \(|B_0\cap I|=H\) in a real interval of length \(W\), their digit vectors have affine dimension \(s\ge\log H/\log L\). Formula (2) and \(m_0\)-properness give \(|m_0(B_0\cap I)|\gg H(m_0/d)^s\ge H^{3-o(1)}\) when \(H\gg d\). All these integer sums lie in an interval of length \(m_0W\). Hence \(H\ll n^{o(1)}(W+1)^{1/3}\) uniformly for \(W\le n^6\). For any near-linear score subset, the same \(m_0\)-fold growth argument from §3 excludes fixed-rank score GAPs of volume \(n^{2+o(1)}\) (indeed with fixed small losses).

Choose an independent uniformly random \(n\)-element subset of the \(n^2\) digit vectors. After mapping to integer scores on the no-relation event, this is the same thinning model conditioned on exact size as before. Its differences obey the near-Sidon bound and its local score caps obey the version of (1) with \(n^{o(1)}\) in place of \(L\), with conditional probability tending to one for every good generator choice.

At the same time, one can require almost all scores distinct modulo \(q=p^{\lfloor\log_p(n^2)\rfloor}\) **for every prime \(p\le L\)**. For any two unequal digit vectors at least one coefficient \(c_i\) of their difference is nonzero with \(|c_i|<L\). Conditional on all other generators, their score coincidence modulo \(q\) fixes one class modulo \(q/\gcd(c_i,q)\) or has no solution. Its probability is at most \(L/q+1/(T+1)\ll L^2/n^2\). With exactly \(n\) sampled vectors, the expected number of ordered alias pairs is \(O(L^2)\) for each \(p\). Markov and a union bound at \(L^5\) over the \(O(L)\) primes succeed with probability \(1-o(1)\), jointly with the no-relation and thinning events. Hence at least \(n-L^5\) distinct residues are seen at each of these \(q=n^{2-o(1)}\). Any near-linear subset of these scores, even translated and with \(p\le L\) chosen adaptively, fails the tree bound there already at \(h=0\), for every fixed \(\theta<1/2\) and \(K=n^{o(1)}\).

The high set still has a near-extremal Bohr core. Put \(\varepsilon=(100dL)^{-1}\) and \(R\asymp C_0 d\varepsilon^{-2}\) for a sufficiently large constant \(C_0\). Let \(K_R\) be the nonnegative Fejér kernel of bandwidth \(R\) on \(\mathbb T\), of integral one, and \(f=1_{[-\varepsilon/2,\varepsilon/2]}*K_R\). It has mean \(\varepsilon\), values in \([0,1]\), and \(f(t)\ll(R\varepsilon)^{-1}\) if \(\|t\|\ge\varepsilon\), by the elementary Fejér tail bound. On a grid of order \(N\ge n^{6+\gamma}\) for any fixed \(\gamma>0\), all products of these bandlimited factors in \(g_i\alpha\) have exact mean equal to the product of means, uniformly in the shift. In fact \(R\le A_1\) for large \(n\), all nonzero relation frequencies are nonzero integers, and their magnitudes \(\le2dTR=n^{6+o(1)}<N\) exclude modular aliases. The same real integral identity holds without a grid. Thus the product of the \(f\)'s has mean \(\varepsilon^d\). By a union bound and integrating the other factors first, its mean outside \(\|g_i\alpha\|\le\varepsilon\) for all \(i\) is at most \(O(d/(R\varepsilon^2))\varepsilon^d\le\varepsilon^d/2\). The exact narrow Bohr core consequently has measure at least \(\varepsilon^d/2=n^{-2-o(1)}\), also on the shifted grids. On it all actual score phases are aligned within \(1/100\). Conversely, \(1_{[-3\varepsilon,3\varepsilon]}*K_R\) is \(\ge1/2\) on \([-2\varepsilon,2\varepsilon]\), by the same tail bound. Its product gives an upper \((12\varepsilon)^d\) for the measure of the doubled Bohr region, uniformly in the shift. Cauchy for the exact sumsets of the grid core therefore gives the same additive energy lower \(N^3n^{-6-o(1)}\).

To transfer the primal rank exclusion to the full high set, use only the arithmetic-free part of the [fine-grid transference](fine-grid-cubic-spectral-carriers.md#2-proper-carrier-implies-a-populous-lifted-dual-box): coefficient Fejér positivity on a proper carrier produces \(n^{2-O(\delta+\nu)-o(1)}\) distinct actual score differences in its lifted thin box, and properness bounds the full boxed lattice count by \(n^{2+O_r(\delta+\nu)+o(1)}\). The [encoding by the lattice in its actual span](rank-two-integer-cubic-score-progression.md#4-the-active-dual-rank-not-merely-the-displayed-rank) then encloses the actual first coordinates by a genuine integer progression of rank at most \(r+1\) and volume \(n^{2+O_r(\delta+\nu)+o(1)}\). This step uses only lattice geometry, not the cubic exclusion in that note. Fixing one actual score gives a translate of this progression with \(n^{1-O(\delta+\nu)-o(1)}\) actual scores. The \(m_0\)-proper primal growth contradicts this when losses are sufficiently small for fixed \(r\). Thin-comb and sharp real interval exclusions transfer verbatim from §3 using the primal rank-one and local caps just proved. This shows, in particular, that the favorable tree shape is not compelled by the tested abstract Fourier/physical constraints.
