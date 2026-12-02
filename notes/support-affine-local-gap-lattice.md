# A genuine affine two-digit gap lattice on every marked edge

**Conditional arithmetic inverse only.** Suppose a genuine scalar excess \(T_P(A)\ge n^{5+\delta}\) for a fixed integral cubic and \(M\asymp n^2\), \(0<\delta<1\) fixed. On the same frozen configurations as [the common-prime clique](support-common-prime-and-depth-three-endpoint-matches.md) one can arrange
\[
p\asymp n^{1+\delta/2},\quad q\asymp n^{.04\delta},\quad Q=q^2,\quad k=\lfloor n^{.005\delta}\rfloor .
\]
All chosen shift differences \(t\ne0\) are divisible by \(pQ^3\). On *each* of the clique's edges, one individual family of \(n^{1+.18\delta-o(1)}\) genuine four-root alternatives has fixed raw residue classes \(a,b\bmod Q\), one exact common minimum \(q\)-depth \(s\), and one affine lattice class for its **actual signed gaps** of index \(q^{2s}Q^3\ge Q^5\). There is a further affine equation on the actual root-sum digits, with at least one unit coefficient. This includes the asymmetric boundary \(s=v_q(t)\); division by a nonunit is **not** assumed. A translated-window estimate gives a linear upper in the small-window sector, while an exact local-solubility result explains why more digits alone cannot exclude the other gap lattice points. This is not an \(M\)-scale first prime or the unrestricted theorem.

### 1. Buy the actual family at the larger common prime

