# True high-shell score carries: local occupancy and original close-pair prices

**Independent support, not an unrestricted scalar upper.** Fix an integral cubic \(f(x)=a x^3+b x^2+c x+d\), \(a\ne0\). Let \(B\) be a genuine raw subset of \(N+[0,H]\), \(m=|B|\), with \(H\ge1\), \(|N|\) larger than a fixed \(f\)-dependent constant, and \(|N|,H\) of polynomial height. Write \(L\) for an arbitrarily small power of that height. No randomness, progression of raw roots inside the window, or fixed score-box rank is assumed.

## 1. Compact-score occupancy by genuine six-moment sums

Write \(B=N+B_0\). For a true ordered six-sum let \((u,v,w)=(\sum t,\sum t^2,\sum t^3)\) with \(t\in B_0\) and \(S=\sum f(N+t)\). Put \(\ell=\sum f(t)\). The exact identity is
\[
 S-\ell
   =N\{3a v+(3aN+2b)u+6(aN^2+bN+c)\}.
\]
Thus \(\ell\equiv S\bmod |N|\), and \(\ell\) ranges over an interval of length \(O_f(H^3+1)\). There are only \(O_f(1+H^3/|N|)\) choices per fixed score \(S\). At fixed \(S,\ell\), the identity determines \((3aN+2b)u+3a v\); since \(v\in[0,6H^2]\) and \(|3aN+2b|\asymp_f |N|\), this leaves \(O_f(1+H^2/|N|)\) actual integer \(u\)'s. Next \(v\) is fixed and \(\ell=a w+b v+c u+6d\) fixes \(w\). So the number of distinct true moment labels with one exact score is at most
\[
                    K\ll_f (1+H^3/|N|)(1+H^2/|N|).
\]
The weighted cubic [Bourgain–Demeter–Guth critical moment estimate](https://arxiv.org/pdf/1512.01565), followed by Cauchy on the \(m^6\) genuine six-sums, gives at least \(m^6/L\) distinct full labels. In particular, if \(B\subset C\) for one same original score-compact raw alphabet with \(|6f(C)|\le LW\), then
\[
                 m\ll L\{W(1+H^3/|N|)(1+H^2/|N|)\}^{1/6}.
\]
At \(N\asymp n^2,\ H\asymp n,\ W=n^{3-\delta+o(1)}\), it gives \(m\le n^{2/3-\delta/6+o(1)}\). This does not supply \(C\). The genuine sixfold score-sumset bound (not a statement only about one original Fourier moment, or about a synthetic box of the same volume) is the hypothesis.

Comparison with [Kerr–Mohammadi arXiv:1803.10373v1](https://arxiv.org/pdf/1803.10373): its Lemmas 8–9 and proof of Theorem 3, between (10) and (19), likewise create genuine moment labels by sparse weighted Vinogradov and Cauchy. Their problem is \(y\equiv f(x)\bmod q\) where each physical \(y\) lies in a short interval. It introduces an additional \(y\)-coordinate in the lattice, not our prescribed scalar six-sum support. The two-stage carry here uses fixed integral \(f\), actual high translate \(N\), and exact equality; the published modular interval theorem does not give the displayed estimate at these inputs. The existing [actual moment-plane checkpoint](../checkpoints/original-cubic-eighth-actual-moment-plane-lattice.md) concerns *signed zero-score defects* and their weighted eighth pooling, not the cardinality of positive sixfold score sums. Those methods are useful for the signed estimates below and, if desired, for additional actual lattice index in a thick score fiber. They do not remove the rank-one carry budget by bare area in a thin fiber.

## 2. Unrestricted amplitudes on the same original high shell

Now let \(A\) be any true original alphabet of size \(n\), with total \(T=T_8(A)\). Use the original \(\alpha\)-circle throughout. For one raw \(B\subset A\) as above with \(H\ll |N|\), set \(G_B\) to its original cubic sum. Write \(D_j\) for the signed raw-coordinate moment differences in this window. The original score equation is
\[
   f'(N)D_1+(3aN+b)D_2+aD_3=0.
\]
Since \(|f'(N)|\asymp_f |N|^2\), the number of possible \(D_1\)'s in the signed eighth ledger is \(m_0\ll_f 1+H^2/|N|\). For homogeneous \(D_1=0\) in the **twelve**-slot planar joint moment, \(D_3\) has step \(|3aN+b|/\gcd(a,3aN+b)\asymp_f |N|\), and \(D_2\) is fixed by it. Hence \(k_0\ll_f 1+H^3/|N|\) true full-moment names suffice for that homogeneous twelve-slot line. By the anisotropic line argument (3) in the old checkpoint, now at the actual high translate and stride one,
\[
 \Xi_f(N,H)=(1+H^2/|N|)(1+H^3/|N|)^{1/3}, \qquad
                   T_8(B)\ll L\, m^4\Xi_f(N,H).
\]
Briefly the homogeneous joint eighth moment is at most the \(2/3\) power of the coefficient-uniform planar sixth \(Lm^3\) times the \(1/3\) power of the full twelve upper \(L m^6 k_0\); after nonzero Fourier extraction no single eighth reading is larger than the homogeneous moment. Sum the actual \(m_0\) levels. This uses neither \(|6f(C)|\) nor a selected high-angle band.

In one signed high shell \(|x|\asymp N_*\gg1\), cover any same-shell pair of raw roots with \(|x-y|\le H\ll N_*\) by at least one of two staggered disjoint tilings of width \(O(H)\). The other six true slots still range over the original \(A\). In each tiling write \(B_j\) for the actual tile subsets and \(J(\alpha)=\sum_j|G_{B_j}(\alpha)|^2\). By the local upper and Minkowski,
\[
  \|J\|_4\le\sum_j T_8(B_j)^{1/4}
        \ll L n\,\Xi_f(N_*,H)^{1/4}.
\]
For either sign choice on the two marked slots, exact Fourier extraction and absolute values pay at most \(\int J|F_A|^6\le \|J\|_4T^{3/4}\). No change of sample, weight or prime is involved. In particular at \(T=n^{5+\delta+o(1)}\), \(N_*\asymp n^2,\ H\ge n\), the marked count is power-small compared with \(T\) as long as \(H<n^{11/9+\delta/3-\epsilon}\) for fixed \(\epsilon>0\). The underlying inequality is \(\Xi_f(N_*,H)=O(H^3/N_*^{4/3})\) there. This improves the earlier uniform raw close-pair threshold \(H<n^{1+\delta-\epsilon}\) for \(\delta<1/3\), in the stated high shell. Low shells and arbitrary marked predicates do not obtain this particular improvement. Multiple pair markings can be treated with the same positive norm and Hölder when the physical pairs are disjoint.

For a full input contained in \(k\) disjoint actual width-\(H\) high-shell windows on one monotone branch, let \(I_i\) enclose the original integer scores in each window. At each exact score \(S\) at most
\[
 R=\max_S\#\{(i_1,i_2,i_3,i_4):S\in I_{i_1}+I_{i_2}+I_{i_3}+I_{i_4}\}
\]
of the products \(G_{B_{i_1}}\cdots G_{B_{i_4}}\) can contribute a Fourier coefficient. Cauchy at this **original integer score** and then Parseval give
\[
 T_8\Big(\bigcup_i B_i\Big)\le R\int\Big(\sum_i|G_{B_i}|^2\Big)^4
       \ll L R n^4\Xi_f(N_*,H).
\]
This bounds all mixed octets, not a sum of within-tile moments. For fixed-width disjoint raw windows in one high shell the enclosing score widths and separations of left endpoints are comparable to \(N_*^2H\), so the fourth interval has \(O_f(1)\) possibilities after the first three are specified; \(R\ll_f k^3\). In particular \(H\asymp n\), \(N_*\asymp n^2\) gives the full deterministic \(Ln^5\) for \(k\ll n^{2/9}\), or whenever the intrinsic \(R\ll n^{2/3}\). Near-unit compactness does not automatically supply this window count or overlap constraint.

## 3. The carry factor can genuinely be large

Take a complete interval of \(H\) actual roots in \(N+[1,H]\) with \(N\asymp H^2\). Critical Vinogradov again gives at least \(H^{6-o(1)}\) true six-moment labels. Their six-score sumset lies in an interval of \(O_f(H^5)\) integer scores by the actual derivative. Thus some score has at least \(H^{1-o(1)}\) true distinct moment labels, matching the order \(K\asymp H\). Also its scalar twelfth moment is at least \(c_f H^7\) by Cauchy. A uniform power saving in this fiber count cannot be inferred purely from the shifted cubic coefficients. This example is not a near-full hypothetical excess with \(W\asymp n^3\); to improve that branch one must use an additional genuine compact-stock constraint.

A proper explicit eight-root carry is available. For \(h\ge2\), \(N=2h^2-2\), use plus offsets
\[
        4h+3,\ 2h+3,\ 2h+1,\ 1
\]
and minus offsets
\[
        4h+2,\ 2h+4,\ 2h+2,\ 0 .
\]
They are all distinct, with \((D_1,D_2,D_3)=(0,-4,12N)\), and hence can be used at this actual high translate for any \(x^3+\kappa x+\lambda\) (including nonpure cubics of this form). They come from two same-center pairs: one center \(3h+3\) with half gaps \(h,h-1\), and one center \(h+1\) with half gaps \(h,h+1\). This verifies nonzero quadratic carries at critical width even after requiring all actual roots distinct.

**Independent finite regression.** The [GitHub source](../experiments/support-original-high-shell-moment-carry.mjs), [Actions PASS](https://github.com/Su-long-ai/math/actions/runs/48809315044/job/150068124235), evaluates exact positive six-sum and four-sum moment supports for both signed high windows and nonpure cubics, including a depleted actual raw grid. It checks the real critical-size proper carries separately and the exact coefficient-overlap Cauchy on clustered and wider genuine score windows. The signed nonpure window had 25,451 six-moment labels on 25,335 scalar scores with genuine linear carry 1; the proper examples include (N=1,999,998). The coarse score interval overlap fell from 155 to 24 in the wide versus clustered tiling (the exact polynomial product overlap counts were 30 and 24). This is independent bookkeeping, not a replacement for the critical estimates or a proof of unrestricted occupancy.
