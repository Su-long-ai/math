# The genuine nondeep barycentric supplier lies on smooth shift K3 surfaces

This uses exactly the four true raw roots and two native primes of [the small-prime first-jet supplier](support-transverse-true-octuples-small-prime-barycentric-jet-source.md) at commit b5e6fcf7. No passage to a ternary star is made. The statement is for the pure cubic \(P(X)=X^3\) (multiplying a fixed cubic monomial by a nonzero constant has no effect after the corresponding harmless rescaling). It is conditional on the existing nondeep alternative. The measured all-deep alternative is not discarded.

## Paid pre-color selection

Put \(e=(1,1,-1,-1)\), \(F(X)=\sum_i e_i X_i^3\), and let \(t=F(x)=F(y)\ne0\) be the true exact common carry. First remove any record whose actual roots have an equality of opposite ordinary pair sums. This removal costs only \(M^\epsilon\) special ordered records per fixed nonzero \(t\). In the original sign partition equality gives a common ordinary sum \(S\), \(t=3S(x_1-x_3)(x_1-x_4)\), so \(S\) and both nonzero factors are divisor-bounded, then \(x_1\) is determined. In a crossed partition the equality instead fixes the same nonzero shift \(h\) in two positive cubic chord differences, with \(h\mid t\); after subtracting constants and centering, the remaining condition for the two base roots is a fixed integer sum of squares. Again the divisor bound applies. Thus the full source-square mass with either record special is \(\ll M^\epsilon n^4\) before the two native divisor labels, and labeling nonzero \(t,H\) costs only \(M^\epsilon\). This is affordably below the pre-color exception in the linked supplier.

Take the fresh dyadic bank among \(r\equiv11\bmod12\). Besides the original unit/distinctness constraints, average against the true pairs **before** the supplier co-binning so that the retained records for the selected \(r\)'s have \(r\nmid t\), none of the three opposite ordinary-sum differences vanishes mod \(r\), and, for every \(k\),
\[
r\nmid \operatorname{num}\!\left(\sum_{i\ne k}\frac1{\Pi_i^3}\right),\qquad
\Pi_i=\prod_{j\ne i}(x_i-x_j).
\]
The rational sums are nonzero by the exponent-three Fermat theorem for three nonzero rational cubes, and their numerators have polynomial height in \(M\). All requirements therefore cost \(o(1)\) against the original positive mass on \(1-o(1)\) of this fixed-density small prime bank, by the same divisor averaging as the source. The revised source square/co-color still costs \(R^5\) since every extra property is unary in the record or exact group; there is no new co-color. Markov applied to the globally paid exact ordinary-sum exception accommodates it at the same typical fixed \(p,q\).

In the nondeep branch write \(u=y-x\), \(a=v_r(u_i)\) (common, \(h\le a<2h\)), and \(w_i=e_i u_i/r^a\bmod r\). The true first jet gives \(w_i=\mu/\Pi_i\) for one unit \(\mu\). No two \(w_i\)'s are opposite: \(\Pi_i=-\Pi_j\) and distinct residues force \(x_i+x_j=x_k+x_\ell\bmod r\), by canceling \(x_i-x_j\) and comparing the two remaining quadratic products. Cubing is a permutation mod \(r\), so no 2-subset has zero cube sum. No 3-subset does by the pre-color exclusions; the full four cannot either, since \(\sum w_i=0\) and \(\sum w_i^3=-3(w_1+w_2)(w_1+w_3)(w_2+w_3)\). Size-one is automatic. Thus for **every** nonempty subset \(I\) of the four ordered slots,
\[
 v_r\left(\sum_{i\in I}e_i u_i^3\right)=3a.
\]

## Exact smoothness, no invented score or root

Let \(S_{u,t}\subset\mathbf P^4\) be the projective (3,2) surface defining the actual shifted pair of levels \(F(x)=F(x+u)=t\) in affine space. In midpoint coordinates the two homogeneous equations are
\[
 \sum e_i(X_i^3+\tfrac34 u_i^2 X_i W^2)-tW^3=0,\qquad
 3\sum e_i u_i X_i^2+\tfrac14 C W^2=0,\quad C=\sum e_i u_i^3 .
\]
At infinity proportional gradients would require the nonzero \(X_i\)'s all proportional to the corresponding \(u_i\)'s, whence a nonempty subset of the signed cubes sums to zero, excluded above.

