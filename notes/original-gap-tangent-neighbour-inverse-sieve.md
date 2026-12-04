# A true-neighbour inverse sieve pays the squared matching-product alternative on every hard level

**Unconditional improvement to the [additive-pole / squared matching-product split](original-two-phase-poles-or-square-matching-product.md).** On its genuine hard roster of \(U\) tagged rows the second alternative has at most
\[
                        M^{o(1)}U^{3/2}\sqrt n                         \tag{1}
\]
edges, **summed over all real transverse prime names**, for arbitrary \(M\le n^C\). The explicit cofactor enumeration \(U(1+M/X)^2\) is no longer needed. In particular \(U\ge n^{1+\delta-o(1)}\) gives a power saving for every fixed positive excess, not only above \(1/3\) at critical height. Our proof uses a polynomial through a sample of true neighbours, and integer tangency of two actual gap products. It does not assert that a fixed first gap pair has few legal modular partners among every possible other pair. The [sparse-root fixed-pair obstruction](https://github.com/Su-long-ai/math/tree/3b162efdee49bb761bdb7d2151446640739ce363) prevents that shortcut.

Thus under hypothetical scalar excess, at full exponent the **literal four-edge multiplicative ratio \(V\) and the literal four-edge additive value \(\mathfrak H\), in their same fixed orientation**, simultaneously carry the claimed large factors in their exact denominators: \(p_Ep_F\mid{\rm den}(V)\) and \(q\mid{\rm den}(\mathfrak H)\). Neither a recut nor a dropped leg is needed. On a **different** transverse sampler the [opposite-denominator graph](https://github.com/Su-long-ai/math/blob/383623812107fb9a2889caba19241e8cb430b51a/notes/support-transverse-true-denominator-graph.md) gives a large numerator prime of the full \(V\). We do not assert these two transverse samplers coincide, a signed lower at an old fixed conductor, or the main scalar eighth theorem.

## Physical graph input

Fix the actual \((\ell,t)\) with \(t\ne0\), and remove the norm-resonant rows as in the preceding paper (at most \(Ln\) per level), where \(L=M^{o(1)}\) may increase by fixed powers throughout. Each vertex is a true tagged row \(E=(e,i,p_E)\), and its two-dimensional point is its ordered pair of nonzero **integer gaps** \((j,k)\in[-2M,2M]^2\). At a fixed point there are at most \(L\) vertices: off the discarded zero quadratic norm, fixed gaps and exact \(t\) have \(L\) physical lifts; all old prime names attach to true nonzero integers. Also \(U\le Ln^2\) by exposing one true upper chord and lifting the exact opposite binary score. The proof below uses the actual \(n\) roots, not arbitrary sparse gap subsets.

The graph edge \(E\sim F\) under consideration has a witness prime \(q\asymp X=n^{1+\theta}\), with \(0<\theta<\delta\). Both source and target have their own raw endpoints ambient-injective at that \(q\); \(j,k,r,s\) are units, \(j-r\ne0,\ k-s\ne0\) as integers. Integrality of the actual additive word gave
\[
 q\mid j-r,\quad q\mid k-s,\qquad
 v_q(jk-rs)\ \ge\ v_q(j-r)+v_q(k-s).
\]
The two positive gap-difference valuations must be equal: if unequal, the unit coefficients of the two linear terms give valuation exactly their minimum in the expansion of \(jk-rs\), the remaining bilinear term having strictly larger valuation. Write \(w\) for their common depth. Thus for \(r=j+q^w a,\ s=k+q^w b\),
\[
                        (a,b)\not\equiv(0,0)\pmod q,\qquad
                        ka+jb\equiv0\pmod q.                         \tag{2}
\]
This remains true if \(jk=rs\) exactly. The geometric graph is symmetric; choose just one witnessed name per pair (consistently for its two orientations). This costs only an \(O_C(1)\) factor since each name divides the known nonzero gap difference and is larger than \(n\).

**Capacity of a single name, crucially on the true roster.** For fixed \(E,q\), at most \(T=Ln\) opposite rows are possible. Choose the actual head of the opposite upper chord (\(n\) possibilities); its gap is known modulo \(q\), so its actual tail is uniquely read from ambient raw injection on that record. The fixed exact \(t\) reads the other exact score and leaves only \(L\) true lifts and own marks. This bound is valid whichever side is fixed. It does not require every root of the whole ambient set to survive every prime.

## A dense graph would predict an actual high-degree vertex by many different primes

Let \(\rho U^2\) be the number of oriented edges after the one-name choice. If \(\rho^2 U\ll_C T\), (1) already holds. Otherwise take the implicit constant sufficiently large in assuming the opposite. Choose \(m=\lceil A_C/\rho^2\rceil\) independent uniform actual vertices with replacement, with \(A_C\) a sufficiently large fixed constant. Then \(m T/U\) is as small a fixed constant as needed in the remaining case. Let an elite vertex have actual degree \(d_v\ge \rho U/2\). These elite vertices carry at least half of all edge ends, counted with their degrees, without any lower bound on an independently prescribed subset.

For an elite \(v\), its number of sampled neighbours is binomial of mean \(m d_v/U\). The expected number of sampled pairs of neighbours **carrying the same prime at \(v\)** is at most
\[
          \frac{m^2}{2U^2}\sum_q d_{v,q}^2
             \le \frac{mT}{2U}\frac{m d_v}{U}.
\]
Binomial concentration (or the variance bound) and Markov show that with probability at least \(1/2\), \(v\) sees \(\gg m d_v/U\ge c_0 m\rho\) **distinct** primes among its sampled neighbours. All \(d_{v,q}\) refer to actual edges with their witnessed names. Averaging with weight \(d_v\), fix one true sample such that the elite vertices satisfying this conclusion carry \(\gg\rho U^2\) edge ends. No independence between the successes of different vertices is needed.

For this same sample choose a nonzero integer bivariate polynomial \(P\) of degree \(d=O(\sqrt m)\) through its sampled gap points, with coefficient height \((3M)^{O(d)}\). Here the constants in \(O(d)\) are absolute. For clarity, choose \(d\) so that the number \(b_0=\binom{d+2}{2}\) of coefficients is between \(2m\) and \(O(m)\). Map all coefficient vectors in \([0,H]^{b_0}\) to their \(m\) integer evaluations. There are at most \((1+2 b_0 H(2M)^d)^m\) outputs. Choosing \(H\) a sufficiently large fixed power of \(b_0(3M)^d\) gives a collision and the asserted nonzero polynomial. It works for repeated sampled points as well. We may take \(P\) primitive. Thus every \(|P(j,k)|\le (3M)^{O(d)}\); the harmless polynomial factors in \(d\) are absorbed here (or keep them explicitly).

If \(v\) is one of the successful elites, both coordinates are congruent to those of each witnessing sampled neighbour at its own prime. Hence **every one of those distinct primes divides the same integer \(P(v)\)**. Since \(m\rho/d\gg\sqrt{A_C}\), taking \(A_C\) large in terms of \(C\) makes their product exceed the bound for a nonzero evaluation. Therefore \(P(v)=0\). This is a graph version of characteristic-set sampling in the inverse sieve, not the assumption that each point is measured by a positive fraction of a fixed prime bank. We now have \(\gg\rho U^2\) edge ends on one common genuine integer zero set.

## A polynomial zero set cannot host those many edge ends

We give the uniform-degree calculation, so that a power saving does not rely on hidden constants in fixed-degree geometry. Every primitive integer factor or subproduct \(B\) of \(P\), including a quotient after removing all powers of one irreducible factor, satisfies
\[
                   \log(2\|B\|_\infty)\ll d\log(3M).
\]
An elementary justification: the multiplicative Mahler measure on the two-dimensional unit torus is at least 1 for every nonzero integer polynomial (apply the one-variable leading-coefficient bound twice) and at most the sum of the coefficient absolute values. Each coefficient of \(B\) is bounded by \(2^{\deg_X B+\deg_Y B}\) times its Mahler measure (apply the univariate coefficient bound first in \(X\), integrate its logarithm in \(Y\), then apply the coefficient bound in \(Y\)). The integrable zeros do not change the inequalities. Gauss's lemma and multiplicativity finish the estimate. The same evaluation bound \((3M)^{O(d)}\) holds on the gap box for \(B\) and \({\cal D}B=X B_X-Y B_Y\). Any nonzero such integer has \(O_C(d)\) possible prime divisors in the transverse bank, by their logarithmic sizes, not an \(M^{o(1)}\) divisor assertion for exponential-height coefficients. One can alternatively get a weaker but still fixed-power result using bounded-degree reinterpolation and [the uniform-in-degree affine curve estimate, Castryck–Cluckers–Dittmann–Nguyen, Theorem 3](https://msp.org/ant/2020/14-8/ant-v14-n8-p09-s.pdf).

Fix the **other** vertex \(F\); count edges from it into \(P=0\). If \(P(F)\ne0\), congruence of the two coordinates attaches \(q\) to \(P(F)\), so there are \(O_C(dT)\) possible vertices. For \(P(F)=0\) factor over \(\mathbb Q\), ignoring multiplicities for component counting. Points at intersections of distinct factors number \(O(d^2)\) by Bézout. For an irreducible factor \(\Gamma\) not dividing \({\cal D}\Gamma\), the points with \(\Gamma={\cal D}\Gamma=0\) also contribute only \(O(d_\Gamma^2)\). Coprime rational factors have no common geometric component (or take Galois orbits); hence the same estimate works for irreducible factors not geometrically integral.

If \(\Gamma\mid{\cal D}\Gamma\), all monomials of \(\Gamma\) have the same difference of exponents: the derivation is diagonal and preserves degree. Apart from axes, an irreducible factor containing an actual nonzero gap point is consequently \(XY-c\) with \(c\) its bounded nonzero integer product (first remove the common monomial and then any polynomial in \(XY\) vanishing at that integer). Its actual gap points number \(L\) by divisors. Coordinate axes support none. All of these intersection, critical and invariant exceptional vertices together number \(O(L(d^2+d))\), since each gap point has at most \(L\) actual tagged lifts. They cost at most \(O(L(d^2+d)U)\) edge ends. There is no assumption that the conic isogeny or a genus cutoff is uniform in a moving degree.

Otherwise \(F\) lies on exactly one component \(\Gamma\), with \({\cal D}\Gamma(F)\ne0\). An endpoint \(E\) on a different component attaches \(q\) to the nonzero integer \((P/\Gamma^{v_\Gamma(P)})(F)\). If \(E\) is also on \(\Gamma\), write \(E=F+q^w(a,b)\) with the signs in (2) reversed as needed. True Taylor expansion of \(\Gamma(E)=\Gamma(F)=0\), divided by \(q^w\) and reduced modulo \(q\), gives
\[
                   \Gamma_X(F)a+\Gamma_Y(F)b=0\bmod q .
\]
The independent multiplicative tangent from (2) is \(F_2 a+F_1 b=0\bmod q\); \((a,b)\) is not zero. The determinant shows \(q\mid{\cal D}\Gamma(F)\). Thus the names for all possible components combined come from **two** known nonzero integer evaluations of bounded log-height, not one unrestricted list per component. Again there are \(O_C(dT)\) edges from this \(F\) to the zero set.

Combining the upper with the sampled lower and \(d\ll_C 1/\rho\) gives
\[
              \rho U^2 \ll_C U(dT+L d^2),\qquad
              \rho\ll_C \sqrt{T/U}+(L/U)^{1/3}.
\]
Since \(U\le Ln^2\) and \(T=Ln\), this is \(\rho\ll L\sqrt{n/U}\). This also covers the earlier small-density case, and multiplying back by the bounded number of possible large names gives (1). Summing (1) over a hard dyad costs a factor \(L\sqrt{n/U}=n^{-\delta/2+o(1)}\) relative to its full \(U^2\) scale. The bank-summed genuine source keeps the complementary \(q\)-pole with the claimed excess. In particular an individual real \(q\)-integral counterexample is compatible with the theorem: the proof is a density argument about **two complete physical shores on the same exact level**.

[Regression](../experiments/original-gap-tangent-graph-inverse.js) retains the real integer \(t=15779,\ q=29,\ jk-rs=18q^2\) integral-branch example and checks equal valuations, transverse names, and the exact-curve tangency rule in 18,984 small arithmetic contacts. The proof of the inverse estimate is the sampling and geometry above, not the finite sweep. [Earlier true exact quotient tests](https://github.com/Su-long-ai/math/blob/5234f25d18d4544af301e73846d2d53c2c280a84/notes/support-squared-contact-exact-quotient.md) and [the bounded-degree fixed common curve receiver](https://github.com/Su-long-ai/math/blob/d190dc4a867e7fb9e94431d5dcfe5503080dc39d/notes/support-square-product-common-gap-curve-receiver.md) supply complementary checks. The remaining problem is a genuine same-weight compression or signed transfer on the complementary marked source, not another estimate of the integral branch.