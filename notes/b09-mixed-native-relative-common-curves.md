# Relative additive–Mellin receiver: remove the native equal-gap and cubic-resonance exclusions

This is an extension of an existing \(O(nM^\varepsilon)\) physical receiver, not the first such upper bound and not the missing positive lower. It works with the **original shared finite-field groups** and arbitrary prescribed native labels; it does not identify a modular fibre with an exact rational fibre. The [previous true-root proof, (1)](support-relative-full-word-true-root-receiver.md) excluded equal second-leg gaps and two cubic-resonance cases. The irreducible-divisor method removes these restrictions on the original live chart for every \(p>3\), even when the reduced true increment vanishes.

Use exactly the notation and orientation of (2) in the previous true-root note. Fixed source rows have chords \(a_i=(x_i,y_i),b_i=(X_i,Y_i)\), source scores \(G_i,G_i-T\) and gaps \(j_i,J_i\), for \(i=1,2\). Target chords are \(c=(u,v),e=(z,w)\), with scores \(s=f(u)-f(v)\), \(s-T=f(z)-f(w)\), where \(f(z)=z^3+\kappa z\). Let \(Z((x,y),(u,v))=(u-x)/(x-y-u+v)\). If \(Z_i=Z(a_i,c)\) and \(Z_i'=Z(b_i,e)\), set
\[
 \mathcal A=(G_1-s)Z_1-(G_2-s)Z_2,\qquad
 \mathcal B=(G_1-s)Z'_1-(G_2-s)Z'_2 .
\]
The specified relative additive label is \(\mathcal A-\mathcal B=h\); the relative multiplicative label is
\[
 q_*=\frac{G_1-T}{G_2-T}
     \frac{\theta(a_1,c)}{\theta(a_2,c)}
     \frac{\theta(b_1,e)}{\theta(b_2,e)}
 =\frac{G_2}{G_1}
     \frac{\phi(a_1,c)}{\phi(a_2,c)}
     \frac{\phi(b_1,e)}{\phi(b_2,e)}\ne0.
\tag{1}
\]
The last equality is the actual source-score gauge \(\phi(a,b)=d(a)\theta(a,b)\); both second-leg source factors cancel. All nonzero scores and live masks of these formulas remain attached. The proof is over the algebraic closure of the observing field, not over a synthetic second prime.

**Geometric claim.** Suppose \(f(x_1)\ne f(x_2)\), \(f(x_1)-T\ne f(X_2)\), and \(f'(x_1)f'(X_1)f'(Y_1)\ne0\). For every \(h,q_*\ne0\) with h *also allowed to be zero*, no live component dominates the first physical chord plane \((u,v)\). In particular this does not impose \(J_1\ne J_2\), impose either of the old cubic inequalities, or require that \(f(x_1)-T-f(X_2)\) be a nonresidue.

Suppose otherwise. Choose a root \(\alpha\) of \(Q(u,x_1)\), \(Q(u,x)=u^2+ux+x^2+\kappa\), and specialize \(u=\alpha\) with v transcendental in an extension of its divisorial valuation on a dominating multisection. Then \(\alpha\ne x_1\), \(f(\alpha)=f(x_1)\); the first \(\phi(a_1,c)\) vanishes and \(\phi(a_2,c)\) is a unit. As in [the all-prime principal proof, Step A](b09-all-prime-irreducible-residue-curve.md), \(\phi(b_1,e)/\phi(b_2,e)\) must have a pole; e is finite at this specialization, since the quotient is a unit at infinity of any nonzero finite score fibre, on both equal- and primitive-ratio branches. At finite e, a pole of this ratio implies at least one of the following three polynomial divisors:
\[
 B_1=(z-X_1)Q(w,Y_1)-(w-Y_1)Q(z,X_1)=0,\quad
 f(z)=f(X_2),\quad J_2 Q(z,w)-(z-w)Q(X_2,Y_2)=0 .
\tag{2}
\]
This step uses *only* the relative multiplicative equation, not individual Mellin projections or extra gauges.

After specialization the exact residue score constraint is
\[
 f(v)=f(x_1)-T-f(z)+f(w).
\tag{3}
\]
The first additive function has asymptotic \(\mathcal A=(x_2-x_1)v^2+O(v)\) at any pole of v, with nonzero leading coefficient. We inspect the three possibilities of (2).

* On \(B_1=0\), (3) defines the geometrically irreducible cubic lift proved in Step B of the preceding note. Its proof applies with T negated: the pole on its \((\infty,\infty)\) branch is still exactly two. Above \((z,w)\to(X_1,\infty)\), it has *all three* branches \(w/v\to\rho,\ \rho^3=1\). On each, \(s\sim-v^3\) and \(J_i-(z-w)\sim\rho v\), so
  \[
  \mathcal B/v^2\longrightarrow (X_2-X_1)/\rho .
  \]
  The specialized identity \(\mathcal A-\mathcal B=h\) on that irreducible curve would force \(x_2-x_1=(X_2-X_1)/\rho\) for all three \(\rho\), impossible even if \(X_2=X_1\).
* If \(f(z)=f(X_2)\), z is constant in the residue field and \(f(v)-f(w)=f(x_1)-T-f(X_2)\ne0\). This last curve is geometrically irreducible: with \(r=v-w\), its centre satisfies \(3(v+w)^2=4C/r-r^2-4\kappa\) for \(C\ne0\); the rational function on the right has a simple pole. The curve again contains all three branches \(w/v\to\rho,\rho^3=1\), by the same simple cubic lift at infinity, and the same comparison of leading coefficients gives a contradiction.
* On the remaining determinant divisor, write \(g=z-w\); it yields \(d(e)=\gamma g^2\) with \(\gamma=d(b_2)/J_2^2\ne0\). From (3), g has growth order \(v^{3/2}\) and both z,w are \(O(g)\): explicitly \(3(z+w)^2=4\gamma g-g^2-4\kappa\). For both sources \(Z'_i=O(1)\), and \(Z'_1-Z'_2=O(1/g)\) by expanding \((z-X_i)/(J_i-g)\). Therefore \(\mathcal B=O(g)=O(v^{3/2})\), incompatible with the nonzero \(v^2\) leading term of \(\mathcal A\), again without any assumption on equal gaps.

These are valuations on the actual specialized curves. The additive denominators do not vanish identically there: g diverges on the displayed branches, and the first-leg gaps are finite against transcendental v. Thus the specialized additive identity is a genuine rational identity, including in the event that several multiplicative factors vanished. This proves non-dominance.

**Physical and weighted consequences.** Bounded-degree elimination gives a proper bounded-degree plane locus for the first target chord. On any globally raw-injective good-prime dictionary it has \(O(n)\) actual choices by slicing the two raw coordinates (including vertical components). The original **integer** \(t\) fixes the other true score, with \(O(M^\varepsilon)\) oriented chord lifts on the nonzero chart. This is valid for every chosen native additive value h and full native \(q_*\); it does not assert thinness given only a quadratic character of \(q_*\).

The failed distinct-score comparisons above, and their reverses when needed, have two-way physical degree \(O(nM^\varepsilon)\) per source on the indicated dictionary: fix an actual partner head from its cubic congruence (at most three raw lifts by injectivity), choose its mate in A, and recover the complementary chord from the exact nonzero score. There are \(O(nM^\varepsilon)\) rows containing one designated derivative-critical reference endpoint by the same count. For a pair containing just one of these latter rows, swap row roles so that the other is reference 1 (replace h by \(-h\) and \(q_*\) by \(q_*^{-1}\)); requiring both directions of the cheap distinct-score conflicts is harmless. The pairs of two derivative-bad rows have degree \(O(nM^\varepsilon)\), too. As usual if non-live inputs are allowed rather than masked, handle their original weights rather than silently declaring them negligible.

Hence on the full live physical matrix, for its original pair pads/weights W and one *shared* uniformly averaged native \(\psi,\chi\) over the additive and multiplicative groups, respectively,
\[
 \mathbb E_{\psi,\chi}\,\|W\odot\psi(H)\chi(Q)\|_{S^4}^4
 \ \ll\ nM^\varepsilon
 \left[\sum_i\left(\sum_j|W_{ij}|^2\right)^2+
       \sum_j\left(\sum_i|W_{ij}|^2\right)^2\right].
\]
Indeed for good row pairs, native orthogonality groups target columns in the joint relative cells above. Cauchy on each cell gives the column term. For the physical two-way row-conflict graph, use the trivial row Cauchy followed by the maximum-degree Schur bound on squared row norms. This is not a bound for an individual pair of characters, not a transfer between finite and rational squareclasses, and supplies no positive original lower for the twist. The previous proof already obtained this aggregate inequality after paying its extra cheap conflicts. The new information is that these particular equal-gap and cubic-resonant source pairs also have the actual joint-fibre bound *before* the coarser conflict majorant.

[Exact regression on actual equal-primed-gap source rows](../experiments/b09-mixed-native-equal-primed-gap.js): four good primes, four cubics, 12 nonzero full projectors (including \(q_*=1\)); true equal integer carry and all 12 raw / score residues verified. See also the broader [split-prime branch regression](../experiments/b09-irreducible-cubic-residue-branch.js).