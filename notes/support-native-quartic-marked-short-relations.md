# True native quartic pairs can avoid all short marked group relations

**Scope:** this strengthens the [positive native resultant supplier](support-positive-native-peer-resultant-difference-on-smooth-quartic.md) on a hereditary maximizing counterexample. It does not prove the unrestricted scalar eighth moment. In particular, producing a common reduction of two elliptic fibres does not imply they have a short marked relation there. Nor does this estimate remove relations of arbitrary power-sized coefficients.

## 1. Conditional fixed-level curve bound

After a fixed integral change of variable and fixed score rescaling use \(f(X)=X^3+\kappa X\), with \(\kappa\in\mathbb Z\); for \(P(X)=aX^3+bX^2+cX+d\), one may take \(X'=3aX+b\), \(\kappa=9ac-3b^2\), with \(f(X')=27a^2P(X)+\text{constant}\). Marked primes dividing the fixed scale are excluded. Normalize \(n=|A|\), \(n\le O(M)\le n^{O(1)}\). In an actual row \((x,y;z,w)\) let
\[
 t=f(x)+f(y)-f(z)-f(w)\ne0,\quad L=x+y-z-w,\quad U=x^2+y^2-z^2-w^2,\quad
 K=(x-z)(x-w)(y-z)(y-w)\ne0.
\]
Put \(J_t(L,U)=L^4+3U^2+4\kappa L^2-4tL=12K\). Suppose for every retained row each of its disjoint opposite-sign *physical* gap gcds
\[
 g_1=\gcd(y-z,x-w),\qquad g_2=\gcd(y-w,x-z)
\]
belongs to one **common** finite menu \(\mathcal H\) together with \(1\). Neither \(g_1\) nor \(g_2\) is required to be small in height; each is at most \(O(M)\). For any supplied nonzero rational polynomial \(F(L,U)\) of fixed degree and logarithmic coefficient height \(O(\log M)\), the rows at a fixed \(t\) satisfying \(F=0\) number
\[
 \ll_{\varepsilon,\deg F} n M^\varepsilon(1+|\mathcal H|)^2,
\]
where the implied constant also accommodates the fixed height exponent. No preassigned common curve across \(t\) is needed.

First \(L=0\) costs \(M^\varepsilon\) rows at fixed \(t\): \(z+w=x+y=S\) gives \(t=3S(zw-xy)=3S(z-x)(w-x)\), with all three factors nonzero. These factors fix \(x=(S-(z-x)-(w-x))/2\) and then all four roots. The polynomial \(J_t\) is absolutely irreducible for \(t\ne0\): as a quadratic in \(U\) it would split only if \(L^4+4\kappa L^2-4tL\) were a square up to a nonzero constant, impossible at the simple zero of \(L\). Strip powers of \(J_t\) from \(F\) over \(\mathbb Q\), then clear denominators; this has no effect on these rows because \(K\ne0\). If a constant remains there is nothing to count.

Pin one actual positive-sign root \(x\). Put
\[
 B=(y-z)(y-w)=\frac{L^2+U-2xL}{2},\qquad
 G_x(T)=f(x)-f(x-T)-t .
\]
The equality for \(B\) follows by substituting \(L=x+y-z-w\); \(B\ne0\) and \(B\mid K\). At \(U=2xL-L^2\), \(J_t\) becomes \(4L G_x(L)\). Thus \(B\mid4LG_x(L)\) and \(B\mid F_x(L)\), where \(F_x(T)=F(T,2xT-T^2)\). If \(F_x=0\) identically, \(F\) contains that distinct parabola as a factor, giving at most \(\deg F\) such \(x\). Otherwise write \(F_x(T)=T^rF_x^*(T)\) with \(F_x^*(0)\ne0\). A common root of \(G_x,F_x^*\) must have \(T\ne0\), since \(G_x(0)=-t\); it arises from a point \((L,U)\in\{F=J_t=0\}\) with \(L\ne0\), which determines \(x=(U+L^2)/(2L)\). Bézout bounds the number of such \(x\) by \(4\deg F\). For every other \(x\) let \(R_x=\operatorname{Res}(G_x,F_x^*)\ne0\). Integer resultant Bézout or its Sylvester adjugate gives
\[
 \frac{|B|}{\gcd(B,4L^{\max(1,r)})}\ \mid\ |R_x|.
\]
Also \(\gcd(B,L)\mid g_1g_2\), because \(L\equiv x-w\bmod y-z\) and \(L\equiv x-z\bmod y-w\). Consequently the removed gcd divides \(4(g_1g_2)^{\max(1,r)}\). For each of the two menu entries the divisors of this actual integer cost \(M^\varepsilon\) (the exponent is bounded by \(2\deg F+1\)). This controls the entire removed prime power, not just its support. For each \(x\), \(R_x\) has polynomial height and has \(M^\varepsilon\) divisors.

