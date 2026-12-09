# Degree-aware clustering of the original positive chord spectrum

**Unrestricted cubic eighth moment OPEN.** This records refinements of the original chord-graph small-sumset reduction: a stronger local retention bound using an actual degree core and true ball sizes, and an explicit density increment on a smaller genuine alphabet without first assuming extremality. No new additive model, resampled phase, or formal set of cubic values is used.

Let \(A\) be the true alphabet of \(n\) integer roots for a fixed cubic \(f\), and \(F\) its scalar sum. Assume polynomial height in \(n\), so every fixed nonzero directed score difference has at most \(L=n^{o(1)}\) raw lifts; zero has at most \(3n\). Fix an actual even dominant amplitude band \(\Omega\) with \(\mu,V,T_B\asymp\mu V^8\) and \(T(A)=\int|F|^8\), and \(c_d=\mu^{-1}\int_\Omega e(-d\theta)\). Any labels below can be chosen after this band but before prime sampling. Use a symmetric set \(E\) of genuine nonzero labels on which \(c_d>0\), and count any symmetric chosen submask of their actual directed edges
\[
      x\to y,\quad f(x)-f(y)\in E.
\]
Give an edge its true positive weight \(c_{f(x)-f(y)}\), let \(W\) be their total, and let \(\tau_\infty\) be the largest edge weight. Put \(rE_0=r(E\cup\{0\})\) to allow shorter paths. The main case is a fixed positive dyad and a subcollection \(E=D'\cup(-D')\) from it, where \(c_d\asymp\tau_\infty\) and \(W/\tau_\infty\asymp \#\text{edges}\).

## 1. A weighted degree core followed by graph partition

Iteratively delete a vertex of current weighted outgoing degree less than \(W/(4n)\). Because the graph is symmetric and each removed vertex is charged just once, the total **ordered** removed weight is at most \(2n\cdot W/(4n)=W/2\). Every remaining vertex incident to an edge has ordinary degree at least \(W/(4n\tau_\infty)\). Form ordinary graph balls in this pruned graph, and let \(b=\max_x|B_{r+1}(x)|\).

Independently sample \(R\) uniformly from \(1,\dots,r\) and a single uniform random priority ordering of vertices. Assign each vertex to the earliest centre in its true \(R\)-ball. For a true adjacent pair \(x,y\), conditional on \(R\) its common-centre probability is
\[
   \frac{|B_R(x)\cap B_R(y)|}{|B_R(x)\cup B_R(y)|}
      \ \ge\ \frac{|B_{R-1}(x)|}{|B_{R+1}(x)|}.
\]
The geometric mean over \(R\) telescopes to
\[
 \left(\frac{|B_0(x)||B_1(x)|}{|B_r(x)||B_{r+1}(x)|}\right)^{1/r}.
\]
Thus each surviving edge has (amortized over this shared radius) same-cluster probability at least
\[
  \pi_r=\left(\frac{W}{4n\tau_\infty b^2}\right)^{1/r},
  \qquad b^2\ll L\big|2(r+1)E_0\big|.                                \tag{1}
\]
The ball bound follows by taking all ordered pairs within the ball: their exact score difference lies in \(2(r+1)E_0\), and the original nonzero divisor bound controls multiplicity, with \(O(b)\) zero-score pairs. For \(b=O(1)\) enlarge the constant. The finite bound \(b\le n\) can always be used as well. Without peeling one can obtain a similar weighted average in a fixed dyad, from \(\sum_x d(x)^{1+1/r}\), but the peeled version is robust for subsequent genuine edge masks. A deterministic choice of partition therefore retains at least \(\pi_r W/2\) positive spectral weight.

Every cluster \(A_j\) consists of true roots with all their actual scores in one translate \(f(z_j)+rE_0\), because they were assigned the true centre \(z_j\). Paths do not have to lie inside \(A_j\). In particular
\[
    m_*=\max_j|A_j| \ll 1+\sqrt{L\,|2r E_0|}.                           \tag{2}
\]
No new restriction on \(f(A_j)\) as a common integer-valued progression is implied by (2) without independent input on \(E\).

## 2. Original integral and nonhereditary density increment

Let \(\mathcal E_{\rm keep}\) be the retained actual intra-cluster edges, with indicator Fourier polynomial \(C_{\rm keep}\); its coefficients do **not** include the Fourier weights \(c_d\). Its expectation under the very same \(\mathbf1_\Omega/\mu\) is at least \(\pi_r W/2\). Realness and Jensen give \(\mu(\pi_r W/2)^4\le\int |C_{\rm keep}|^4\). Coefficientwise it is dominated by \(\sum_j|F_{A_j}|^2\), so on full Haar the fourth moment is at most
\[
     \left(\sum_j T(A_j)^{1/4}\right)^4 .
\]
The use of full Haar here is essential: if a block also contains unselected labels with negative \(c_d\), one cannot transfer this majorization to the \(\Omega\)-restricted moment of the block.

It follows for every \(\gamma\ge0\), **without extremality**, that some genuine cluster obeys
\[
 \frac{T(A_j)}{|A_j|^{5+\gamma}}
 \ \gg\ \frac{T_B}{n^{5+\gamma}}
          \left(\frac{\pi_r W}{V^2}\right)^4
          \left(\frac n{m_*}\right)^{1+\gamma}.                         \tag{3}
\]
Indeed, bound \(\sum_j T(A_j)^{1/4}\) by the maximal ratio to the quarter power times \(n\,m_*^{(1+\gamma)/4}\), and rearrange. This is a genuine smaller alphabet and a specified true integer carrier for its scores. Its new integral is global; a new dominant band for that alphabet would be a later step, not the old \(\Omega\).

On a hereditary ratio-extremal \(A\), the left of (3) is at most \(T(A)/n^{5+\gamma}\). Thus (1)–(2) force, on a dominant band,
\[
        |2r E_0| \gg \frac{n^2}{L}
                          \left(\frac{\pi_r W}{V^2}\right)^{8/(1+\gamma)}
\]
when the resulting lower bound exceeds a fixed constant. This also works for a true positive label mask that is not in one dyad, using its effective degree from \(W/\tau_\infty\). When obtaining the hereditary alphabet by maximizing \(T(B)/|B|^{5+\gamma}\) in an initial counterexample of size \(n_0\) and excess \(\delta>\gamma\), the selected size is still at least a fixed power of \(n_0\): the ratio is at least \(n_0^{\delta-\gamma}\) and at most \(|B|^{3-\gamma}\) by the trivial eighth bound (one may take \(0\le\gamma<\delta\le1\)). Polynomial height therefore survives. The dominant band must be chosen **after** this selection.

## 3. Quantitative consequence for a small dyadic vocabulary

As a concrete use, let a symmetric positive dyad \(D\) carry \(V^2/L\) of the actual true linear correlation, and suppose \(|D|\le n^{2-\rho}\). If \(E_+(D)\ge |D|^3/K\), [Reiher–Schoen, Theorem 1.2](https://arxiv.org/pdf/2308.10245) supplies \(D'\) of size \(\gg |D|K^{-1/2}\) with \(|D'-D'|\ll K^4 |D'|\). Symmetrize \(E=D'\cup(-D')\), so \(W/V^2\gg K^{-1/2}/L\) and \(W/\tau_\infty\gg |D'|\). For \(K_0\asymp K^4\) Plünnecke controls each signed iterate, with a union over the number of plus and minus slots:
\[
      |sE_0|\ll (s+1)^2 K_0^s |D'|
\]
for fixed \(s\) (the zero-only case is trivial). In (1) the \(|D'|\) from the true degree cancels the one from ball size. Up to subpower factors this gives
\[
     \pi_r \gg n^{-1/r} K^{-8-8/r}
\]
rather than the generic \(n^{-2/r}\) retention, with the displayed explicit growth factor. Meanwhile (2) gives \(|2r E_0|\ll_r K^{8r}|D|\). Writing \(K=n^\epsilon\), the two bounds contradict whenever, with fixed slack,
\[
        \rho > \frac{8}{r(1+\gamma)}
                 +\epsilon\left(8r+\frac{68+64/r}{1+\gamma}\right).
\]
The improved constant is useful at small \(\rho\), but still of order \(\epsilon\lesssim\rho^2\) after optimizing \(r\); it does not exclude a dyad whose vocabulary is already essentially quadratic, nor one of moderate energy lacking a substantial slowly growing subcollection.
