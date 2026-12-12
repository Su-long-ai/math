# One early secant reading costs the fifth scale through a true surface-intersection graph

**A receiver at the full fifth scale, not a supply of the single reading.** An individual source-to-target section is a surface, so a direct pointwise Bézout count is not sufficient. The gain instead comes from intersecting the surfaces of two different actual sources at the **same exact score**, then using the original source-target graph.

Let \(f\) be any fixed integral cubic, \(A\subset[1,M]\cap\mathbb Z\), \(n=|A|\), and let \(T=T_8(A)\). Work in fixed integral depressed raw coordinates. Thus the score on each coordinate is \(g(u)=u^3+\kappa u\), after multiplication of the original total by a nonzero fixed constant and adding/subtracting a fixed constant on both shores. A common reflection and change of sign if needed makes all but \(O_f(1)\) transformed actual roots lie in the positive increasing convex tail. Either use those positive coordinates throughout, or use the signed \(2+2\) recut with the negative slots represented by their negated depressed coordinates; \(g\) is odd. We always count equality of actual integer totals \(z=\sum_{i=1}^4 g(P_i)=\sum_i g(Q_i)\), not merely a modular equality.

After seeing a **whole true source** \(P\), choose an arbitrary rational affine-linear expression \(\ell_P(Y)\) on the target, and require its exact target equation
\[
                        G_P(Y)=\sum_{i=1}^4 P_iY_i^2+\ell_P(Y)=0.          \tag{1}
\]
An overall nonzero scaling of \(G_P\) is immaterial. One may also choose an arbitrary permutation of the four displayed source coefficients separately for every source. The number \(W\) of passing original ordered octets satisfies
\[
                       \boxed{\quad W\ll_{f,\epsilon}M^\epsilon n^{5/2}\sqrt T .\quad}       \tag{2}
\]
One obtains the same bound for any combination of (1) and the separate true source-gradient affine row described below. A list of at most \(J\) choices per source costs at most \(J\) in (2).

In particular, in the **positive recut** a single actual third-secant parameter prescribed after seeing only the source is already a fifth-scale receiver at subpower coverage. This is stronger than counting the raw points of one individual surface. It does not establish that any early chosen parameter, or small early menu, covers such a portion of arbitrary scalar excess.

## 1. Infinity classification for two different actual source weights

