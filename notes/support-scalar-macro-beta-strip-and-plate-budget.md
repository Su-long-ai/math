# A line-centered beta strip: exact discrete target, physical-height obstruction, and coherent-plate budget

This extends [energy-weighted thickening](support-scalar-energy-thickening-high-amplitude.md) and [many-grid sparse witnesses](support-scalar-many-grid-high-amplitude-obstruction.md). Status: the formulas and examples below are proved. No arbitrary-set scalar endpoint or high-amplitude localization is claimed.

## 1. Exact actual defect meaning of a short transverse strip

For a genuine cubic sum \(G(\alpha,\beta)=\sum_{x\in A}e(\alpha P(x)+\beta x)\), let \(R_k(d)\) count score-equal pairs of actual \(k\)-tuples whose ordinary root-sum difference is \(d\). For \(0<\tau\le1/4\) and integer \(k\ge1\),
\[
 \int_{-\tau}^{\tau}\int_{\mathbf T}|G(\alpha,\beta)|^{2k}\,d\alpha\,d\beta
 \asymp \tau\sum_{|d|\le 1/\tau}R_k(d).
 \tag{1}
\]
Both constants are absolute. To prove this, for a fixed actual score sum \(s\) write \(b_s(h)\) for the number of \(k\)-tuples of physical root sum \(h\). Then \(R_k(d)=\sum_{s,h}b_s(h)b_s(h+d)\). Partition each \(h\)-line into integer blocks of width \(J=\lfloor1/\tau\rfloor\), with masses \(B_{s,j}\). Same-block pairs lie within \(J\); for \(K\ge1\), pairs within \(KJ\) lie in \(\ll K\) offset block diagonals, each counted by at most \(\sum_{s,j}B_{s,j}^2\) by Cauchy. Hence \(\sum_{|d|\le KJ}R_k(d)\ll K\sum_{|d|\le J}R_k(d)\). The periodized Gaussian majorant of the transverse window has Fourier coefficients \(O(\tau e^{-c(\tau d)^2})\), so using dyadic \(K\) gives the upper in (1) by exact orthogonality. The triangular function \((1-|\beta|/\tau)_+\) has Fourier coefficient \(\tau\,{\rm sinc}^2(\pi\tau d)\gg\tau\) for \(|d|\le J/2\); positivity and the same block argument with width \(\lfloor J/2\rfloor\) give the lower. This works for fixed nonnegative real root weights with \(b_s(h)\) the actual weighted sum. It need not be a lower bound on a single high-amplitude shell.

In particular, for \(A\subset[X,2X]\), \(m=|A|\), \(X\gtrsim m\), the natural candidate aperture \(\tau\asymp m/X\) puts the eighth target \(m^5/X\) at the exact small-imbalance condition
\[
 \sum_{|d|\lesssim X/m}R_4(d)\ \lesssim\ m^4.
 \tag{2}
\]
Missing subpower factors may be inserted on both sides. This is stronger than the 2D exact-zero imbalance bound and is not supplied by the published \(L^{10}\) restriction estimate. Restricting to a true high-amplitude strip could be easier than (2). At the much narrower aperture \(\tau\asymp1/X\), the strip estimate is instead equivalent, up to the dyadic logs in the weighted thickening lemma, to the original scalar endpoint: the upper follows from exact orthogonality and absolute values on the actual scalar collisions, and the reverse follows from weighted thickening and the scalar fourth-moment low cutoff. It must not be treated as an independently known shortcut.

## 2. A genuine obstruction to aperture \(1/n\) if physical heights are mixed

Let \(n=Lm\), \(L=n^{\lambda+o(1)}\), \(0<\lambda<1/9\), and choose \(2/3<\gamma<1-3\lambda\). Take \(L\) distinct primes \(d_i\asymp n^\gamma\); from \(d_i[1,m]\) remove terms divisible by any other \(d_j\). This deletes only \(O(mL/n^\gamma)=o(m)\) roots per block. Put \(X\asymp n^\gamma m\) and \(M\asymp n^2\). Add another \(n\) actual, mutually distinct roots in \([M/2,M]\) which are units at every \(d_i\); the eligible integer density is \(1-o(1)\) by the union bound. Thus the whole support has \(N\asymp n\) and a positive fraction of true roots at macroscopic height.