Start with the actual energy-sealed \(B'\) and original \(R\)-dyadic \(Y\) from [the three-way inverse](support-original-three-way-clique.md). With \(m=|B'|\le n^2\), \(E_Y=\sum_Yr(y)^2\ge n^{5+\delta-o(1)}\), one has \(R\ge n^{1+\delta-o(1)}\) from \(\sum_Yr(y)\le m^2\); in fact \(\sum_Yr(y)\le E_Y/R\). Choose independent primes from dyadic intervals at the displayed scales, excluding fixed coefficient primes. Keep both \(P'\) and \(P''/2\) units at \(q\) for the actual roots on an injective positive tail. Their integer values are nonzero beyond a fixed threshold, and a polynomial-height nonzero integer has \(O_\delta(1)\) prime divisors in the band. Thus in the average original genuine eight-root energy these exclusions lose \(o(E_Y)\). Use the previous \(p\)-root, value and derivative collision exclusions, and cap each retained physical root residue occupancy by \(n^\eta,\ \eta=.01\delta\), as before.

Also trim *binary score* residues at \(p\): for any one exact nonrepeated \(b\in B'\),
\[
 \sum_{p\asymp n^\theta}\#\{b'\ne b:p\mid b-b'\}=O_\delta(m),\qquad\theta=1+.5\delta .
\]
So a fixed \(b\)'s residue has more than \(n^{2-\theta+\eta}\) scores for only an \(n^{-\eta+o(1)}\) fraction of \(p\)'s. Dropping these tips in the original genuine eight-root average leaves \(\gg E_Y\) at all but \(o(1)\) of the \(p,q\) pairs. Afterwards \(m_b\), the number of permissible tips in a given \(p\)-score residue, is bounded by that cutoff.

For an actual representation \(y=x+v\) by binary scores, color by \(x\bmod pQ^3\) and by the two ordered physical roots of each of its tips modulo \(Q\). At fixed \(y\) this costs at most \(9pQ^5\) colors: the scalar residue determines both tip scores modulo \(Q\); specify one root modulo \(Q\) per tip and allow at most three Hensel lifts for the other, using the unit derivative. The separate moduli in the cost are \(p,\ q^6,\ q^2,\ q^2\), not four independent \(q^6\) endpoint labels. The coupon at \(p\) is a **score** coupon, not a \(p\)-divisible physical gap.

On a logarithmic population dyadic of cells, the second mass \(W\) and population scale \(L\) satisfy
\[
 W\ge n^{4+.10\delta-o(1)},\qquad L\ge n^{.10\delta-o(1)} .
\]
Indeed Cauchy gives \(E_Y/O(pQ^5)\); for \(L\) use \(\sum l\le E_Y/R\), not just \(m^2\). The color sizes are symmetric on swapping the two tips. Nonzero previously bad pairs (unfrozen, sparse ordinary spread, low unmarked difference pools, or failed original half-pool pinning, as in the cited inverse) contribute at most \(n^{5+\delta/2+o(1)}\) before the moduli. On \(pq\mid t\) their mean is at most \(n^{4-.04\delta+o(1)}\) by divisor averaging over the two underlying primes. No extra \(q^6\) prime-averaging credit is claimed. Zero differences contribute at most \(n^4\). The \(p\)-root/score/derivative collision fraction within the chosen dyadic costs \(O(n^{2\eta}/L)\) by the cold cubic fibres.

Purchase the genuine marked pair pools *after* imposing the marks, in both shift and companion orientations. The cost for pairs with fewer than \(n^{1+.5\delta}\) clean marked centers is
\[
 n^{1+.5\delta}\sum_b m_b^2\le n^{4+.01\delta};
\]
for triples with fewer than \(n^{.5\delta}\) simultaneous clean centers the cost is at most
\(n^{.5\delta}\sum_bm_b^3\le n^{4-.48\delta}\), against the third moment \(\gg LW\). Here \(m_b\) counts binary scores in one \(p\)-residue, not the number of positive four-root representations at \(y\). Pair deletions cost \(O(L)\) apiece in that moment. The most restrictive errors still leave a fixed power margin even after the \(O(k^3)\) union bound. Thus the previous genuine-pair/triple selection, global root disjointness on allocated alternatives, and separate-bank physical secant thinning apply. In particular each edge has at least \(n^{1+.5\delta}\) **actual** marked four-root alternatives at its exact \(t\); triple common centers only get their displayed smaller power. Each comparison is on the original frozen eight roots, all distinct with distinct values and unit derivatives at \(p\). All alternatives have both corresponding physical gaps divisible by \(Q\), and the two exact pair scores differ by a multiple of \(q^6=Q^3\).

### 2. Exact minimum depth and affine second digit, including the boundary

In a fixed marked edge pool, freeze the two ordered classes \(a,b\bmod Q\) of the varying alternative's matched endpoint pairs. This costs \(Q^2=n^{.16\delta+o(1)}\). Choose integer representatives and write the physical endpoints as
\[
 a+Qx,\ a+Qz;\qquad b+Qy,\ b+Qw .
\]
Order the alternatives so that the two signed cubic differences add to \(t\) (or use \(-t\) throughout). All gaps are nonzero. Let \(s=\min(v_q(Q(x-z)),v_q(Q(y-w)))\ge2\). Necessarily \(s\le v_q(t)=O_\delta(1)\) since \(t\ne0\) and has polynomial height. Select one \(s\) at constant cost. Put
\[
 H=q^s,\quad j=Q(x-z)/H,\quad k'=Q(y-w)/H,\quad T=t/H .
\]
At least one of \(j,k'\) is a \(q\)-unit. Set \(A_1=P'(a),B_1=P'(b),A_2=P''(a)/2,B_2=P''(b)/2\). All four are units at \(q\). Taylor expansion divided by \(H\) gives
\[
 A_1j+B_1k'+Q\{A_2j(x+z)+B_2k'(y+w)\}\equiv T\pmod {Q^2}.
\]
Choose fixed representatives \(\alpha,\beta\bmod Q\) satisfying \(A_1+B_1\alpha\equiv0,\ B_1\beta\equiv T\bmod Q\); \(\alpha\) is a unit. Write \(k'=\alpha j+\beta+Qm\). Fix \(j\equiv j_0,\ m\equiv m_0\bmod Q\) at cost \(Q^2\); the actual remaining pool still has \(n^{1+.18\delta-o(1)}\) alternatives. Its signed physical gap pair is in the translated lattice
\[
 (h_1,h_2)=H(j,k'),\qquad
 j\equiv j_0\bmod Q,\quad k'-\alpha j-\beta\equiv Qm_0\bmod Q^2
\]
with basis \((HQ,H\alpha Q),(0,HQ^2)\) and index \(H^2 Q^3\). Moreover
\[
 B_1m_0+\frac{A_1+B_1\alpha}{Q}j_0+\frac{B_1\beta-T}{Q}
   +A_2 j_0(x+z)+B_2(\alpha j_0+\beta)(y+w)\equiv0\pmod Q.
\tag{1}
\]
At least one of the last two coefficients is a unit, even when \(s=v_q(t)\) and one normalized gap is a nonunit. This is a genuine, nonvacuous affine congruence in two actual ordinary root-sum digits. The root classes, min-depth, lattice translate and right-hand side are fixed **per edge**, not asserted uniform across edges. The surplus still pays a bounded number of global forbidden roots (one prescribed root costs \(nM^{o(1)}\) on a fixed nonzero four-root level).

### 3. Gap-window sector actually paid

For arbitrary translated windows of widths \(L_1,L_2\) for the signed physical gaps, the lattice gives at most a constant times
\[
 \min_{(i,j)=(1,2),(2,1)}
       (1+L_i/(HQ))(1+L_j/(HQ^2))
\tag{2}
\]
gap vectors. The reverse bound uses \(\alpha\) invertible modulo \(Q^2\). On the nonzero norm sector each vector has only \(M^{o(1)}\) actual lifts. To check this uniformly, let \(P(X)=a_3X^3+a_2X^2+a_1X+a_0\), use \(U=3a_3X+a_2,\ F(U)=U^3+KU,\ K=9a_3a_1-3a_2^2\), and \(\tau=27a_3^2t\). Let \(G_i=3a_3h_i\) and \(S_i\) the corresponding sums of depressed endpoints. The exact equation is
\[
 3(G_1S_1^2+G_2S_2^2)
      =4\tau-G_1^3-G_2^3-4K(G_1+G_2).
\]
If the resulting binary norm is nonzero, multiply by \(G_1\), remove the square part of \(G_1G_2\), and count integral quadratic-field elements with a fixed nonzero norm of polynomial height. Their principal ideals divide the ideal generated by that integer, giving at most \(M^{o(1)}\) ideals, uniformly in the quadratic field (at most two primes over each rational prime). Both conjugates have polynomial height; one ideal has \(O(\log M)\) admissible generators up to the bounded torsion, since a nontrivial positive-size real quadratic unit has absolute value at least the golden ratio when \(>1\). The split case factors as a product of two rational integers and has the same divisor bound. Each element determines the ordered signed \(S_i\) up to bounded multiplicity.

If the norm is zero, then \(4\tau=(G_1+G_2)(G_1^2-G_1G_2+G_2^2+4K)\ne0\). Signed divisors give the sum \(G_1+G_2\ne0\), and a quadratic then fixes both gaps at \(M^{o(1)}\) total cost. For each such vector the two sums satisfy at most two rational lines (or only the origin), hence at most \(O(n)\) *actual* lifts by pinning an endpoint. All zero-norm records together, over the whole pool, cost only \(nM^{o(1)}\); remove them before invoking (2). The surviving superlinear actual family has superlinearly many distinct lattice gap pairs. In particular every supplied translated-window sector whose right side of (2) is \(O(n)\) is paid at linear scale, also any subpower union of such windows. In square-scale ambient windows the simple sufficient threshold \(H\gg n^{3/2}/Q^{3/2}\) works here (\(Q=n^{.08\delta+o(1)}\)); nothing so far forces the typical depth to that scale.

### 4. Sharp local-solubility warning: extra digits do not thin bare gap vectors

With the fixed unit curvature coefficients above, take any normalized \(q\)-adic gap pair \(j,k'\) of the chosen minimum depth with \(A_1j+B_1k'\equiv T\bmod Q\), in particular any primitive point of the pinned gap lattice. Write \(d_1=(H/Q)j,\ d_2=(H/Q)k'\), and \(U=x+z,\ V=y+w\). The exact polynomial equation over \(\mathbb Z_q\) becomes
\[
 \frac{T-A_1j-B_1k'}Q =
 A_2jU+B_2k'V+
 \frac{a_3 Q}{4}\{j(3U^2+d_1^2)+k'(3V^2+d_2^2)\}.
\]
If \(j\) is a unit, fix any \(V\); the right side is a bijection of \(U\in\mathbb Z_q\) (linear coefficient a unit plus \(q\)-divisible quadratic perturbation, or lift one digit at a time). Otherwise \(k'\) is a unit and solve in \(V\). Since \(q\) is odd, the ordinates \((U\pm d_1)/2,(V\pm d_2)/2\) reconstruct endpoints in the prescribed raw classes. Consequently **all** such gap vectors extend locally to every further \(q\)-adic depth when ordinary root centers may move freely. This does not construct integer roots in \(A\). Any proof beyond (2) must use the true center support or other global coupling, not pretend that (1) supplies a second gap-only congruence after the center variables have been discarded.

[Exact BigInt regression](../experiments/support_affine_local_carry.js): 42 exact level tests for the nonmonic cubic \(2x^3+3x^2+5x+7\), minimum depths 2 through 8; all have a nonzero curvature term, 18 hit the boundary \(s=v_q(t)\), and 9 of those have exactly one normalized gap a nonunit. It tests the affine digit and exact depressed norm, not the existence of a supercritical input. The common prime here is still below the native \(p\asymp M\) of the other physical graph; do not identify the witnesses.