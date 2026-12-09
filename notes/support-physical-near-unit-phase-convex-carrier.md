# The original near-unit scalar level supplies a low-rank convex carrier

**Unrestricted scalar cubic eighth moment OPEN.** This supplies an actual carrier, not just the existence of some subset with small doubling. It is a near-unit theorem. It does not assert balance, prime-power digit shape, or any comparable result at the middle amplitude \(n^{3/4+\eta}\).

Let \(A\subset[1,M]\cap\mathbb Z\), \(M\le n^{C_0}\), \(|A|=n\), and \(P\) a fixed integral cubic. Take the original \(F(\theta)=\sum_{x\in A}e(\theta P(x))\). For \(0<c<1\), put \(\rho=\exp(-(\log n)^c)\) and
\[
             \Omega_\rho=\{\theta:1-|F(\theta)/n|^2\le\rho^2\}.
\]
Suppose \(\mu=|\Omega_\rho|\ge n^{-3+\delta}\), \(\delta>0\) fixed. On **every sufficiently fine prime grid** \(\mathbb Z/N\) in the original circle there is a translate of a convex progression \(\mathcal C\), with dimension
\[
                          r=O((\log n)^{1-c}\log\log n),
\]
having at least \(\mu N n^{-o(1)}\) actual near-unit points of \(F\) and near-unit density \(n^{-o(1)}\). Here near-unit may mean the enlarged level \(1-|F/n|^2\ll\rho\) and not the starting level \(\Omega_\rho\). The selected points have physical real neighborhoods yielding the same estimate on measure at this enlarged radius. The whole eighth-moment contribution on the **new near-unit points** is at least \(n^{5+\delta-o(1)}\). If \(c>1/2\), we can require the carrier to be a **proper rectangular GAP** of no greater rank, with the same \(n^{o(1)}\) losses. The grid may be arbitrarily fine, independent of the physical score height.

## 1. True phase-distance closure, without a generic spectral extraction

The physical function
\[
  \mathfrak d(\theta)^2=1-|F(\theta)/n|^2
       =\frac{1}{2n^2}\sum_{x,y\in A}|e(\theta(P(x)-P(y)))-1|^2
\]
satisfies \(\mathfrak d(\theta+\varphi)\le\mathfrak d(\theta)+\mathfrak d(\varphi)\). For each true difference use \(e((\theta+\varphi)d)-1=e(\theta d)(e(\varphi d)-1)+(e(\theta d)-1)\), then apply the Euclidean triangle inequality to the collection of differences. In particular \(\mathfrak d(\theta)\le C_P M^3\|\theta\|\); these are the actual integer score differences. Nearest-grid cells of length \(1/N\) therefore supply a set \(S\subset\mathbb Z/N\) of at least \(\mu N\) centers with \(\mathfrak d(s/N)\le2\rho\) if \(N\gg_P M^3/\rho\). No shift of \(F\) or replacement of its amplitudes is needed.

