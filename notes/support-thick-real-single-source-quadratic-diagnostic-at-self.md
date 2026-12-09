# A thick genuine original source can have quadratic diagnostic only at the true sparse self scale

For every sufficiently large prime \(p\equiv11\bmod12\) there is a finite set of **positive integers**, with \(n\asymp p\) and signed-injective actual cubic scores modulo \(p\), and one genuine four-root source \(E=(a,y;A,Y)\), with these properties for \(f(z)=z^3\):

* Its entire nonzero-exact-lag native target stock at this \(p\), after the usual eight-distinct/literal unit gates, has \(W\asymp p^2\) actual weighted octets with original weights identically \(+1\). Every one has the **same nonzero exact integer lag**. The true old pooled self for this single source is \(\sqrt W\asymp p\).
* For **each** of the two original target-bit values \(\epsilon=\chi_p((b-v)(B-V))\), the sum of the literal signs \(\chi_p(H'I)\) on that bit is \(O(p^{3/2})\). At least one bit class has \(\asymp p^2\) old mass. Thus in that thick true class its [original Gauss-weighted diagnostic](https://github.com/Su-long-ai/math/blob/a045099c/checkpoints/original-one-odd-square-clock-native-quadratic-diagnostic.md), with factor \(\tau_p/(p-1)\), has magnitude \(O(p)\): **at most constant times its own source-pooled self**, while its old positive mass divided by \(\sqrt p\) has size \(\asymp p^{3/2}\). No choice of phase based on \(E,p,\epsilon\) changes that comparison. Holding only \(E,p\), without the bit cut, also gives it.

This is not merely a completed finite-field test or the [two-candidate example](https://github.com/Su-long-ai/math/blob/9dd778cc6454040070f1995c34aae9dab68eb925/notes/support-original-quadratic-zero-at-fixed-real-source-and-prime.md). Both endpoint families have order \(p\) actual integer completions. **It is not a counterexample to the scalar theorem, which stays open**: the absolute raw heights in the construction are unrestricted, only one source and \(O(n^2)\) of its octets have been described, and neither the global super-\(n^5\) hypothesis nor the project's height/divisor margins are asserted. Nor does this say that the other nonprincipal responses of the odd-square clock must themselves be small; it concerns precisely the displayed quadratic sufficient statistic.

## 1. An induced matching in the native cubic-score line

Write \(\chi=\chi_p\). Cubing is bijective since \(p\equiv2\bmod3\). A point \((x,y)\) of \(x^3-y^3=1\) is indexed by \(z=x^3\), with endpoint scores \(z,z-1\). Start with
\[
      \chi(z)=\chi(z-1)=1,\qquad \chi(z+1)=\chi(z-2)=-1 .
\]
Give a score \(w\) the additional two-bit label \((\chi(w-3),\chi(w-7))\). Define two candidate families by the labels of \((z,z-1)\):
\[
 \mathcal U: ((+,+),(+,-)),\qquad
 \mathcal V: ((-,+),(-,-)).
\]
Each family's size is \(p/256+O(\sqrt p)\) with absolute constants. These are eight prescribed quadratic signs at the distinct shifts \(-1,0,1,2,3,4,7,8\); expand the indicators away from their finitely many roots. Every nonempty product of distinct linear factors is a nonsquare over the algebraic closure and its complete quadratic sum is \(O(\sqrt p)\) with bounded degree, by the double-cover form of the Hasse–Weil bound. For instance the [standard smooth projective curve bound, Theorem 3.12](https://www.mathe2.uni-bayreuth.de/stoll/teaching/ArithHypKurven-SS2019/Skript-ArithHypCurves-pub-screen.pdf) gives this directly on normalizations.

All score endpoints are distinct: within a given endpoint role the parametrization is injective and the four roles have different labels. No two are opposites because they are all squares and \(-1\) is a nonsquare. Also there are **no other differences \(+1\)** on this whole palette. The points outside the two ends of each selected adjacent pair, \(z+1\) and \(z-2\), are nonsquares, hence missing. Thus these families together form an induced matching for score difference one. This step is important if one wants the entire old source, not a target selection that may ignore compensating records.

## 2. Simultaneous positive integer lifts of all chosen residue pairs

Here is a uniform realization lemma for this special curve. For any finite list of affine points of \(x^3-y^3=1\) over the same \(p\equiv11\bmod12\), choose positive integer lifts of **all** the pairs, with their precise residues, all with a single common nonzero **integer** cube difference \(D\equiv1\bmod p\). There is no height bound in this claim.

Indeed the smooth projective cubic with flex at infinity has exactly \(p+1\) rational points (one affine solution per \(x\), and one rational point at infinity). Its elliptic group over \(\mathbf F_p\) is cyclic. To check this, its Weierstrass form is \(v^2=u^3-432\) (for \(x^3-y^3=d\), the substitution \(u=12d/(x-y),\ v=36d(x+y)/(x-y)\) gives \(v^2=u^3-432d^2\)). There is exactly one nonzero rational 2-torsion point since cubing is bijective. If the group were not cyclic its invariant factors would include a full rational \(\ell\)-torsion for some prime \(\ell\mid p+1\). The Weil pairing gives \(\ell\mid p-1\) as well, hence \(\ell=2\), contrary to the unique nonzero 2-torsion point. There are no \(p\)-primary invariants here.

Choose a generator residue, which is affine since the flex is the identity, and lift its two coordinates to integers \(x_0>y_0>0\). By CRT also arrange \(D_0=x_0^3-y_0^3\equiv1\bmod5,11\), e.g. take \(x_0\equiv1,\ y_0\equiv0\) at those auxiliary primes. Then \(E_{D_0}:x^3-y^3=D_0\) has good reduction at \(p,5,11\), and \(P=(x_0,y_0)\) is of infinite order over \(\mathbf Q\). Indeed good reduction injects prime-to-residue-characteristic torsion; the group orders at 5 and 11, where cubing is again bijective, are 6 and 12. A rational torsion order must divide 6 by applying both reductions one primary part at a time. But the reduction of \(P\) at \(p\) has order \(p+1>6\).

Every desired residue is the reduction of some multiple \(rP\); so are all \((r+(p+1)m)P\). The real group of \(E_{D_0}\) is a connected compact one-dimensional Lie group (the real Weierstrass cubic has just one real root), hence a circle. The multiples of its infinite-order point \((p+1)P\) are dense. Each desired residue therefore has a rational representative with \(x>y>0\), a nonempty real open arc. Its affine coordinates are \(p\)-integral because its reduction is an affine point of the smooth projective model. Clear all rational denominators simultaneously by a positive integer \(L\equiv1\bmod p\) (none is divisible by \(p\)); the cube differences are now all \(D=L^3D_0\) and the prescribed residues are unchanged. This proves the physical lift. The large unconstrained \(L\) is exactly why this argument must not be read as a height-independent counterexample to a divisor-loss theorem.

Reserve a pair \((a,y)\) from \(\mathcal U\) and a pair \((Y_0,A_0)\) from \(\mathcal V\) for the source, before using the other pairs as targets. Choose them so \(j=a-y\not\equiv r=A_0-Y_0\bmod p\): with a fixed nonzero gap, the equation for a curve pair is quadratic, excluding at most two choices of the second reserve. Use any ordinary dilation \(\lambda>1,\ \lambda\equiv1\bmod p\), e.g. \(p+1\). In the actual integer palette keep the first reserve fixed, scale the second reserve by \(\lambda\), scale all the remaining upper pairs in \(\mathcal U\) by \(\lambda\), and keep all the remaining pairs in \(\mathcal V\) fixed. The true source is now \(E=(a,y;\lambda A_0,\lambda Y_0)\); denote its lower actual entries simply by \(A,Y\). The true upper mates \((b,v)\) from \(\mathcal U\) have cube difference \(\lambda^3D\), and the lower mates \((B,V)\) are the *reversals* of the fixed \(\mathcal V\) pairs, of cube difference \(-D\). They give the same nonzero integer lag
\[
                  t=D(1-\lambda^3),\qquad p\mid t.
\]

Conversely the upper mate must have modular score difference \(+1\) and the lower mate \(-1\). The induced matching leaves just the declared pairs or their reversals. Any fixed upper or scaled lower gives exact zero lag; any other use of a reserve repeats a source root. The other pairs are pairwise distinct in signed cubic score and therefore give eight distinct actual roots. Thus, before the fixed finite/unit gates below, the **entire** nonzero-lag fixed-\((E,p)\) stock is the product of these two real families; there is no other exact lag hiding at this source or prime.

## 3. The actual crossed sign, on the actual lifted stock

Work at this single prime. Write \(B_x=b-a,\ u_x=v-y,\ k=b-v,\ g_x=b^3-a^3,\ j=a-y,\ r=A-Y\), and on the lower curve \(B^3-V^3=-1\) put \(D_1=B-A,\ w=V-Y,\ k_z=B-V,\ g_z=B^3-A^3\). The actual two readings are
\[
 H'=(g_z-g_x)(B_xu_x-D_1w)/((D_1-B_x)(w-u_x)),\qquad
 I=2(j-r)(k-k_z)(jk-rk_z)\,k k_z .
\]
Indeed the true upper and lower source score differences reduce to \(+1,-1\). All individual gaps \(j,r,k,k_z,B_x,u_x,D_1,w\) required from distinct raw roots are units.

Fix a true upper target, and set \(B_0=A+b-a\). Apart from \(O(1)\) exceptional upper targets, \(z_0=B_0^3+1\) is nonzero and differs from the eight mask shifts; cubing is bijective and \(b\) indexes the upper targets injectively. Over \(B=B_0\) the lower curve has three geometric \(V\)'s with \(V^3=z_0\), exactly two outside \(\mathbf F_p\). At either of those two, \(B-B_0\) is a simple uniformizer since \(3V^2\ne0\). The genuine additive numerator has
\[
 g_z-g_x=3(b-a)(A-a)(A+b)\ne0,\qquad
 B_xu_x-D_1 w=B_x(u_x-w)\ne0 .
\]
The first uses signed raw injectivity, the second the nonrational \(V\). All factors of \(I\) are nonzero: the excluded values of \(V\) from \(k_z=0,\ k_z=k,\ rk_z=jk\) all lie in \(\mathbf F_p\), and so does the value causing \(w=u_x\). Thus \(H'I\) has a genuine **simple pole** at each of these two places. The same is true after multiplication by the optional target-bit factor \(k k_z\). Every factor \(z-h=V^3-h\) occurring in the lower-family mask is finite and nonzero there, by the cut on \(z_0\).

Consequently for either bit weight (no factor or the factor \(k k_z\)), and for every term in the expansion of the lower family's eight quadratic-character conditions, the resulting rational function on the smooth elliptic curve is geometrically nonsquare. Its numerator/denominator degrees are bounded absolutely, independent of the upper target and \(p\). The normalized double cover adjoining its square root is geometrically irreducible; tame Riemann–Hurwitz bounds its genus by an absolute constant from the bounded pole/zero degrees. Hasse–Weil on the base and double cover now gives \(O(\sqrt p)\) for the complete quadratic sum, since their rational point counts differ by this sum up to \(O(1)\) deleted poles/branch points. Restore the mask and remove its reserved source pair and any finite poles/zero readings: this changes the estimate by \(O(1)\) per ordinary upper target. Indeed the simple-pole certificate makes \(H'\) nonconstant and nonidentically zero, and \(I\) and its individual nonconstant gap factors are not identically zero. Hence only \(O(1)\) lower points per such upper target are lost. The \(O(1)\) exceptional upper targets can cost \(O(p)\) in all.

Summing these \(O(\sqrt p)\) row bounds over \(O(p)\) upper targets bounds both \(\sum\chi(H'I)\) and \(\sum\chi(H'I)\chi(k k_z)\) by \(O(p^{3/2})\). Taking their half-sum/difference proves the statement in **each** target class. There are \(\asymp p^2\) honest surviving pairs since the full two families have \(\asymp p\) members each and only \(O(p)\) pairs were removed; the larger bit class retains \(\asymp p^2\). This proves the stated comparison to that class's own self scale.

[Finite residue regression](https://github.com/Su-long-ai/math/blob/8b86f33bf758d0ee54dc4dcc1bf749fffdee2696/experiments/check_thick_source_induced_sign_bank.js) independently checks the prescribed score coloring, induced matching and original signs, which the realization lemma lifts to actual integers. For \(p=67043\) it obtains 262 upper and 289 lower non-reserve pairs, nine deleted entries, with \((W,\sum\chi(H'I))=(38473,61),(37236,188)\) in the two true bit classes. The code does not claim to print the potentially enormous positive integer lifts; their existence comes from the elliptic-group argument, not finite-field simulation.
