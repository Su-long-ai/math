# Both native carry exceptions occur on unbounded, polynomial-height, true triple-pole graphs

**Obstruction, not a counterexample to the scalar eighth.** The exceptional affine and quadratic carry curves in [the joint polar relative decoder](support-ordinary-joint-gauge-carry-codegree.md) occur on genuine complete bipartite blocks of arbitrarily large size. They can retain exact \(t\), distinct physical roots, both own-ordinary large primes, a third large transverse additive pole and a literal Mellin unit there. Both normalized additive phases are exactly row/column gauges on every edge. The constructed roster size is only linear in the physical set size; optional generic integer lifts ensure the **whole** ambient level is linear and eighth energy is fourth-scale. The height is polynomial but much larger than the critical \(M\asymp n^2\). Thus this does not falsify any hard-excess exclusion of the carry curves, or a bound for a fixed additional nonprincipal Mellin factor. It rules out dropping the exceptional curves by claiming the individual native geometric masks already prohibit them.

## 1. An exact three-parameter source without clearing an exponentially large denominator

Use [A. Choudhry, *Expressing an integer as a sum of cubes of polynomials*, Integers 24 A26 (2024), equation (11)](https://math.colgate.edu/~integers/y26/y26.pdf). In the oriented variables for our true scalar, set
\[
 U=g^3+h^3,\quad L=6T^2 U,\quad W=TUL=6T^3U^2,\qquad
 (x,y,u,v)=(1+W,\ gL,\ W-1,\ -hL).
\]
The identity is immediate from \(x^3-u^3=6W^2+2\) and \(y^3-v^3=UL^3=6W^2\). In particular the actual chord pair \(e=(x,y),i=(u,v)\) has \(g(e)-g(i)=2\) for **all integer choices** of \(T,g,h\). By taking \(T>0,\ g>0>h,\ g>|h|\) sufficiently large, all four physical coordinates are positive. We use the parameters to choose different local residues at three primes, and then use one ordinary CRT modulus to lift their own coordinates; we do not scale a separate rational row by a common product of its possible denominators.

For any large \(m\), take disjoint primes \(p_E,p_F,q\equiv2\bmod3\), each superlinear in \(m\) and of fixed polynomial height (e.g. disjoint fixed multiple intervals at any chosen exponent \(1+\sigma>1\)). We build \(m\) rows per shore. Inertness of \(-3\) and bijectivity of cubing at these primes are useful below. The resulting true root set will have exactly \(8m\) elements.

## 2. Real q-private single-pole bin, with either high carry template

In characteristic \(q\), choose parameter \(\alpha\), set \(g=(1+\alpha)/2,\ h=(1-\alpha)/2,\ T=g/(g^3+h^3)\); omit zero divisors. Then \(TU=g\), the upper gap is \(j=1\), and, with \(c=3(1+\alpha)^2/(1+3\alpha^2)\), the native actual roots and lower gap are
\[
 W=c(1+\alpha),\qquad
 (x,y,u,v)=(1+W,\ W,\ W-1,\ W-2c),\qquad k=2c-1.
\]
The raw slot functions are all nonconstant: as \(\alpha\to\infty\) they all have simple poles with leading coefficient \(1\). All within-row pair differences are the nonzero constants \(1,2\) or one of \(2c,2c\pm1\), up to sign; signed sums are nonzero from the poles. The lower gap \(k\) is nonconstant. Thus at each step one may avoid at most \(O(m)\) bad \(\alpha\)'s to make all four slots nonzero and signed-private among all chosen rows, all lower gaps pairwise distinct and different from \(0,1\), and all native upper raw head labels distinct. Cubing is a permutation at \(q\), so this also gives the true signed score privacy.

The vertical native factors can be chosen all live: their rational functions in \(\alpha\) are nonzero, as witnessed at \(\alpha=0\), \(e=(4,3),i=(2,-3)\), where \(N=-178,D=150\) and the head-score difference is nonzero; this witness certifies polynomial nonidentity, not live privacy at \(\alpha=0\) itself. For all lower horizontal factors:
- \(N(i_\alpha,i_{\alpha'})\) is a nonzero rational function of \(\alpha'\) at every fixed live \(\alpha\): \(K(i_{\alpha'})\) has a pole of order two at infinity (\(k\to1\), both lower roots \(\sim\alpha'\)), hence is not constant.
- For the actual \(D\), the irreducible denominator cubics \(D_{i_\alpha}\), with distinct centers and derivative units, are the distinct cubics of [the lower denominator geometry](support-transverse-true-denominator-graph.md). The common rational image of \(\alpha'\mapsto i_{\alpha'}\) is an irreducible curve, so it can be contained in at most one such cubic, called a bad anchor if it exists. Its anchor has only boundedly many \(\alpha\) preimages since the first lower endpoint is nonconstant. Avoid that finite set before choosing, then each previously chosen anchor excludes only boundedly many new \(\alpha'\)'s in its actual denominator zero set. The head-score factors are automatically units by native score privacy.
The upper \(N,D\) units at the raw gap match then follow from the midpoint identity and the \(N+D\) gap identity as in [the true Mellin-unit result](support-ordinary-pole-mellin-unit.md). All these greedy choices are possible since \(q/m\to\infty\).

Independently in each row, now lift \(T,g,h\) modulo \(q^2\). Keeping the residues just specified, changing \(T\) by a multiple of \(q\) changes the high digit \((j-1)/q\bmod q\) with derivative of \(j\) in \(T\)
\[
 18T^2 U^2-12gTU=6g^2\ne0\bmod q
\]
at \(TU=g\). It may thus be assigned arbitrarily. On **both** shores assign \(A_x=x\) for the affine example or \(A_x=x^2-x\) for the quadratic one. These high digits are distinct for different true upper heads: in the quadratic case any equality would give \(x+x'=1\), hence a signed-residue collision of the corresponding raw heads and their tails \(x-1,x'-1\). Every cross-edge raw gap difference has valuation **exactly one** at the same q. All q conditions are on the same actual root residues; the lift does not replace a physical endpoint.

## 3. Both actual own-ordinary banks coexist

At each \(p\in\{p_E,p_F\}\), write \(s=g+h,\ d=g-h,\ N=g^2-gh+h^2=(s^2+3d^2)/4\), and choose \(T=1/s\) with \(s\ne0\). The native actual coordinates become
\[
 (x,y,u,v)=(1+6N^2/s,\;3N(1+d/s),\;6N^2/s-1,\;-3N(1-d/s)).
\]
Their gap difference is \(j-k=2(1-3N)\). Use the actual norm conic \(s^2+3d^2=4N\) with \(N=1/3\) for the shore whose designated own ordinary prime is \(p\). Use the different conic \(N=2/3\) for the other shore. Each has \(p+1\) native points, at most a bounded number with \(s=0\). Each raw slot function and each relevant gap is nonconstant on its curve, because a constant value would force a nontrivial linear relation on \(s,d,1\); the only constant raw-slot differences are the actual nonzero \(2\) or \(6N\) between their paired translates. All other same-row collisions or signed cancellations likewise cut the conic by a line (or are ruled out by a nonzero constant). So one can greedily choose all marked rows with signed-private nonzero raw/score residues throughout the dictionary, and then all unmarked rows also avoiding in *both* gaps the previously selected own-ordinary shore's matched gap values. Only \(O(m)\) points of either conic are forbidden at each step. Repeat independently at the other own prime with shores reversed. Thus \(p_E\) divides the first actual ordinary defect but not the other, and \(p_F\) divides the other but not the first, with both actual horizontal differences units at both own primes, for **every** cross edge. The exact old \(t=2\) is a unit at them.

Apply CRT to each actual integer triple \(T,g,h\) modulo \(q^2p_Ep_F\) and choose lifts of size \(O(q^2p_Ep_F)\) with the above positive sign pattern (e.g. add different fixed multiples of the modulus to \(T,g,h\) respectively). The resulting roots have size \(O((q^2p_Ep_F)^9)\), a fixed power in \(m\), even though this is not the critical quadratic height. All cross edges have the **three exact actual additive poles** at their named primes, by the existing unit checks on the numerators and horizontal/vertical denominators; all four literal Mellin legs are units at q by the local choices. There is no assumption that either ordinary prime is a curvature-numerator mark.

## 4. Evaluation of the two actual normalized phases

Use \(P_0(X)=X^2-X\) and the previous note's \(S,T\) normalizations for \(j_0=1\) (here \(T\) in the table denotes the digit label, not the integer identity parameter). On the entire selected bipartite block:
\[
 \begin{array}{c|cc}
 \text{high digit choice}&S(x,z)&T(x,z)\\\hline
 A_x=x      &x+z-1&P_0(x)-P_0(z)\\
 A_x=P_0(x) &1&x-z .
 \end{array}
\]
Hence any prescribed pair of additive modes yields a pure row–column gauge. For uniform unchanged positive weights the literal joint-additive Schatten fourth on this block is \(m^4\), even after deleting both principal modes from the test family, when the extra Mellin multiplier is trivial. This does not bound or provide a lower for nonprincipal Mellin twists.

One may also ensure that the ambient fixed exact \(t=2\) has only \(O(m)\) physical rows. After the residue choices, allow each lifting parameter an independent interval of \(m^{10}\) possible extra CRT multiples (within a fixed enlarged positive sign region). With the row parameters viewed as independent variables, the only rational linear combinations of its four cubes that are identically constant are multiples of the displayed signed identity. Indeed the degree-nine term in the parameter \(T\) forces \(c_x=-c_u\), and then the degree-six coefficient is \(216U^3[c_x U+c_y g^3-c_v h^3]\), forcing \(c_y=-c_x,\ c_v=c_x\). The constant is then \(2c_x\). Variables for different selected rows are disjoint, so any individually unwanted exact equality among four or eight named roots is a nonzero polynomial in their lift variables, of degree at most 27; each substitution from CRT is invertible affine over \(\mathbb Q\). Schwartz--Zippel and the \(O(m^8)\) possible conditions allow a simultaneous avoidance with those lift intervals. Then the only ambient true four-root level-2 records are permutations of the intended \(O(m)\) rows. The eight-root equality count, apart from the \(O(m^4)\) ordinary equal-multiset diagonals, has only pairs of oppositely signed full row identities, at most \(O(m^2)\). This optional step keeps fixed polynomial height and all residue phases. It confirms the distinction from a hard positive excess.

## 5. An **independent** true numerator prime of V can coexist without removing the gauges

One can add another actual prime \(Q\equiv2\bmod3\), distinct from \(q,p_E,p_F\), at polynomial height with \(Q\gg m^2\). The q-polar exception is still forced exactly as in §2, while the same full \(V\) has \(v_Q(V)>0\) on every cross edge. This does not revive the false identification \(Q=q\), nor does it produce a second mark from arbitrary original excess.

At \(Q\) use \(g+h=1\), variable \(\alpha=g-h\) and \(T\). Outside \(O(Q)\) bad parameter pairs (nonzero fixed-degree polynomial flags), the four native raw slots within each row are signed-private, vertical \(\phi\) is a unit, and \(K(e)\ne0\). The internal collision flags and vertical flags are not identities: specialize to the preceding native \(j=1\) family, where the nonconstancy and the rational witness already justify the relevant nonzero polynomials. There are \(\gg Q^2\) permitted pairs and only \(Q\) possible curvature tags, so some true upper \(K(e)\) bin holds \(\gg Q\) pairs.

Each fixed physical residue of any of the four slots occurs only \(O(1)\) times within this single bin. For the upper slots note that fixing either \(x\) or \(y\) and the true \(K\) solves the other by a monic quadratic. Here \(U=(1+3\alpha^2)/4,\ W=x-1=6T^3 U^2,\ y=3(1+\alpha)T^2U\). Then \(W^2/y^3=4U/[3(1+\alpha)^3]\) gives at most three \(\alpha\)'s and boundedly many \(T\)'s (nonzero numerator and denominator in the selected chart). This also covers the lower head \(u=x-2\). For the remaining fixed nonzero lower tail \(v_0\), the relation is
\[
 T^2=v_0/[3(\alpha-1)U].
\]
The right side has a simple pole at \(\alpha=1\); the plane curve after clearing the denominator is geometrically integral. At that pole \(T\) has order \(-1\) in a ramified parameter, \(x\) has order \(-3\) and \(y\) order \(-2\), so \(K(e)\) has a nonzero pole. Consequently fixing \(K(e)\) cuts the fixed-\(v_0\) curve in only \(O(1)\) points by Bézout. These proofs are uniform in the actual label values and in all sufficiently large \(Q\).

Greedily retain \(\gg Q\) signed-raw-private native rows in the chosen \(K\) bin using the four-slot multiplicity bounds. Cubing is still a permutation at \(Q\). Between any two such rows upper \(N(e,c)=0\) but upper \(D(e,c)\ne0\) by the actual \(N+D\) identity and privacy: equal raw gaps at equal \(K\) would give equal or signed-reflected upper chords. The lower \(D\)-bad graph has bounded common neighborhoods on the real native dictionary as in the previous lower-denominator comparison. Its \(O(Q^{3/2})\) edges can be avoided in an independent set of size \(\gg \sqrt Q\). Take \(2m\) such rows for the additional native assignments. Adding this fourth prime to the same CRT construction is allowed because its assignments are independent of the old \(q^2p_Ep_F\) assignments. Every literal \(V\) has \(Q\) in its actual reduced numerator by the upper \(N\) zero, the protected verticals, and the absence of any lower compensating pole. All three additive poles and the **original \(q\)** polar gauge table stay unchanged. This optional extension shows that merely adding a distinct literal numerator mark cannot by itself eliminate either actual q-carry exception.

[Regression](../experiments/support-ordinary-true-carry-templates.js) constructs both genuine affine and genuine quadratic examples with \(m=8\) per shore, \(64\) distinct positive roots and \(64\) physical cross edges per example, exact scalar \(2\), primes \((p_E,p_F,q)=(461,563,719)\), literal three additive poles and q-unit Mellin factors on every edge. It additionally uses \(Q=1433\), an occupied native curvature bin of size 1428 before pruning, and a distinct literal numerator prime on every retained physical edge, while verifying that both actual q phases remain as in the table. It tests the explicit CRT choices, not the optional generic exact avoidance lift.
