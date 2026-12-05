# One literal exact B09 label excludes every supplied rational lower-gap forecast

This is a one-orientation successor to the [exact two-orientation principal degree bound](support-b09-exact-reversal-principal.md). In that bound reversal was needed to force the lower gap into a divisor-thin support. If a physical rational lower-gap chart is instead supplied, the one literal unreversed word already pays it. We do not derive such a chart from scalar excess, or claim rationality for all exact principal curves.

Use the exact notation of the linked note. Fix an exposed true transition \(E=(a,b)\), \(a=(u,v),b=(U,V)\), its nonzero exact increment \(T\), and a nonzero rational prescribed label \(\lambda\). A candidate is \(F=((x,y),(X,Y))\) with \(d(X,Y)-d(x,y)=T\). All eight physical roots are distinct on a one-sign score-injective tail, and the literal phases are live. For fixed actual \(x\), let \(k=X-Y\). Write \(j_a=u-v,\ j_b=U-V,\ Q_a=Q(u,v),\ Q_b=Q(U,V),\ w_0=\phi(a,b)\); all lead quantities involving fixed head \(x\) use \(f(x)\ne f(u),f(U)\).

**Claim.** Outside \(O(1)\) exceptional \(x\)'s depending only on \(E,T,\lambda\), the one equation
\[
               \phi((x,y),(X,Y))/\phi(b,(X,Y))
                       =\lambda\,\phi(a,(x,y))/w_0                 \tag{1}
\]
has at most \(M^{o(1)}\) true solutions on any supplied rational lower-gap chart \(k=K(y)\) of fixed bounded degree. The same exceptional-head list serves every such chart. In particular, among the bounded-degree exact principal curves with fixed \(x\), any component with its lower gap rational over the upper-tail line can be paid. The finitely many exceptional heads have the usual \(M^{o(1)}n\) total fixed-source cost by choosing \(y\) and lifting the nonzero exact opposite score. The claim does not cover arbitrary numbers of adaptive charts on a single layer.

There is no coefficient-height assumption on a supplied chart. Indeed for rational (or even complex) \(K\) of degree at most \(D\), at most \(2D\) actual distinct \(y\)'s are already cheap. If there are \(2D+1\), each gives a rational linear constraint on numerator and denominator coefficients. Solve using bounded minors and a fixed bounded combination avoiding vanishing denominators at those sample points; the rational nullspace is not contained in any of those hyperplanes because of the original supplied solution. Two functions of degree at most \(D\) that agree at these points agree identically, by cross multiplication. The resulting rational representative has height \(M^{O_D(1)}\). At each actual \(y\) and nonzero \(k\) the score equation plus fixed gap has at most two opposite lifts, so this reduction preserves the required count. Also \(\lambda\) has polynomial height whenever its exact physical fibre is nonempty.

## 1. Denominators and constant gap

For coprime integer polynomials \(P,Q\) with \(Q\) nonconstant, integrality of \(k=P(y)/Q(y)\) forces \(Q(y)\mid P(y)\), hence \(Q(y)\mid\operatorname{Res}(P,Q)\). A fixed divisor has at most \(D\) inverse values \(y\), so this case is already \(M^{o(1)}\).

If \(k\) is a fixed nonzero constant, set \(Y=X-k\). Any positive-dimensional candidate component in (1) would have \(X\) nonconstant (else \(y\) is cubic-finite). At a place where \(X\) has a pole, \(y^3\sim-3kX^2\). For the literal numerator determinant \(\mathcal A\) and switch \(\mathcal B\) of \(\phi((x,y),(X,Y))\) the top terms are
\[
 \mathcal A=-3yX^2(1+O(X^{-2/3})),\qquad
 \mathcal B=2yX^2+y^2X+O(yX^2 X^{-2/3}).
\]
Here and below the order notation refers to the valuation at the selected place (a statement about successive Laurent terms, not a uniform box estimate). Multiplying by its head-score difference gives
\[
              \phi((x,y),(X,Y))
                =-\tfrac32 X^3(1-y/(2X)+O(X^{-2/3})).
\]
The reference kernel \(\phi(b,(X,X-k))\) is rational of \(X\) alone. Normally it has pole order \(3\), with corrections in integer powers of \(1/X\); when its leading switch coefficient vanishes it has pole order at least \(4\) (or is identically nonlive). Thus their ratio either tends to zero, or has a nonzero fractional \(X^{-1/3}\) correction. The right of (1) tends to the nonzero constant \(\lambda j_aQ(x,u)/w_0\) with corrections \(O(y^{-1})=O(X^{-2/3})\). Both cases contradict (1). Bézout now gives a constant completion bound for each supplied \(k\), even at bad curvature denominators if the original point is live.

