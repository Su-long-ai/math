# All full degree-one, two and three carriers pay for one literal exact B09 label

**Scope.** This is an exact-\(T\), one-orientation receiver on the literal transition graph, not a claim that a native modular component lifts, nor a supplier of an exact low-degree carrier on the original positive scalar excess. It removes the remaining quadratic finite poles left in the [integral bisection analysis](support-b09-integral-bisection.md) by an entirely different argument, and then handles the genuinely cubic line section. Nothing assumes that an arithmetic score fibre is a generic finite algebraic cover.

Let \(f(u)=u^3+\kappa u\) with fixed integral \(\kappa\), and let \(a=(u,v), b=(U,V)\) be the exposed true transition \(E\) at nonzero exact increment \(T=d(b)-d(a)\). We use the same literal phase \(\phi\) as the [two-orientation exact receiver](support-b09-exact-reversal-principal.md). Take fixed nonzero rational \(\lambda\), possibly depending on \(E\) but not on the target. Fix one true target head \(x\); the candidate \(c=(x,y), e=(X,Y)\) satisfies
\[
             d(e)=d(c)+T,\qquad
             \phi(c,e)/\phi(b,e)=\lambda\phi(a,c)/\phi(a,b).          \tag{1}
\]
Keep the original live chart and strict one-sign score-injective private roots (the usual finitely many zero or exact critical roots can be excluded). Write \(j_a=u-v,j_b=U-V,Q_a=Q(u,v),Q_b=Q(U,V)\) and
\[
 C=C(x)=\lambda j_a Q(x,u)/\phi(a,b),\qquad
 C_a=x-v+Q_a/j_a+Q(x,u)/(x-u).
\]
The exact right side in (1) tends to \(C\ne0\) at \(y=\infty\) with normalized \(1/y\) coefficient \(C_a\).

**Conclusion.** On all actual exact components of (1) of full degree \([\mathbb Q(y,X,Y):\mathbb Q(y)]\le3\) there are \(M^{o(1)}n\) true opposite transitions per exposed \(E\), at polynomial input height. Outside a divisor-sized list of exceptional \(x\)'s, the cubic components are impossible and degree-two points are divisor-thin at fixed \(x\). A fixed exact increment and a simultaneous degree bound still do not give a carrier supply.

