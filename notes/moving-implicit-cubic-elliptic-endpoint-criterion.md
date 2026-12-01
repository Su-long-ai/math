# Moving implicit cubic forecasts: genus zero and an elliptic unit cut

This note extends the actual three-pin selector. It does not reassert novelty for the previous absolute [implicit conics, including shears](five-anchor-implicit-conic-forecasts.md) or the [multipole divisor lemma](five-anchor-multipole-rational-curves.md). The new pieces are (1) all supplied **ordinary total-degree-three geometrically rational plane curves** after the true three pins; (2) a torsion criterion in the genuine smooth Weierstrass-resonant family of the old weighted frontier. Generic smooth cubic selectors, and the unrestricted eighth moment, remain open.

Use the adjacent three-pin note's variables and identities: \(E=K+Q_d^0(h)=2(c-y)(c-z)\ne0\), \(S=y+z\), \(\tau_d(h)=3SE\) with \(Q_d^0\) quadratic monic and \(\tau_d\) cubic of leading coefficient \(-2\). Bad d with reducible \(\tau_d\), the \(C=0\) sector, and opposite repeats are paid at \(O_\eta(M^\eta n^3)\) globally as there; assume \(\tau_d\) irreducible. A fixed h then costs subpower because E divides nonzero \(\tau_d(h)\), and a fixed E costs subpower by the true gap factorization. Counts on a genuine parameter can alternatively recover actual \(c,y,z\) from h,K,S with bounded multiplicity.

## 1. Every moving rational plane cubic is closed

Let \(F_{a,b,d,L}(H,K)\) be an arbitrarily moving nonzero real polynomial of degree at most three. Work with each complex irreducible component of the specified geometric type. If that component has at most \(\deg(F)^2\) occupied rational labels, these take a bounded list of h-values and are paid above. Otherwise form a nonzero rational polynomial of that component's degree that vanishes on its occupied actual integer labels. The rational evaluation matrix has a nontrivial kernel (the component polynomial gives a complex vector), and bounded minors furnish a representative of polynomial height. Since the two curves share more points than the squared degree, Bézout forces the rational polynomial to be proportional to the complex irreducible component; in particular this **preserves** its singular or rational geometric type. This avoids assuming that rationalizing an arbitrary whole curve preserves singularity. Existing line and conic theorems handle their degrees. It suffices to treat one absolutely irreducible singular cubic over \(\mathbb Q\).

The plane genus formula gives exactly one geometric singular point, necessarily rational. Its coordinates have polynomial height: choose bounded linear combinations of homogeneous partial derivatives with no common component (an irreducible common divisor of all partials would divide the cubic by Euler, a contradiction). In a chart, their elimination resultants have bounded degrees and polynomial-height coefficients; the rational-root theorem bounds the singular coordinates. Use a bounded-height projective change to send this point to \([0:0:1]\), placing the cubic in the form \(Z B_2(X,Y)+B_3(X,Y)=0\). Here the binary forms are coprime because the curve is irreducible. Projection from the singular point gives the explicit birational parametrization
\[
 [p:q]\longmapsto[p B_2(p,q):q B_2(p,q):-B_3(p,q)] .
\]
Its degrees and heights are bounded as required by the known [multipole divisor lemma](five-anchor-multipole-rational-curves.md). Any unparametrized singular label is a fixed label paid above.

Let \(H(t),K(t)\) be the actual affine label functions on the normalization and adjoin the true cofactor \(S(t)=\tau_d(H(t))/(3E(t))\), \(E=K+Q_d^0(H)\). Identically zero E gives no genuine points. If the pole union of H,K,S contains two geometric points, the old multipole lemma applied to the three integral values gives the pointwise subpower count. Otherwise there is one pole, rational by Galois invariance; its height is polynomial by the rational-root theorem on the pole denominators. Move it to infinity by a rational Möbius transformation. Now H,K,S are polynomials, and \(\deg H,\deg K\le3\) because each projection coordinate has degree at most three.