## 2. No polynomial of degree at least two or generic linear slope

If \(k=K(y)\) is polynomial of degree \(r>1\), at a pole of \(y\) the equation \(d(e)=I=f(x)-f(y)+T\) implies that \(X,Y\) each have pole order \(r\) relative to \(y\). Their leading ratio is primitive cubic, since their gap has order \(r\) but their cubic difference has order three. (Equivalently \((X+Y)^2=(4I/k-k^2-4\kappa)/3\).) Hence both head-score ratios and both switched-denominator ratios of \(\phi(c,e)/\phi(b,e)\) tend to one after cancelling their common leading moving terms. The determinant of \(\phi(c,e)\) has order \(r+2\), from \(-k Q(x,y)\), while that of \(\phi(b,e)\) has order at most \(\max(r,3-r)\), since \(Q(X,Y)=I/k\). Their ratio has a pole, contradicting the finite right side of (1). Every component of a polynomial forecast with \(y\) constant is already finite.

Now let \(k=\alpha y+\beta\) with rational nonzero \(\alpha\). The leading \(X\sim Ay,\ Y\sim By\) satisfy \(A-B=\alpha,\ A^3-B^3=-1\), so when \(\alpha\ne-1\) both \(A,B\) are nonzero (a zero would require \(\alpha^3=-1\)). Then the denominator on the reference side has nonzero order-three leading \(AB(B-A)\), \(Q_e\) has order two, and the reference phase has order two. The candidate determinant has leading coefficient \(1/\alpha-\alpha\) at order three. Unless \(\alpha^2=1\), the candidate phase has order at least three, even if its switch denominator happens to have lower order. This again contradicts (1).

For \(\alpha=1\) the two infinity branches of the fixed-gap score equation have \(A=B+1\) and \(B=-1/2\pm\sqrt{-5/3}/2\). The quadratic midpoint extension is irreducible over \(\mathbb Q(y)\) since its leading square would be negative; any putative rational-polynomial identity on this irreducible curve must hold on both of its geometric infinity branches. If \(\beta=-x\) then \(k=-j\) where \(j=x-y\), and the literal candidate determinant is constant, forcing the left side to tend to zero. Otherwise the candidate determinant is \(-2(x+\beta)y^2+O(y)\), the reference determinant is \(-j_b y^2+O(y)\), and the leading switch factors are \(A(B+2)\) for the candidate and \(-AB\) for the reference. The ratio therefore tends to \(2(x+\beta)(-B)/(j_b(B+2))\). These two limits are different and nonzero, contradicting the single right-side limit. If there are no actual rows this arithmetic irreducibility argument claims nothing about artificial non-rational coefficients.

## 3. The only linear pole collision, \(\alpha=-1\)

Here \(k=\beta-y\). If \(f(\beta)=f(x)+T\), the two quadratic-score components are exactly \(e=(\beta,y)\) and \(e=(-y,-\beta)\). The first violates physical root privacy and the second the one-sign support. Otherwise the midpoint function has a simple pole at \(y=\beta\), so its quadratic extension is geometrically irreducible. We can test either its \(X\to\beta,Y\sim y\) branch or its \(Y\to-\beta,X\sim-y\) branch. If \(\beta=x\), the first branch has \(k=j\), \(\mathcal A=T,\mathcal B=-T\), and \(\phi(c,e)=-[f(X)-f(x)]\to0\), whereas the reference kernel tends to \(j_bQ(x,U)\ne0\). This contradicts (1).