All geometric components have bounded degree and bounded number, and outside the live exceptions are curves: at fixed \(y\), the [fixed-score relative nonconstancy theorem](https://github.com/Su-long-ai/math/blob/f7deef935798ce17e86e1e16fafcbab684887ebf/notes/support-b09-adjacent-generic-projection-separation.md) applies to \(c\ne b\) on the nonzero target score cubic, giving a bounded algebraic fibre of the ratio in (1). Constant-\(y\) pieces therefore also have bounded live fibres. Components not defined over \(\mathbb Q\) have only boundedly many actual rational points, by intersecting with a distinct Galois conjugate. For rich components it suffices to work on a rationally defined curve and its function field.

## 1. Trace zero gives inversion or a genuine rational line

Put \(k_0=f(x)+T\) and \(z=-y\). The lower elliptic curve over \(\mathbb Q(y)\) is
\[
 E_y:\quad f(X)+f(-Y)=h(z),\qquad h(z)=f(z)+k_0,
 \quad O=[1:-1:0]\text{ in }(X,-Y,W).
\]
For \(\kappa\ne0\), the [non-pure cubic-pencil theorem](https://github.com/Su-long-ai/math/blob/fbb0bfedd39fcc0d98c8d67b2c1050773cab1c41/notes/support-nonpure-cubic-pencil-sections.md), using [Shioda's Néron–Severi quotient and height formula](https://projecteuclid.org/journals/proceedings-of-the-japan-academy-series-a-mathematical-sciences/volume-65/issue-7/Mordell-Weil-lattices-and-Galois-representation-I/10.3792/pjaa.65.268.pdf#page=2), gives \(E_y(\mathbb Q(y))=\{O\}\) as soon as \(h\) is irreducible and the cubic surface smooth. Smoothness excludes only the four possible \(k_0=\pm f(r),\pm3f(r)\), \(f'(r)=0\), hence boundedly many \(x\). If \(h\) is reducible, a rational root is integral by monicity, and after sign reversal gives an integer \(r\) with \(f(r)-f(x)=T\). Factoring the nonzero gap costs \(L=M^{o(1)}\) possible \(x\)'s. All these exceptional true heads cost \(Ln\) in total by fixing the actual \(y\) and lifting the nonzero exact \(d(e)\) at divisor cost.

For \(\kappa=0\) and irreducible \(h\), the same rank-zero conclusion has a direct proof. Over \(K=\mathbb Q(\omega)\), base change \(w^3=k_0-y^3\) gives the smooth Fermat twist \(C_{k_0}:y^3+w^3=k_0\). Any affine section induces the map \((y,w)\mapsto(X(y)/w,-Y(y)/w)\) from this curve to \(C_1\), and the map extends to their smooth completions. Subtracting the image of the rational origin gives a \(K\)-homomorphism. Over \(K(\sqrt[3]{k_0})\) the curves are identified by scaling. This cubic extension is nontrivial (otherwise the irreducible cubic has a root in a quadratic field), and Galois acts on the scaling by the nonidentity order-three automorphism of \(C_1\). All geometric endomorphisms of \(C_1\) are already defined over \(K\): the automorphism gives \(\mathbb Z[\omega]\), and over \(\mathbb C\) a rank-two period lattice shows every endomorphism commutes with \(\omega\) and is an algebraic integer in \(\mathbb Q(\omega)\). Thus a nonzero \(K\)-homomorphism would give a nonzero isogeny invariant under composing with this automorphism, impossible. The map is constant. Its constant must be fixed by the deck transform \(w\mapsto\omega w\), but the only fixed points are the three infinity points, none affine. Of those only \(O\) is rational over \(\mathbb Q(y)\). The reducible pure case has the same exact divisor payment as before.

Now a point defined over an extension of degree at most three has sum of conjugates in \(E_y(\mathbb Q(y))=\{O\}\). Degree one gives no affine point. In degree two the conjugate is the inverse. The line \(X-Y=kW\) through the flex \(O\) shows inversion is \((X,Y)\mapsto(-Y,-X)\); the actual lower gap \(X-Y\) is invariant. Thus \(k\in\mathbb Q(y)\), and the [proved rational-gap receiver](support-b09-one-word-rational-gap.md) applies, even when \(k\) has finite poles with quadratic cube-root residue fields. In degree three the conjugate points are collinear by the same flex group law. The three generic points are distinct and their line is Galois invariant, so the line is defined over \(\mathbb Q(y)\). We analyze that actual line, not an independently supplied algebraic graph.

## 2. All seven rational limiting lines, and the pole-order payments

At infinity normalize coordinates \(A=X/y,B=Y/y\) projectively (with last coordinate \(W\)); the smooth limiting cubic is \(A^3-B^3+W^3=0\). The nonzero right limit of (1) allows only the following points on it.
- At infinity the lower two raw coordinates diverge relative to \(y\). A primitive infinity point would make the gap larger than \(y\), and the determinant ratio has a pole: if the gap order is \(r>1\), the candidate determinant has order \(r+2\) and the reference at most \(\max(r,3-r)\), with live common switch asymptotics. Thus only the parallel infinity \(O=[1:1:0]\) in actual \((X,Y)\) coordinates is possible. At \(O\), if the gap grows sublinearly (order \(0<r<1\)), the two phase ratio has a pole proportional to \(k\), from switches \(2yX^2\) and \(-kX^2\). If it tends to zero, the ratio tends to one; exclude the bounded head locus \(C(x)=1\). Hence every \(O\)-branch has bounded nonzero gap and \(X\) of pole order \(3/2\) in \(y\).
- At a finite point with two nonzero coordinates, the reference phase has order two; the candidate must lose its cubic determinant term. The leading gap \(\alpha=A-B\) then satisfies \(1/\alpha-\alpha=0\). The choice \(-1\) has a zero coordinate on the limiting cubic, so only \(\alpha=1\) with \((A+B)^2=-5/3\) remains.
- The six coordinate-zero flexes are \((0,\zeta)\) and \((-\zeta,0)\), \(\zeta^3=1\).

The rational line specializes to a nonzero rational line and its three limiting points with multiplicity are the complete intersection with this smooth cubic. There are only seven such rational lines supported on the displayed list. A nonreal point brings its conjugate, so the nonflex pair forces \(A-B=W\), the two primitive flexes of a fixed zero coordinate force \(A=0\) or \(B=0\). Otherwise the divisor is supported on the three rational flexes \(O,(0,1),(-1,0)\), which lie on \(A-B=-W\); a tangent at one is the triple of that point. Thus the remaining lines are \(A-B=0,\ B=W,\ A=-W\) (the three tangents). Tangency at \(O\) is **not** the line \(W=0\).

If the limiting line is \(A-B=\pm W\), its intersection at \(O\) is simple, so the \(O\)-branch is unramified, contrary to order \(3/2\). If it is the tangent \(A-B=0\), all three branches are over \(O\) and each ramification degree must be even, impossible for the total degree three.

## 3. The two finite-tail lines

If \(B=0\), the three branches are unramified, \(X=-r y+O(y^{-1})\) for \(r=1,\omega,\omega^2\). Write the actual rational line \(Y=s(y)X+t(y)\). The leading primitive finite-tail phase ratio is \(-(\beta+V)/j_b\) when \(Y\to-\beta\) (if \(\beta=-V\) it instead tends to zero), so on both primitive branches \(\beta=-V-j_b C\) is the same rational number. Thus \(s_1=0,\ t_0=-\beta\), and the line gives \(Y=-\beta+\gamma(r)/y+\cdots\), where \(\gamma(r)=t_1-rs_2\). Define
\[
                       C_b=\beta+Q_b/j_b+U+
                                       Q(-\beta,V)/(\beta+V).
\]
The primitive normalized coefficient of the left of (1) is
\[
                     r(x+\beta)-r^{-1}C_b-\gamma(r)/(\beta+V).
\]
This uses all of the moving tail: in the reference switch its degree-one coefficient has the extra \(-r^2\gamma(r)\). For the real \(r=1\) branch the coefficient instead is \(x+\beta-C_b-\gamma(1)/(\beta+V)\). The finite-head exception \(\beta=x\) in that calculation is a bounded \(x\) menu because \(-V-j_b C(x)\) is quadratic. Comparing the primitive coefficients with the same rational \(C_a\) gives
\[
 \frac{t_1}{\beta+V}=C_b-C_a,\qquad
 \frac{s_2}{\beta+V}=-(x+\beta+C_b).
\]
Then the real coefficient is \(C_a-3C_b\), so \(C_b=0\). This is a nonidentity in \(x\) since \(C_b\sim2\beta\) at \(x\)-infinity; all viable heads are a bounded list.

For the tangent \(A=-W\), all \(X\sim-y\). Every \(Y\) must be bounded: a sublinear pole \(Y\) would give ratio of size \(Y\), as is seen by expanding the switches at \(k=-y+\beta\) of sublinear correction, with candidate switch \(2\beta y^2(1+o(1))\); the candidate phase then has order three, the reference order \(3-\operatorname{ord}(Y)\). Write the line \(X=-y+sY+t\) with \(s=O(1/y)\), \(t=O(1)\). The cubic score polynomial in \(Y\) has leading coefficient \(s^3-1\) and quadratic coefficient \(3s^2(t-y)\to0\). Thus the limits of the three \(Y\)'s sum to zero. Each is either \(-x\) (where the finite-tail formula is singular) or \(-\beta\), where again \(\beta=-V-j_b C\) by the leading real phase. The value \(\beta=-V\) cannot give a finite nonzero left side away from the \(x\)-singularity. The four possible trace equations \(j x+(3-j)\beta=0\), \(j=0,1,2,3\), are all nonidentities in \(x\) (quadratic unless \(j=3\)). Thus only boundedly many heads remain here as well.

## 4. The line \(A=0\)

Write the line \(X=s(y)Y+t(y)\), \(s=O(y^{-1})\), \(t=O(1)\). On each primitive branch \(Y=\omega y+O(y^{-1})\), \(X\to\beta\in\mathbb Q(\omega)\), with conjugate branches used together. If \(f(\beta)\ne f(x)\), the candidate phase has pole order two. The reference phase is bounded except possibly \(\beta=U\), so this forces that head match. If \(f(\beta)=f(x)\), then \(\beta=x\) or \(Q(x,\beta)=0\). For \(\kappa\ne0\) the latter gives boundedly many \(x\)'s: its discriminant is \(-3x^2-4\kappa\); if the root is rational, nonnegativity bounds \(x\), and otherwise the field \(\mathbb Q(\omega)\) gives \(3(m-x)(m+x)=4\kappa\) with integer \(m\). (The square of a reduced denominator of \(m\) would have to divide three.) For pure cubics the extra possibilities are \(\omega x,\omega^2x\).

**Both primitive heads \(\beta=x\).** Then they are equal and the rational line forces \(s_1=0,t_0=x\). Assume \(f'(x)\ne0\), excluding a bounded list. At a primitive point the finite nonzero limit in (1) requires \(X-x=\delta_2/y^2+\cdots\); the candidate phase tends to \(\omega\delta_2\), while the reference tends to \(j_b Q(x,U)\). The two primitive equations first yield \(s_2=t_1=0\), then
\[
       s_3\omega+t_2=C j_b Q(x,U)\omega^2.
\]
Thus the parallel branch has \(\delta_2=s_3+t_2=-2 C j_b Q(x,U)\ne0\). On that branch \(Y-y=O(y^{-2})\), the candidate switch has leading \(3\delta_2\ne0\), its head score difference is \(O(y^{-2})\), and its phase tends to zero; the reference still tends to \(j_bQ(x,U)\ne0\). Contradiction.

**Both primitive heads \(\beta=U\).** If \(f'(U)=0\) the reference cannot compensate the order-two candidate pole. Otherwise the leading reference switch must cancel, requiring \(\delta_1=f'(U)/\omega\) in \(X=U+\delta_1/y+\cdots\). Therefore \(s_2=t_1=-f'(U)\) and the true parallel branch has \(\delta_1=-2f'(U)\). On the parallel branch the candidate phase tends to \(-2(f(U)-f(x))/3\) and the reference to \(2j_b f'(U)/3\) by direct substitution in the switch. Their ratio \((f(x)-f(U))/(j_bf'(U))\) cannot identically equal the quadratic \(C(x)\), so this gives a bounded head menu.

**Pure primitive head \(\beta=\omega^2x\).** The line forces \(s_1=-x,t_0=-x\), hence the parallel head tends to \(-2x\). Unless \(-2x=U\) (one head) or \(x=0\), the parallel ratio tends to \(6x^3/[j_bQ(-2x,U)]\); linear growth cannot equal the quadratic \(C(x)\) identically.

**Pure primitive head \(\beta=\omega x\).** Now \(s_1=x,t_0=0\). On each primitive branch \(X-\beta\) must vanish to order four. Indeed the candidate determinant has order three, its head factor vanishes to the same order \(s\) as \(X-\beta\), and the switch terms have magnitude orders \(y^{-1}\) (nonzero due to \(T\)) and \(y^{1-s}\), so a finite nonzero ratio requires \(s=4\). The reference limit \(j_b Q(\beta,U)\) is nonzero because the true scores \(f(x),f(U)\) are distinct. The exact score gives \(Y=\omega y-T/(3\omega^2 y^2)+O(y^{-5})\). The primitive line coefficients of orders \(1,2,3\) below the limit give \(s_2=t_1=s_3=t_2=0,\ s_4=xT/3,t_3=0\). Thus on the parallel branch \(X=x+d_4/y^4+\cdots\). From the actual primitive leading phase ratio the fourth-order coefficient is
\[
 \delta_4(\omega)=-\frac{T C j_b\,Q(\omega x,U)}{3x(1-\omega)} .
\]
The parallel coefficient is evaluation at \(1\) of the rational affine interpolant of this value and its conjugate: using \(1/(1-\omega)=(2+\omega)/3\) gives \(d_4=-T C j_b(U^2-x^2)/(3x)\). The true parallel switch at order \(y^{-2}\) is \(3d_4+T x^2\), as \(Y-y=-T/(3y^2)+\cdots\). Its candidate determinant is bounded and its head-score factor vanishes to order at least four. A finite nonzero limit therefore requires this switch coefficient to vanish, or
\[
                          C j_b(U^2-x^2)=x^3 .
\]
The left polynomial has degree four and the right degree three, so again only finitely many heads.

These cases exhaust \(A=0\), including the source-head tuned branch. They use the same rational line for all three leading fibres; selecting unrelated primitive branches would not justify the interpolation.

## 5. The last tangent \(B=W\)

All \(Y\sim y\) and every \(X\) is bounded: a sublinear pole in \(X\), as in the order comparison above, makes the phase ratio grow like \(X\). Write \(Y=y+sX+t\), \(s=O(y^{-1})\) and \(t=O(1)\). The cubic in \(X\) obtained from the exact score has leading coefficient \(1-s^3\to1\), quadratic coefficient \(-3s^2(y+t)\to0\). All three limiting \(X\)'s therefore sum to zero. If they coincide they are all zero. Since the actual heads \(x,U\) are nonzero (or removed separately), the ordinary finite-head leading ratio at zero is \(2 f(x)/(3 j_b Q(0,U))\). Its cubic versus the quadratic \(C(x)\) restricts \(x\) to a bounded menu.

If at least two limits differ, using \(Y-y=O(y^{-2})\) on the two branches forces \(s,t=O(y^{-2})\). The degree-three score polynomial, normalized monic, now has a bounded coefficient limit and in it the cleared phase relation reduces, up to a fixed nonzero factor, to
\[
       (Z-x)(Z-U)\bigl[f(Z)-f(x)+H Q(Z,U)\bigr],
                      \qquad H=\tfrac32 j_b C .
\]
Indeed the candidate leading determinant and switch are \(-2(Z-x)y^2,3(Z-x)y^2\), and the reference leading switch is \((Z-U)y^2\), all as polynomials in the bounded variable \(Z=X\). The limiting cubic divides this polynomial with multiplicity: before specialization the monic score cubic divides the exact cleared phase polynomial in \(\mathbb Q(y)[Z]\); division by a monic polynomial with bounded coefficients commutes with the normalized reduction. Therefore the five roots of the displayed polynomial, counted with multiplicity, must contain three of sum zero.

This gives a nonzero bounded-degree algebraic equation in \(x\): the product of the ten three-root sums is symmetric in these roots. As \(x\) poles, \(H\) has order two, and the bracketed cubic has one root \(\sim-H\) and two of order \(1/2\) with opposite leading coefficients. The only possible zero-sum triple for generic \(x\) must omit both the unique order-two root and the order-one root \(x\); it must be \(U\) and the two smaller cubic roots. That would make the large cubic root \(U-H\), but substituting gives exactly \(f(U)-f(x)\), not identically zero. This rules out the last tangent outside boundedly many heads.

All bounded exceptional head lists above can be added to the divisor list of §1; each costs \(Ln\) in total by the true exact-score lift after choosing the literal \(y\). The regressions [here](../experiments/support-b09-low-degree-trace.js) check the seven rational limiting lines, the moving-tail coefficient (including its \(1/y\) term), the primitive fourth-coefficient interpolation, and the triple trace obstruction by exact arithmetic over quadratic integers. The proof does not use full-Haar or spectral conclusions, or turn the two distinct short-C4 principal tests into reversals. The live successor starts at full degree four or at proving an actual low-degree carrier supply; the arbitrary-set scalar eighth is **OPEN**.