At an affine singularity the gradients of the two endpoint scores in uncentered coordinates would be proportional; both are nonzero since \(t\ne0\). Thus \(x_i+u_i=\epsilon_i s x_i\) with signs \(\epsilon_i\) and one nonzero complex \(s\). Since all \(u_i\ne0\), \(x_i\ne0\), and \(s=\pm1\) is impossible (either some \(u_i=0\) or all endpoint coordinates are negated, contradicting the same nonzero \(t\)). Let \(A,B\) be the signed cube sums of \(u_i\) in the plus and minus groups, and \(S=s^2\). Exactly as from the two endpoint cubics,
\[
 C=3t(S^{-1}-S),\qquad
 2A-C=st(S+3-3/S-1/S^2),\qquad
 A=\tfrac12t(s-1)^3(1+s^{-3}).
\]
If \(2A=C\), then \(S=1\) or \(S=-2\pm\sqrt3\); the former was ruled out and the latter makes the rational \(C=\pm6\sqrt3\,t\), impossible. The two roots for \(S\) from the first equation are real and opposite in sign. Squaring the second equation has positive rational left side and sign equal to that of \(S\) on the right. Thus \(S>0\); a distinct quadratic conjugate would be negative and give the wrong sign for the same square. It follows that \(S\) is rational and the unsquared equation then gives rational \(s\). All signs cannot agree now, since then the same \(t\) would force ratio \(1\).

The exact \(r\)-valuation of \(C\) is \(3a\) and \(r\nmid 6t\), so \(S\) is an \(r\)-adic unit with \(S^2\equiv1\bmod r\). Since \(S=s^2\) and \(r\equiv3\bmod4\), it is \(S\equiv1\bmod r\), and by changing \(s\) to \(-s\) and swapping the two groups we may take \(s\equiv1\bmod r\). The first equation implies \(v_r(s-1)=v_r(C)=3a\). The formula for \(A\) now gives valuation \(9a\), since \((1+s^{-3})/2\) is a unit. This contradicts valuation \(3a\) on every nonempty subgroup. Thus there is no affine singularity.

The homogeneous complete intersection is connected, smooth and hence geometrically integral. It has trivial canonical bundle by adjunction and \(H^1(\mathcal O)=0\) by the complete-intersection Koszul resolution in \(\mathbf P^4\), so it is a K3 surface. The actual scalar address \(t\), transverse increment \(H\ne0\), and both native primes are exactly those of the source; the proof neither chooses a convenient new anchor nor trades a signed spectral estimate for a positive one.

## Fixed-address point count and true color upper

Separately [Vermeulen, affine dimension growth](https://arxiv.org/abs/2311.05433) gives \(O_\epsilon(M^{1+\epsilon})\) base points on any such fixed smooth degree-six surface in the box \(M\). It is not cylindrical over a curve: any affine line direction common to its full fibres would preserve the cubic \(F\) there, and its \(\tau^2\) coefficient along \(x+\tau v\) forces the entire surface into the nonzero linear equation \(\sum e_i v_i^2 x_i=0\); there is no nonzero linear form in the ideal of this complete intersection. The noncylindrical hypothesis and degree \(\ge4\) thus hold uniformly.

There is also a true fixed-displacement raw color cap. With common \(r\)-order \(a\), the precision after dividing the jet is \(R'=r^{2h-a}\), and write \(\mu_i=e_i u_i/r^a\). A true base residue tuple obeys
\[
 \sum \mu_i x_i=0,\quad\sum \mu_i x_i^2=0,\quad F(x)=t\pmod {R'} .
\]
At its reduction mod \(r\), the first two gradient rows are independent because the \(\mu_i\) are units and the \(x_i\) distinct. If the third were dependent, \(e_i x_i^2/\mu_i\) would be a fixed affine linear function of \(x_i\). Multiplying by \(\mu_i x_i\) and summing would then force \(t=0\bmod r\), contradiction. Therefore these actual residues are nonsingular of Jacobian rank three. Bézout bounds the number of such mod-\(r\) residues by \(O(r)\) (each higher-dimensional component has no rank-three points), and smooth Hensel gives \(O(R')\) colors in total. Each color admits at most \(O_\epsilon((M/R')^{1+\epsilon})\) integer bases by translating/dilating that color to its true smaller box and applying the same uniform theorem. Both estimates hold with the original extra \(q\mid H\) restriction, simply because they upper-bound the larger positive base set.

This addresses the fixed-displacement geometry and measures the cost of adding the genuine regularity conditions. It does not globally pay the sum over \(u,t\) or prove that enough original pairs are nondeep. It also makes no nonpure assertion: the gradient ratio identity depended on the pure powers.
