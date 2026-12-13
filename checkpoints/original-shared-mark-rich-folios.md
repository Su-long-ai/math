# True four-positive totals sharing rich old marks: complete rectangles and a better lifting scale

**Proved necessary structure and receiver, not an upper on the scalar cut.** Use the positive convention of [two-tooth §§6–7](original-smooth-two-tooth-nonzero-sidebands.md). The elementary lift count below improves the exponent for arbitrary-source affine tests if one can move the prime. The original balanced prime is also covered. Distinct totals in a rectangle remain different integers. No exchange of variables between the shores, substitution of a signed lag for the four-positive total, or assumption of unique lifting is involved.

## 1. Statement

Write \(n=|A|,\ A\subset[1,M]\cap\mathbb Z,\ M\le n^{C_0}\), and \(f(X)=a_fX^3+b_fX^2+c_fX+e_f\) fixed with \(a_f\ne0\). Set
\[
 F(v)=\sum_{x\in A}e(v f(x)),\qquad
 T=\int |F|^8\ge n^{5+\delta},\quad 0<\delta\le1,\qquad L=n^{o(1)}.
\]
Subpower factors may be enlarged. Fix
\[
 \frac{1-\delta}2<\beta<1+\delta,\qquad
 \sigma=\min(1+\delta-\beta,\delta-1+2\beta)>0.
\]
For almost every prime \(p\in[n^\beta,2n^\beta]\), take **any** real \(d\) with
\[
 U=\int |F(v)|^4|F(v+d)|^4\,dv\ \ge T/L .
\]
The ordered original owners \(P\in A^4\) have total \(H=\sum_j f(P_j)\), mark \(t=f(P_1)+f(P_2)\bmod p\), and phase \(z_P=e(d(f(P_1)+f(P_3)))\). Use
\[
 r_H=\#\{P:H(P)=H\},\quad i=(H,t),\quad m_i=\#i,\qquad
 \lambda_i=r_H/(r_H+p m_i).
\]
For each surviving cell use a subset \(G_i\) of its true owners, only to remove the common geometric exceptions of §3. Put
\[
 S_i=\sum_{\xi\in\mathbb F_p^4}\#\{P\in i:P\bmod p=\xi\}^2,\qquad
 \alpha_i=\lambda_i\left|\sum_{P\in G_i} z_P\right|^2.
\]
**The counts in \(S_i,m_i,r_H,\lambda_i\) are not reduced by any deletion.**

There is a dyad \(R\le r_H<2R\), \(n^{1+\delta}/L\le R\le Ln^2\), and a set of \(N\ge T/(LR^2)\) distinct true totals in this dyad. Each supports at least \(p/L\) marks \(t\) with
\[
 \boxed{\quad
 L^{-1}R/p\le m_i\le LR/p,\qquad
 \alpha_i\ge m_i^2/L,\qquad
 S_i\le L n^{-\sigma}m_i^2 .
 \quad}                                                            \tag{1}
\]
In particular, each such cell has \(\ge n^\sigma/L\) **different good raw residue vectors**, not merely that many physical lifts. The discarded cells and owners need not be small for the unrestricted *unweighted* count at an exceptional prime.

After \(p,d\) one may color the totals by **any** assignment of at most
\[
             D\le n^{1+\delta-\beta-\eta}
\]
colors with fixed \(0<\eta\le 1+\delta-\beta\). For fixed positive integers \(h,k\) and almost every new prime \(q\asymp n^\gamma\), any fixed \(\gamma>0\), there are at least
\[
                  \frac{p^k N^h}{L(pD)^{h-1}}                       \tag{2}
\]
ordered complete rectangles:
* \(h\) different integer totals, all one color and equal modulo \(p\), **pairwise different modulo \(q\)**;
* \(k\) different old marks modulo \(p\), with **all \(hk\) cells** satisfying (1).

