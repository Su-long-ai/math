# Exact crossing pair profiles in the genuine nondeep raw jet

Work on the same native \((p,t)\), \((q,H)\) integer rectangle as the [actual first-jet source](support-transverse-true-octuples-small-prime-barycentric-jet-source.md) and [smooth fixed-shift notes](support-true-four-shift-barycentric-smooth-k3.md), with fixed normalized cubic \(P(x)=x^3+\kappa x\), \(x,y\) on the one-sign regular tail and all eight actual roots distinct. For one shore (one base pair and its actual translated mate), let
\[
S=x_1+x_2,\quad D=x_1x_2,\quad
h=(y_1+y_2)-S,\quad b_2=y_1^2+y_2^2-x_1^2-x_2^2,\quad
J=P(y_1)+P(y_2)-P(x_1)-P(x_2).
\]
Here \(J=-H\) and is **exactly the same on the other shore**. Do not confuse \(h\), the true ordinary shift sum, with the exponent in \(R=r^{h_{\rm jet}}\).

## Paid derivative exclusions and exact native increment orders

In the nondeep first jet of common coordinate order \(a\), \(w_i=e_i u_i/r^a\equiv \lambda/\Pi_i\) with \(u=y-x\), \(\Pi_i=\prod_{j\ne i}(x_i-x_j)\). Write the lower base pair ordinary sum and product as \(T,E\). The upper sum \(\sum_{i=1,2}1/\Pi_i\) vanishes precisely when \(S=T\), and the upper weighted first moment \(\sum_{i=1,2}x_i/\Pi_i\) precisely when \(D=E\). Their common denominators are products of true cross differences, units at the selected prime. Exact \(S=T\) was already paid in the smooth-shift note; exact \(D=E\) is divisor-paid: fix one pair product (from at most \(n^2\) true pairs), factorize and recover the other, and use the \(M^\epsilon n^2\) cap on matching quartets at a fixed score. The upper weighted cubic derivative \(\sum_{i=1,2}(3x_i^2+\kappa)/\Pi_i\) vanishes precisely when
\[
 \frac{3D-\kappa}{S}=\frac{3E-\kappa}{T}.
\]
This is also globally fifth-scale. Write the common ratio in lowest terms \(g/d\), and \(S=da,\ T=db\). Since the score of a pair is \(S^3-(3D-\kappa)S\), its true signed carry is
\[
 t=d^2(a-b)[d(a^2+ab+b^2)-g(a+b)] .
\]
At fixed \(t\ne0\), \(d\) and \(\Delta=a-b\) have divisor-many options. Fix \(x_1\in A\); then \(g a=3d x_1 a-3x_1^2-\kappa\). Substituting into the carry identity and multiplying by \(a\) gives a cubic in \(a\) with leading term \(3d a^3\ne0\), so \(a\) and both true pairs have \(O(1)\) possibilities. This catches at most \(M^\epsilon n\) exceptional records per \(t\), hence \(M^\epsilon n^5\) marked pairs globally. The nonzero numerators on all other records can be required to be units at typical fresh \(r\) by divisor averaging before the original co-binning, just as for the structural K3 selection.

After these cuts, the genuine nondeep source has exactly
\[
 v_r(h)=v_r(b_2)=v_r(J)=a
\]
on **both** shores. In the deep branch all three increments are divisible by \(r^{2h_{\rm jet}}\). The assertions do not create independent output phase factors: they follow from the same actual inverse-Vandermonde derivative and a cheap unary source filter.

## Exact translated product and the old resultant