At each actual \(\alpha=a/d_i^3+\tau_1\), \(|\tau_1|\le c X^{-3}\), use only the central beta window \(|\beta|\le c/X\), contained in \(|\beta|\le1/N\). Every own-block term is nearly 1; the cross-block and macro roots are units modulo \(d_i\) and inject modulo \(d_i^3>M\). Their exact second moment on the \(a\)-grid is \(O(n)\) uniformly in these offsets. As in the many-grid witness, Chebyshev, unit \(a\), and CRT overlap removal leave a genuine \(|G|\asymp m\) shell of eighth mass
\[
 \gg L\,m^4/n^\gamma=n^{4-3\lambda-\gamma+o(1)}\gg n^3.
\]
Compared with the full-beta witness, the retained \(1/X\) central slice contributes a multiplicative \(d_i^{-1}\), which is already included. In the overlap bound each alpha-pair term is \(O(m^{-6}+X^{-3})\) and it is multiplied by \(O(1/X)\); its summed cost is \(o(Lm^{-3}/X)\). The unit alpha centers are on ordinary \(Q\le M\) minor arcs because \(d_i^3=o(M^2)\) and \(M/X^3=o(d_i^{-3})\). Even deleting a subpower number of translated combs of nominal width \(n^{-2}\) cannot remove this shell: the same pairwise gcd overlap proof applies, treating \(q\ge X^3\) by \(\ell/w\ll n^{-2}\), and every smaller \(q\) shares only \(O(1)\) of the distinct primes. The macro additions cannot remove the peaks by cancellation, as the exact \(a\)-grid second moment was on the whole complement.

This is a statement about mixed physical heights, not a counterexample to the same-height annulus with its own \(X,m\) and target \(m^5/X\). A scalar proof may split true dyadic root-height windows by Minkowski with subpower cost.

## 3. Exact summable upper on all ordinary coherent macro plates

Suppose a real collection of disjoint actual root subblocks \(A_i\) lies in one macro annulus \([X,2X]\), total cardinality \(m\). Subblock \(A_i\) is contained in one affine integer progression of pitch \(d_i\ge1\), residue \(r_i\), and physical interval centered at \(x_i\asymp X\) of length \(L_i\ge d_i\), so \(m_i=|A_i|\ll L_i/d_i\). One-point blocks may be treated separately. Let \(a_3\) be the leading coefficient of the fixed integer cubic. Every rational center making both nonlinear coefficients of \(P(r_i+d_i j)\) integral has reduced denominator \(q\) dividing the nonzero integer \(a_3d_i^3\) (the second coefficient can reduce that list). The beta centers which also make the linear phase integral are exactly
\[
 (\alpha_0,\beta_0)=(a/q,-P'(r_i)a/q+b/d_i).
\]
No irrational location or incomplete-weight resonance is included.

At each such center define the natural quadratic macro plate
\[
 |\alpha-\alpha_0|\le c/(X L_i^2),\qquad
 |\beta-\beta_0+P'(x_i)(\alpha-\alpha_0)|\le c/L_i
\]
with a fixed constant \(c>0\). Within the strip \(|\beta|\le\tau\), for any alpha offset the number of beta columns that can meet the strip is \(O(1+d_i\tau)\), since \(d_i/L_i\le1\). Thus the measure of the union of the \(i\)th plates in the strip is
\[
 \ll M^\epsilon\,\frac{d_i^3}{X L_i^3}(1+d_i\tau)
\]
(after summing all \(q\mid a_3d_i^3\) and all its \(a\bmod q\); \(\sum_{q\mid a_3d_i^3}q\ll M^\epsilon d_i^3\)). Each envelope height \(m_i\) yields plate mass at most \(M^\epsilon(m_i^5/X+\tau m_i^4)\): the first inequality uses \(m_i d_i\ll L_i\), the second also uses \(L_i\ll X\). Summing over **any number** of actual disjoint subblocks gives
\[
 \sum_i m_i^8\,|\{\text{\(i\)th plates}\}\cap\{|\beta|\le\tau\}|
 \ll M^\epsilon(m^5/X+\tau m^4).
\]
At \(\tau\asymp m/X\), this is exactly \(M^\epsilon m^5/X\). Thus genuine high-amplitude mass which can be assigned to these finite macro plates with \(|G|\ll m_i\) for its assigned block is paid with no Minkowski loss across the blocks. The **assignment** and the needed exact \(X,m\)-dependent plate disclosure are not obtained from total cardinality. A large point may instead come from interfering blocks, or from arbitrary sparse phase alignment unreflected by these rational centers. This identifies a correct major family and its local cost without asserting a global cover or importing an unproved macro strip bound.


Regression: `node experiments/verify_support_scalar_macro_beta_strip.js`.