The new prime is chosen after the coloring. Taking color \(\lfloor H/p\rfloor\bmod D\), the nonzero integer quotients \((H-H')/(pD)\) between two rows are units modulo \(q\) (omit \(q\mid pD\)). Every entry has its own independent pair of actual owners \(P,Q\in G_i\), with true integer equality within the entry and the original factor \(\lambda_i z_P\overline{z_Q}\). The sum of the products of these factors over the rectangles and their lifts is at least (2) times \((R/p)^{2hk}/L\). For instance \(h=2,k=1\) gives at least \(T^2/(Lp^4D)\). This concerns smaller imposed coarse moduli; it does not assert that every mark is shared at the natural borderline modulus \(U/(\int |F F_d|^2)^2\).

**Conditional dispersion within every column.** Take any ordered pair of different owner slots in that column, whether from the same row or not. One may reveal the rectangle and all owners *outside* these two slots. Test the regular finite field readings in two distinct native orientations against either

1. a nonzero polynomial of total degree \(\le B\), fixed given this information; or
2. in opposite orientations, a list of \(B\) nontrivial affine lines chosen even **after** the first of the two actual integer owners.

For each rectangle, the absolute stock captured, even allowing all other slots to be adversarially informative, is
\[
                  \ll L B n^{-\sigma/2}\prod_{i\text{ in rectangle}}\alpha_i.
                                                                         \tag{3}
\]
The same bound holds for the absolute value of a signed subcount on the hits. In particular the exponent for line-list length or total degree is \(\delta/2\) at \(\beta=1\), but **\(\delta/2+1/6\) at \(\beta=2/3\)**, with any fixed slack. The same-prime gain at the smaller scale is not a gain for a test available only at \(p\asymp n\).

## 2. Keep the last true difference in the lift count

On a sufficiently late positive raw tail the depressed inputs \(x=3a_fP_j+b_f\) have the same nonzero sign and \(g(x)=x^3+\kappa x\), \(\kappa=3(3a_fc_f-b_f^2)\), is a fixed affine transform of the score. A true pair sum has at most \(L\) representations: its transformed sum is nonzero and divisible by the sum of the two inputs, leaving a quadratic; fixing an input in the finite prefix is harmless. The same bound holds for a nonzero true pair difference by factoring the difference. In particular \(T_4=\int |F|^4\le Ln^2\), \(r_H\le Ln^2\).

The raw congruence collision count \(E_p=\#\{x,y\in A:x\equiv y\bmod p\}\) is \(\le L(n+n^2/p)\) for almost every \(p\) by averaging prime divisors of nonzero differences. Similarly
\[
                   \sum_i m_i^2\le L(T/p+n^4)\le LT/p.                 \tag{4}
\]
Indeed mark differences of zero *as integers* cost \(T_4^2\), all others have subpower-many possible divisors in the dyad. For the stronger lift condition one has, without any averaging beyond the raw collision estimate,
\[
                   \sum_i S_i\le L(n^4+E_p^3)
                       \le L(n^4+n^6/p^3)\le L n^{-\sigma}T/p .        \tag{5}
\]
If the four coordinate score differences are all zero this costs \(O_f(n^4)\). Otherwise designate a nonzero difference slot, choose the other three raw congruent pairs in at most \(E_p^3\) ways, then use the **true equality** to specify the nonzero difference in the last slot, costing only \(L\). This is not the fourth power of a raw congruence count.

## 3. Common geometric gates, including at nonbalanced primes

Before any removal Cauchy at \(H\) gives
\[
 \sum_{i:H}\lambda_i\left|\sum_{P\in i}z_P\right|^2
     \ge |\sum_{P:H(P)=H}z_P|^2/(2p),\qquad
       \lambda_i m_i\le r_H/p .
\]
The first lower sums to \(U/(2p)\). Deleting owners in a set \(\mathcal B\) changes the sum by at most \(2p^{-1}\sum_{P\in\mathcal B}r_{H(P)}\), directly by expanding the squares. This lets us pay the following fixed gates of the [opposite](../notes/support-astra63-old-prime-two-reading-fixed-curve.md), [adjacent](../notes/support-astra63-native-adjacent-fixed-curve.md) and [arbitrary-source affine](../notes/support-astra63-arbitrary-source-opposite-affine.md) receivers. We prove the payment again since the prime range is larger here.

* An owner meeting the finite input prefix costs \(O_f(T^{7/8})\) in total weighted incidence, by fixing one slot of an octet and applying Hölder on the circle. A repeat in a given binary block costs at most \(n\int|F|^6\le Ln^2\sqrt T\), by retaining the one repeated sum phase or just its trivial bound.
* For each fixed integer polynomial defining a bad congruence, every nonzero value at the physical owner has height \(n^{O(1)}\) and so only subpower-many dyadic prime divisors. Averaging with the weight \(r_H\) **before** choosing \(d\) pays \(\le LT/p\) for almost every prime. One may clear fixed denominators, use norms for fixed algebraic coefficients, and exclude finitely many characteristics.
* For the corresponding integer zero sets: the raw zero and sum-zero gates as well as \(u^2+3r^2=0\) for binary sum and difference \(u,r\) are impossible on the tail. The difference-zero gate was paid above. A fixed proper polynomial in the two transformed binary levels includes finite exceptional ratios and levels, singularities and the bounded torsion gate of the affine receiver. At each true \(H\) the two levels sum to a fixed affine function of \(H\). Unless that line divides the polynomial, there are only boundedly many pairs of integer levels, hence only \(L\) owners by the binary divisor bound. This costs \(\le Ln^4\) after multiplying by \(r_H\) and summing. The boundedly many exceptional totals cost \(\le Ln^4\) too, by \(r_H\le Ln^2\).
* The nonpure scalar equivalences with equal or opposite levels are already covered. For the pure Fermat equivalences also delete \(x_1^3 x_4^3=x_2^3 x_3^3\) and its swapped version. Over the integers this means proportional raw binary vectors. Up to a common sign write these \((c u,c v),(b u,b v)\) with \(b,c,u,v\) positive and \((u,v)=1\). The absolute depressed total is \((u^3+v^3)(b^3+c^3)\ne0\), so each true total has at most \(L\) such vectors by factoring and using the binary divisor bound twice. Thus these too cost at most \(Ln^4\).

All contributions are power-small relative to \(T\). This gives \(G_i\) and retains a sum \(\sum_i\alpha_i\ge U/(3p)\) for large \(n\).

## 4. Rich entries and rectangles

Delete \(\alpha_i<m_i^2/L_1\) using (4), and \(S_i>L_1 n^{-\sigma}m_i^2\) using (5) and \(\alpha_i\le m_i^2\). For sufficiently large subpower \(L_1\) both losses are \(o(U/p)\). The remaining cells satisfy \(m_i\le L_1 r_H/p\) since \(\lambda_i\ge 1/L_1\). Also delete \(m_i<r_H/(pL_1)\), at cost at most \(T/(pL_1)\) using \(\sum_{i:H}m_i=r_H\). Finally levels with fewer than \(p/L_2\) remaining marks cost \(\le L_1^2 T/(pL_2)\), negligible for larger subpower \(L_2\). Now \(\sum_{H\text{ left}} r_H^2\ge T/L\) by the upper \(r_H^2/p\) for each total. Dyadic selection gives (1), including the lower on \(R\) since \(\sum_H r_H=n^4\). For good residue diversity use \(|G_i|\ge m_i/\sqrt L\) and Cauchy with \(S_i\).

Group the selected \(H\)'s by color and \(H\bmod p\). Let \(N_j\) be the group sizes. Groups with \(N_j<N/(2pD)\) lose at most half the rows; otherwise \(N_j\ge n^\eta/L\). In any such group, select \(k\) distinct marks: by convexity or counting ordered tuples of marks on each row, the average common neighborhood size over such choices is \(\ge N_j/L\). Raising to \(h\) and applying convexity shows there are \(\ge p^k N_j^h/L\) rectangles before excluding repeated or congruent totals. Repeats cost \(O_h(p^k N_j^{h-1})\). For each distinct pair the fraction of dyadic primes \(q\) dividing its difference is \(\le L n^{-\gamma}\). Summing first over all groups and using Markov removes only a negligible proportion of these rectangles for almost all such primes. Convexity over \(\le pD\) groups proves (2). The weight lower follows by factoring over the independently chosen true pages, using (1). Here and throughout, \(h,k\) are fixed; subpower losses are not asserted uniform as they grow.

## 5. Cross-row tests

All owners in one column lie on the **same reduced product surface** because their first levels coincide modulo \(p\) and so do their total levels. We mean the field readings between these reduced points. For distinct rows we do not assert an exact secant inside a common integer level. Equivalently one can subtract the linear interpolation of the two endpoint levels from the cubic along a line before reduction; their difference vanishes modulo \(p\). Within a page the equality is a genuine integer one.

For cells \(i,j\) in a column (possibly the same cell) the weighted assigned-component argument of [§10](../notes/support-astra63-old-prime-two-reading-fixed-curve.md#10-uniform-degree-and-a-sharp-complexity-scale-for-the-list-bound) gives
\[
                        \ll LB(m_i\sqrt{S_j}+m_j\sqrt{S_i})
\]
pairs of good owners in the regular hit set. Indeed for a dyad of \(u\) target residues of weights \([v,2v)\), the source-weight second moment over them is \(\ll B^2(m_i^2+uS_i)\) by distinct-component Bézout and common-component carrier counting. Multiply its square root by \(2v\sqrt{u}\) and use \(v\sqrt{u}\le\sqrt{S_j}\), \(uv\le m_j\). The good-surface geometry has no \(p\asymp n\) requirement; the physical exceptions have already been paid in §3. For lines choose a maximizing line for each reduced source over its lifts before using the three-column carrier bound of the affine receiver, then take a union. This proves the estimate without presupposing that the line is constant across lifts.

Insert (1), multiply by the available counts for all other slots, and use \(m_i^2\le L\alpha_i\) in each entry. This proves (3). Equations with an identically zero test after specializing the revealed data are **not** permitted. No step infers the existence of a capturing line or curve from the mere presence of the rectangles.

**Source and boundary.** The cross-cell idea was suggested in the [two-book working branch](https://github.com/Su-long-ai/math/blob/043785c46af0e6024891a7be95df68811df761ae/notes/support-astra63-exact-two-book-cross-reading-curve-receiver.md). The argument above consistently uses positive totals and a new true-difference lift count, not a within-shore identification with a signed-lag surface. The [finite check](../experiments/original_smooth_two_tooth_sidebands.py) audits the raw bound and rectangle counting on a literal fifth-scale example; it does not certify the asymptotic statement. A falsifiable next target is to force any one nonzero, low-degree specialization in (3) after revealing the other entries. The field equality of levels alone is already built into the surface, not such a test. The unrestricted eighth moment is open.