* \(\deg H=0\) is fixed h; \(\deg H=1\) gives an arbitrary polynomial graph \(K=G(H)\) and is paid by the adjacent selector, including its new **averaged** constant-S closure.
* If \(\deg H=2\), then \(\deg E=4\) since \(\deg K\le3\). Every irreducible rational factor of \(\tau_d(H(t))\) has degree divisible by three: for a root \(\xi\), the field \(\mathbb Q(\xi)\) contains \(H(\xi)\) whose minimal polynomial is the irreducible cubic, up to a nonzero scalar. But \(E\mid \tau_d(H(t))\) from \(3SE=\tau_d(H)\); their degrees are incompatible.
* If \(m=\deg H=3\), then \(\deg K\le m,\ \deg E=2m\). The leading terms give \(\deg(\tau_d(H)+2HE)\le2m\), because \(\tau_d(H)+2H Q_d^0(H)\) has degree at most two in H and \(2HK\) has degree at most \(2m\). Thus \(3S+2H\) is a polynomial constant. This forces S to be a nonconstant affine function of H; its dividing \(\tau_d(H(t))\) would force \(\tau_d\) to vanish at a rational value of H (substitute any complex t where the affine function vanishes), contradiction.

Consequently a bounded supplied menu of rational plane cubics costs \(O_\eta(M^\eta n^3)\) at six roots, hence \(O_\eta(M^\eta n^5)\) after the true two-root opposite chord. The only pointwise exception in this proof is the already-paid moving constant-pair-sum polynomial graph. Smooth cubics are not covered here.

## 2. The rational endpoint torsion cut on a smooth elliptic selector

It suffices to phrase the proof with either exact square label \(Y=K\) or a supplied fixed-height rational shear \(Y=K-\lambda H^2\). Suppose the true \(E=Y+Q(H)\) has quadratic coefficient nonzero (so \(Q\) has exact degree two), and that the moving prescribed curve is
\[
 \mathcal C:\quad Y^2+(b H+c_0)Y+G(H)=0,\qquad \deg G=3
\]
with coefficients of polynomial height and smooth projective closure. Assume resonance: the cubic \(\tau_d\) divides \(F(H,-Q(H))\). If not, the old nonzero resultant argument already pays each actual cell. The quartic \(F(H,-Q(H))\) has nonzero leading coefficient and hence factors as the product of \(\tau_d(H)\) and a nonconstant linear polynomial. The residual root \(H_P\) is rational and distinct from all roots of \(\tau_d\). It gives a rational affine point \(P=(H_P,-Q(H_P))\). All four virtual intersections are simple, so \(E\) vanishes simply at each: they are transverse intersections with the smooth graph \(Y=-Q(H)\).

The Weierstrass infinity O is the unique point at infinity, and H,Y have respective pole orders 2,3. Thus \(S=\tau_d/(3E)\) has a pole of order two at O, a simple pole at P, and no other poles; at the three irreducible-cubic intersection points the numerator cancels the simple zero of E. The actual labels H,K,S are integers, and Y is rational with a common denominator of polynomial height.