After \(B\) is chosen, solve \(F(L,2xL-L^2+2B)=0\). This has at most \(2\deg F\) choices, except where the translated parabola is a factor of \(F\); all such parabolas, across all \(x,B\), number at most \(\deg F\), so put their \(x\)'s among the exceptional anchors. At a nonexceptional \(x\), \(B,L\) determine \(U,K\) and \((x-z)(x-w)=K/B\). The sum \(S_0=(x-z)+(x-w)\) is determined by
\[
 U-2xL-L^2=-2LS_0+2K/B,
\]
because \(L\ne0\). The opposite roots follow by a quadratic, and \(y\) by the known sum. Each exceptional \(x\) costs \(\ll nM^\varepsilon\): after fixing \(y\), the opposite exact sum \(v=f(z)+f(w)\ne0\) is counted by \(z+w\mid v\) and a quadratic; for \(v=0\) there are at most three \(y\)'s and \(O(n)\) pairs. This also covers tails with negative roots.

This bound is conditional on the menu for *arbitrary* \(A\). It is unconditional when \(|\mathcal H|\) is bounded or provided and small on the actual counted rows. It does not claim that arbitrary inputs have a small menu. The following application obtains that premise on the same parent source, by a hereditary counterexample reduction.

## 2. Relative reduction from the original positive supplier

