# Native two-absolute receiver with a double-head, not single-head, alias

Work on the genuine integer \(T\ne0\) roster and at a prime \(q\mid T\), \(q>5\). Thus \(T=0\) in the field, but the final physical readout must use the original nonzero integer. All source gaps and phase factors are live; the fixed source derivatives are nonzero in the field. Use the notation of the [two-absolute native receiver](support-b09-native-two-absolute-labels.md). For the same two fixed absolute labels, that receiver remains valid unless either
\[
 \begin{split}
 &f(u_0)=f(u_1)\quad\hbox{and}\quad f(U_0)=f(U_1),\\
 \text{or}\quad &f(u_0)=f(U_1)\quad\hbox{and}\quad f(U_0)=f(u_1).
 \end{split}                                                        \tag{1}
\]
The second exception is needed in the proof only for the pure split branch. Both exceptions predict **two** actual source scores from the other reference. We do not claim that the exceptions themselves carry any positive original mass, or that one live phase is supplied at every prime of a growing composite.

## 1. When the upper heads differ

Use the valuation charts of the preceding two-absolute receiver, now with \(T=0\) in the field. Suppose \(u_0\ne u_1\) as field elements, regardless of whether their scores coincide. No score assumptions comparing opposite shores are required except the simultaneous swap exception as follows.

At a finite head \(\beta=x\) the rational identity of ratios would be \(Q(x,U_1)/Q(x,U_0)=aQ(x,u_0)/Q(x,u_1)\). If \(U_0=U_1\) this is impossible by nonconstancy. Otherwise it implies
\[
               Q(x,U_1)Q(x,u_1)=Q(x,U_0)Q(x,u_0).
\]
One need not assume the polynomials on a given side are coprime: the \(x^3\) and \(x^2\) coefficients of the product read the sum and product of their parameters when the characteristic is \(>3\). Thus the two unordered parameter pairs coincide. Since \(u_0\ne u_1\) and \(U_0\ne U_1\), this forces \(U_1=u_0,\ U_0=u_1\), the second case in (1). At a primitive head with \(Q(x,\beta)=0\), the order-three calculation of the previous receiver applies unchanged: it either contradicts the nonpure coefficient or yields the two swapped scores at once in the pure case. No other chart used cross-shore score separation.

The only additional issue if \(U_0=U_1=U\) is the finite head \(\beta=U\). Equal lower chords cause the relative phase to be exactly one, already contrary to the nonconstant upper profile; otherwise \(V_0\ne V_1\).
At the primitive flex, leading switch cancellation at a reference to \(U\) requires \(X-U=a/y+b/y^2+\cdots\) with \(a=f'(U)/\rho\). Its subsequent constant term is
\[
                 b\rho^2+2V_i f'(U)-3U f'(U).
\]
It cannot vanish for both distinct tails. The first reference must have phase of pole order two to match the absolute candidate, so the second has strictly smaller pole order, giving relative limit zero. At the real flex \(Y\sim y\), write \(h=X-U\). If the order of \(h\) is larger than \(1/y\), both lower phases tend to \(j_i f'(U)\), forcing constant relative value; if smaller they vanish and the first absolute equation cannot hold. If \(h\sim d/y\), the first phase can be finite nonzero only with \(d\ne0,f'(U)\), and the two leading values are \(j_i f'(U)d/(d-f'(U))\), again constant relative. These arguments can be written directly using valuations of \(h\): the primitive order-two pole first forces the canceling \(a\), then a unique \(b\), without assuming an unramified branch. They allow \(U_0=U_1\) provided \(u_0\ne u_1\).

## 2. Equal upper heads and distinct lower heads

The case now relevant outside (1) has \(u_0=u_1=u\) and \(U_0\ne U_1\). The upper relative phase has constant leading value and a constant normalized \(y^{-1}\)-coefficient \(D_a\), independent of \(x\). Its normalized \(y^{-2}\)-coefficient is \(O(x)\) over the \(x\)-field. This follows directly: the common upper head-score factor cancels, the determinant normalized by the source gap has leading \(y^2+y(x+K_i)+x^2+\kappa-xK_i\), \(K_i=Q(a_i)/(u_i-v_i)\), and the switch normalized by \(x-u\) is
\[
 y^2+\left[v_i-Q(x,u)/(x-u)\right]y+
 v_i^2+\kappa+v_i Q(x,u)/(x-u).
\]
In the quotient, leading \(x^2\) terms cancel and the remaining second coefficient is at most of order \(x\). The absolute first label still has nonconstant leading \(C(x)\), a quadratic as in the preceding proof.

