# Two adjacent true rational readings: a twelfth-degree integer receiver

**PROVED — actual integer two-reading bound \(O_{\kappa,\varepsilon}(M^{1/12+\varepsilon})\) for numerically distinct exact rational readings, and \(O_{\kappa,\varepsilon}(M^\varepsilon)\) for equal readings on proper records, under explicit affordable source gates. The entire equal-label branch is paid at the fifth scale for any cubic, and its pure-cubic version is also paid pointwise after the source. No target line-pruning.** This is not a supply of early menus, an improvement of the 36 finite-field points, or a closure of the unrestricted eighth moment. It sharpens the \(M^{1/2+o(1)}\) real receiver in [the balanced-dyad endpoint, §4](https://github.com/Su-long-ai/math/blob/b57d12308130d7b828c14fbff23cfd1076db8780/notes/support-astra63-balanced-dyad-secants-and-rational-fans.md#4-a-true-two-parameter-affine-curve-without-imposing-the-two-binary-scores-over-mathbb-q).

## 1. The real receiver and its reduced boundary

Use the signed depressed form \(f(z)=z^3+\kappa z\), \(F(X)=\sum_i f(X_i)\), on actual rooted height \(O_f(M)\). Normalizing a fixed integer cubic this way only uses a fixed affine root transform, common score scaling, and sign reversals in the chosen roles. In the payment statements, “proper” refers to the actual eight-record in this signed/depressed chart. Even if a chosen original coordinate convention would count a repeated or binary-cancelled pair differently, the few exact coincidences used below have a direct \(M^{o(1)}n^5\) price: fixing one pair with a repeated root, opposite roots, or binary exact score zero has \(O(n)\) choices, and six remaining true slots at any fixed total cost \(M^{o(1)}n^4\) by reading four and the nonzero binary complement (a zero complement and its four-slot exact companion cost \(M^{o(1)}n^3\)). This argument also pays a zero true source level by squaring the four-slot \(M^{o(1)}n^2\) exact count. No assumption is made that original affine normalization preserves every zero subsum. Let \(S=P\), \(S'=(12)P\), \(c=F(P)\ne0\). If the two adjacent physical secants originally interchange the target slots, interchange the same two source slots instead: a whole-coordinate permutation preserves \(F\) and the affine parameter, so the target is unchanged. For any rational labels \(\lambda,\mu\) finite and outside \(\{0,1\}\), not required distinct, all valid target points lie in the actual rational fibre
\[
 F(Z)=c,\quad Q_{P,\lambda}(Z)=Q_{S',\mu}(Z)=0,
\]
where
\[
 Q_{S,\lambda}(Z)=\sum_i \{\lambda S_i Z_i^2+
             [(1-\lambda)S_i^2+\kappa(1+\lambda)/3]Z_i\}
             +\kappa(2-\lambda)\sum_i S_i/3-c.
\]
On \(F(Z)=F(S)=c\), the exact identity is
\[
 F((1-\lambda)S+\lambda Z)-c
     =3\lambda(1-\lambda)Q_{S,\lambda}(Z).                 \tag{1}
\]
It does not impose either exact binary score on the target and does not substitute a modular relation for this equality.

Put \(U=P_1+P_2,\ V=P_3,\ W=P_4,\ R=P_1-P_2,\ D=P_3-P_4\). In addition to \(c\ne0\), assume
\[
 (P_1-P_2)UVW(U+V+W)(V^3+W^3)
       (UR^2+(V+W)D^2)\ne0,                              \tag{2}
\]
and that no nonempty subset of the ordered triple \((U^3,4V^3,4W^3)\) sums to zero. Every gate is a fixed nonzero source polynomial. It can be applied losslessly to the appropriate generic branch without seeing a target or a prime. The two quadrics' leading forms, after division by the respective nonzero readings, differ by \(R(Z_1^2-Z_2^2)\). At infinity their common locus on the Fermat cubic lies in the planes \(Z_2=\pm Z_1\). Write \((a,b,d)=(Z_1,Z_3,Z_4)\); the remaining common conic is
\[
 Ua^2+Vb^2+Wd^2=0.
\]
There is no common point on the intersection of the two planes, because at \(a=0\), \(b^3+d^3=0\) and \(Vb^2+Wd^2=0\) would force \(V^3+W^3=0\). On the minus plane the cubic is \(b^3+d^3=0\). Its three lines meet only at \((1,0,0)\), outside the conic, and each intersects the conic in two simple points, since both \(U\) and each \(V\zeta^2+W\) for \(\zeta^3=-1\) are nonzero. On the plus plane the cubic is \(2a^3+b^3+d^3=0\). At any nontransverse intersection, its gradient and the conic gradient would be proportional, and on the nonempty support \(I\) the coordinates would be proportional to \(q_i/k_i\), where \(q=(U,V,W)\), \(k=(2,1,1)\). The conic would then force \(\sum_{i\in I} q_i^3/k_i^2=0\), excluded. Thus the projective infinity section is reduced, consisting of twelve geometric points (six in each plane). This also proves that every affine component has dimension at most one: a positive-dimensional projective closure of dimension at least two would have a positive-dimensional section at infinity. The sum of the component degrees is bounded by affine Bézout.

## 2. The receiver contains no rational affine line

A rational line at a nonzero level has a rational point at infinity. For the plus plane the equation is \(b^3+d^3=2(-a)^3\). By the cubic case of [Darmon–Merel, Main Theorem 1](https://www.math.mcgill.ca/darmon/pub/Articles/Research/18.Merel/paper.pdf#page=2), the only rational directions are the constant solution \(b=d=-a\) or \(a=0,\ b=-d\). The first is excluded by \(U+V+W\ne0\); the second is excluded by \(V^3+W^3\ne0\).

For the minus plane a rational direction must have the form \(v=(t,-t,1,-1)\) after scaling, with \(t\ne0\) and \(t^2=-(V+W)/U\). For a point \(X\), put \(s_1=X_1+X_2,\ s_2=X_3+X_4,\ r_1=X_1-X_2,\ r_2=X_3-X_4\). If the whole line \(X+\mathbb Q v\) is in \(F=c\), its quadratic coefficient forces \(t^2s_1+s_2=0\), and its linear coefficient forces \(t s_1r_1+s_2r_2=0\): the linear term of \(f\) contributes zero since \(\sum_i v_i=0\). If \(s_1=0\), then \(s_2=0\), giving \(F(X)=0\), impossible. Thus every physical line in this direction in the stated exact level lies in the linear hyperplane \(r_1-tr_2=0\).

If such a line were in our receiver, (1) for its first reading would send the whole line to another line in the **same** \(c\) and same direction \(v\), via \(X\mapsto(1-\lambda)P+\lambda X\). The two lines are in that same hyperplane. Since \(\lambda\ne1\), this implies \(R=tD\) for the real source. Squaring contradicts \(UR^2+(V+W)D^2\ne0\). This argument does not assume numerical distinctness of the readings or a distant previously chosen target. Any non-rational geometric line contains at most one rational point (two would determine a rational line).

## 3. All conics admit only divisor-many integer points

Let \(C\) be any geometrically irreducible conic component. The intersection of its projective closure with infinity is a closed subscheme of the twelve-point reduced scheme from §1. A finite reduced scheme over \(\mathbb C\) is a product of copies of \(\mathbb C\); all its closed subschemes are reduced. Accordingly the conic has *two distinct* infinity points and is not a parabola.

Choose two original coordinate functions giving an affine isomorphism from its supporting plane to the coordinate plane (such a coordinate projection exists by rank two). All projected original integer points have height \(O_f(M)\). If fewer than five exist, there is nothing to prove. Otherwise choose five distinct ones: since an irreducible conic meets any different degree-two curve in at most four points, the six quadratic monomials evaluated at these five points have rank five and their primitive integer kernel vector defines the conic. Its coefficients have polynomial height in \(M\) by the minors; this justifies uniform heights without assuming the component equation was originally presented with controlled coefficients. In particular the binary homogeneous quadratic has nonzero discriminant by the two distinct infinity points.

Complete the square by a rational translation, clearing denominators bounded by a fixed power of \(M\), and if necessary use a bounded linear substitution to give a nonzero \(u^2\) coefficient. This produces the nonsingular integer equation \(u^2-\Delta v^2=B\ne0\) with variables and coefficients of polynomial height. The right side cannot be zero because that would make the conic split into lines over \(\mathbb C\). A square \(\Delta\) gives a divisor count by factoring. Otherwise the quadratic-field [uniform norm-box argument](astra63-pure-prime-cube-chord-bessel.md) gives \(O_\varepsilon(M^\varepsilon)\) choices: divisor-many possible integral ideals uniformly in the quadratic field, at most six units if imaginary, or \(O(\log M)\) successive generators if real, by a uniform lower bound for the smallest positive unit \(>1\) and polynomial bounds for both embeddings. Translation and coordinate projection are injective on the genuine integer targets. The count does not require \(\lambda,\mu\) to have polynomial-height numerators.

## 4. A resultant receiver for rational normal components

A plane component of degree at least three is impossible: each quadric would vanish identically on its plane, since two plane curves of degrees two and at least three cannot share an irreducible component unless the restriction vanishes identically. The plane's infinity line would then have to lie in one of \(Z_2=\pm Z_1\) and in the nonsingular conic there, impossible.

A geometrically integral degree-\(d\) curve spanning \(\mathbb P^d\) is a rational normal curve ([varieties of minimal degree, case of curves](https://eisenbud.github.io/papers/pdfs/1988-001.pdf#page=2)). This applies to degree three now and to any degree-four component that spans \(\mathbb P^4\). Non-\(\mathbb Q\)-defined geometric components contain boundedly many rational points by intersection with a conjugate, so assume the curve is over \(\mathbb Q\). If there are fewer than \(3d+1\) actual integer points, a constant bound suffices. Otherwise choose \(d-1\) such distinct points and the pencil of hyperplanes in the span containing them. On a rational normal curve the hyperplane series is the complete degree-\(d\) series on \(\mathbb P^1\); factoring the fixed divisor of these \(d-1\) points leaves the complete degree-one pencil. The two linear forms \(U_0,V_0\) producing the actual parameter \([s:t]=[U_0(X):V_0(X)]\) may be chosen over \(\mathbb Q\) with polynomial-height integer coefficients. Indeed \(d+1\) distinct actual points span \(\mathbb P^d\), so rational linear algebra on sample coordinates of height \(O_f(M)\) gives two independent forms by minors. Their simultaneous base locus on the curve consists of the chosen \(d-1\) points.

Recover a primitive projective parametrization \([P_0(s,t):\ldots:P_4(s,t)]\) in homogeneous degree \(d\) forms, with \(P_0\) its homogenizing coordinate. Use \(2d+1\) further actual integer points, whose primitive parameter coordinates have polynomial height. They impose linear equations with polynomial-height entries on the forms. Any candidate and the genuine rational normal parametrization have all cross products of degree \(2d\) vanishing at these \(2d+1\) distinct parameter values, hence identically. The genuine forms have no common projective zero, so any candidate of this degree is a scalar multiple; primitive integer coefficient heights are polynomial by minors. This also removes any need for uniform rational parametrization height estimates on general curves.

The infinity polynomial \(P_0\) has \(d\) distinct projective roots by the reduced boundary of §1. Choose a bounded integer linear combination \(G\) of the other coordinate forms not vanishing at any of these roots: avoid at most \(d\) proper linear hyperplanes in the coefficient grid, since the true forms are base-point free. Then \(N=\operatorname{Res}(P_0,G)\ne0\) has polynomial height. The homogeneous Sylvester map and its adjugate express both \(Ns^{2d-1}\) and \(Nt^{2d-1}\) in the ideal \((P_0,G)\). At an actual integer target, \(P_0(s,t)\ne0\) divides every \(P_i(s,t)\) for primitive integers \(s,t\), and thus divides \(N\), because \(\gcd(s,t)=1\). For each of the divisor-many nonzero right sides, the [same coefficient-uniform Thue–Mahler bound](astra63-pure-prime-cube-chord-bessel.md) used above for squarefree binary forms of degree \(d\ge3\) gives \(M^{o(1)}\) primitive solutions (one can move any infinity root by a unimodular substitution). This pays all degree-three curves and all spanning degree-four rational normal components. The coordinate \(P_0\) is a genuine projective section, not a newly imposed target score equality.

## 5. Numerically distinct labels exclude the remaining quartics

Assume \(\lambda\ne\mu\), and exclude the source types
\[
 (3V^2+\kappa)(V-W)=0
 \quad\hbox{or}\quad V^2-VW+W^2\text{ is a square in }\mathbb Z.
                                                               \tag{3}
\]
The fixed polynomial part costs \(O(n^3)\) sources. The square type costs \(M^{o(1)}n^3\): for each nonzero actual \(V\), a value \(u^2=V^2-VW+W^2\) forces \((2u-(2W-V))(2u+(2W-V))=3V^2\), giving divisor-many possible \(W\). No statistical squareclass hypothesis on the source alphabet is used.

Let a rational geometric quartic span \(\mathbb P^3\), with infinity plane \(\Pi\). If \(\Pi\) is one of the two sign planes, the difference of normalized quadric receivers is affine-linear on its supporting affine 3-space. Set \(h=(1-\lambda)/\lambda,\ g=(1-\mu)/\mu\). The coefficient on \(Z_3\) of that affine-linear difference is \((h-g)(V^2+\kappa/3)\): the top difference vanishes on the infinity plane and on the affine 3-space only produces a linear term in \(Z_1,Z_2\). This coefficient is nonzero, contradicting that the curve spans the 3-space.

Otherwise \(\Pi\) cuts each sign plane in one line. Each line meets its nonsingular conic in at most two points, and the quartic has four distinct infinity points by §1, so exactly two on each side. On the minus side a point on either non-rational factor \(b=\zeta d\), \(\zeta^3=-1,\ \zeta\ne-1\), appearing in a rational two-point set must have degree at most two. Since \(d\ne0\) and its ratio already generates \(K=\mathbb Q(\omega)\), that would force \((a/d)^2=-(V\zeta^2+W)/U\) to be a square in \(K\). Taking norms forces \(V^2-VW+W^2\) to be an integer square, excluded by (3). The minus line of \(\Pi\) is therefore the rational line \(b+d=0\) on \(Z_2=-Z_1\), since it contains its two distinct points. Hence \(\Pi\) has equation a linear relation between \(Z_1+Z_2\) and \(Z_3+Z_4\).

On the plus plane this relation is \(b+d=m a\) for some rational \(m\), unless it imposes \(a=0\) (already no infinity points). The case \(m=0\) has no plus points. Taking \(x=b/a,\ d/a=m-x\) for \(m\ne0\), the two distinct plus points are common roots of the two genuine polynomials
\[
 2+m^3-3m^2x+3mx^2,\qquad U+Vx^2+W(m-x)^2 .
\]
Their quadratic coefficients are nonzero by \(m\ne0\) and \(V+W\ne0\), hence they are proportional. Comparing linear-to-quadratic coefficients forces \(V=W\), excluded. This rules out every remaining quartic, including singular and genus-one cases, by its actual degree-four reduced boundary.

The total degree is bounded by Bézout, each zero-dimensional component is bounded, and [Binyamini–Cluckers–Novikov (27)](https://arxiv.org/pdf/2302.04209#page=7) now supplies \(O(M^{1/4+\varepsilon})\) for remaining degrees \(\ge4\), or \(O(M^{1/5+\varepsilon})\) for degrees \(\ge5\) under (3) and distinct readings.

## 6. Stronger fixed plus-boundary arithmetic yields a seventh-degree distinct receiver

We now impose a different refinement of the source gates, retaining \((3V^2+\kappa)(V-W)\ne0\) but **not** requiring the norm-square exclusion in (3). The goal is that the six plus points form one Galois orbit. Write \(E:2a^3+b^3+d^3=0\) with flex origin \(O=(0:1:-1)\). By the same cited cubic theorem its rational points are \(O\) and \(T=(1:-1:-1)\), hence \(T\) has order two. Neither is on the plus-boundary conic by §1 and (2).

**No rational two-point sub-divisor.** The line through such a pair would be rational, and its third intersection with \(E\) is \(O\) or \(T\), since a rational cubic intersection with a conjugate pair has a rational residual point. A line through \(O\) has \(b+d=m a\) (or \(a=0\), already excluded); if it contains a pair of conic points, exactly the comparison of the two quadratics at the end of §5 forces \(V=W\). A line through \(T\) can be written \(b=x-a,\ d=m x-a\) (or the swapped coordinate version). The two residual affine roots \(X=x/a\) of the cubic satisfy
\[
 (1+m^3)X^2-3(1+m^2)X+3(1+m)=0.
\]
They must also be the roots of \(U+V(X-1)^2+W(mX-1)^2\). Two distinct finite common roots require both quadratics genuine, so comparing their linear-to-quadratic coefficients, and writing \(m=s/t\) with coprime integers \(s,t\), gives
\[
 V A(s,t)+W B(s,t)=0,\quad
 A=t(2s^3-3s^2t-t^3),\quad
 B=s(2t^3-3st^2-s^3).
\]
The homogeneous forms \(A,B\) are coprime. There is no common coordinate direction; off those directions a root of both would satisfy \(m^3=2-3m\) and \(m^2+2m-1=0\), forcing \(m=1/2\), not a root. The form \(B\) is squarefree: \(-m^3-3m+2\) has simple roots and does not share the coordinate factor. Since \(V,W\ne0\), \(B(s,t)\ne0\) at every such solution. Coprime homogeneity and the same resultant identities as §4 show that \(\gcd(A(s,t),B(s,t))\) divides their fixed nonzero resultant. Therefore \(B(s,t)\) divides a fixed integer times \(V\). At each actual \(V\) the coefficient-uniform Thue bound gives only \(M^{o(1)}\) possibilities for \(s,t\) and hence \(W\); the swapped version gives the same total by fixing \(W\). Thus this additional exceptional type costs \(M^{o(1)}n^3\) sources, without a thin-set Jacobian hypothesis.

**No rational three-point sub-divisor.** If \(D\) is such a divisor, its class relative to \(3O\) is \(O\) or \(T\). The class \(3O\) means the points are a line section of the original plane embedding, impossible on a nonsingular conic. For the other case use the fixed rational degree-three very ample line bundle \(\mathcal L=\mathcal O_E(2O+T)\) and its plane embedding. Its square is \(\mathcal O_E(6O)\) over \(\mathbb Q\): for instance the tangent lines at \(T\) and \(O\) give the principal divisor \(2T-2O\). Both the old and new plane quadrics restrict isomorphically to their six-dimensional spaces of degree-six sections (Riemann–Roch and no quadratic equation of the plane cubic). Transport the old conic section \(Ua^2+Vb^2+Wd^2\) by this fixed linear identification to a new conic. Since \(\mathcal L^{\otimes2}=\mathcal O_E(6O)\), if \(D\) is a new line section, its complementary triple is also one. The new conic is then a product of lines, so its determinant vanishes. This is a fixed polynomial source gate and is not identically zero: transport the old section \(a^2\). Its support consists of three flexes of the old plane cubic (each tangent at a point \(a=0\) meets \(E\) there triply), all in \(E[3]\) with origin \(O\). If the new conic factored even over \(\mathbb C\), each new line section would have support among those flexes with multiplicities, hence group sum in \(E[3]\), not the nonzero order-two point \(T\) required by \(\mathcal L\). Thus the determinant is nonzero at \((U,V,W)=(1,0,0)\). Its zeros have the ordinary \(O(n^3)\) single-source cost.

A proper Galois-invariant subset of a six-point reduced rational scheme or its complement has size at most three. Having excluded sizes one, two, and three, the plus points form one orbit. For distinct readings, a rational geometric curve of degree at least five must span \(\mathbb P^4\): in a supporting \(\mathbb P^3\) not parallel to a sign plane, its infinity plane could meet the two conics in at most four points; in a supporting \(\mathbb P^3\) parallel to a sign plane the affine-linear contradiction of §5 still applies. In fact the same argument from transitivity excludes the remaining degree-four \(\mathbb P^3\) components without the older norm-square exclusion: four such points would have to lie entirely minus, giving at most two in the generic infinity plane. The rational normal degree-four case is paid as before.

For a nondegenerate \(\mathbb P^4\) curve no whole reduced infinity section lies in a sign plane. Otherwise the defining linear form of that sign plane in \(H_\infty\), divided by the actual hyperplane-section coordinate, is regular on the complete integral curve (the numerator vanishes on the reduced zero scheme of the denominator) and hence constant. That would give a linear dependence on the whole curve. Thus any remaining \(\mathbb Q\)-defined component contains all six plus points and at least one minus point, so has degree \(\ge7\). The uniform integer-point bound is \(O(M^{1/7+\varepsilon})\) after the previously priced small components.

## 7. The equal-label minus component has degree divisible by three

If \(\lambda=\mu\), put \(h=(1-\lambda)/\lambda=-r\), so \(r\ne0,1\). The difference of divided quadratic receivers factors as
\[
 R(Z_1-Z_2)(Z_1+Z_2-rU).
\]
The first hyperplane's components at infinity lie entirely plus, so any \(\mathbb Q\)-defined curve there contains all six plus points and has degree six (the other sign plane has no point in common). For the second hyperplane write the target two sums and differences as
\[
 S=Z_1+Z_2=rU,\quad X=Z_1-Z_2,\qquad
 Y=Z_3+Z_4,\quad L=Z_3-Z_4 ,
\]
and write \(B_0=V+W\), \(D=V-W\) for the actual source sums/differences. Let \(E_{P,h}=Q_{P,\lambda}/\lambda\) be the normalized exact receiver. Direct expansion cancels the \(X^2\) term in \(4(F(Z)-c)-12r E_{P,-r}(Z)\) and gives exactly
\[
 (Y-rB_0)^3+3(Y-rB_0)(L-rD)^2
       +4\kappa(1-r)^2(Y-rB_0)+4(r-1)^3c .
\]
Hence with coordinates \((u,v)=(Y-rB_0,L-rD)/(1-r)\), the actual projection lands on the binary cubic
\[
 u^3+3u v^2+4\kappa u-4c=0.                                  \tag{4}
\]
It is geometrically integral since its quadratic-in-\(v\) rational right-hand side has a simple pole at \(u=0\) for \(c\ne0\) and cannot be a square. Projection from the supporting projective 3-space to \((1:u:v)\) has center at the infinity direction \((1,-1,0,0)\), not in the receiver by \(U\ne0\). It is base-point free on each projective curve there and cannot contract a curve, since fibers of projection are lines through that same absent center. A plane line pulled back is one hyperplane section. Consequently every positive-dimensional component has degree three times its degree onto (4). Its degree-three branch was paid by §4, and the remaining equal-label integer cost is \(O(M^{1/6+\varepsilon})\). None of this uses a change of the true rational parameter, the actual equality, or a new modulus.

## 8. Distinct labels: the remaining lower-degree curves are paid, leaving degree twelve

Use the gates of §§6–7 plus the inexpensive norm-square exclusion (3), and, for each cube root of unity \(\eta\), exclude
\[
  U^3+(V+\eta W)^3=0,\qquad
  UR^2+(V+\eta W)(V-\eta W)^2=0.                             \tag{5}
\]
The product over cube roots is a fixed nonzero rational source polynomial, so this adds only \(O(n^3)\) exceptional sources. The stronger no-square gate costs \(M^{o(1)}n^3\) as already proved.

**Seven is a rational pencil, hence paid.** An unequal-label \(\mathbb Q\)-defined curve of degree seven contains all six plus points and one minus point by §6. The pencil of the homogenizing coordinate \(w\) and the linear form \(Z_2-Z_1\) has exactly those six distinct plus points as base divisor on its normalization: the reduced infinity section gives simple points, and the seventh is not on the plus plane. The moving pencil has degree one, so the curve is rational with actual parameter \([w:Z_2-Z_1]\). Its affine parameter heights at physical integer targets are \(O_f(M)\). Consequently the interpolation/resultant/Thue argument of §4 applies with \(d=7\) (only the availability of a degree-one pencil, not the rational normal embedding, is used in that part), and pays this case by \(M^{o(1)}\).

**The possible residual minus boundaries.** The two minus points with \(b=-d\) form a rational pair (perhaps individually rational). The other four, on the two nonrational branches \(b=\zeta d\), form one degree-four orbit. Indeed with \(K=\mathbb Q(\omega)\), \(\zeta^3=-1,\ \zeta\ne-1\), the field of a point contains \(K\); its remaining coordinate is a square root of \(-(V\zeta^2+W)/U\) of nonsquare norm by (3), so the point field is quadratic over \(K\). Moreover this quartic point field has \(K\) as its **unique** quadratic subfield. If it had another, it would be biquadratic \(K(\sqrt D)\) for a rational \(D\), so any \(t\notin K\) in it with \(t^2\in K\) must be \(b_0\sqrt D\), \(b_0\in K\); then \(N_{K/\mathbb Q}(t^2)=D^2N(b_0)^2\) would be a rational square. This contradicts (3). (Rephasing by a cube root of unity does not affect the nonsquare norm.)

All twelve infinity points belong to unique curve components. To see this scheme-theoretically, the three equations in projective four-space have all components of dimension at least one, no component contained in infinity, and at a reduced infinity point the local ring modulo \(w\) is a field. Its maximal ideal is therefore generated by \(w\) and its dimension is one, giving a regular point on precisely one component. Each component's degree is its number of these distinct physical infinity points.

**No conic with its two infinity points on one minus branch.** Such a conic spans an affine plane on which \(S=Z_1+Z_2\) is a constant, since its infinity line through those two points lies in \(Z_2=-Z_1\). The normalized receiver difference has degree at most one on this affine plane and must vanish identically there. Its linear coefficient on \(Z_1-Z_2\) is a scalar \(C_S\); the last two terms are \((h-g)[(V^2+\kappa/3)Z_3+(W^2+\kappa/3)Z_4]\). Evaluate at both directions \((\pm t,\mp t,\zeta,1)\) on that same branch. They have \(t\ne0\) by the reduced boundary gates. Their difference forces \(C_S=0\), so \((V^2+\kappa/3)\zeta+(W^2+\kappa/3)=0\). With \(\zeta=-1\) this contradicts \(V^2\ne W^2\); with nonreal \(\zeta\) it contradicts \(3V^2+\kappa\ne0\). This rules out such a conic even over \(\mathbb C\).

**Lines are also excluded on the relevant residual boundaries.** The line argument of §2 for \(\zeta=-1\) applies over \(\mathbb C\) as written. For \(\zeta\ne-1\) put \(\eta=-\zeta\) and rephase \(Z_4,P_4\) by the same \(\eta\). This preserves the pure cubic part and the affine homotheties, and changes the linear coefficient at coordinate four to \(\kappa\eta^{-1}\). Scale the direction to \(v=(t,-t,1,-1)\) in these rephased coordinates. It satisfies \(t^2=-(V+\eta W)/U\) from the infinity quadric. For \(\kappa=0\) the line argument from §2 remains valid under this rephasing, with the second gate in (5), excluding all geometric lines at such minus directions.

For \(\kappa\ne0\), we only need to rule out a line on the four-point orbit when that entire orbit belongs to **four separate residual lines**. Each such line is defined over the field of its own unique infinity point \(K(t)\), because an automorphism fixing that point fixes its component. Write \(L\) for its first pair sum, so its second pair sum is \(-t^2 L\), and write \(q\) for first pair difference minus \(t\) times second pair difference in the rephased coordinates. The directional linear coefficient gives
\[
     Lq=C/t,\qquad C=-\kappa(1-\eta^{-1})/3\in K^\times .
\]
Therefore \(L\ne0\). Translate along the line to make its second pair difference zero. At that point the exact level equation for the line is
\[
  c=\frac{1-t^6}{4}L^3+
       \kappa\!\left[1-\frac{1+\eta^{-1}}2\,t^2\right]L+
       \frac{3C^2}{4t^2L}.
\]
In particular \(L\) is a root of one quartic over \(K\) with nonzero leading coefficient (5), **zero cubic coefficient**, and fixed \(c\). Both actual receiver homotheties carry this entire line to parallel lines in the same \(c\), with first sums \(L_\lambda=\lambda L+(1-\lambda)U\) and \(L_\mu=\mu L+(1-\mu)U\). They, too, must be roots of that quartic.

If \(L\notin K\), write \(L=L_0+L_1t\) with \(L_0,L_1\in K,\ L_1\ne0\). The three values with coefficients \(1,\lambda,\mu\) are distinct non-\(K\) roots, since those three coefficients are distinct nonzero rationals. Thus two lie in one conjugate pair. For coefficients \(\alpha,\beta\in\{1,\lambda,\mu\}\), conjugacy of the corresponding roots forces \(\alpha=-\beta\) and \(L_0=U\), by separately comparing the \(K\) and \(tK\) coordinates. All four roots then occur in two pairs of sum \(2U\), violating the quartic's trace zero. Hence \(L\in K\). But now \(q,q_\lambda=C/(tL_\lambda)\) lie in \(tK\), and the first homothety, with \(\lambda\ne1\), forces the rephased source value \(q_P=R-t(V-\eta W)\) to lie in \(tK\). This is impossible since \(R\ne0\) and \(K\cap tK=0\). This excludes the only residual-four-lines scenario also for fixed nonzero \(\kappa\).

**Assemble the degrees.** Any unequal-label \(\mathbb Q\)-defined curve still unpriced has degree at least eight, contains all six plus points, and some minus points. If its degree is eight, its four residual infinity points are exactly the degree-four nonreal minus orbit. All four lie on components of one common degree under Galois conjugacy. The options are one rational geometric quartic (its degree-four boundary cannot lie entirely in one sign plane if it spans \(\mathbb P^4\), and its smaller-span case was excluded in §6), two conjugate conics, or four conjugate lines (ruled out above). In the two-conic case their common field of definition is quadratic and is contained in each of their point fields, since fixing a point fixes its component. Uniqueness of the point field's quadratic subfield forces that field to be \(K\). A \(K\)-defined conic containing one point must then contain the other point on the same \(\zeta\) branch, just ruled out. Degree nine would require a rational three-point subset of the minus scheme, impossible for its orbit decomposition. For degree ten or eleven, the residual points are on the sole real-ratio branch \(\zeta=-1\), and belong to two lines, one conic, or one line; all those possibilities were ruled out. The only remaining \(\mathbb Q\)-defined positive-dimensional component not already paid has degree twelve. This gives \(O_{\kappa,\varepsilon}(M^{1/12+\varepsilon})\) for distinct readings by the same uniform integer curve estimate. If there is no such component, all target points have the earlier divisor or bounded conjugate-intersection prices.

## 9. The actual equal-label stock is cheaper; all of it is paid for pure cubics

The ambient equal-label \(M^{1/6+\varepsilon}\) receiver in §7 does not impose properness. For **proper original targets** one can replace it by a divisor bound even for arbitrary fixed \(\kappa\). Indeed the factorization in §7 forces \(s=Z_1+Z_2=rU\) on a proper record: \(Z_1=Z_2\) is a repeated root. Also \(s\ne0\), since an opposite pair has exact signed cubic score zero and is not proper. For a given equal label \(r=-(1-\lambda)/\lambda\), the true integer \(s\) is fixed; if it is not integer there are no such actual targets. Set
\[
 B_3=UZ_3-sV,\qquad B_4=UZ_4-sW.
\]
The exact binary cubic in §7, on the two actual third-point roots, says
\[
 (B_3+B_4)(B_3^2-B_3B_4+B_4^2+\kappa(U-s)^2)
             =c(U-s)^3\ne0.                                      \tag{7}
\]
The right side has polynomial physical height since \(U,s\) are actual pair sums. Choose the signed divisor \(B_3+B_4\); the second factor is then a fixed quadratic with at most two solutions. This reads the last two original target roots up to \(M^{o(1)}\) choices, with no assumption on the supplied rational label heights. Fixing their exact score fixes the first pair score; the known nonzero first sum \(s\) then fixes its product by \(f(x)+f(y)=s(s^2-3xy+\kappa)\). Hence the whole proper equal-label fibre has only \(M^{o(1)}\) genuine integer targets.

**Uniform polynomial-height rational inventory for the pure binary level.** For \(\kappa=0\), the number of rational affine points on \(x^3+y^3=c\ne0\) of height at most a fixed power of \(M\), with \(|c|\) also of polynomial height, is at most \(M^{o(1)}\). This assertion is uniform in the actual level. To check it, remove the signed cube factor of \(c\) and scale to positive cube-free \(m\); the physical height cost remains a fixed power of \(M\). The curve maps injectively on its rational affine points to \(E_m:y^2=x^3-432m^2\) with coordinates \(12(x^2-xy+y^2)\), \(36(x^2-xy+y^2)(x-y)\), of polynomial height.

Here is the uniform rank and height accounting. Over the fixed class-number-one field \(K=\mathbb Q(\omega)\), the CM isogeny \(\phi=1-[\omega]\), where \([\omega](x,y)=(\omega x,y)\), has degree three, and its kernel is rational over \(K\): its two nonidentity points have \(x=0\), \(y=\pm12m\sqrt{-3}\). Its Kummer map on \(E_m(K)/\phi E_m(K)\) takes values in \(K^\times/K^{\times3}\). Outside primes above \(6m\) the good elliptic model with isogeny of invertible degree makes these classes unramified (the isogeny fiber of an integral point is finite étale there); equivalently the local valuations are multiples of three. Thus the dimension is at most the dimension of the \(S\)-units modulo cubes, \(O(1+\omega_{\mathbb Z}(m))\), since there are at most two primes per rational prime and the class group is trivial. Compare the normal Kummer/Selmer setup in [Jha–Majumdar–Shingavekar, §2](https://www.sciencedirect.com/science/article/abs/pii/S0022314X2500112X); this uses the split kernel over the **fixed** field here, not a claimed bound on varying quadratic class groups. Since \((1-[\omega])^2=-3[\omega]\), the free rank over \(K\) is at most twice this dimension; in particular
\[
 \operatorname{rank} E_m(\mathbb Q)\ll 1+\omega_{\mathbb Z}(m)
       \ll \frac{\log(m+2)}{\log(2+\log(m+2))}.
\]
The last estimate is the elementary distinct-prime product bound. The canonical height on the polynomial-height real inventory is \(O(\log(2M))\) uniformly: the explicit doubling map for the \(x\)-coordinate has degree four with coefficients polynomial in \(m\), so iterate its naive height upper and divide by \(4^j\). Every nonzero vector in the canonical-height Mordell–Weil lattice has norm \(\gg\sqrt{\log(m+2)}\), by [Jędrzejak, Proposition 1, particularly (2.2)](https://archive.austms.org.au/Publ/Bulletin/V72P2/pdf/722-5007-Jedrzejak.pdf#page=3), or [Fujita–Nara, Proposition 2.15](https://www.impan.pl/shop/en/publication/transaction/download/product/82023#page=7); the finitely many small \(m\) can be treated as fixed curves. Torsion has bounded size (the same literature on this twist family).

Writing \(H_0=\log(2M)\), \(u=\log(m+2)\) and \(r_m=\operatorname{rank} E_m(\mathbb Q)\), disjoint balls of half the minimum distance bound the number of free lattice points by
\[
 (1+C\sqrt{H_0/u})^{r_m}.
\]
Its logarithm is \(o(H_0)\) uniformly for \(u\le C'H_0\): when \(u<\sqrt{H_0}\) use \(O(\sqrt{H_0}\log H_0)\); otherwise use \(O((H_0/\log H_0)\sup_{0<y\le C'} y\log(1+C/\sqrt y))\). This is the asserted uniform inventory, not a fixed-level bound with an untracked dependence on the original source.

**Global payment for any fixed cubic, using the older five-anchor receiver.** The original two true secant readings can coincide only if the actual third point has its first signed pair sum zero, after the properness exceptions above. Keep the four real roots \(P_1,P_2,Z_1,Z_2\); they determine the exact physical parameter \(\lambda=U/(U-s)\) before either other target root is seen. The [existing five-anchor fixed-ratio arithmetic, §1](https://github.com/Su-long-ai/math/blob/dff31649c1368fd39c6984ec71e69d76ef083989/notes/support-native-four-root-secant-third-two-integer-reads.md#1-the-four-root-five-anchor-arithmetic-receiver) now applies to arbitrary \(\kappa\): each four-chord choice has \(M^{o(1)}n\) completions after summing the fifth anchor, with its exact two-chord-zero exception charged separately at \(M^{o(1)}n^4\) over the whole ledger. This is the old \(\ll M^\varepsilon n^5\) cancellation mechanism (also used in the [pure-conic line cut](../checkpoints/original-all-pure-cube-common-conics-at-arbitrary-height.md)), now identified as the entire equal-rational-reading branch. It uses no early menu or CM result.

**Pointwise payment conditional on a fixed source in the pure case.** For each actual proper source at nonzero level \(c\), the true third point has an opposite first pair by §7, and its actual last two entries
\[
 Y_i=(UZ_i-sP_i)/(U-s),\qquad i=3,4,
\]
are of polynomial height and lie on \(Y_3^3+Y_4^3=c\). Read this genuinely rational pair from the just-proved source-dependent inventory, of size \(M^{o(1)}\). Then read one actual target root in a slot \(i=3\) or \(4\) for which \(Y_i\ne P_i\). At least one exists: otherwise \(P_3^3+P_4^3=c\), making the true source first pair a proper vanishing subsum. The equality \(Z_i=rP_i+(1-r)Y_i\) determines \(r\), closes the other tail slot, and determines the actual source-adaptive target first sum \(s=rU\). Recover its two actual roots using the known sum and exact score as before. Thus each fixed actual pure-cubic source has at most \(O(M^\varepsilon n)\) proper equal-rational-reading opposing records. This is a pointwise source-conditioned refinement of the already sufficient global fifth-scale cut; it does not assert an analogous pointwise result for a general nonpure binary cubic. A nonpure binary score need not be a cubic twist in a *fixed* Hecke field; no uniform rational-inventory extension for \(\kappa\ne0\) is asserted.

## 10. Two true uses and the still unpaid selection

For arbitrary sparse actual roots, take at most \(J_{\ne}\) unequal **exact rational** adjacent pairs per source. The equal-value entries may be arbitrary: the covered original count is
\[
     O_{f,\varepsilon}\!\left(M^\varepsilon
 [n^5+n^4J_{\ne}M^{1/12}]\right).       \tag{8}
\]
Bad sources satisfy the fixed polynomial gates, the divisor-count rational two-section type, or the extra norm-square type, giving \(O(M^\varepsilon n^3)\) such sources. At most \(M^\varepsilon n^2\) target rows have a given exact score: choose its first two slots, then a nonzero complementary binary score fixes divisor-many roots by the cubic difference factorization; the zero complementary score case has at most \(O(n)\) choices on either binary block (a fixed score has at most three one-root preimages). This pays all gated sources absolutely, with no target line-pruning and no prime sum. At the critical height \(M\le n^{2+o(1)}\), menus of \(n^{5/6+o(1)}\) unequal pairs are affordable on proper records; the equal stock costs the target independently, and the combined count is \(n^{5+o(1)}\).

On the genuine ordinary balanced dyad of the cited endpoint, all source gates fail at only \(H^{3+o(1)}\) source owners before Jensen; insert them in the original fixed roster of that construction. Every such source and true prescribed rational pair (the endpoint has distinct values even modulo its actual prime) has at most \(H^{1/12+o(1)}\) actual targets on the undilated ambient height \(H\). As each marked edge names boundedly many primes, the greedy matching of distinct witnessing prime, exact target, and rational pair there loses at most \(H^{1/12+o(1)}+O((\log H)^2)\) records per selection. Its genuinely many source fans can therefore reach \(H^{11/12-o(1)}\). Across that dyad any prime-independent rational menu of \(H^{11/12-\eta}\) entries per source covers only a power-small portion for fixed \(\eta>0\) of the original \(\gg H^5/\log H\) certified marks. Padding the roots by the common multiplier preserves actual readings. This is still just an endpoint, not an excess counterexample; prime-adaptive residue menus and the earlier planted-cell phenomena are not the same assertion.

None of these arguments selects a small menu from an unrestricted hypothetical excess, or supplies large physical \(H(d)\) on many needed numerators. Two real measurements are better than treating their fibre as an arbitrary curve, but the central positive same-stock mass and its global dispersed parameters remain unpaid.