Write \(F_\infty(Y)=\sum_iY_i^3\) in projective \(\mathbb P^3\). For \(P,P'\) of nonzero actual signed coordinates, consider the two top quadrics
\[
          H=\sum P_iY_i^2,\qquad H'=\sum P'_iY_i^2 .
\]
Assume \(P'\) is not proportional to \(P\), and \(P_i\ne -P_j\) for distinct \(i,j\). Both assumptions hold for ordinary positive distinct same-score sources, and the second follows from the original proper raw roots in the signed recut. Put \(r_i=P'_i/P_i\). There is **no common curve component** of \(H=H'=0\) contained in the Fermat cubic \(F_\infty=0\). Check every ratio pattern:

* **Four distinct ratios.** The intersection is a smooth complete intersection of two quadrics: dependence of their gradients would force all nonzero coordinates into just one ratio class, and one coordinate cannot solve even \(H=0\). It is connected over \(\overline{\mathbb Q}\), for instance by the standard Koszul sequence of the projective complete intersection giving \(H^0(\mathcal O)=\overline{\mathbb Q}\); hence it is geometrically integral. If \(F_\infty\) vanished on it, its degree-three element would be \(L_1 H+L_2 H'\) with linear forms \(L_1,L_2\), by the same ideal sequence twisted to degree three. If \(i\ne j\), the coefficient of \(Y_i^2Y_j\) says \(P_i (L_1)_j+P_i'(L_2)_j=0\). For fixed \(j\) there are two distinct ratios among the three \(i\ne j\), so both linear coefficients for \(Y_j\) vanish. This cannot yield the nonzero Fermat cubic.
* **One repeated pair and two other classes.** Relabel \(r_1=r_2=r\), with \(r_3,r_4\) distinct from each other and \(r\). Subtract \(rH\) from \(H'\), obtaining \(P_3(r_3-r)Y_3^2+P_4(r_4-r)Y_4^2\). Its two planes are \(Y_3=tY_4\) for the two nonzero values \(t\) with \(t^2=-P_4(r_4-r)/(P_3(r_3-r))\). In each plane the remaining conic is
\[
       P_1Y_1^2+P_2Y_2^2+(P_3t^2+P_4)Y_4^2=0 .
\]
The third coefficient is \(P_4(r_3-r_4)/(r_3-r)\ne0\), so the conic is geometrically irreducible. The Fermat restriction is \(Y_1^3+Y_2^3+(t^3+1)Y_4^3\): if \(t^3+1\ne0\) it is a smooth plane cubic, and if \(t^3+1=0\) it is a union of three lines. Neither contains this conic.
* **One triple and one other class.** The analogous subtraction gives \(Y_4^2=0\) up to a nonzero factor. Its reduced support is the plane \(Y_4=0\); inside it \(H\) is a smooth diagonal conic, and \(F_\infty\) a smooth plane cubic. Nonreducedness of the squared plane does not enlarge the common support.
* **Two pairs.** Linear combinations give \(P_1Y_1^2+P_2Y_2^2=P_3Y_3^2+P_4Y_4^2=0\). Its four lines have \(Y_1=tY_2,\ Y_3=sY_4\) with \(t^2=-P_2/P_1,\ s^2=-P_4/P_3\). On a whole such line the Fermat cubic can vanish only if both \(t^3=s^3=-1\). As \(t^2\) and \(s^2\) are real, this would force \(t=s=-1\), hence \(P_1=-P_2,P_3=-P_4\), excluded. In the positive case they are already purely imaginary.

If actual affine targets shared a two-dimensional component of \(F(Y)=z,\ G_P(Y)=G_{P'}(Y)=0\), its projective closure would meet the hyperplane at infinity in a curve, contained in all three top equations. The classification forbids this. Thus common true targets lie in dimension at most one and bounded degree (three equations of degrees \(3,2,2\)); one nonconstant coordinate per curve component bounds the number by \(O_f(n)\), also allowing boundedly many isolated points. This argument needs no integer-point estimate on a generic complete intersection surface.

## 2. Proportional exceptions, signed roots, and the global graph

Within the same exact score layer \(z\), two distinct positive sources cannot be proportional: \(F(tP)\) is strictly increasing between \(t=1\) and any other positive dilation in the same tail. For signed sources with the same sign convention, at \(z\ne0\) proportional signed sources \(P'=tP\) have at most three dilation values, since
\[
                   F(tP)=t^3\sum_i P_i^3+\kappa t\sum_i P_i=z
\]
is a nonconstant polynomial unless both coefficients vanish, incompatible with \(z\ne0\). If source coordinates are permuted before use as weights, there are still only \(O(1)\) proportional partners per source: first fix their permutation, and use the same one-variable sum condition. The nondegeneracy \(P_i\ne-P_j\) holds after removing all real repeated raw roots. A fixed early or late root in the \(O_f(1)\) discarded range costs \(M^\epsilon n^5\) over all octets by fixing that slot and bounding the opposite four-score multiplicity by \(M^\epsilon n^2\). A repetition across opposite signs cancels the root's score, costing at most \(n\) times the sixth moment, \(\ll M^\epsilon n^5\). Same-sign repetitions also cost at most \(M^\epsilon n^5\) by one fewer free raw root on one side. In the signed case the exact \(z=0\) stock costs \(M^\epsilon n^4\) because its four-root \(2+2\) multiplicity is the ordinary cubic fourth moment \(\ll M^\epsilon n^2\). These are actual scalar multiplicity bounds, not a claimed modular raw class cap.

At a fixed remaining score \(z\), let \(r_z\) be the true size of each shore list; for a chosen subroster use \(r_z\) as an upper bound on either side. If \(W_z\) passes, then squaring target degrees and using actual source codegrees gives
\[
                    W_z^2\ \ll\ r_z\bigl(W_z+n r_z^2+r_z^2\bigr).
\]
The diagonal costs \(W_z\), the nonproportional source pairs cost \(O(n)\) common true targets, and the \(O(r_z)\) proportional pairs each cost at most \(r_z\). Thus \(W_z\ll r_z+\sqrt n\,r_z^{3/2}\) and
\[
            \sum_z W_z
             \ll n^4+\sqrt n \bigl(\sum_zr_z^2\bigr)^{1/2}
                                  \bigl(\sum_zr_z\bigr)^{1/2}
             \ll n^4+n^{5/2}\sqrt T .
\]
Adding the separately priced \(M^\epsilon n^5\) exception gives (2) whenever \(T\ge n^5\); if \(T<n^5\), use \(W\le T\le n^{5/2}\sqrt T\) directly. For a menu, choosing the best row per source loses at most \(J\), even though the choices vary with the source.

## 3. Authentic finite, infinite and tangent secant readings

For true same-score \(P,Q\), put \(D_i=Q_i-P_i\), \(A_3=\sum D_i^3\), \(B_2=\sum P_iD_i^2\), and \(C_1=\sum(3P_i^2+\kappa)D_i\). Then
\[
 F(P+tD)-F(P)
   =t(t-1)\{A_3t+(A_3+3B_2)\},
                 \qquad A_3+3B_2+C_1=0 .
\]
A fixed finite third parameter \(\lambda\ne0\) therefore gives the exact extra row
\[
                   3\lambda B_2+(\lambda+1)C_1=0 .
\]
Its quadratic top after dividing by \(3\lambda\) is precisely (1). A prescribed infinity reading \(A_3=0\) means \(3B_2+C_1=0\), with the same top. In the positive convex tail, a true zero reading would require \(C_1=0\) and contradict strict convexity for \(Q\ne P\). Rulings for which the whole line lies on the cubic are **not** assigned an invented return parameter; for such a real target \(A_3=B_2=C_1=0\), so it satisfies a displayed extra row if explicitly selected by a separate test.

For signed variables, the zero reading is the actual tangent row \(C_1=0\). Price such rows separately. The two affine source hyperplanes can only have a two-dimensional common affine component if their gradients are proportional, or if their intersection plane is contained in the exact score cubic. The proportional gradient partners cost \(O(n)\) per source: choose one actual first coordinate of \(P'\), determine the proportionality factor from \(3P_1^2+\kappa\ne0\), then the remaining absolute coordinates are determined by their squares, with only bounded sign choices. The finitely many singular score levels are already harmless (\(r_z\ll M^\epsilon n^2\)): a singular point cannot be at infinity, and in the affine chart its four coordinates solve \(3Y_i^2+\kappa=0\), fixing a finite list of possible score values. On every other level the projective cubic threefold is smooth and contains no projective two-plane. Indeed if a plane is contained, the two transverse partial derivatives restrict to two quadrics on that plane with a common projective zero, making the cubic singular. Hence independent affine source hyperplanes meet \(F=z\) in a set of dimension at most one. The exceptional \(O(n r_z)\) proportional gradient pairs times at most \(r_z\) targets still enter the same graph estimate. If a menu uses both tangent and nonzero readings, bound the two populations separately.

## 4. Varying native primes and lower terms, without changing the top

There is an even broader modular supply hypothesis than naming a single \(\lambda\). For each fixed true source \(P\) and prime \(p\), let the test require the target to satisfy **any** chosen affine lower terms on the same known top form modulo \(p\):
\[
                     \sum_i P_iY_i^2+\ell_{P,p}(Y)=0\bmod p .
\]
Its six integral evaluation features are \((1,Y_1,Y_2,Y_3,Y_4,\sum P_iY_i^2)\). Fixing \(P\), every such accepted set is in rank at most five. Suppose the average accepted mass over \(K\) distinct primes is \(\alpha T\), with at most \(J\) options per source/prime (select the most fruitful). If \(\alpha_P\) is the resulting average fraction at a particular source, keep at least \(\alpha_PK/2\) primes where that source has fraction \(\ge\alpha_P/2\). Greedily enlarge an independent span of actual evaluation rows keeping only primes accepting every chosen row. Whenever the entire source's mass in the span is \(<\alpha_P/4\), all surviving primes still each supply at least \(\alpha_P/4\) outside; average to choose one independent extension and retain that fraction of primes. Six independent rows force any surviving prime to divide one nonzero polynomial-height minor; write \(B\) for its uniform divisor bound. Thus if \(K(\alpha_P/2)(\alpha_P/4)^6>B\), this process stops in dimension at most five with genuine target mass \(\ge\alpha_P/4\). There are still \(>B\) accepted primes, so choose one preserving the rational rank of the chosen basis.

The chosen modular annihilator has last coefficient \(1\). Lift it exactly to the rational kernel of the chosen integer basis: a rank minor which is a unit at that prime permits solving for the pivot coefficients over \(\mathbb Z_{(p)}\) after lifting the free coefficients. The last coefficient in the resulting lift remains a unit since it reduces to \(1\). Dividing by it gives (1) on the entire chosen true cluster. Thus applying (2) to these true source-specific lifted rows yields
\[
                  \frac{\alpha}{J}
                         \ll_{f,\epsilon} M^\epsilon n^{5/2}/\sqrt T
                                         +(B/K)^{1/7}.                    \tag{3}
\]
Here the weights in the sum over sources are their actual original numbers of targets; sources of mean fraction below the cutoff cost only that cutoff in the global mean. At polynomial height and a polynomial-size bank of distinct primes, \(B/K\) is power-small. A common modular candidate is not needed across primes and there is no demand that each actual accepted subset be the same. A menu of permuted source tops can be reduced to one top convention per source/prime by a fixed factorial loss or by splitting and applying this argument to each convention.

Thus true average subpower capture on a small menu of these actual source-weighted ellipsoids would imply \(T\ll M^{o(1)}n^5\) at polynomial height. However a generic positivity bound of **only** \(T/p\) captured for each separate prime does not meet the hypothesis when \(p\) is a fixed power of \(n\), and unioning those disjoint late choices is not the same as bank-average capture. The key open step is still to supply such a row or single return parameter before the target often enough on the original octets.


## 5. Sharper transfer for a prescribed projective return parameter

When the test is the actual secant parameter rather than arbitrary lower terms, the preceding transfer can be made two-dimensional. In a fixed orientation, for each genuine target at \(P\) give the integer pair
\[
                             V(Q)=(C_1,A_3)
\]
from §3. A primitive modular projective test on these two coordinates requires \(a C_1+b A_3=0\bmod q\), \(\gcd(a,b,q)=1\). For example the finite test with parameter \(\lambda\) uses \((1,-\lambda)\); also permit infinity. Define \(\Delta=\sup_{0<|d|\le 2H^2}\Pr(q\mid d)\), where \(H=O_f(M^3+1)\) bounds both entries over all actual sources and targets. Then with a menu of size \(J\) the average fraction captured satisfies
\[
                     \alpha\ll_{f,\epsilon} JM^\epsilon n^{5/2}/\sqrt T
                                             + O(\sqrt{J\Delta}).              \tag{4}
\]
The normal need not be the same at any two moduli. This estimate counts the enlarged set even if ill-defined modular secants are also accepted by the congruence.

Indeed, fix the source and draw a target with its actual conditional law. Assign accepted targets disjointly to tests. Within each test, group its nonzero vectors by rational projective direction and keep a largest such group along with any zero vectors (if all are zero, choose any direction). If \(e_i\) is the discarded mass of test \(i\) relative to the **full** conditional law, then two independent draws have probability at least \(e_i^2\) of landing in that test in different nonzero rational directions: subtract the sum of squared group masses from the square of their sum. Their integer determinant is nonzero but divisible by \(q\). Summing over tests and averaging gives \(\mathbb E\sum_i e_i^2\le\Delta\); hence average loss \(\le\sqrt{J\Delta}\). This is the origin-line version of the [parallel-section determinant](original-parallel-sections-and-a-fifth-scale-receiver.md#4-lifting-changing-parallel-sections-without-lifting-an-individual-target), with no fourth-root intercept step. Split into the boundedly many orientation conventions before applying this argument. The surviving rational directions are exactly the finite, infinite or tangent tests of §3, and any zero vector satisfies the corresponding equation. Applying (2) and averaging proves (4).

This proof still needs substantial bank-average coverage, not merely the marked per-prime supply \(T/p\). At \(p\asymp n\) with a polynomial-height input and \(T\ge n^{5+\delta}\), (4) bounds the relative capture by \(n^{o(1)}(J n^{-\delta/2}+\sqrt{J/n})\). It does not rule out a dispersed parameter on the unmarked original stock.

[Finite regression](../experiments/original_single_secant_source_surfaces.py): all four infinity ratio patterns, a forbidden repeated-root counterexample, actual finite and infinite first returns, and the projective determinant transfer. The original proof and infinity/return fixtures were integrated from [research branch 0a7d3857](https://github.com/Su-long-ai/math/commit/0a7d3857e10bb1ebe9a037d5e0b696322977f687).