At finite heads \(X\to\beta\), the options \(\beta=x\), \(Q(x,\beta)=0\), and (3) of the previous receiver all have \(\beta\) nonconstant in \(x\); then the \(U_0\ne U_1\) lower ratio is nonconstant. At \(\beta=U_0\) the primitive lower ratio is zero and the real one proportional to \(C(x)/(f(U_0)-f(x))\), nonconstant. Thus no finite-head case can match the constant upper leading value.

At the fast parallel place, \(k\to 2j_0(C-1)\) is nonconstant, so a constant lower leading value forces \(j_0=j_1=j\). If \(j\) is shared and the heads differ, the first relative term after the constant is of order \(X^{-1}\), with nonzero coefficient proportional to
\[
                  (k-j)(U_0-U_1)/(k+2j).
\]
Indeed the switch leading quadratic coefficient is shared, its linear coefficient difference is \(2(k-j)(U_0-U_1)\), and the determinant and score ratios start changing only at orders \(X^{-2}\) and \(X^{-3}\). Here \(X\) has order \(y^{3/2}\); the ensuing \(y^{-3/2}\) nonzero term cannot occur in the upper rational function of \(y\). This argument compares actual relative functions: fractional terms common to both references through the moving \(k\) cancel before comparing the first nonconstant term.

