# Two independent horizontal cuts and an adaptive six-root estimate

Let \(A\subset[1,M]\cap\mathbb Z\) have \(n\) elements and let \(P(X)=aX^3+bX^2+cX+d\) be any fixed integral cubic (\(a\ne0\)). Give each of \(2m\) roots \(z_i\) its own column \(u_i\in\mathbb Z^2\) for two prescribed linear equations, and a sign \(\epsilon_i\in\{1,-1\}\) for the cubic equation:
\[
  \sum_i \epsilon_i P(z_i)=V,\qquad
  \sum_i u_i z_i=B\in\mathbb Z^2.
\]
The column \(u_i\) includes any signs desired in the linear equations. Assume the \(2m\) columns can be partitioned into \(m\) pairs of linearly independent columns. Their sizes, signs and determinants are otherwise arbitrary, and the bound is uniform in the prescribed values.

* For \(m=4\), the number of ordered solutions is \(O_{P,\eta}(M^\eta n^4)\).
* For \(m=3\), it is \(O_P(n^3)\). In an eight-root collision, one may choose **any two actual roots first**, and then select both horizontal equations and their offsets using those two roots and \(A\). As long as the six remaining coefficient columns can be paired as above, the resulting eight-root count is \(O_P(n^5)\). No independence of the column choice from the two anchors is needed.
* The first result permits \(J\) different specified pairs of equations at cost \(O_{P,\eta}(JM^\eta n^4)\), so \(J\le n\) still meets the target. The second permits a subpower-size family of adaptive options after the two anchors at the original scale. Neither says that arbitrary collisions admit such a small family of exact constraints.

## 1. Ordinary-equal four-root components

Set \(F(\alpha,\beta)=\sum_{x\in A} e(\alpha P(x)+\beta x)\) on the probability torus and
\[
 J_r(\alpha)=\int_{\mathbb T}|F(\alpha,\beta)|^r\,d\beta .
\]
Thus \(J_2(\alpha)=n\) exactly. If \(J_4(\alpha)=\sum_t C(t)e(\alpha t)\), then \(C(t)\ge0\) counts quartets with \(x_1+x_2=x_3+x_4=s\) and cubic difference \(t\). Write that difference as
\[
 t=-(3as+2b)(x_1x_2-x_3x_4)
   =-(3as+2b)(x_1-x_3)(s-x_1-x_3).
\]
At \(t\ne0\), first enumerate the nonzero divisor \(3as+2b\mid t\), determining \(s\). Then enumerate the two last factors, which linearly determine \(x_1,x_3\) and hence all four roots. Thus \(C(t)\ll_{P,\eta}M^\eta\) for every nonzero \(t\). At zero, unless \(3as+2b=0\), the two pairs have equal sum and product, so coincide as multisets. The exceptional single positive sum is bounded in terms of \(P\) and costs \(O_P(1)\). Consequently
\[
 C(0)=\int_{\mathbb T}J_4\ll_P n^2,\qquad
 \int_{\mathbb T}J_4^2=\sum_t C(t)^2\ll_{P,\eta} M^\eta n^4.
\tag{1}
\]
This is an exact coefficient identity; in particular no approximate ordinary equality has been substituted.

## 2. Orthogonality and paired Haar independence

By orthogonality and taking absolute values, the required count is at most
\[
 \int_{\mathbb T}\int_{\mathbb T^2}
   \prod_{i=1}^{2m}|F(\epsilon_i\alpha,u_i\cdot\boldsymbol\beta)|
 \,d\boldsymbol\beta\,d\alpha.
\]
Keep \(\alpha\) fixed and group the factors by the \(m\) independent column pairs. Hölder with \(m\) equal exponents and the associated integer torus homomorphism for each pair give
\[
 \int_{\mathbb T^2}
   \prod_{i=1}^{2m}|F(\epsilon_i\alpha,u_i\cdot\boldsymbol\beta)|
 \,d\boldsymbol\beta
 \le \prod_{\{i,j\}}\left(J_m(\epsilon_i\alpha)\,J_m(\epsilon_j\alpha)\right)^{1/m}
 = J_m(\alpha)^2.
\]
Indeed each pair map is surjective and preserves probability Haar measure because its determinant is a nonzero integer; a large determinant gives no loss. Also \(J_m(-\alpha)=J_m(\alpha)\) by \(\beta\mapsto-\beta\) and complex conjugation.