For \(\beta\ne x\) use the second branch, \(X=-y+O(y^{-2}),Y=-\beta+O(y^{-2})\), as follows from the exact score. Let \(h_0=\beta-x\). The candidate determinant and denominator start with
\[
       -2h_0 y^2-h_0(x+\beta)y+O(1),\qquad
        2h_0 y^2-h_0(x+\beta)y+O(1).
\]
The tail-reference determinant and denominator start with
\[
 j_b y^2+(j_b\beta+Q_b)y+O(1),\qquad
 (\beta+V)y^2+\bigl(-U(\beta+V)-Q(-\beta,V)\bigr)y+O(1).
\]
If \(\beta=-V\) the ratio tends to zero because the reference denominator loses its leading term. Otherwise its first terms are
\[
 -\frac{\beta+V}{j_b}
 \left[1+\frac{x-U-Q_b/j_b-Q(-\beta,V)/(\beta+V)}y+O(y^{-2})\right].
\]
The right side has prefactor \(\lambda j_a Q(x,u)/w_0\) and normalized first coefficient \(x-v+Q_a/j_a+Q(x,u)/(x-u)\). So (1) first forces
\[
             \beta+V=C_*Q(x,u),\qquad C_*=-j_b\lambda j_a/w_0\ne0,
\]
and then requires
\[
      -U-Q_b/j_b-Q(-\beta,V)/(\beta+V)
             =-v+Q_a/j_a+Q(x,u)/(x-u).                   \tag{2}
\]
Substituting the prescribed \(\beta(x)\), the left side grows quadratically in \(x\) and the right side linearly. Hence the cleared equation is one nonzero polynomial in \(x\) of bounded degree, giving the claimed common bounded exceptional list. At all other \(x\)'s Bézout excludes every positive-dimensional real quadratic-score component with a live rational lower-gap forecast, and bounds the zero-dimensional fibres uniformly. The algebraic proof never turns a divisor-sized physical score fibre into a generic finite cover.

## 4. A limited bisection extension by paired finite poles

Suppose instead a fixed-head exact principal curve has full function-field degree two over \(\mathbb Q(y)\), including the actual \(X,Y\), and \(k\) itself generates this degree. Write its primitive minimum polynomial as \(C_2(y)k^2+C_1(y)k+C_0(y)\). Assume \(C_2\) is nonconstant and every finite pole of \(k\) lies over a closed \(y_0\) whose residue field does **not** contain a primitive cube root of unity. Then it has only \(M^{o(1)}\) actual points of polynomial height at that fixed head, for bounded degree and height of the equation. A coefficient-height bound follows from bounded-degree interpolation if there are more than the relevant Bézout constant of true rational \((y,k)\) points: a bounded-height nonzero polynomial of the minimal allowed degree through the true points must be proportional to the irreducible equation after checking its saturated curve.

Indeed at a finite \(y_0\) with a pole of \(k\), the two actual lower roots diverge with primitive cube-root leading ratio (their difference poles but their cubic difference is finite). The residue field of this place contains that root of unity. Under the stated hypothesis the residue degree over the closed \(y_0\) is already two, with both conjugates poles. Thus \(\operatorname{rad}(C_2)\) divides \(C_1\) and is coprime to \(C_0\) in \(\mathbb Q[y]\): every root of the leading coefficient has both conjugate roots tending to infinity, and primitivity then excludes a shared factor with the constant coefficient. At an integral true point every prime of \(C_2(y)\) is among the fixed coefficient exclusions or divides \(\operatorname{Res}(\operatorname{rad}(C_2),C_0)\). The same Rankin count and bounded inverse degree read \(y\), and then \(k\); finitely many leading-coefficient zeros are handled by their surviving equation, whose coefficients cannot all vanish at a rational \(y\). The true fixed gap and score then read the other two endpoints. An ambient degree-two gap projection whose **full** \(X,Y\) field has degree four is not covered.

The candidate finite pole positions are explicit: letting \(\mathcal A_a(x,y),\mathcal B_a(x,y)\) be the literal determinant and switch for \(\phi(a,(x,y))\), they are among roots of
\[
         w_0 Q(x,y)\mathcal B_a(x,y)
          -\lambda Q_b \mathcal A_a(x,y)(f(x)-f(u))=0 .
\]
This follows by the primitive pole comparison on (1), whose left limit is \(Q(x,y_0)/Q_b\) even if its numerator limit vanishes, clearing the denominator only afterward. The displayed polynomial has degree four with nonzero leading coefficient for the live true \(x\ne u\). Nothing shows that its actual factors always avoid the quadratic cube-root field, nor that the bisection has nonconstant leading coefficient. Integral bisections and one-sided finite poles over that field are the next real algebraic residual, not additional solved cases.

The [exact script](../experiments/support-b09-one-word-rational-gap.js) extracts the two displayed Laurent coefficients directly from literal integer determinant/switch polynomials using finite differences, including the fractional fixed-gap coefficient and both reflected-branch reference jets. The script checks arithmetic identities, not a source/weight transfer. Neither this receiver nor the bisection criterion by itself constructs a rational profile from the true positive scalar excess; the arbitrary-set theorem remains **OPEN**.