A regular tail limit \(Y\to Y_0=V_0+j_0 C(x)\) requires shared tail \(V_0=V_1=V\), or its relative residue is nonconstant. For a shared tail write \(\Delta U=U_0-U_1,\ \Delta K=Q(U_1,V)/j_1-Q(U_0,V)/j_0\). Directly expand the relative lower phase in \(1/X\), holding the actual \(Y\) finite. The first normalized coefficient is the constant \(\Delta U-\Delta K\); the second has leading dependence \(2(\Delta U+\Delta K)Y\), up to terms bounded as \(Y\to\infty\). For clarity, the normalized determinant ratio contributes \(-\Delta K\) and \(\Delta K(2Y-Q(U_0,V)/j_0)\). The switch ratio contributes \(\Delta U\) and \(\Delta U(2Q(Y,V)/(Y-V)+U_0)\); the score ratio first changes at \(X^{-3}\). Since
\(\Delta U+\Delta K=f'(V)\Delta U/(j_0j_1)\ne0\),
the actual \(y^{-2}\)-term of this tail branch has order \(x^2\), impossible on the upper side. Here movement \(Y=Y_0+o(1)\) does not affect the first coefficient, which is independent of \(Y\), and \(X=-\rho y+O(y^{-1})\) has no constant shift. More precisely the expansion in \(1/X\) has fixed formal coefficients rational in \(Y\); after substituting the actual branch the stated first two orders follow from valuation and do not require integrality of the rest of its series.

The singular real tail \(Y\to-x\) is not an additional live branch when \(T=0\) in the field, for either choice of the upper heads. Write \(X=-y+\epsilon,Y=-x+h\); the actual equal-score equation gives \(\epsilon/h\sim f'(x)/(3y^2)\) for \(h\to0\), unless \(h=0\) identically, which is the non-live inverse. The actual determinant and switch both have a first nonzero term proportional to \(h y^2\) (expand at the inverse, where both vanish). Their ratio is the same ordinary coefficient as for a nonsingular real tail. Consequently the absolute ratio tends to \(-(x+V_0)/j_0\), not the quadratic \(C(x)\). This exclusion of the singular real tail is the essential use of the specialization \(T=0\). In §1 it also removes the only comparison that needed the upper quadratics pairwise coprime: if the raw upper heads differ but the field scores agree, the upper leading ratio is still nonconstant although it may reduce to degree one. Every other §1 comparison uses a literal polynomial identity after cancellations, the first nonzero inverse-linear coefficient, or the explicit primitive third coefficient, so remains valid.

For the remaining balanced two-coordinate branch, \(X/y\to A\ne0,Y/y\to B\ne0\), the absolute first label forces the usual \(A-B=1\) over the generic \(x\)-field. The first normalized \(1/y\) correction to the relative lower phase for variable \((A,B)\) on the limiting Fermat curve is
\[
 \mathcal D(A,B)=(A-B)^2\left(\frac{Q_1}{j_1}-\frac{Q_0}{j_0}\right)
 -\frac{(A+B)[A(V_0-V_1)-B(U_0-U_1)]}{AB(A-B)} .                  \tag{2}
\]
The test for nonconstancy must allow the actual absolute equation to move the balanced intercept. Set \(\epsilon=1/x\) and write \(1/y=\epsilon^2 z\), with \(z\) formal at zero. As \(\epsilon\to0\) on this scale, the limiting score is \(A^3-B^3=-1\) and the normalized absolute equation becomes
\[
 \mathcal F(A,B)=c z,\qquad
 \mathcal F(A,B)
 =\frac{((A-B)-(A-B)^3)AB}{j_0\,[A(B^2+B+1)-(B-1)A^2]},
 \quad c\ne0.                                                     \tag{3}
\]
This is a valid deformation of the existing balanced branch, not a replacement component. At \(z=0\) the two allowed points have \(A-B=1\), \((A+B)^2=-5/3\); \(A-B\) is a local coordinate, and (3) and its original normalized equations have nonzero derivative in that coordinate. The denominator is live at both points, for characteristic \(0\) or \(>5\). Formal implicit lifting in \((\epsilon,z)\) gives the same branch as the unique solution with this reduction over \(K(x)((1/y))\). In deriving (3), \(x/y=\epsilon z\to0\), and \(d(c)/y^3=-1+O(\epsilon^3)\), while the prescribed first ratio divided by \(y\) tends to \(cz\) since \(C\) is quadratic in \(x\). Thus no Puiseux expansion under a size assumption on actual \(x,y\) is used. In the relative equation the constant coefficient \(j_1/j_0\) is independent of \(A,B\); dividing its remainder by \(1/y\) and reducing at \(\epsilon=0\) therefore gives exactly \(\mathcal D(A,B)=D_a\), with (2). The normalized numerator ratio contributes the first term of (2), and the switch difference contributes its second.

Equation (3) gives a nonconstant branch of the Fermat curve as \(z\) varies, so (2) would have to be constant on that curve. At a primitive coordinate-zero point \(A=0,B\ne0\) it has a pole if \(U_0\ne U_1\), regardless of the bounded polynomial term of (2). This is a contradiction. There is no extra absolute or relative solution in the remaining chart.

Combining §§1–2 gives non-dominance of the same forward \(c=(x,y)\) projection outside (1). When upper raw heads differ, including a native score alias of different raw roots, use §1 and the singular-tail removal just proved. When upper raw heads coincide, absence of the first line of (1) guarantees distinct lower heads, and §2 applies. Thus no per-prime score injection of the ambient set has been assumed.

## 3. Conditional composite readout and the actual bookkeeping

Take a true squarefree native product \(R\mid T\) with \(\omega(R)=O(\sqrt{\log n})\), and actual uniform raw/score bucket cap \(L(1+n/S)\) for every \(S\mid R\). Assume the needed live phase factors at the used primes; an all-component native kernel is zero if one component is off its declared chart. For each fixed reference pair, and any prescribed two absolute labels at every live prime, split the good product \(R_g\) into target-exceptional \(S\) and target-ordinary \(R_g/S\) using the non-dominance result. The actual \(x,y\) count for that allocation is
\[
          L(1+n/S)(1+n/(R_g/S))\ll L(n+n^2/R_g).
\]
Indeed each exceptional prime predicts \(O(1)\) \(x\) residues and each ordinary prime gives \(O(1)\) \(y\) residues after fixing \(x\); the cold subproduct caps and \(2^{\omega(R)}C^{\omega(R)}=n^{o(1)}\) apply. The exact lower nonzero score gives the final divisor lift. No modulus had to exceed the ambient raw height.

For fixed \(E_0\), at primes in the bad product \(R_b=R/R_g\) the exceptional source conditions (1) predict **both** physical head scores of \(E_1\), with bounded genuine choices at each prime. Thus for each specified bad subproduct \(R_b\), there are at most \(L(1+n/R_b)^2\) actual references \(E_1\) in the original exact roster: two known actual heads read both tails by the usual nonzero exact difference. A zero complementary difference would force the two tails identical on the injective real tail and is excluded on this private roster.

If \(R=n^{1+\gamma+o(1)}\), \(B\ge n^{1+\delta}\) and \(\mu,\nu\) are actual vertex measures of maximal atom \(L/B\), the bad-common-domain proof for any fixed source-dependent prescribed absolute label vector follows by splitting at \(R_b=R^{1/3}\). Above it, the count of second references is \(\ll L(1+n/R^{1/3})^2\), summed over only \(n^{o(1)}\) subproducts. Below it, the common actual target count is \(\ll L(n+n^2/R^{2/3})\). Jensen therefore gives a squared-density saving whenever \(2\gamma+3\delta>1\) with margin (so \(\delta>1/5\) is possible if \(\gamma<\delta\)). The bare same-prime theorem requires neither this many primes nor this amplitude. This is only a conditional composite receiver: in particular we do **not** treat the existing growing-product positive source as granting full phase-live masks across an entire product.

[Regression](../experiments/support-b09-native-double-head-alias.js) verifies the explicit balanced pole, ordered switch coefficient and shared-tail second-jet identities. The tests do not establish a positive composite supplier.