For \(m=4\), (1) proves the bound. For \(m=3\), the pointwise Cauchy bound \(J_3^2\le J_2 J_4=nJ_4\), with (1), proves \(O_P(n^3)\). Fixing two anchors first simply changes the target values \(V,B\) in this latter argument. The same proof works for rational horizontal coefficients after clearing denominators.

For an example, at fixed cubic value equality, prescribing **both** positive and negative ordinary four-root sums has cost \(M^\eta n^4\), because the four positive coefficient columns can be matched with the four negative ones. More generally, a near-\(n^6\) moment must have near-\(n^2\) different joint horizontal labels under *every fixed* pair-partitionable projection; the bound measures dispersion rather than deriving an upper bound without a projection.

## 3. One arbitrary nonzero weighted cut also transfers to every fixed cubic

The [earlier Lai–Wu cut](weighted-horizontal-cuts.md#2-arbitrary-nonzero-weights-a-laiwu-benchmark-for-pure-cubes) is stated for \(P(x)=x^3\); the same estimate applies to every fixed cubic once each root's integer coefficient in the single extra horizontal equation is nonzero. Put \(u=3ax+b\), so \(27a^2 P(x)=u^3+D u+C\) with fixed integral \(D,C\). After clearing constants, a Fourier factor for a root has the form
\[
 \sum_{u\in 3aA+b}e\bigl(\epsilon_i\alpha u^3+(\epsilon_iD\alpha+c_i\beta)u\bigr),
 \qquad c_i\ne0.
\]
The map \((\alpha,\beta)\mapsto(\epsilon_i\alpha,\epsilon_iD\alpha+c_i\beta)\) preserves Haar measure. Use Hölder with eight equal exponents and [Lai–Wu's bivariate eighth moment](https://arxiv.org/abs/2611.32210) for the shifted image \(3aA+b\), of height \(O_P(M)\). For negative transformed roots use reflection and Minkowski with the nonnegative part (a constant factor); the \(u=0\) term is harmless. This yields \(O_{P,\eta}(M^{1/2-1/47500+\eta}n^4)\) uniformly for all such weighted horizontal relations. Their bivariate result does not give the unrestricted scalar eighth moment, where no extra ordinary equation is supplied.

The two-equation result above does not use Lai–Wu and holds in all densities. Neither result permits replacing exact constraints by congruences without paying a separate alias budget.

## 4. Different linear or nonlinear label maps at different roots

The paired argument allows the horizontal vector contributed by root \(i\) to be \(u_i Q_i(z_i)\), where each \(Q_i\in\mathbb Z[X]\) is any nonconstant polynomial of fixed bounded degree and coefficient height at most \(M^{O(1)}\). Each root must still contribute along **one** direction \(u_i\); this does not cover two arbitrary unrelated polynomial label maps at the same root. The resulting bounds are \(O_{P,\eta}(M^\eta n^4)\) for eight roots and \(O_{P,\eta}(M^\eta n^3)\) for six roots, permitting the same two-anchor adaptation. This includes mixing ordinary labels and square labels across positions, not just using four different scalar weights.

Indeed define \(F_i(\alpha,\beta)=\sum_{x\in A} e(\epsilon_i\alpha P(x)+\beta Q_i(x))\) and \(J_{r,i}=\int_\mathbb T |F_i|^r\,d\beta\). For linear \(Q_i\), the extra linear scaling and phase preserve the existing \(J_r(\pm\alpha)\). For degree at least two, a fixed nonzero difference \(Q_i(x)-Q_i(y)=t\) has \(O_\eta(M^\eta)\) possible ordered pairs: \(x-y\) divides \(t\), and after this nonzero gap is given the equation in \(y\) has degree exactly \(\deg Q_i-1\). The zero difference has \(O(\deg Q_i\cdot n)\) ordered pairs. Dropping the cubic phases termwise after orthogonality gives \(J_{2,i}\ll n\) and \(J_{4,i}\ll_\eta M^\eta n^2\) at every \(\alpha\). For their nonzero labels this is just the two-difference multiplicity bound, not a weighted sparse completion.

Consequently in both linear and nonlinear cases
\[
 \int_\mathbb T J_{4,i}^2\ll_{P,\eta}M^\eta n^4,\qquad
 \int_\mathbb T J_{3,i}^2\ll_{P,\eta}M^\eta n^3.
\]
After Hölder for the independent-pair grouping in \(\boldsymbol\beta\), apply Hölder in \(\alpha\) to the \(2m\) factors \(J_{m,i}^{1/m}\), with exponent \(2m\) for each. This proves the claimed uniform bounds. In these extensions the polynomials and offsets may be chosen after two actual anchors, as long as the uniform degree, height and independence conditions hold.