Write \(S_j=2^j S\) with repeated ordinary sumset formation on this one grid. For
\[
              0\le j\le J=\lfloor \log(1/\rho)/(2\log2)\rfloor,
\]
every point of \(S_j\) has \(\mathfrak d\le 2\sqrt\rho\) by the triangle inequality. The fourth moment is exactly the ordinary scalar fourth moment on this grid (take \(N>4+8\max|P(x)|\)), and is \(n^{2+o(1)}\) by binary cubic divisors. Thus \(|S_j|\le Nn^{-2+o(1)}\). Since the sets' cardinalities are nondecreasing, multiplication of the \(J\) doubling ratios gives some \(j<J\) for which
\[
         S'=S_j,\qquad |S'|\ge\mu N,\qquad
           \log\big(|S'+S'|/|S'|\big)\ll(\log n)^{1-c}.          \tag{1}
\]
The proof also gives this inequality with \(\log n/\log(1/\rho)\) in place of \((\log n)^{1-c}\) for more general \(\rho\). This use of repeated sumsets is specific to near-unit amplitudes: a threshold \(n^{1-\eta}\) does not give a small enough \(\mathfrak d\) to propagate even a few doubling steps.

Apply [Raghavan, arXiv:2512.11217v2, Theorem 1.4 and Definition 2.6](https://arxiv.org/pdf/2512.11217v2#page=2) to the genuine cyclic subgroup of the phase grid and this \(S'\). The displayed theorem in v2 gives \(f(K)=O(\log(3K)\log\log(3K))\) (stronger than the fixed-\(\epsilon\) formula of the abstract). The cover uses \(\exp(O(f(K)))\) translates of one convex coset progression of size at most \(|S'|\exp(O(f(K)))\) and dimension \(O(f(K))\). This is a preprint result; all use here is conditional only on that cited theorem's validity, not on a conjectural polynomial Freiman–Ruzsa theorem over the integers. Put \(r=O(f(K))\) and \(E=\exp(O(f(K)))=n^{o(1)}\). The subgroup must be trivial because \(N\) is prime and the cardinality of that coset progression is at most \(|S'|E<N\). Take a translate of \(\mathcal C=\phi(K_0\cap\mathbb Z^r)\), \(K_0\) an origin-symmetric convex body, containing at least \(|S'|/E\) actual \(S'\) samples. It has density at least \(E^{-2}\), and its volume bound refers to the *actual image cardinality* (no claim of injectivity on \(K_0\) yet). These samples all lie in the same bounded deficit of the original \(F\); thickening by disjoint grid cells changes \(\mathfrak d\) by \(O_P(M^3/N)\).

This does not replace the original near-unit \(\Omega_\rho\) by a different polynomial or signed operator. The enlarged level can contain new phase points. If one wants an actual subset of the starting sample \(S\), instead note that \(S'\) contains a translate of \(S\). One cover translate captures at least \(\mu N/E\) of that translated subset, so translating the carrier back captures that many starting sample points; its relative density is not guaranteed \(n^{-o(1)}\), because \(|S'|/|S|\) may be large.

## 2. Properization on the same grid with subpower loss for \(c>1/2\)

Here is an explicit quotient argument; in particular we do not apply a lattice-point theorem to an arbitrary noninjective map without paying its multiplicities. For an origin-symmetric convex body \(K\) in a full lattice \(\Gamma\), and \(t\ge1\), the set \(tK\cap\Gamma\) is covered by at most \((2t+1)^r\) translates of \(K\cap\Gamma\). Take a maximal collection of true lattice centers in \(tK\) with pair distances outside \(K\); the disjoint interiors of their \(K/2\)-translates bound the collection by the ratio of volumes. The same bound applies after any homomorphism to lattice-point images.

For \(C=\phi(K_0\cap\mathbb Z^r)\) as above, \(C\) is neither a singleton nor the whole group for large \(N\); \(\Lambda=\ker\phi\) is a full sublattice of index \(N\). With \(T_i=(10\max(1,r))^i\), put \(W_i=\operatorname{span}_{\mathbb R}(\Lambda\cap T_i K_0)\). For some \(0\le i\le r\), \(W_i=W_{i+1}=W\). Choose independent \(v_b\in\Lambda\cap T_iK_0\) spanning \(W\). For any \(w\in W\cap\mathbb Z^r\), subtract integer multiples of the \(v_b\) by rounding its real coordinates. This represents \(\phi(w)\) by an actual lattice point in \((rT_i/2)K_0\). The dilation bound shows
\[
                 |\phi(W\cap\mathbb Z^r)|
                \le \exp(O(r^2\log(2r)))\,|C| < N               \tag{2}
\]
whenever \(\exp(O(r^2\log(2r)))=n^{o(1)}\). Thus this subgroup is trivial, and \(\phi\) factors through the orthogonal projection \(\pi_W\) onto the complement of \(W\). Because \(W\) is rational for the original lattice, the projected \(\Gamma'=\pi_W\mathbb Z^r\) is a full lattice in that complement. Write \(K'=\pi_W K_0\), and denote the induced homomorphism by \(\phi'\).

A lattice point in \(tK'\) lifts to an original lattice point of \((t+rT_i/2)K_0\): start from any integral lift and any real lift in \(tK_0\), whose difference is in \(W\), and round as above. If two points of \(2K'\cap\Gamma'\) have the same \(\phi'\), their difference has a kernel lattice lift in \((4+rT_i/2)K_0\subset T_{i+1}K_0\), hence in \(W_{i+1}=W\). Their difference in the quotient is zero. Thus \(\phi'\) is injective on \(2K'\cap\Gamma'\), and
\[
                  |K'\cap\Gamma'| \le
                  \exp(O(r^2\log(2r)))\,|C|                     \tag{3}
\]
by lifting and the same dilation bound. The projected convex image contains the entire original \(C\).

[Berg–Henk, Theorem 1.1(ii), equation (1-5)](https://msp.org/cnt/2019/8-4/moscow-v8-n4-p05-p.pdf#page=4) supplies a symmetric GAP \(P_0\subset K'\cap\Gamma'\) with independent steps and \(|P_0|\ge |K'\cap\Gamma'|/(O(r)^{O(r)})\) (use its actual quotient dimension). A maximal collection of disjoint translates \(x+P_0\), \(x\in K'\cap\Gamma'\), has at most \(|2K'\cap\Gamma'|/|P_0|\le O(r)^{O(r)}\) elements, and its translates of \(P_0-P_0\) cover \(K'\cap\Gamma'\). The image of \(P_0-P_0\) itself is proper since it is in \(2K'\) and \(\phi'\) is injective there. Its actual cardinality is at most \(\exp(O(r^2\log(2r)))\,|C|\) by (3) and the dilation bound. Select one covering translate with at least the average number of the real selected \(S'\) points. This proves the proper GAP variant: for \(c>1/2\) all displayed losses are subpower because \(r=O((\log n)^{1-c}\log\log n)\). No such conclusion is claimed from this quotient argument for arbitrary \(c\le1/2\).

## 3. The remaining actual shape question

A proper carrier of sublogarithmic rank, density \(n^{-o(1)}\), and phase volume \(\ge n^{-3+\delta-o(1)}\) is now supplied by the same original near-unit cubic sum. On a sufficiently fine grid, the [balanced receiver](support-growing-rank-cubic-carrier-one-parameter-parseval.md) contradicts this if the supplied proper shape satisfies its successive-minima condition. Neither quotient nor the cited preprint implies that condition, or supplies the nested good-prime structure of the [lower-conductor digit-box receiver](support-lower-conductor-prime-power-cubic-digit-receiver.md). Any further closure must control the actual unbalanced carrier or derive stronger phase-distance growth from the cubic frequency set. Extending from this near-unit branch to \(V=n^{3/4+\eta}\) is still a separate issue.