Suppose \(P-O\) is torsion of order m in the elliptic group. By [Mazur, Theorem 5.1](https://www.numdam.org/article/PMIHES_1977__47__33_0.pdf#page=125), \(m\le12\). There is a rational function \(u\) with divisor \(m(P-O)\), and it may be constructed with bounded-degree polynomial-height coefficients. In fact \(L(mO)\) has the Weierstrass basis \(H^i,H^jY\) of pole weights \(2i,2j+3\le m\). Enforcing a zero of order m at P gives a fixed-size rational linear system in its coefficients. The Taylor coefficients used here are polynomial height: choose one affine local coordinate with the complementary partial derivative of F nonzero, and solve for the other coordinate recursively to fixed order. The solutions have polynomial height by bounded minors. A nonzero solution with that zero order has exactly the required divisor by degree.

Expand \(u^{-1}\) at P. Since S has a simple pole at P, its powers \(S^i,\ 1\le i\le m\), have successive pole orders and nonzero leading terms there. There is a rational polynomial \(A(S)\) of degree \(\le m\) whose principal part at P equals that of \(u^{-1}\), by triangular subtraction. All coefficients have polynomial height by the same fixed-order Taylor recursions and divisions by nonzero leading coefficients. Now \(B=u^{-1}-A(S)\) has no finite poles and has pole order \(\le2m\) at O, so it belongs to \(L(2mO)\) and is a polynomial in H,Y of bounded degree. Its coefficients have polynomial height: plug its Weierstrass basis into the identity \(B=u^{-1}-A(\tau_d/(3E))\), clear denominators, and reduce modulo the monic quadratic F in Y. This is another polynomial-height bounded-size linear system, so use minors. This proves that both \(u\) and \(u^{-1}\) evaluate at every genuine completion with respective fixed polynomial-height denominators \(D_0,D_1\) (clear also the fixed shear denominator of Y). Therefore writing \(u=v/D_0,\ u^{-1}=w/D_1\) gives
\[
                    vw=D_0D_1\ne0
\]
in integers. There are divisor-many values of u, and each has at most m geometric inverse points under the degree-m morphism u. Actual root recovery is bounded. Thus the torsion sector costs \(O_\eta(M^\eta)\) per good five-anchor cell at the eighth-moment exposure, uniformly in all its heights.

The obstruction to this exact *projected algebraic-unit* route is also precise. Any unit of the affine coordinate ring of \(\mathcal C\setminus\{O,P\}\) has divisor \(r(P-O)\). If \(P-O\) is nontorsion there is no such nonconstant unit. This says nothing about arithmetic uniformity by other methods, or about units after lifting the physical root discriminant.

## 3. Two honest fixtures in the old coordinates

Use actual partner \((a,b;c,e)=(1,2;3,4)\) with \((H,Q)=(-4,-20)\), score \(d_0=-82\), and distinct actual source \((5,29;17,27)\) at the same score. Here \(L(H)=H^2+6H\), \(R=Q-L\), \(S=a+b=3\), \(D(H)=-(H+3)^3-55\) (irreducible), and \(3SR=2D(H)\). This older notation has virtual graph \(Q=L(H)\), equivalent to the sign convention above.

**Torsion example.** Take \(F=Q^2-\tfrac52 H Q-\tfrac12 H^3+6H^2+82H\). One checks \(F(H,L(H))=-H D(H)\), so the extra P is \((0,0)\), which is of order two after completing the square. The smooth completed-square cubic is \((2Q-\tfrac52 H)^2=2H^3-\tfrac{71}{4}H^2-328H\), whose cubic on the right has distinct roots. Here \(u=H\), and the general principal-part argument simplifies to the exact reciprocal identity
\[
 \frac{d_0}{H}=H^2+3cH+3c^2+\frac{3S}{2}
                       \left(\frac{3S}{2}-2H-4c-B\right),\qquad B=-5/2.
\]
Indeed \(F(H,L+R)=R^2+(2L+BH)R-H D\); divide by R and use \(D=3SR/2\). At the actual point the displayed right side is \(41/2\).

**Nontorsion example.** The old genuine elliptic frontier specimen \(F=Q^2-\tfrac{47}{9}H^3-29H^2+22H-\tfrac{1640}{9}\) has \(F(H,L)=-(H-20/9)D(H)\), so \(P=(20/9,1480/81)\). On the integral model \(x=47H,y=141Q\) it is \((940/9,69560/27)\) on
\[
 y^2=x^3+261x^2-9306x+3622760.
\]
The three good primes \(7,11,13\) have respective group sizes \(12,14,12\). Prime-to-p torsion injects at good p, so any rational torsion has order dividing two (the third prime excludes a possible 7-primary part). Since this P has nonzero y, it is nontorsion. Thus the residual endpoint condition is not automatic even for an actual nondegenerate true completion of the public residual.
