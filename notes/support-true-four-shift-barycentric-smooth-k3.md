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

Separately [Vermeulen, Theorem 1.2 on affine dimension growth](https://arxiv.org/abs/2311.05433) gives \(O_\epsilon(M^{1+\epsilon})\) base points on any such fixed smooth degree-six surface in the box \(M\). It is not cylindrical over a curve: any affine line direction common to its full fibres would preserve the cubic \(F\) there, and its \(\tau^2\) coefficient along \(x+\tau v\) forces the entire surface into the nonzero linear equation \(\sum e_i v_i^2 x_i=0\); there is no nonzero linear form in the ideal of this complete intersection. The noncylindrical hypothesis and degree \(\ge4\) thus hold uniformly.

There is also a true fixed-displacement raw color cap. With common \(r\)-order \(a\), the precision after dividing the jet is \(R'=r^{2h-a}\), and write \(\mu_i=e_i u_i/r^a\). A true base residue tuple obeys
\[
 \sum \mu_i x_i=0,\quad\sum \mu_i x_i^2=0,\quad F(x)=t\pmod {R'} .
\]
At its reduction mod \(r\), the first two gradient rows are independent because the \(\mu_i\) are units and the \(x_i\) distinct. If the third were dependent, \(e_i x_i^2/\mu_i\) would be a fixed affine linear function of \(x_i\). Multiplying by \(\mu_i x_i\) and summing would then force \(t=0\bmod r\), contradiction. Therefore these actual residues are nonsingular of Jacobian rank three. Bézout bounds the number of such mod-\(r\) residues by \(O(r)\) (each higher-dimensional component has no rank-three points), and smooth Hensel gives \(O(R')\) colors in total. Each color admits at most \(O_\epsilon((M/R')^{1+\epsilon})\) integer bases by translating/dilating that color to its true smaller box and applying the same uniform theorem. Both estimates hold with the original extra \(q\mid H\) restriction, simply because they upper-bound the larger positive base set.

This addresses the fixed-displacement geometry and measures the cost of adding the genuine regularity conditions. It does not globally pay the sum over \(u,t\) or prove that enough original pairs are nondeep. It also makes no nonpure assertion: the gradient ratio identity depended on the pure powers.

## Global pure singular exception costs (including all-deep)

In fact, in the pure case smoothness itself can be arranged globally at a fifth-scale exception, without requiring a nondeep jet. These cuts concern the original positive unweighted eight-root inventory and preserve both native marks; every global bound below can be multiplied by \(M^\epsilon\) to attach the actual divisors \(p\mid t\ne0,\ q\mid H\ne0\).

* At an affine singularity the rationality calculation in the preceding proof did not use any small-prime label. It gives rational \(s\ne0,\pm1\), both groups nonempty, and \(W=3t(S+1/S)\), so \(W^2=C^2+36t^2\). A rational square root of this integer is integral, and \((W-C)(W+C)=36t^2\) leaves only divisor-many \(C\) for each \(t\). Then \(S\) is the unique positive quadratic root, \(s\) has two choices, and the two true signed direction-cube sums \(A,B\) are determined and nonzero. In the \(2+2\) sign grouping both signed binary cube sums recover the displacement vector at divisor cost; the translated roots are then fixed by the starting tuple. In a \(1+3\) grouping the singleton fixes one exact nonzero displacement \(u_i\) from a short list depending only on \(t\). For each of \(n^4\) starting tuples, that fixes its mate \(y_i\); choose one other endpoint root with at most \(n\) options, and the remaining signed binary pair is at divisor cost. Its score cannot be zero in an actual record (positive same signs or, with opposite signs, injectivity and disjointness). Thus all affine singular pairs cost \(M^\epsilon n^5\).
* At infinity a proper nonempty subset directional sum must vanish. Size one is impossible, size three is impossible by exponent-three Fermat, and size two gives one exact raw relation \(e_i u_i=-e_j u_j\). For each starting tuple choose \(y_i\) (at most \(n\)) and this fixes \(y_j\); complete the remaining true binary pair as above. This again costs \(M^\epsilon n^5\).
* Remove those size-two raw relations first. The remaining infinity exception is \(C=\sum_i e_i u_i^3=0\). For each actual pair put \(X_i=(x_i+y_i)/2>0\), so \(\sum e_i u_i X_i^2=0\) and every summand is nonzero. Select a partition \(\{i,j\}\cup\{k,\ell\}\) with nonzero quadratic subtotal, which is possible since not all three choices of \(e_1u_1X_1^2+e_j u_jX_j^2\) can vanish. Fix the two actual endpoint chords \((x_i,y_i),(x_j,y_j)\), with \(n^4\) choices. The exact \(C=0\) fixes a nonzero signed binary cube sum of \(u_k,u_\ell\) (nonzero by the raw exclusions), leaving divisor-many possibilities. The exact equal-score quadratic then determines a nonzero binary norm of the centered remaining coordinates. A split form costs two divisor factors; an irreducible binary quadratic uses the uniform ideal/unit argument in the ternary plane note. Hence the whole exception costs \(M^\epsilon n^4\), not a depth-sensitive loss.

Thus all genuinely super-fifth pure source mass survives on **smooth K3 surfaces**, even if the small-prime source itself lies entirely in its all-deep alternative. What remains to be paid is the aggregate over distinct smooth shift addresses, not an unresolved singular boundary.

## General fixed cubic: smooth *good reduction* on nondeep mass

For \(P(z)=a z^3+b z^2+c z+e\), the invertible affine change \(Z=3az+b\), followed by multiplication of the score by \(27a^2\), replaces it by \(Z^3+\kappa Z+\mathrm{constant}\), with fixed \(\kappa=9ac-3b^2\). The constant cancels in the signed four-slot score, and both native divisibility marks persist (large primes avoid the fixed denominator factors). The jet and physical slot relation transform under the same fixed affine map; differences scale by \(3a\), and Vandermonde products scale by \((3a)^3\). Work in these normalized coordinates and relabel the signed score \(F_\kappa\).

For a nondeep pair with common \(r\)-order \(a_0\ge1\), divide the actual shift quadric by \(r^{a_0}\). In midpoint coordinates its reduction mod \(r\) is a nonzero scalar multiple of
\[
 Q_0(X)=\sum_i X_i^2/\Pi_i(x)
\]
with **no \(W^2\) term**: the sum of the normalized signed displacements is zero by the actual first jet, which kills the \(\kappa\) term, and the remaining displacement-cubic term has an extra \(r^{2a_0}\). The centered score cubic reduces to
\[
 G_0(X,W)=\sum_i e_i(X_i^3+\kappa X_iW^2)-F_\kappa(x)W^3.
\]
These are genuine reductions of the original shift section. We can guarantee they form a smooth complete intersection after a cheap unary record exclusion, uniformly in the fixed \(\kappa\).

Here is a polynomial certificate. Clear the denominators of \(Q_0\) by the product of its \(\Pi_i(x)\)'s. Choose an integer witness \(x^\star\), for example \((1,2,4,8)\), whose roots and opposite ordinary pair sums are distinct and for which \(F_0(x^\star)\ne0\). With \(\kappa=0\) the resulting intersection is smooth: at infinity, a singular point would require a nonempty subset of the signed cubes of the normalized barycentric direction to sum to zero; size two is excluded by opposite ordinary pair sums, size three by pure Fermat, size four by the identity with \(\sum 1/\Pi_i=0\), size one trivially. At an affine point the \(W\)-derivative of \(G_0\) is nonzero and the homogeneous quadric gradient is nonzero away from its vertex, which is not on \(G_0\); thus the gradients are independent. For a given fixed \(\kappa\), replacing \(x^\star\) by \(B x^\star\) and using the coordinate change \(X\mapsto B X\) transforms the same equations to the family with coefficient \(\kappa/B^2\). At parameter \(0\) the intersection was smooth, and the smoothness condition is open because the projective singular-incidence locus is proper over the parameter. Hence some sufficiently large integer \(B\) is a smooth witness for this \(\kappa\).

At a smooth witness the homogeneous ideal generated by \(G_0,Q_0\) and their two-by-two gradient minors contains every monomial of some fixed sufficiently large degree (projective Nullstellensatz). The degree-specific map from the monomials times generators onto the full homogeneous form space is surjective there. Choosing one full-rank minor gives a nonzero integer polynomial \(\mathcal D_\kappa(x)\) certifying smoothness *over any residue field where the minor stays nonzero*. This is a fixed-degree unary test, not a change of the native source. By Schwartz–Zippel, it vanishes on \(O_\kappa(n^3)\) candidate actual records. Each such record has at most \(M^\epsilon n^2\) true completions at its exact scalar score (fix two roots; the remaining nonzero signed binary score is divisor-bounded on the fixed regular tail). The global native marked exception costs \(M^\epsilon n^5\). Among surviving records \(|\mathcal D_\kappa(x)|\le M^{O_\kappa(1)}\), so averaging over the fresh prime bank before co-binning ensures unit certificate on \(1-o(1)\) of the positive mass, at no new co-color expense. Since the normalized **actual** shift section has exactly this smooth reduction, it is itself smooth in characteristic zero (or lift the same maximal-rank certificate). Hence its surface is again a geometrically integral K3.

For the fixed-address color count in this general case, the Jacobian proof uses the extra unary condition
\[
 \sum_i e_i(3x_i^3+\kappa x_i)\not\equiv0\bmod r.
\]
It can be added with the same Schwartz–Zippel exact-zero cost and fresh-prime averaging; it is a nonzero polynomial. If the cubic gradient were dependent on the first two, multiplying its component by \(x_i\) and taking the sum would force this exact displayed residue to vanish. The same \(O(R')\) true colors and coefficient-height-uniform affine upper then hold.

The infinity singular cuts of the pure proof also pay the nonpure infinity exception: proper subsets use the same pure directional cubic at infinity. For the full \(C=0\) exception, the centered sum of the quadratic terms need not vanish, but some remaining pair has nonzero subtotal (not all six sums of two nonzero terms can vanish). Fix the complementary two actual chords, determine the other two shifts by the same nonzero signed binary cube divisor, and use the nonzero binary quadratic norm with the known \(\kappa\) constant included. The all-deep **nonpure affine** singularity classification is not claimed here.

## Sparse-A fixed-address improvement from two unramified projections

This is a genuine counted improvement over the ambient box bound, for nondeep jets at fixed actual \(u,t\). Retain the polynomial unary exclusions used above (including the Euler weighted value for nonpure). Write \(\mu_i=e_i u_i/r^a\) and \(R'=r^{2h-a}\). The raw color system is the same one, two lower moments and the exact signed cubic, with all four base residues distinct mod \(r\).

Fix one coordinate \(x_j=s\) modulo \(r\) and translate the others by \(s\). Since \(\sum\mu_i=0\), the two lower equations become homogeneous linear and quadratic equations in the other three coordinates. Their solution is at most two lines through the origin over \(\overline{\mathbf F_r}\): on the two-dimensional linear kernel the quadratic is nondegenerate, as \(\sum_{i\ne j}\mu_i=-\mu_j\ne0\). On each line, the signed score at its origin, where all four original coordinates equal \(s\), is zero. The exact address \(t\ne0\bmod r\) therefore intersects each line in at most three points. In particular each one-coordinate fibre of actual colors modulo \(r\) has size at most six.

The three-by-four full Jacobian has rank three at each true color as proved above. Its tangent cannot have support in only one or two coordinates: the lower two derivative equations and the distinct \(x_i\)'s give a unit two-column Vandermonde on such a support. At least three of the four coordinate projections are therefore unramified. Partition the true colors by a choice of two good slots \(i,j\). For a fixed lift of either good coordinate modulo \(R'\), each of its at most six residue points modulo \(r\) lifts uniquely by the three-variable invertible Jacobian. Hence each good coordinate projection has multiplicity at most six also at precision \(R'\).

For one such raw color, fixing the two genuine roots in the good slots leaves a fixed nonzero signed binary score in the other two (actual roots disjoint, and both signs on a one-sign tail), so only \(M^\epsilon\) actual completions, even before asking that the translates be in \(A\). If \(A_c=|A\cap(c+R'\mathbf Z)|\), Cauchy on the two bounded-multiplicity projections now gives the true sparse-input estimate
\[
 \#\{x\in A^4:\text{actual nondeep pair }x,x+u\text{ at }t\}
 \ll M^\epsilon\sum_{c\bmod R'} A_c^2 .
\]
This preserves both native marks; imposing them further does not increase this fixed-address count. For \(1-o(1)\) of the same fresh primes \(r\asymp n^\alpha\),
\(\sum_{c\bmod R'}A_c^2\le n+M^\epsilon n^2/r\), simultaneously for all \(R'\) divisible by \(r\). This follows by summing the second collision count at modulus \(r\) over \(r\): each distinct true root difference has only \(O(1)\) such prime divisors, then use Markov over the bank. It is an actual small-prime saving at fixed addresses over the trivial \(n^{2+o(1)}\), not a global accounting of how many different \(u,t\) occur.

The same geometry can be phrased as a fixed **two-shape menu modulo \(R'\)**. On the three-dimensional linear kernel of \(\sum\mu_i x_i\), the quadratic has exactly the diagonal vector as radical, and its quotient has rank two. A true color away from this diagonal gives an isotropic line modulo \(r\), so the two distinct lines split and lift over the local ring. Away from the diagonal every solution lies in one of them (the other linear factor is a unit). Thus \(x=s\,\mathbf 1+\tau v\) modulo \(R'\), with \(\tau\) a unit and \(v\) one of two residue shapes depending only on the actual normalized displacement. With \(E_j(v)=\sum e_i v_i^j\), the scalar equation is exactly
\[
 \tau[3s^2 E_1(v)+3s\tau E_2(v)+\tau^2 E_3(v)+\kappa E_1(v)]=t\pmod {R'} .
\]
\(E_1(v)\) is a unit if the original ordinary sign-pair sum difference was taken to be a unit. These are actual modular raw-root shape classes, not a physical affine plane of integer roots.

## Native-\(q\) fixed displacement upper, all carries and depths together

The optional **actual globally injective** \(q\)-mask from [the positive typical-pair supplier](support-native-transverse-excess-at-typical-prime-pairs.md) gives a stronger fixed-displacement cap than the small-prime jet. Use the already supplied masked lower on each chosen typical pair; this is not an assertion that an independently chosen mask preserves individual unmasked octuples. All eight roots are endpoint-private and in one actual root-injective \(B_q\), so \(q\nmid u_i\) in every physical slot. No inert-permutation assumption is needed here.

Fix the full actual displacement \(u=y-x\) and this one \(q\), in normalized \(P(z)=z^3+\kappa z\) coordinates. On either of the two original shores the condition \(q\mid H\) is a binary quadratic congruence
\[
 3\sum_{\text{shore}}u_i (x_i+u_i/2)^2+
 \sum_{\text{shore}}(u_i^3/4+\kappa u_i)\equiv0\pmod q .
\]
For each chosen actual first root in that shore the congruence fixes at most two residues for the other, since its leading quadratic coefficient is a unit. The same actual mask contains at most one root per raw residue, so \(\ll n\) actual base pairs on either shore. A known shore fixes exact \(H\); completing the other uses a binary homogeneous centered quadratic norm with a fixed constant. Whenever this latter norm is nonzero the uniform norm/divisor bound gives \(M^\epsilon\) completions.

If **both** centered quadratic shore norms vanish, then the exact equality of native increments forces
\(\sum_i e_i(u_i^3+4\kappa u_i)=0\). This exception costs \(M^\epsilon n^5\) over the global positive inventory, still carrying the original native \(p,t,H,q\). To verify it, remove any pair of direction coordinates having a zero signed pair subtotal of \(U^3+4\kappa U\): its factorization gives either a literal signed equality of the two displacement coordinates (fix source tuple and one mate, then complete a binary score; \(M^\epsilon n^5\)) or a fixed bounded list of two displacement coordinates (fix source tuple and complete its other two mates; \(M^\epsilon n^4\)). On the rest, choose a two-by-two partition with nonzero centered quadratic subtotal; such a partition exists because the four centered terms are nonzero and sum to zero. Fix the two corresponding actual chords (\(n^4\)); the other shifts have a fixed nonzero signed \(U^3+4\kappa U\) pair score, so are divisor-bounded, and the exact remaining nonzero quadratic norm then fixes their centered bases at the same cost. Native primes attach by their ordinary bounded divisor multiplicity. For pure cubic this double-zero exception was already included in \(C=0\).

After removing that uniformly paid case, choose the known shore so that the other one's exact quadratic norm is nonzero. Consequently
\[
 \#\{\text{true marked records with this }u,q,\ \text{all }t,H\}
       \ll_\epsilon M^\epsilon n .
\]
This includes both nondeep and deep cases, does not need the fresh small prime, and is valid for every fixed cubic under the actual native mask. At a fixed \((p,q)\), if the geometry were to supply a short menu of at most \(n^{2+o(1)}\) such full physical displacements, this bound would pay it at \(n^{3+o(1)}\). No such global displacement menu follows from the known positive scalar excess.

## Two genuinely weaker sufficient displacement menus

A short menu of full exact \(u\)'s is not necessary. First, for the whole positive source and any fixed exact **directional scalar**
\[
 C_0=\sum_i e_i u_i^3
\]
there are \(O_\epsilon(M^\epsilon n^4)\) original pairs (including the divisor-bounded attachments of their actual \(p,q\)). Choose two slots with the same sign of \(e_i u_i\) as the pair to be completed; both their signed cube sum and their midpoint quadratic subtotal are then nonzero, since the actual midpoint coordinates are on one sign tail. Fix the other two true physical chords, \(n^4\) possibilities. The displayed scalar equation fixes a nonzero signed binary cube sum for the remaining shifts, with divisor-many possibilities. Now with \(u\) fixed, the exact equal-score difference fixes a nonzero binary midpoint quadratic norm, including the normalized \(\kappa\) constant. The norm budget gives \(M^\epsilon\) completions. This works for arbitrary \(C_0\), not just the infinity exception \(C_0=0\), and for any fixed normalized cubic. Thus a global \(n^{1+o(1)}\)-element menu of actual directional cubics reaches the fifth scale, irrespective of the number of underlying four-vectors.

Second, for each base tuple one may instead use an adaptive bounded-degree **projective curve of directions** in \(\mathbf P^3\), independently of the freely variable native \(q\). Its affine cone is two-dimensional. On every component not contained in the directional homogeneous cubic, the exact endpoint-score equality cuts a curve of bounded degree (the highest term on each cone ray is the directional cubic, and prevents identity on the component). Intersecting this actual curve with the translate of \(A^4\) gives \(O(n)\) possibilities by choosing any nonconstant coordinate on each component and using Bézout. The cones wholly inside the directional cubic correspond to \(C_0=0\), already paid above. Menus may depend on the fixed base tuple and on its divisor-many \(p\)'s, or on a fixed fresh \(r\); \(q\) attaches afterward as a divisor of the true nonzero \(H\). Such an adaptive projective curve menu would therefore give \(M^\epsilon n^5\) globally with no assumption of bounded full displacement support.

Neither weaker menu is currently forced by the true small-prime jet: it gives a line in **modular normalized direction** for each base, not characteristic-zero directions on a curve, and a local valuation of \(C_0\), not a short menu of its exact values.
