# The two genuine raw moments: no section, and a fifth-scale price for low-projection quadrics

**Unrestricted fixed-cubic eighth moment OPEN.** This studies the actual map given by the first two signed raw moments on a fixed nonzero cubic layer. It gives a geometric obstruction to a rational affine section, a degree formula at four physical infinity corners, and an \(Ln\) price per layer for a supplied raw quadric whose moment projection has degree at most two (or is not dominant). It does not show that any such quadric is supplied on hypothetical excess, or price a dominant higher-projection-degree quadric.

Write the actual row as \(a,b;c,d\), with positive positions \(a,b\), negative positions \(c,d\), \(f(z)=z^3+\kappa z\), nonzero exact \(C=f(a)+f(b)-f(c)-f(d)\), and
\[
                       s=a+b-c-d,\qquad q=a^2+b^2-c^2-d^2 .
\]
Use the usual proper true rows; repeated-root/zero-score layers outside this setting do not enter any generic projection calculation. Fixed \(s\), including zero, costs \(Ln\) directly below.

## 1. The genuine moment fibre has no affine rational section

Write \(A=a+b,\ B=c+d=A-s,\ P=ab,\ N=cd\), and \(C_0=C-\kappa s\). The actual cubic and quadratic equations give
\[
 P-N=sA-(s^2+q)/2,\qquad
 N=\frac{q-s^2}{2s}A+\frac{s^2}{3}-\frac{C_0}{3s}.
\]
Consequently with \(h=q/s\) the **two genuine discriminants** are
\[
 (a-b)^2=(A-h-s)^2+\Delta,\qquad
 (c-d)^2=(A-h)^2+\Delta,\qquad
 \Delta=\frac{4sC_0-3q^2-s^4}{3s^2}.
\]
For the generic \(s\ne0\), put \(t=(A-h-s)/s,\ z=(a-b)/s,\ w=(c-d)/s,\ \delta=\Delta/s^2\). The smooth generic projective fibre is the genus-one curve
\[
                         z^2=t^2+\delta,\qquad w^2=(t+1)^2+\delta.
\]
Its four infinity points are distinct. An explicit Weierstrass model follows without identifying the fibre with a different moment map. Set \(u=z+t,\ v=2uw\); then
\[
                    v^2=(u^2+2u+\delta)^2-8\delta u.
\]
Next set \(\alpha=(v+u^2+2u+\delta)/(2u),\ \beta=\alpha(2u+2-\alpha)\). One gets \(\beta^2=\alpha(\alpha-2)(\alpha^2-2\alpha-4\delta)\). Finally put \(r=1-2/\alpha,\ Y=\beta/\alpha^2,\ X=-\delta r,\ Z=-\delta Y\). This gives
\[
                    E_\delta:\quad Z^2=X\bigl(X^2+(1+2\delta)X+\delta^2\bigr),
\]
with rational inverse on the generic open. Its discriminant is \(16\delta^4(1+4\delta)\), and \(c_4=16(\delta^2+4\delta+1)\). At \(0,-1/4,\infty\) the minimal fibres are respectively \(I_4,I_1,I_1^*\): at infinity, after the usual degree-one Weierstrass rescaling, the short coefficients have orders 2 and 3, and the discriminant has order 7. This is a rational elliptic surface, with rank-ten Néron–Severi group. [Shioda's rank formula and rational elliptic surface lattice](https://projecteuclid.org/journals/proceedings-of-the-japan-academy-series-a-mathematical-sciences/volume-65/issue-8/Mordell-Weil-lattices-and-Galois-representation-II/10.3792/pjaa.65.296.pdf) give geometric rank \(10-2-3-5=0\). At the additive \(I_1^*\) fibre, torsion injects into the component group of order four: both the additive identity component and the characteristic-zero formal group are torsion-free. Hence the four points \(O,(0,0),(-\delta,\pm\delta)\) are all points over \(\overline{\mathbb Q}(\delta)\). They are cyclic of order four (the tangent slope at \((-\delta,\delta)\) is \(-1\), and its double is \((0,0)\)). In the original model they are exactly the four distinct infinity points, since these are already four rational points.

The **base field extension** is essential. Over \(k=\overline{\mathbb Q}(\delta)\), \(k(s,q)\) subject to the actual definition of \(\delta\) is the function field of the elliptic curve
\[
 B_\delta:\quad y^2=(4C/3)x^3-(4\kappa/3)x^2-\delta-1/3,\qquad
                 x=1/s,\quad y=q/s^2.
\]
This curve is smooth generically since \(C\ne0\), and has a \(k\)-rational infinity. After making the cubic monic and depressing it, its coefficient of the linear term is constant and its constant term varies linearly in \(\delta\). Its \(j\)-invariant is integral at \(\delta=\infty\) (zero identically in the pure case, tending to zero in the nonpure case). The fibre \(E_\delta\) has a \(j\)-pole there. These are not geometrically isogenous: potentially good reduction, equivalently integral \(j\) by [Silverman's reduction criterion](https://www.math.ens.psl.eu/~obenoist/refs/Silverman.pdf#page=213), is invariant under isogeny in characteristic zero (after a finite extension use semistable reduction and the dimension of the toric part, or the monic modular equation). Every \(k(B_\delta)\)-point of \(E_\delta\) extends to a morphism from the smooth proper \(B_\delta\). A nonconstant morphism would yield an isogeny after choosing origins. Thus it is constant and evaluation at the rational infinity proves
\[
                     E_\delta(\overline{\mathbb Q}(s,q))=E_\delta(k).
\]
In particular **no nondegenerate actual affine surface is birational to the \((s,q)\)-plane by these two physical coordinates**. This is a generic field statement, not a count of special fibres.

For context, a degree-two dominant raw multisection has a trace at one of the four rational torsion points: for its two actual generic branches \(P,P'\), the elliptic sum \(P+P'\) is \(k(B_\delta)\)-rational. The four corresponding reflections \(P\mapsto T-P\) are the two individual sign flips on \(z,w\), and \((t,z,w)\mapsto(-1-t,\pm w,\pm z)\) with matching signs. Each has degree-two rational quotient given, respectively, by one of
\[
                            z+t,\quad w+t+1,\quad z+w,\quad z-w.
\]
They fix the indicated function, which has two simple infinity poles (except the conic cases where the same degree follows directly by parametrization). Their images of the chosen \((+,+)\) infinity are the four distinct infinity points, so these are exactly the four reflections. Thus one of these actual normalized head/gap expressions is a rational function of \((s,q)\) on every such surface. The function is **not** asserted to take a small menu of real values.

## 2. The four true infinity corners read the projection degree

In \(\mathbb P^4_{a,b,c,d,W}\), the fixed linear head \(s\) cuts a \(\mathbb P^3\); the quadratic moment and the cubic level there reduce to the two quadrics from the displayed actual discriminants (the cubic has an excess factor \(W\) before taking the affine closure). The generic complete projective fibre is thus degree four and meets \(W=0\) in the four points \(P_{ac},P_{ad},P_{bc},P_{bd}\), where the subscript indicates one positive and one negative coordinate both equal to 1 and the others zero. For a raw hypersurface cut \(Q_D=0\) on the smooth ambient cubic, if the actual surface dominates the moment plane, then
\[
       [\,\overline{\mathbb Q}(S):\overline{\mathbb Q}(s,q)\,]
             = 4D-\sum_{\alpha\in\{ac,ad,bc,bd\}}
                           \operatorname{ord}_{P_\alpha}(Q_D|_{V_C}).   \tag{1}
\]
Indeed the total hyperplane intersection degree on the generic fibre is \(4D\). At each of the four points the contribution is precisely its ambient local order. At \(P_{ac}\), for example, use the chart \(a=1\) in projective coordinates and the smooth ambient parameters \(b/a,d/a,W/a\), solving for \(c/a\). In the real affine normalization of the generic fibre the two *small* raw roots \(b,d\) tend, at this infinity, to \((q/s+s)/2,(q/s-s)/2\); \(W/a\) is a uniformizer. These are independent rational parameters (invert to \(s=b-d,\ q=s(b+d)\)). Hence the generic tangent of this true fibre does not annihilate any nonzero lowest Taylor form in the ambient parameters. This proves the exact multiplicity calculation for each corner, and the remaining degree is the true separable projection degree. In particular degree one in (1) is ruled out by §1.

For a geometrically integral raw quadric each of the four multiplicities is \(0,1,2\). At \(P_{ac}\), the Taylor expansion of the ambient dependent coordinate agrees with \(c=a\) to order two in the displayed chart (\(F\) has first derivative in \(a-c\), while the other raw cubes and \(W\)-terms start in degree three). Thus order \(>2\) would make the quadric polynomial identically zero on the tangent hyperplane \(a=c\), hence it factors by that hyperplane and the intersection is not geometrically integral. The other corners are identical by sign-preserving permutations. A double corner means exactly that the linear derivative of the quadric vanishes on the ambient tangent hyperplane there.

Let \(s_0=a+b-c-d,\ q_0=a^2+b^2-c^2-d^2\) denote the raw homogeneous forms. Directly imposing these literal quadric jets on its 15 coefficients gives:
- Three double corners force all four double. The quadric is in the span of \(s_0^2,q_0,W s_0,W^2\).
- Two doubles with the other two corners on the quadric give one of two spaces. If the doubles are adjacent, say \(P_{ac},P_{ad}\), the space is the span of \(s_0^2,q_0,s_0 b,W b,W s_0,W^2\). If opposite, say \(P_{ac},P_{bd}\), replace \(b\) by the genuine cross gap \(a-c\) in that span.
There is no hidden dimension claim: the displayed independent forms satisfy the jets, and the integer jet matrices have ranks 11 and 9, respectively (the companion exact regression checks the matrices and kernels). Symmetry covers all choices. By (1), if the dominant projection degree is at most two it is exactly two, and the two possibilities are precisely the latter spaces. If the projection is not dominant, its image is a bounded-degree curve or point, so the [genuine signed moment-curve receiver](https://github.com/Su-long-ai/math/blob/2a829c8481747371bba51dad74a2f907aa8af811/checkpoints/original-native-late-moment-plane-curves.md) applies. In particular the four-double pattern itself is such a supplied moment equation.

## 3. The two true degree-two quadric spaces cost \(Ln\) per exact layer

All arithmetic below is on actual integers, not on a completion. We may take the supplied quadric coefficients of polynomial height in \(M\). Indeed evaluate all true points on the 15 quadric monomials. If the rational kernel has dimension one, its generators are bounded-size minors of polynomial-height evaluations. If it has dimension at least two, a second independent quadric cuts the original integral surface in finitely many bounded-degree curves (the degree-two part of the complete-intersection ideal is one-dimensional). Each true affine curve has at least one nonconstant original coordinate and hence at most \(O_D(n)\) of these genuine rows. This already pays that case. Clearing fixed rational coefficients of \(f\) and the fitted quadric only costs polynomial height.

A useful common identity, with \(b\) exposed, is
\[
 T_b(s):=f(s-b)+f(b)-C
        =-3(c+d)(a-c)(a-d),\qquad
 D_b(s,q):=2bs-q-s^2=-2(a-c)(a-d).
                                                        \tag{2}
\]
It follows by expanding \(a=c+d+s-b\), so \(3D_b(c+d)=2T_b\). Fixed \((b,s)\) with \(T_b\ne0\) gives divisor-many actual rows from the three factors in (2); fixing \(b\) alone always costs \(Ln\) by fixing one more same-sign root and applying the genuine binary completion. The zero binary-sum case is bounded in the positive input convention (and the previously paid signed aliases can be removed). Fixed \(s\) costs \(Ln\): the polynomial \(T_b(s)\) as a polynomial in \(b\) is quadratic unless \(s=0\), in which case it is the constant \(-C\). Hence only boundedly many \(b\)'s need the fixed-head exception when \(T_b=0\).

The crucial generic fact is that \(T_b(s)\) is irreducible over \(\overline{\mathbb Q}(b)\). A rational function root \(s(b)\) would be polynomial since the cubic is monic. Then \(x=s-b\) is polynomial and \(f(x)+f(b)=C\) forces \(x=\lambda b+\eta\), \(\lambda^3=-1\), \(\eta=0\) by the quadratic coefficient, and then \(C=0\), impossible. Consequently any nonzero polynomial of degree at most two in \(s\) over \(\mathbb Q(b)\) has a nonzero resultant (or cleared Bézout value) against \(T_b\); after specializing \(b\), outside boundedly many exceptional physical heads it gives a nonzero polynomial-height integer divisible by every common integer divisor of the two evaluated polynomials. Boundedly many exceptional actual \(b\) values cost \(Ln\). This exact divisor argument does not require a uniform theorem for elliptic integral points.

**Adjacent.** The equation has form \(\lambda q=A(s)+B(s)b\), with \(\deg A\le2,\deg B\le1\). If \(\lambda=0\), for each \(b\) it directly gives finitely many \(s\)'s unless its polynomial is identically zero, an exception for boundedly many \(b\)'s. For \(T_b(s)=0\) one can also use the noncommon cubic/two-variable quadratic intersection, or the ordinary proper positive branch of (2). If \(\lambda\ne0\), normalize it to 1. Substitute into \(D_b(s,q)\). Unless \(D_b\) is constant in \(s\) in the family, for a nonexceptional \(b\) its actual values are divisors of the Bézout integer with \(T_b\), by the true relation \(3D_b(c+d)=2T_b\); a fixed clearing factor does not change the \(L\) count. A nonconstant polynomial reads \(L\) values of \(s\). Special \(b\)'s at which its \(s\)-degree drops to zero are bounded in number. If \(D_b\) is family-constant in \(s\), it gives one prescribed nonzero exact \((a-c)(a-d)\) per \(b\). Choose its divisor pair, then \(c,d\) are \(a\) minus the chosen gaps and the true cubic relation has degree three in \(a\), with leading coefficient \(-1\). This also gives \(L\) targets per \(b\).

**Opposite.** Put \(d_1=a-c\ne0\), so \(b-d=s-d_1\), and the quadric has equation \(\lambda q=A(s)+B(s)d_1\). Normalize \(\lambda=1\) first and expose one actual \(b\). From (2), \(d_1\) divides \(T_b(s)\) and also divides the cleared value of
\[
                                2bs-A(s)-s^2,
\]
since it divides \(D_b(s,q)\). This last polynomial is nonzero in the generic family over \(\mathbb Q(b)\). The same Bézout integer therefore reads only \(L\) actual \(d_1\)'s per nonexceptional \(b\). For one such \(d_1\), the exact quadratic moment reads
\[
       2d_1 a=A(s)-2bs+s^2+(B(s)+2b-2s)d_1+2d_1^2 .
\]
Thus \(a\) is a polynomial in \(s\) of degree at most two. Substitution in the actual equation
\[
                  f(a)-f(a-d_1)+f(b)-f(b-s+d_1)=C
\]
gives a nonzero polynomial: degree four if \(a(s)\) is quadratic (leading term \(3d_1a(s)^2\)), and otherwise degree three from the last true root. This reads \(O(1)\) actual \(s\)'s per \((b,d_1)\).

If \(\lambda=0\) in the opposite case, \(A(s)+B(s)d_1=0\). Zeros of \(B(s)\) are a bounded fixed-\(s\) exception, and if \(B\equiv0\) there are only finitely many \(s\)'s. If the reduced rational expression \(d_1=-A/B\) has a nonconstant denominator, integrality and its polynomial resultant read \(L\) integer \(s\)'s, each paid at fixed \(s\). Otherwise \(d_1=P(s)\) is polynomial. If nonconstant it has degree at most two and divides \(T_b(s)\) by (2), so the same nonzero Bézout value reads \(L\) \(s\)'s per \(b\), after which the actual cubic as a quadratic in \(a\) reads at most two choices. If \(d_1\) is a fixed nonzero constant, choose \(a\), read \(c=a-d_1\), and finish the nonzero opposite binary level; its zero case occurs for only finitely many \(a\)'s (the first chord score is quadratic with nonzero leading coefficient) and costs \(Ln\). A zero gap is not an actual proper row.

This proves \(Ln\) for each of the two classes, with all denominator and fixed-head costs paid on the real layer. For any bounded menu of these supplied quadrics, even chosen after each full opposite source, sum \(Ln\) against at most \(n^4\) actual opposite rows. This is a genuine fifth-scale terminal for that supplied low projection degree, not an automatic supplier for the full earlier concentrated or diffuse stock.

[Exact companion regression](../experiments/check_support_moment_elliptic_and_low_quadric.py) checks the signed discriminant and Weierstrass identities and the literal four-corner jet ranks and two distinct arithmetic forms.