Assume a fixed-power failure of the target, take a maximizer \(A\) of \(E(B)/|B|^{5+\chi}\) over subsets of the original source, for a fixed small \(\chi>0\), and write \(E(A)=n^{5+\Delta}\) (fixed positive lower bound for \(\Delta\)). The existing binary bound forces \(M\le n^{O(1)}\). For \(m\ge2\) partition **this same \(A\)** by \(f(x)\bmod m\); the [hereditary paired-divisor lemma](https://github.com/Su-long-ai/math/blob/main/notes/hereditary-scalar-gcd-pruning.md) uses
\[
 \mathcal H(A)=\{m\ge2:\text{some actual score class modulo }m\text{ has size }>n^{1-\sigma}\},\qquad
 |\mathcal H(A)|\ll M^\varepsilon n^{2\sigma}.
\]
Take \(\sigma>0\) fixed sufficiently small in terms of \(\Delta\), then the independently adjustable \(\varepsilon>0\) smaller. Outside a paired \(O(E(A)n^{-c})\) loss for some \(c>0\), the lemma says any common divisor of nonzero scores of two disjoint opposite-sign edges in the original octuple is in \(\mathcal H(A)\). In a row all the raw gaps above are differences of distinct roots in the injective tail, so each \(g_i>1\) divides both corresponding nonzero cubic scores and must belong to this same \(\mathcal H(A)\). If one starts from the original polynomial before the integral rescaling, a new raw gap gcd divides a fixed constant times the old gcd. One may alternatively apply the hereditary statement to the rescaled scores directly: the eighth energy is unchanged by the common nonzero integer score scale, and the same set is still the hereditary maximizer. The new score-cell bound still holds by the very same elementary divisor argument. No replacement of any root is involved.

Delete every row failing this row-local condition **before** new \(q\)-bins. Also delete repeated endpoints and integer-singular fibres, using the parent supplier's budgets. For the first-prime inventory, the loss from the hereditary failure is a power-small fraction after summing over the root-scale \(p\)-bank: a discarded ordered pair had \(p\mid t\ne0\), hence attaches only \(O(1)\) \(p\)'s at polynomial height. For nearly every \(p\) in this bank the loss is \(o(E(A)/n)\) by Markov. The positive \(j=0\) summand in the original first-prime identity gives mass \(\gg E(A)/n\) before deletion at **each** such \(p\). Let \(m_t\) be the surviving row count in that very \(p,t\) pool. We get \(\sum_t m_t^2\gg E(A)/n\) and \(\sum_t m_t\le n^{3+o(1)}\) at typical \(p\). Pools with \(m_t<n^{1+\eta}\), for any fixed \(0<\eta<\inf\Delta\), contribute only \(n^{4+\eta+o(1)}\) and may be deleted. Choose \(\sigma\ll\eta\). Section 1 thus gives an exact curve size \(B_0\le n^{1+\eta/4}\) in each remaining pool for a uniform fixed degree and height exponent, with separately chosen subpower tolerances.

## 3. Projective interpolation versus modular marked-point relation

Use the parent quartic fibre \(Y^2=-3L^4-12\kappa L^2+12tL+36K\), with \(Y=3U\), and its Jacobian in a fixed short Weierstrass form \(E_K\) at fixed \(t\). For the quartic \(A_4L^4+C_2L^2+D_1L+E_0\), set
\[
 I=12A_4E_0+C_2^2,\quad J=72A_4C_2E_0-27A_4D_1^2-2C_2^3,\qquad
 E_K:\ v^2=u^3-(I/3)u-J/27.
\]
The marked section is \(Z=[2P-D_\infty]\) in the short model, with \(P=(L,Y)\), \(D_\infty\) the degree-two divisor over infinity. Write \(A_4(L+s)^4+C_2(L+s)^2+D_1(L+s)+E_0=A_4s^4+b_3s^3+c_2s^2+d_1s+Y^2\). For \(Y\ne0\), one convenient sign convention gives
\[
 u_Z=d_1^2/(4Y^2)-2c_2/3,\qquad
 v_Z=d_1^3/(8Y^3)-c_2d_1/(2Y)+b_3Y .
\]
A common choice of sign on every curve suffices. This follows from the rational transformation
\[
 u_0=\frac{2Y(y+Y)+d_1s}{s^2},\quad
 v_0=\frac{(u_0^2-4A_4Y^2)s-u_0d_1-2b_3Y^2}{2Y},\quad u=u_0+c_2/3
\]
from the quartic, taking \(P\) as the origin and computing the negative of the image of \(\iota(P)\). If \(Y=0\), \(P\) is a fixed point of the involution, hence \(Z=0\); remove those rows (or simply remove all exact marked torsion as in the native extension). For \(Y=0\) directly, fix \(x,y,z\) and solve \(U=0\) as a quadratic in \(w\), so \(O(n^3)\) rows globally and their opposite companions at most \(n^2M^\varepsilon\) each. Thus they cost the known fifth scale. For our modular relation, no lower bound on the order is needed; one may separately retain the parent vertexwise long-order and nonisogeny filters.

For any nonzero integer \(i\), the rational map from the true \((L,U)\) parameter plane to \([i]Z=(u:v:1)\) in ordinary projective \(\mathbb P^2\) is dominant. Indeed, the family \(K=J_t(L,U)/12\) has generically smooth genus-one fibres; \(Z\) on each is the map \(P\mapsto[2P-D_\infty]\), of degree four, and then \([i]\) is nonconstant. A general point \((u,v)\) in the image recovers \(K\) rationally from the short equation because \(I,J\) are affine in \(K\) and the coefficient of \(K\) is a nonconstant affine function of \(u\). This proves generic finiteness, hence no nonzero homogeneous polynomial of \(\mathbb P^2\) pulls back identically to zero. Rational coordinate formulas give fixed degree and height \(M^{O_i(1)}\). Evaluate after clearing a single denominator as a projective triple; at any rational basepoints the pulled-back polynomial also vanishes, so no points where true evaluation is zero are lost. At good primes use true reductions of the primitive integral homogeneous triples, not a denominator-cleared triple that vanishes modulo the prime.

Fix \(p,t\) from §2 and suppress subscripts, \(m=m_t\ge n^{1+\eta}\). The square pair counts below use orientation and actual integer \(K\). The \((t,K)\) fibre is at most \(M^\varepsilon\) by the parent supplier. Each pair of distinct \(K\) attaches at \(O(1)\) candidate \(q\asymp n\) with \(q\mid K_x-K_y\). Therefore
\[
 \sum_q \sum_{\text{native }K\text{ bins}} \#\{(x,y)\text{ in bin}:K_x\ne K_y\}\ll m^2.
\]
Call a \(q\) atypical for this pool if a \(K\)-bin has size \(>m n^{-1/4}\). Such a bin contributes \(\gg m^2 n^{-1/2}\), because its maximum exact integer \(K\) multiplicity is subpower. Thus at most \(O(n^{1/2})\) candidate \(q\)'s are atypical per \(p,t\).

Consider fixed nonzero signed \(i,j\). At typical \(q\) keep edges on ordered distinct-\(K\) rows, smooth in their common curve, for which
\[
 [i]\overline Z_x=[j]\overline Z_y\quad\text{in }E_{K_x\bmod q}(\mathbb F_q).
\]
For each ordered pair keep one witnessing \(q\) to form a simple bipartite graph on two copies of the actual pool. The loss of labels is only bounded. Its edge density is \(\rho\). If \(\rho\ll n^{-1/4}\) the desired saving is already obtained. Otherwise, taking the implied threshold sufficiently large below, at least \(\rho m/2\) vertices on the target side have \(\rho m/2\) neighbors. At such a vertex a single witnessing prime labels at most \(m n^{-1/4}\) neighbors.

Choose a large integer degree \(d\), and \(R=\lfloor (d+1)(d+2)/4\rfloor\) independent uniformly sampled comparator rows, with replacement. Exact projective multiplication at \([j]Z\) on these \(R\) rows gives \(R\) homogeneous integer linear conditions in the \(N=(d+1)(d+2)/2\) coefficients of \(F_0\) of degree \(d\) on \(\mathbb P^2\). Use primitive integer homogeneous coordinates bounded by \(M^H\), for fixed \(H=H(i,j)\). Coefficients of the conditions are bounded by \(M^{Hd}\). There exists nonzero integer \(F_0\) of coefficient size \(M^{O(Hd)}\), uniformly regardless of rank: map \(\{0,\ldots,B\}^N\) by the integer matrix, whose target has at most \((2BNM^{Hd}+1)^R\) values, and take a difference of two inputs in a common fibre, with \(B>(3NM^{Hd})^2\). The similarly evaluated integer \(F_0([i]Z)\) has size \(M^{C H d}\) for an absolute \(C\) after mild enlargement. Because \(M\le n^{O(1)}\), choose \(k=\lceil C' H d\rceil\) so \(k\) distinct primes \(q\asymp n\) dividing that evaluation force it to be zero, and choose \(d\) sufficiently large in terms of \(H,C'\) that \(k\le R\).

For each target with at least \(\rho m/2\) neighbors, the first \(k\) comparator samples are such neighbors with distinct witnessing primes with probability at least \((\rho/4)^k\), whenever \(k n^{-1/4}\le\rho/4\); if this inequality fails we have the direct \(O(k n^{-1/4})\) density bound. Each congruent mark \( [i]\bar Z_x=[j]\bar Z_y\) gives projective equality, so \(q\) divides the primitive-coordinate integer evaluation, since the comparator is an exact zero. The polynomial \(F_0([i]Z)\) pulls back to a nonzero moment polynomial by dominance, with uniform fixed degree and height \(M^{O_{i,j,d}(1)}\). By §1 it can vanish on at most \(B_0\) targets, for every sample. Summing the probability over targets gives
\[
 (\rho/4)^k \cdot \rho m/2\le B_0,\qquad
 \#\{\text{forbidden labelled pairs at typical }q\}\ll m^2 n^{-c_{i,j,\eta}}.
\]
This conclusion also applies conditionally to any pool satisfying §1 with \(B_0/m\) power small; the only other assumptions are the polynomial height, smooth good reductions for counted edges, and bounded repeated exact \(K\)-fibre. It uses no inference from dense arbitrary signed weights.

## 4. Return to the same positive \(p,q\) source, and growing coefficient bounds

For each typical first \(p\), sum the atypical \(q\)-loss with weight \(m_t^2\); by §3 it is at most \(O(n^{1/2}\sum_t m_t^2)\) over all second primes. At nearly all \(q\) in the root-scale bank the excluded \(t\)'s thus have \(o(\sum_t m_t^2)\) weight. The parent smoothness, nonzero \(q\)-units and optional long-order restrictions likewise delete vertices before binning on a fraction retaining \(1-o(1)\) first mass at nearly all \(q\). These facts are compatible by a finite union of Markov exceptional sets. Cauchy inside each remaining \(t\) gives \(\gg n^{-1}\sum_t m_t^2\) same-\(K\bmod q\) pairs. Exact equal \(K\) costs \(M^\varepsilon\sum_t m_t\) on this \(p,q\), lower order. The forbidden distinct-\(K\) marked pairs from §3 summed over all good \(t,q\) are \(O(n^{-c_{i,j,\eta}}\sum_t m_t^2)\). Thus at nearly all \(q\) their count is \(o(n^{-1}\sum_t m_t^2)\); the true positive lower survives. All surviving \(q\)'s still divide a nonzero exact integer \(K_x-K_y\), so the parent final physical endpoint-privacy deletion still attaches boundedly and is global fifth scale. The output is the same original pairs, with the new cut \([i]\bar Z_x\ne[j]\bar Z_y\).

The argument is simultaneous for every fixed finite range of nonzero signed \(i,j\). It even admits a small explicit growing range of the form \(1\le |i|,|j|\le H_0=(\log\log n)^c\) for an absolute sufficiently small \(c>0\) (constants may depend on the fixed polynomial-height exponent); the following degree/height bookkeeping is enough. The chord-and-tangent rational formulas, using the binary chain (double, then optionally add the original point), form projective coordinate rational functions of degree and logarithmic coefficient height divided by \(\log M\) at most \(O(H_0^C)\) for some absolute \(C\). This crude estimate follows by a bounded number of arithmetic operations per step, each multiplying these bounds by an absolute constant, over \(O(\log H_0)\) steps; multiplication is applied generically on nonsingular fibres and the resulting polynomials may vanish together at basepoints. The absolute logarithmic point heights of exact multiples have the same crude bound, for example by the corresponding fixed-height elliptic height estimate or the same rational addition formulas on the nontorsion rows. For that latter evaluation, a doubling denominator can vanish only at 2-torsion, and adding the original \(P\) to an even multiple can use a secant unless \(P\) is torsion. Remove exact marked torsion as already paid by the parent, if using this literal algorithm. Thus one can take \(d,k,H\) above polynomial in \(H_0\), and all the pulled-back degrees and log-heights divided by \(\log M\) are polynomial in \(H_0\). Stripping \(J_t\) can be done in the polynomial ring over \(\mathbb Q[L]\) with monic \(J_t/3\) in \(U\): its fixed degree, fixed denominator and height \(\ll M^{O(1)}\) give polynomial-in-degree log-height growth by long division (iterate at most \(\deg_U F\) times). The same is true of \(R_x\) by the explicit Sylvester determinant. Divisor factors involving \(g_i^{\max(1,r)}\) have the same polynomialized log-heights. The elementary divisor bound \(\tau(N)\le \exp(O(\log(2N)/\log\log(3N)))\) therefore gives \(n^{o(1)}\) uniformly for sufficiently small \(c\); the two factors \(|\mathcal H(A)|\) retain their original bounded exponents. All polynomial degree prefactors are also \(n^{o(1)}\). In particular \(B_0/m\le n^{-\eta/2}\) still holds and the pair density is \(\ll \exp(-c_1\log n/H_0^{C_1})\), with constants depending only on the fixed scales. Summing \(H_0^2\) such factors is negligible even after the loss of density of the prime bank. This modest growing cut is not a power bound \(H_0=n^\gamma\), and does not imply finite-field subgroup independence (all short vectors of bounded size may be absent even when two elements generate one cyclic subgroup).

The divisor estimate used at growing height is elementary: for \(N\) large and \(V=\log N\), the primes \(p\le\sqrt V\) contribute at most \(\sqrt V \log(1+V/\log 2)\) to \(\log\tau(N)\) even by counting all integers, while for \(p>\sqrt V\) their total multiplicities are at most \(2V/\log V\) and \(\log(e+1)\le e\log2\). The bound is uniform, not a fixed-degree workaround. The symbolic quartic-to-Weierstrass algebra and the physical formulae in §1 were independently checked by exact polynomial expansion (the latter also on 9,072 ordered signed integer rows for three values of \(\kappa\)).