Globally, \(h=0\) on either shore costs \(M^\epsilon n^5\): group its actual incoming/outgoing pairs by one ordinary sum, at most \(n^3\) choices, then the other shore has at most \(M^\epsilon n^2\) completions at fixed nonzero \(J\). Otherwise put
\[
 A=(b_2/h-h)/2,\qquad
 B=(J/h-\kappa+h^2/2-3b_2/2)/3,\qquad C=A^2-B .
\]
The two exact product identities are
\[
 (x_1-A)(x_2-A)=C,\qquad
 (y_1-A-h)(y_2-A-h)=C.
\]
They follow from \(D=AS-B\), the score difference identity, and \(D'=(A+h)S'-(B+b_2)\) with \(S'=S+h\). Exact \(C=0\) would make one base root equal \(A\) and one mate \(A+h\), forcing the other actual roots equal because their sums differ by \(h\). Thus this degenerate hyperbola is impossible on the source.

The integral quartic resultant of the two physical binary root polynomials is precisely
\[
 W=h^2 C=u_1u_2(y_1-x_2)(y_2-x_1)
 =\frac{3b_2^2+h^4+4\kappa h^2-4hJ}{12}.
\]
This is the usual resultant, not a new formally independent label. Fixed \(W\ne0,J\) has \(M^\epsilon\) true shore lifts: factor \(W\) into its four signed differences, recovering four roots up to common translation; the fixed \(J\) as a function of translation is a quadratic with nonzero leading coefficient \(3h\). In particular exact equal resultants across the two shores are paid by \(M^\epsilon n^4\). This recovers the equal-resultant cutoff without any approximate-root substitution.

There is also a direct profile count. If the two shores had the same **exact** \(A,C\), then the base four roots determine them uniquely: unequal ordinary sums are forced by disjointness, and \(A=(D-E)/(S-T)\). In each shore, the shifted mate \(z=(y_1-h,y_2-h)\) satisfies the same fixed nonzero product with center \(A\); after clearing denominators, factorization gives \(M^\epsilon\) possibilities for \(z\). Crucially \(h=S-z_1-z_2\) is then read off from the same pair, so no free translation remains. This proves a global \(M^\epsilon n^4\) bound for exact shared profiles, even if the two ordinary increments differ.

## Actual local profile agreement, and a real non-lifting fixture

In the nondeep jet the two physical \(h\)'s and \(b_2\)'s agree modulo \(r^{2h_{\rm jet}}\), and \(J\) already agrees exactly. Since \(v_r(h)=a\), the true \(A,C\) are \(r\)-integral and agree across shores modulo \(R'=r^{2h_{\rm jet}-a}\). Both \(C\)'s are \(r\)-units: if they vanished modulo \(r\), the common center would be attained by a raw base root in each shore, contrary to the actual four distinct base residues. Equivalently the four-factor identity for \(W\) gives valuation exactly \(2a\); its two cross gaps are units and each true chord has valuation \(a\). In particular
\[
 W_{\rm up}-W_{\rm low}\equiv0\pmod {r^{2h_{\rm jet}+a}} .
\]
This is an endogenous extra prime power on the exact old resultant difference.

Under the actual native signed-injective mask at \(q\) (in the normalized root coordinates), \(q\nmid h\): equality of true ordinary sums modulo \(q\) with \(q\mid J\) would force equality of both quadratic products since the common sum is nonzero (signed raw injectivity); the two root-pairs would then be identical modulo \(q\), forbidden by endpoint privacy and raw injectivity. Likewise \(q\nmid C\), since \(C\equiv0\) would, by its two product identities, make one base root and one mate equal to \(A,A+h\), and then the other raw roots equal modulo \(q\). Thus both profiles have an actual nonzero hyperbola invariant at \(q\), with
\[
 3C\equiv3A^2+3Ah+h^2+\kappa\pmod q .
\]
This does not force the two profiles to agree modulo \(q\). If the raw signed mask was stated before affine normalization, use the same mask lemma on the normalized input (or remove the one shifted zero-sum residue separately); unshifted signed raw injectivity alone is not an assertion about affine opposites.

[Exact finite experiment](../experiments/true_nondeep_two_shore_hyperbola_profile.py) uses
\[
 x=(1725,921,25,648),\qquad y=(1656,1105,163,625),\qquad
 (p,q,r)=(83,683,23),
\]
with actual \(t=5642069669,\ H=23642045\). The eight roots are all distinct; the four native CRT cells are literal singletons in their binary root pool, and raw and cubed scores are signed-injective on it at both native primes. The r-jet is nondeep, the true ordinary increments are even *exactly equal* \(h_1=h_2=115\), and the cubic, ordinary, square, and quartic product congruences above hold. Nevertheless the two exact profiles are \((A,C)=(549,437472)\) and \((-72,69840)\), with distinct resultants \(5785567200\) and \(923634000\). This isolates a genuine gap between residue matching and exact-profile matching even at a finite true sparse CRT cell. No polynomially dense family, aggregate saving or unrestricted all-depth conclusion follows from this example.

## Polynomial-height non-lifting for unbounded fresh primes (one fragment)

There is also an elementary symbolic family, not just a coincidence at one auxiliary prime. Take
\[
 x=(37r,44r+4,79r+8,155r+16),\qquad
 y=(25r,76r+4,103r+8,151r+16).
\]
The eight linear functions are pairwise distinct and positive for all sufficiently large \(r\). Their common signed score and transverse score are
\[
 t=-4081077r^3-1279752r^2-132096r-4544,\qquad
 H=-4r(79691r^2+11520r+384);
\]
the exact equality of the two signed scores follows by expansion. Slope displacements are \(4r(-3,8,6,-1)\), and on the base residues \(4(0,1,2,4)\) the signed normalized direction is proportional to the actual inverse Vandermonde. Thus the \(h_{\rm jet}=1\) nondeep jet holds, with all unit and subset exclusions for primes \(r\equiv11\bmod12\) outside a fixed finite set. The exact ordinary increments on both shores are \(20r\), and the exact two computed profile differences are
\[
 A_{\rm up}-A_{\rm low}=-6r/5,\qquad
 C_{\rm up}-C_{\rm low}=-24r(195r+16)/25,\qquad
 W_{\rm up}-W_{\rm low}=-384r^3(195r+16).
\]
Thus the valuation of the nonzero resultant difference is precisely three for all sufficiently large primes in this family. The matched residue depth cannot be upgraded to an exact profile even with exact shared ordinary increment.

If genuine native labels and singleton cells are desired in this symbolic test, at \(r=23\) the values \(p=10903,\ q=62477\) divide the correct nonzero scores and not the wrong ones, roots are signed-raw and signed-cube injective at both, and the four CRT cells are singleton in the eight-root pool (verify directly by the \(28\) unordered pairs). All these finite modular data persist on \(r\equiv23\bmod 12pq\), which contains infinitely many primes. This is one genuine fragment at height \(O(r)\) for each such auxiliary prime. The native primes here are fixed, not jointly growing root-count-scale banks, and this neither supplies a growing positive excess nor dispenses with the main scale assumptions.
