# A dispersed graph section can have all the high teeth and sidebands, but no nonzero coarse physical correlation

**Abstract obstruction, not a cubic-score counterexample.** The level-bank supply, even an all-stride short-band veto and a uniform strong physical convolution gap on the same level, are compatible with the large genuine two-tooth spectral sideband lower and with *zero* noncentral coarse angular autocorrelation. Thus one cannot derive the missing nonzero signed physical capture from those properties as abstract inequalities. A further fact relating the common waves to actual cubic representations is necessary. This does not claim that a true cubic root sum realizes the construction.

## A common displaced level and its graph section

Take \(C\ge P\to\infty\) at polynomial scales, \(D=PC\), and \(w=1/4\). For \(b\bmod P\), choose \(j_b\) independently and uniformly modulo \(C\), and form
\[
 B=\{b+Pj_b:b\bmod P\}\subset\mathbb Z/D,\qquad
 I=[0,w/D),\qquad E=\bigcup_{a\in B}(a/D+I)\subset\mathbb T .
\]
There is exactly one tooth per lower residue. For every chosen center \(\theta\in I\) this gives \(P\) actual high teeth of \(1_E\) with distinct lower labels. Moreover \(E\) is an exact section of its image under the quotient by shifts \(1/C\): if \(\ell\not\equiv0\bmod C\),
\[
                   E\cap(E+\ell/C)=\varnothing .
\]
Take \(d=1/(3D)\) and the synthetic wave \(F_0=1_{E\cup(E+d)}\). Since shifts \(d\) and \(2d\) have circular distance \(1/(3D)\) from the fine \(D\)-grid and the intervals have width \(1/(4D)\), there are no other intersections in the shifted product:
\[
 G_0=|F_0(v)|^2|F_0(v+d)|^2=1_E,\quad
 H_0(d)=|E|=1/(4C),\quad T_0=\int |F_0|^8=2|E|.
\]
Thus the same bank is truly bright at the common displacement in both slots. With \(m=\int G_0\), \(U=\int G_0^2\), one has \(U/m^2=4C\). The [positive two-tooth spectral identity](../checkpoints/original-smooth-two-tooth-nonzero-sidebands.md) yields
\[
 \sum_{H\ne H',\ C\mid H-H'}|\widehat G_0(H)|^2|\widehat G_0(H')|^2
                         \ge U^2/C-m^2U=3m^2U .
\]
This is not variance of a hard tooth selector. Nevertheless \(I_{G_0}(\ell/C)=0\) for every nonzero coarse tooth. At the scale of this lower, the one central physical tooth contributes \(U^2/C\) on its own; the spectral lower measures aliasing, not a noncentral angular overlap.

## Uniform dispersion and strong wave gap on the same level

With positive probability the same random section has both of these finite properties, writing \(L_D=O(\log(3D))\):
* Every length-\(K\) ordinary arithmetic band modulo \(D\), of arbitrary stride and center, contains at most \(O(K/C+L_D)\) points of \(B\). For each fixed band the independent events across lower classes have expected sum at most \(K/C\). Chernoff with sufficient logarithmic slack and a union bound over at most \(D^3\) bands and length choices proves this simultaneously (count distinct positions if there are repetitions).
* Every nonzero shift \(s\bmod D\) has \(r_B(s)=|B\cap(B+s)|\le L_D\). For \(s=0\bmod P\) but \(s\ne0\bmod D\) it has no pairs. Otherwise its lower-class ordered edges are a degree-at-most-two cycle graph of potential matches. Any \(R\) distinct matches contain \(R/4\) vertex-disjoint matches, including when the class cycle length is two. The latter events depend on disjoint independent \(j_b\)'s and each has probability \(1/C\); for each shift the probability of such a matching of size \(h\) is at most \(\binom P h C^{-h}\). Union over \(D\) shifts proves the bound with an adjusted logarithmic constant.

The second property gives a uniform strong version of the [physical Fourier gap](../checkpoints/original-level-physical-fourier-gap.md), for **any complex wave \(G'\) supported on \(E\)**, not just \(G_0\). For a probability \(\mu\) on an arbitrary translate of the fine grid, assume \(D\sum_a\mu_a^2\le L C_*\), \(C_*=4C\). On each real coset represented in \(I\), \(G'\) gives a vector \(f\) supported on \(B\). With arithmetic convolution in raw counting measure,
\[
 \sum_{s\ne 0}|f*\widetilde f(s)|^2
     \le L_D\!\sum_{b,b'} |f(b)|^2|f(b')|^2=L_D\|f\|_2^4 .
\]
At zero \(f*\widetilde f=\|f\|_2^2\). Also
\(\|\mu*\widetilde\mu\|_2\le\|\mu\|_2\) by Young. Thus Cauchy off zero and integration in the real coset give
\[
                 \frac{\|\mu*G'\|_2^2}{\|G'\|_2^2}
                        \ll L/P+\sqrt{L L_D/P}.
\]
For a continuous probability density \(\|\mu\|_2^2\le LC_*\), use the same argument with continuous shifts. Outside the central band \(\|\eta\|\le w/D\), \(|E\cap(E+\eta)|\le (w/D)L_D\); only one lattice shift can contribute at any given \(\eta\). The pointwise overlap Cauchy estimate and Fubini give \(\|G'*\widetilde G'\|_{2,\mathrm{outside}}\le \sqrt{wL_D/D}\|G'\|_2^2\). On the central band bound \(\mu*\widetilde\mu\) by \(\|\mu\|_2^2\) and the overlap by \(\|G'\|_2^2\). This gives the same estimate. In particular the example has a power gap, much stronger than merely ruling out near-perfect invariance.

## Positive finite-bandwidth regularization

The example can also use \(G=G_0*K_R\) with a normalized nonnegative Fejér kernel of polynomial height \(R\gg D^3\) (in particular \(PC\) may be chosen at polynomial scales). It preserves \(m\) and changes \(U\) by \(o(U)\): translations of the interval union have \(L^1\) difference at most \(2P\|\eta\|\), and the Fejér mean displacement is \(O(\log R/R)\). The true nonzero coarse teeth are farther than \((1-w)/D\) from the support of \(I_{G_0}\). Since \(I_G=I_{G_0}*(K_R*\widetilde K_R)\), the Fejér tail gives \(I_G(\ell/C)=O(UD/R)=o(U)\) there, even with their total squared mass negligible. The genuine spectral lower with \(C_*= (4+o(1))C\) persists. Interior high teeth stay high after smoothing; outside \(E\) the smoothed value is at most \(1/2+o(1)\) by symmetry of the kernel and separation of adjacent intervals, so a fixed high support threshold still lies inside \(E\). The wave-gap conclusion applies on that same high support.

For the literal sampling identity requiring a fine modulus greater than the bandwidth, use a further integer multiple \(D'\) greater than \(4R\) of \(C\); that identity applies to the same smoothed positive wave and the same coarse sideband \(C\). The dense section and uniform physical gap above refer to the original \(D=PC\) bank, not a claim that its one-part-per-bin pattern persists unchanged on every refined grid. Refining does not alter the real physical near-zero correlations at nonzero coarse displacements. The construction therefore separates the robust real bank properties from the additional cubic-specific step, without asserting every exact finite-grid identity on one deliberately undersampled grid.

### A single refined physical grid meeting the no-alias deadline

In fact the previous paragraph can be strengthened. Take one polynomial integer refinement \(D'=QD\) with \(D'>4R\), retaining the same coarse \(C\), so \(P'=QP\). All intervals of \(E\) now contain \(\asymp Q\) teeth at the same fine center, and their **refined** lower labels are distinct (original interval positions for distinct \(b\) lie in disjoint subranges of length \(Q\), modulo \(P'\)). On any arithmetic band of \(K\) positions modulo \(D'\), the random occupation is a sum of \(P\) independent contributions, one from each original choice \(j_b\), each bounded \(O(Q)\); the expectation is \(\le K/C\) by the same per-position \(1/C\) selection probability on the allowable subranges. Bounded-variable Chernoff after division by \(Q\) and a polynomial union bound give \(O(K/C+Q\log D')\), simultaneously for all bands. At \(K=P'\) this is a power-small fraction since \(C,P\) are polynomially large. The Fejér-trimmed high subset stays inside \(E\) and retains a fixed fraction of these bright refined teeth at one common center, by removing a fixed interior margin in each original interval.

The uniform auxiliary-grid gap remains valid on the refined grid. For each real fine coset of \(E\), shifts within \(w/D\) of zero number \(O(Q)\), and their total \(\mu*\widetilde\mu\)-weight is at most \(O(Q)\|\mu\|_2^2\). At every other shift, at most one nonzero original lattice shift contributes, so the number of matched refined points is \(O(Q L_D)\). The same weighted Cauchy bound as above therefore gives
\[
                 \frac{\|\mu*G'\|_2^2}{\|G'\|_2^2}
                   \ll L/P+\sqrt{L L_D/P}
                  \qquad(D'\|\mu\|_2^2\le LC_*)
\]
on this **same** refined grid. Hence positive polynomial bandwidth \(R\), no-alias exact two-tooth identity \(D'>4R\), a power-dispersed dense lower section on that \(D'\)-grid, and the uniform wave gap are all compatible with the vanishing limiting nonzero coarse physical overlaps. This is still an abstract wave, not a claimed cubic-score example.
