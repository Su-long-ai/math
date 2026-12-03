# Direct tests on the joint exact-score/native-label BSG sample

Work with the **same physical sample** of the [joint BSG checkpoint 064beae4](https://github.com/Su-long-ai/math/commit/064beae4) on one genuine fixed-\(h\) synchronized book. Its records \(r\) have injective literal upper pair score \(S(r)\), also injective modulo the original \(q\) by the column mask, and code
\[
 \Xi(r)=(S(r),\zeta(r),\nu(r))
 \in \mathbf Z\times\mathbf F_q^+\times\mathbf F_q^\times.
\]
Let \(E=\Xi(X)\) be a physical joint subset of size \(L=K^{1-o(1)}\), \(|E^{-1}E|\le D L\), \(D=K^{o(1)}\). Operations below use the abelian group law (add in the first two slots, multiply in the third). These tests do not infer a bounded-rank generalized progression.

## 1. Exact joint cubes on the actual same records

For every fixed \(d\ge1\), the number of parametrized joint \(d\)-cubes with all their points in \(E\) is at least
\[
 \frac{L^{d+1}}{D^{\,2^d-d-1}}.
\tag{1}
\]
In additive notation for the whole group, define
\[
 C_d=\sum_{r,u_1,\dots,u_d}\prod_{\epsilon\in\{0,1\}^d}1_E(r+\epsilon\cdot u).
\]
For fixed \(u_1,\dots,u_{d-1}\), sum in \(r,u_d\) to get the square of the number of allowable bases for that \((d-1)\)-cube. Nonzero terms are supported on \((E-E)^{d-1}\). Cauchy gives \(C_d\ge C_{d-1}^2/|E-E|^{d-1}\); \(C_1=L^2\) gives (1). A repeated vertex requires one equation with a coefficient \(+1\) or \(-1\) on a direction. It can eliminate that direction, so follows at most \(O_d(L|E-E|^{d-1})\) choices in total. Since \(D=K^{o(1)}\), most cubes at the scale in (1) have all distinct vertices. The scores of these vertices are distinct **exact integers** by injectivity of the physical code, and the phases obey identical additive/multiplicative increments on all parallel cube edges in their actual native prime. In particular the claim applies to real four-vertex parallelograms, not just to exact-score BSG and label BSG subsets separately.

This alone does not turn their modular phase identities into characteristic-zero identities or rigidify the integer affine rank of the score set.

## 2. Polynomial-height rational carriers cannot explain the near-full small doubling

Consider a bounded-degree rational polynomial parameterization \(r=(X_1(T),\ldots,X_4(T))\) of actual **normalized physical** roots, all coefficients of polynomial height, with rational parameters. Suppose its sample has \(B\) distinct genuine scores. If \(B>1\), one of the varying upper roots is a nonconstant polynomial. Clear its coefficients to an integral polynomial with nonzero leading coefficient \(a\). For every rational parameter \(T=u/v\) with integral output, the rational-root theorem gives \(v\mid a\). Thus substitution \(t=aT\) gives an integer parameter of polynomial height (the usual root bound for the fixed polynomial equation with an output of height \(M\)). All resulting score polynomial coefficients still have polynomial height.

The upper score \(S(t)=P(X_1(t))+P(X_2(t))\) has degree at least two, for any fixed cubic on the one-sign physical sample. For normalized \(P(x)=x^3+\kappa x\), if the leading cubic terms do not cancel this is immediate. If they cancel, \(X_1,X_2\) have the same positive degree \(d\) and opposite leading coefficients, their ordinary sum is not identically zero on the actual one-sign sample, and
\[
 S(t)=(X_1+X_2)(X_1^2-X_1X_2+X_2^2+\kappa)
\]
has degree at least \(2d\). Affine normalization of the fixed cubic only changes heights by fixed factors.

For any \(U\ne0\), the exact equality \(S(t)-S(t')=U\), after clearing fixed coefficients, implies that \(t-t'\) divides a fixed nonzero polynomial-height integer. For each chosen nonzero gap, the equation as a polynomial in \(t'\) has nonzero degree exactly \(\deg S-1\) in characteristic zero and boundedly many solutions. Therefore every nonzero exact score difference has at most \(M^\epsilon\) pairs on this chart, uniformly in those coefficients and parameters. In particular, if \(B\) of the scores in \(X\) lie on this chart,
\[
 B(B-1)\ll_{P,\epsilon} M^\epsilon\,|\pi_{\mathbf Z}(E)-\pi_{\mathbf Z}(E)|.
\tag{2}
\]
For polynomial height relative to \(n\) and \(K\ge n^\delta\) fixed, choose \(\epsilon\) arbitrarily small relative to \(\delta\). This allows only \(B=K^{1/2+o(1)}\) per chart at exponent scale. A polynomial chart independent of the actual points is not assumed: for affine lines through at least two actual tuples their rational coefficient height is automatically polynomial, by using one varying coordinate as parameter. Thus a near-full BSG set would need at least \(K^{1/2-o(1)}\) such literal affine channels to cover it. The result also works for any fixed-degree polynomial charts that are supplied with polynomial coefficient height.

For context, a supplied rational parametrization of polynomial height having at least two *distinct geometric poles in the collection of its four coordinates* gives only \(M^\epsilon\) actual points, not a polynomial-size exception. In each coordinate use a homogeneous coprime numerator and denominator at a primitive parameter pair. Integrality forces the nonzero integer denominator value to divide a fixed nonzero resultant by the two homogeneous Bézout identities; each denominator thus has divisor-many values. If some denominator has two distinct geometric roots, any nonzero fixed value gives divisor-many parameters of polynomial height by the binary form norm/divisor bound (irreducible factors of degree at least two use ideals and bounded-degree logarithmic unit packing, while two distinct rational linear factors give two linear equations after divisor choice). If the distinct poles only arise across denominator coordinates, two different rational linear-power denominators give two independent fixed linear values. A single geometric pole is rational and moving it to infinity reduces to the polynomial case. This version still requires a supplied rational parameterization and polynomial heights, not arbitrary algebraic curves of unbounded genus or any asserted consequence of BSG.


### Four separate affine channels on a common changing score

For the pure cubic, there is also a direct certificate for the prospective *four-channel* chart for one exact score parallelogram. Suppose four affine root pairs in a common rational parameter have scores \(S,S+U,S-h,S+U-h\), with the four literal offsets distinct and the common score genuinely cubic in the parameter. The following argument excludes the **fixed-slope translated-channel** case, where the unordered pair of upper slopes is unchanged by translation and the unordered pair of lower slopes is also unchanged. It also excludes any root-private chart with one zero slope.

Indeed take one common parameter translation to remove the quadratic coefficient of the shared nonconstant part. If an upper pair has nonzero slopes \(a,b\) and intercepts \(c,d\), then \(a^2c+b^2d=0\). Write
\[
 L=a^3+b^3,\quad R=ac^2+bd^2,\quad C=c^3+d^3.
\]
Two affine score representations of the upper pair of translates have the same \(L,R\); to turn this comparison into a slope restriction one does not assume their slopes equal in advance. If they do have the same unordered slopes, their intercept pairs are the two signs and their constant scores are \(\pm C\). For such a slope type,
\[
 \frac{C^2}{R^3}=\frac{L}{a^3b^3}-\frac4L,\qquad C\ne0
\]
whenever \(R\ne0\), after substituting \(d=-a^2c/b^2\). Thus **if both translated channels independently retain their unordered affine slope pairs**, matching the same nonzero translation \(U\) on the two shores forces \(C^2=U^2/4\), the same slopes by \(L,R\), and consequently only the two constant offsets \(\pm C\). This directly excludes a fixed-slope affine translate chart for all four distinct scores. If some pair has one zero slope, all other pairs must also by exponent-three Fermat and the common cubic coefficient; the common quadratic coefficient then forces the same growing affine raw root in each, contradicting root privacy.

The arbitrary four-affine-channel case can have different slope pairs within one translated edge; the displayed invariant does not exclude this by itself. It is not needed for the stronger quantitative conclusion (2) about every single actual affine chart and a small union of them. Neither conclusion infers a chart from a Boolean cube.

## 3. If even a modular code hypersurface is supplied, joint nonexpansion forces a flat code coset

There is a separate result genuinely using **all** displayed phases. Reduce the score modulo the original \(q\) and let
\[
 \overline E=\{(S\bmod q,\zeta,\nu):(S,\zeta,\nu)\in E\}
 \subset G=\mathbf G_a^2\times\mathbf G_m .
\]
This projection is still injective on \(E\) and never increases the difference set. Assume **additionally** that \(\overline E\) lies in a proper algebraic subset of \(G\) of bounded degree (a single nonzero fixed-degree relation modulo \(q\) suffices). Then a \(K^{1-o(1)}\)-sized subset lies in one coset of a proper connected algebraic subgroup of \(G\) of bounded degree. For sufficiently large prime \(q\), its elementary types give the alternative
\[
 \boxed{\nu=\mathrm{constant}\quad\text{or}\quad
        \zeta=\alpha(S\bmod q)+\beta}
\tag{3}
\]
on that same physical subset. This deduction does not need a characteristic-zero lift or a bounded-rank additive model.

To see it, select a bounded-degree irreducible component \(V\) containing a constant proportion of the retained sample. For its point set \(E_V\), write \(r(t)=|E_V\cap(t+E_V)|\). If at least half of \(\sum_t r(t)=|E_V|^2\) lies on \(t\) outside the algebraic stabilizer \(H=\{t:t+V=V\}\), then there exists such a \(t\) with \(r(t)\ge |E_V|^2/(2DL)=K^{1-o(1)}\). The intersection \(V\cap(t+V)\) has strictly smaller algebraic dimension and bounded degree. Choose a component retaining a constant proportion and repeat. Otherwise the mass of same-\(H\)-coset point pairs is at least \(|E_V|^2/2\), so one coset contains at least \(|E_V|/2\) points. A bounded-depth dimension descent cannot end in a finite variety when \(K\) grows. The stabilizer of a bounded-degree variety has bounded complexity: translation preserves the degree-bounded part of its ideal, and a bounded-degree generating/cutting set for that ideal in this fixed ambient dimension gives bounded-degree coefficient equations for the stabilizer. It follows that a finite stabilizer or the number of geometric components of one has uniform bounded size, and the coset may be refined to a coset of \(H^\circ\).

Over an algebraic closure, the connected subgroup splits in its multiplicative and additive parts (or use the multiplicative/unipotent Jordan decomposition in the standard affine representation). A bounded-degree connected one-dimensional subgroup of the additive plane, for characteristic \(q\) exceeding its degree, is a genuine linear line: all its tangent directions agree by translation; a normal linear form has zero differential and, if nonconstant on the curve, its induced map has inseparable degree at least \(q\), contradicting the bounded generic line intersection degree. The two-dimensional additive part is the full plane. A purely multiplicative coset or any line coset with zero score direction has constant \(S\bmod q\), impossible on a large book subset. The remaining proper subgroups are the additive line or plane with fixed \(\nu\), and a product of an additive line with the torus; the latter forces the indicated affine \(\zeta\) since the score direction is nonzero. This proves (3).

There is **no universal code hypersurface supplied by the quoted BSG theorem**. A single outer record generically has its free pair-score and two physical port coordinates; their native reduction can fill a three-dimensional algebraic chart. The scope of this test is exactly how a genuinely supplied low-degree algebraic incidence in the projected joint code would yield new rigidity, without guessing such a predicate from doubling. None of the tests prove the unrestricted eighth moment.
