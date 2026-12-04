# All good primes: an irreducible cubic lift excludes the literal one-cell principal surface

**Theorem (original modular common-neighbour chart, not characteristic-zero exactification).** In the two-reference, one-cell problem (2) in [the preceding literal B09 analysis](https://github.com/Su-long-ai/math/blob/70e5b0c39aeb034095682a2999a9e9b47f4a8899/notes/support-b09-one-cell-nonrational-head-dominance.md), the live common-principal variety has **no component dominating the candidate first chord plane**, for every characteristic \(0\) or \(p>3\) on the stated clean reference chart. There is **no** inertness/discriminant-character condition and no exceptional list of large split primes. The key is irreducibility of the WHOLE specialized divisor lifted by a cubic, not a choice among its formal branches. This settles the dimension-two all-cell escape in the [fixed-word parallel-necklace reduction](https://github.com/Su-long-ai/math/blob/14f1d546c79d1c21c80aeb3ba5c9a85f70bff114/notes/support-parallel-necklace-cyclic-rank-one-b09-escape.md) for clean references. It gives the square-root-type graph bound for the full corresponding short-C4 principal graph, but not its missing final half-power.

**Actual equations.** Work over a field k of characteristic not 2 or 3; geometric components below are over its algebraic closure. Put \(f(z)=z^3+\kappa z,\ Q(z,w)=z^2+zw+w^2+\kappa,\ d(z,w)=f(z)-f(w)\) and for a chord \(a=(x,y)\) write the actual gauge-free multiplier
\[
 \phi(a,(z,w))=
 \frac{\big((x-y)Q(z,w)-(z-w)Q(x,y)\big)(f(z)-f(x))}
      {(z-x)Q(w,y)-(w-y)Q(z,x)} .
\]
The references are \(a_i=(x_i,y_i), b_i=(X_i,Y_i)\), with \(w_i=\phi(a_i,b_i)\) live nonzero; \((c,e)=((u,v),(z,w))\) satisfies
\[
 d(e)=d(c)+T,\qquad w_i\phi(c,e)=\phi(a_i,c)\phi(b_i,e),\quad i=1,2.
 \tag{1}
\]
Here T is the same original physical increment (using its reduction in k); the proof includes \(T=0\) in k even when the actual integer increment is nonzero. Assume nonzero native gaps and native chord scores, \(f(x_1),f(x_2),f(X_1),f(X_2)\) pairwise distinct, and \(f'(x_1)f'(X_1)f'(Y_1)\ne0\). One may retain all the preceding clean disjoint-reference conditions. No inequality between \(Y_1,Y_2\) or between \(X_1-Y_1,X_2-Y_2\) is needed in the primitive-branch argument.

**Step A: specialization.** Suppose that a live component dominates \((u,v)\). Take a finite algebraic generic multisection if necessary, extend scalars to \(\bar k\), and extend the discrete valuation \(u=\alpha\) with \(v\) transcendental in the residue field. Here \(\alpha\) is *any* root of \(Q(u,x_1)\). Since \(f'(x_1)\ne0\), \(\alpha\ne x_1\), and \(f(\alpha)=f(x_1)\). The root need not be nonrational or simple. The literal numerator makes \(\phi(a_1,c)\) of positive valuation, while \(\phi(a_2,c)\) is a unit: their other numerator/denominator factors at the specialization have nonzero leading \(v^2\) coefficients. Therefore taking the ratio of the two equations (1) gives a pole of \(\phi(b_1,e)/\phi(b_2,e)\).

We recall the valuation check, to keep its valid scope explicit. If e diverged here, \(d(e)\) has nonzero finite generic residue \(f(x_1)-f(v)+T\); both coordinates must have the same pole order. At primitive \(w/z\) the switch denominator has order \(z^3\) and the ordinary determinant order \(z\) (since \(Q(z,w)=d(e)/(z-w)\)); both reference phases have order \(z\). At \(w/z\to1\), \(z-w=O(z^{-2})\), both switch denominators have nonzero leading coefficient \(-2(X_i-Y_i)z^2\), both phases have order \(z^3\). Their ratio is a unit, impossible. Thus \(z,w\) specialize to finite elements algebraic over \(\bar k(v)\).

The specialized first switch denominator
\[
 B_1(z,w)=(z-X_1)Q(w,Y_1)-(w-Y_1)Q(z,X_1)
\]
must vanish. Otherwise \(\phi(b_1,e)\) is finite and \(\phi(b_2,e)\) must vanish, so (1) requires \(\phi(c,e)\) to have positive valuation. If it was the second reference head numerator \(f(z)=f(X_2)\), the head factor of \(\phi(c,e)\) is nonzero; on the residue curve, as \(v\) diverges, \(z\) is constant and \(w/v\to\rho,\rho^3=1\). For \(\rho\ne1\) the other numerator has leading \((\rho-\rho^2)v^3\); for \(\rho=1,\ w-v=O(v^{-2})\) and its leading term is \(-2(z-\alpha)v^2\ne0\). If it was the other second-reference numerator, \(d(e)/(z-w)^2=d(b_2)/(X_2-Y_2)^2\) is a nonzero constant while \(d(c)/(u-v)^2\sim-v\) on the residue curve, so the corresponding numerator at \((c,e)\) cannot vanish. Here \(z\) cannot be bounded: \(d(e)\) has order \(v^3\) and its gap order \(v^{3/2}\), incompatible with one bounded coordinate. This excludes both alternatives even if another rational factor also specializes at a pole. We therefore obtain
\[
 B_1(z,w)=0,\qquad f(v)=f(x_1)+T-f(z)+f(w).                  \tag{2}
\]
As v remains transcendental, the specialized point is generic in a curve in (2).

**Step B: (2) is geometrically irreducible.** For \(s=X_1,Y_1\), use the two degree-two separable covers
\[
 \Psi_s(Z)=Q(Z,s)/(Z-s)=Z+2s+f'(s)/(Z-s).
\]
Their branch values are \(3s\pm2\sqrt{f'(s)}\). The unordered branch pairs are different since their means \(3X_1,3Y_1\) are different. Hence the corresponding quadratic function fields over \(\bar k(\Psi)\) are distinct and linearly disjoint. Their fibre product has irreducible generic fibre over the common line, so \(B_1=0\) is geometrically irreducible: the two maps are finite on the projective lines and there is no extra vertical/horizontal component from clearing the denominators (\(f'(X_1)f'(Y_1)\ne0\)). These covers are unramified at each simple pole.

On the \((\infty,\infty)\) branch of its normalization, z is a local simple pole and \(w=z+2(X_1-Y_1)+O(1/z)\). The right side of the cubic equation in (2) has a pole of **exact order two**, since its leading coefficient in \(z^2\) is \(6(X_1-Y_1)\ne0\). It cannot equal \(f(v_0)\) for any rational function \(v_0\) in the base curve's function field: every pole of a value of f has order three times the pole order of its argument. The cubic in v thus has no root and is irreducible over that field. It is monic, so the affine cover above the irreducible curve has no vertical component either. This is the crucial extra fact: a rational identity true at the specialized generic residue of (2) holds on this entire irreducible curve, not only on a selected asymptotic branch.

**Step C: force a forbidden primitive branch even for split primes.** At \((z,w)\to(X_1,\infty)\) the base map is again unramified and \(t=1/w\) is a local parameter. Write \(U=v/w\). The new equation becomes
\[
 U^3+\kappa t^2U=1+\kappa t^2+
              (f(x_1)+T-f(z))t^3 .
\]
Over \(\bar k\) there are three simple roots modulo t. Every root lifts; on the irreducible curve take one with \(w/v\to\rho\ne1,\ \rho^3=1\). The two reference constants ensure \(f(X_1)\ne f(\alpha),f(X_2)\). There is no vanished literal denominator identically along this branch. Indeed \(Q(w,v)=(f(w)-f(v))/(w-v)=O(1/v)\), so the switched denominator of \(\phi((\alpha,v),(z,w))\) has order \(v\) from \(-(w-v)Q(X_1,\alpha)\ne0\). Its determinant numerator has leading \((\rho-\rho^2)v^3\ne0\), and its head factor tends to \(f(X_1)-f(\alpha)\ne0\). Consequently \(\phi(c,e)\) has order \(v^2\). In comparison \(\phi(b_2,e)\) has finite nonzero limit \((X_2-Y_2)(f(X_1)-f(X_2))/(X_1-X_2)\), and \(\phi(a_2,(\alpha,v))\) has finite nonzero limit \((x_2-y_2)Q(\alpha,x_2)\). The second equation of (1) is impossible as a rational identity on (2). This contradicts dominance over every good characteristic including split primes.

**Physical price and wedge ledger.** A proper projected algebraic subset of the chord plane here is covered by boundedly many curves/points of bounded degree (all equations and ambient dimensions fixed, after inverting clean factors). On the actual bank-first root-injective dictionary it contains \(O_P(n)\) actual ordered source chords, by slicing a plane polynomial and treating its boundedly many vertical lines separately. A source chord determines the exact integer score of the second chord by the original T, leaving \(L=M^{o(1)}\) possibilities at nonzero exact scores. For a fixed bounded increment word, the exact initial score similarly determines every subsequent actual chord up to L choices. Thus any one clean slot gives \(O(Ln)\) all-cell common neighbours. Masks such as full-support holes only remove candidates.

For short C4 use **one** actual principal identity: on \(E=(c_{02},e_{02})\), \(F=(c_{13},e_{13})\) the literal \(H_1=1\) is precisely (1) for one reference, after using the same chord orientation and negating the increment if the physical convention uses \(P(y)-P(x)\). Common F for two fixed E's supplies the two equations; do not confuse these with the *other* independent C4 test \(H_2=1\), or assume a shared adjacent necklace state where none exists. That second test only thins the genuine short graph. For either fixed-word/level graph with N vertices, the derivative-critical reference vertices (boundedly many root residues at a designated slot) are \(O(Ln)\). For each ref the conflicting reference partners sharing any specified root/score at these slots are \(O(Ln)\) by root/score injection and the actual shifted binary divisor readout. If necessary first remove bad individual references from both sides, with \(O(LnN)\) edges. In a bipartite wedge count of the remaining principal graph clean pairs have \(O(Ln)\) codegree and the \(O(LnN)\) conflicting pairs have at worst N, so
\[
 e(G)\ll L(N^{3/2}n^{1/2}+N+nN).
\]
For \(N\ge n\) the last term is subsumed by the first; for smaller N the trivial \(N^2\) is sufficient. In particular this is the **unconditional clean-chart version** of the formerly generic common-neighbour bound at the actual native prime. It is a half-power gain at \(N\asymp n^2\), not the wished-for full power and not the main proof.

**Live successor.** On long chains, two adjacent positions each now restrict the shared candidate chord to a bounded-degree projected curve (apply the opposite orientation when auditing reverse projection, or use the earlier two-sided projection alternative). Distinct incoming/outgoing irreducible components would give boundedly many residue candidates, hence L actual chains. A persistent shared curve still needs an arithmetic or incidence argument respecting the two actual reference chains and fixed word. On a graph with average degree exceeding \(Ln\), reference pair relations of maximum degree \(Ln\) may be excluded *within each candidate's neighbour roster* (at most \(Ln\deg(v)\) such ordered wedges), instead of charging every bad pair N. Neither a universal middle-curve transversality nor a positive mass on a signed mode has been shown. On the short graph two principal tests are generally not adjoining positions of a single chain.

[Exact split-prime Laurent regression](../experiments/b09-irreducible-cubic-residue-branch.js): 551 actual split head-root parameter selections, 3306 successful primitive-branch checks, ten primes, \(\kappa=0,-3,7\), increments including zero. This verifies the series arithmetic; the uniform irreducibility and codegree statements are the proofs above, not conclusions from finite samples.