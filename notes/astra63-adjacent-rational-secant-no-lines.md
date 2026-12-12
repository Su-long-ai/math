# Two adjacent true rational readings: a line-free cubic-height receiver

**PROVED — actual integer two-reading bound \(O_{\kappa,\varepsilon}(M^{1/4+\varepsilon})\) per gated source, strengthened to \(O_{\kappa,\varepsilon}(M^{1/5+\varepsilon})\) when the exact rational readings are numerically distinct and two additional source type exclusions hold. No target line-pruning.** This is not a supply of early menus, an improvement of the 36 finite-field points, or a closure of the unrestricted eighth moment. It sharpens the \(M^{1/2+o(1)}\) real receiver in [the balanced-dyad endpoint, §4](https://github.com/Su-long-ai/math/blob/b57d12308130d7b828c14fbff23cfd1076db8780/notes/support-astra63-balanced-dyad-secants-and-rational-fans.md#4-a-true-two-parameter-affine-curve-without-imposing-the-two-binary-scores-over-mathbb-q).

## 1. The real receiver and its reduced boundary

Use the signed depressed form \(f(z)=z^3+\kappa z\), \(F(X)=\sum_i f(X_i)\), on actual rooted height \(O_f(M)\). Normalizing a fixed integer cubic this way only uses a fixed affine root transform, common score scaling, and sign reversals in the chosen roles. Let \(S=P\), \(S'=(12)P\), \(c=F(P)\ne0\). If the two adjacent physical secants originally interchange the target slots, interchange the same two source slots instead: a whole-coordinate permutation preserves \(F\) and the affine parameter, so the target is unchanged. For any rational labels \(\lambda,\mu\) finite and outside \(\{0,1\}\), not required distinct, all valid target points lie in the actual rational fibre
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

## 6. Two true uses and the still unpaid selection

For arbitrary sparse actual roots and any predeclared menu of at most \(J\) **exact rational** adjacent pairs per source, split into at most \(J_{\ne}\) unequal-value pairs and \(J_=\) equal-value pairs, the covered original count is
\[
     O_{f,\varepsilon}\!\left(M^\varepsilon
 [n^5+n^4(J_{\ne}M^{1/5}+J_=M^{1/4})]\right).       \tag{4}
\]
Bad sources satisfy the fixed polynomial gates or the univariate divisor-count square type, giving \(O(M^\varepsilon n^3)\) such sources. At most \(M^\varepsilon n^2\) target rows have a given exact score: choose its first two slots, then a nonzero complementary binary score fixes divisor-many roots by the cubic difference factorization; the zero complementary score case has at most \(O(n)\) choices on either binary block (a fixed score has at most three one-root preimages). This pays all gated sources absolutely, with no target line-pruning and no prime sum. At the critical height \(M\le n^{2+o(1)}\), menus of \(n^{3/5+o(1)}\) unequal pairs and \(n^{1/2+o(1)}\) equal pairs already cost \(n^{5+o(1)}\).

On the genuine ordinary balanced dyad of the cited endpoint, all source gates fail at only \(H^{3+o(1)}\) source owners before Jensen; insert them in the original fixed roster of that construction. Every such source and true prescribed rational pair (the endpoint has distinct values even modulo its actual prime) has at most \(H^{1/5+o(1)}\) actual targets on the undilated ambient height \(H\). As each marked edge names boundedly many primes, the greedy matching of distinct witnessing prime, exact target, and rational pair there loses at most \(H^{1/5+o(1)}+O((\log H)^2)\) records per selection. Its genuinely many source fans can therefore reach \(H^{4/5-o(1)}\). Across that dyad any prime-independent rational menu of \(H^{4/5-\eta}\) entries per source covers only a power-small portion for fixed \(\eta>0\) of the original \(\gg H^5/\log H\) certified marks. Padding the roots by the common multiplier preserves actual readings. This is still just an endpoint, not an excess counterexample; prime-adaptive residue menus and the earlier planted-cell phenomena are not the same assertion.

None of these arguments selects a small menu from an unrestricted hypothetical excess, or supplies large physical \(H(d)\) on many needed numerators. Two real measurements are better than treating their fibre as an arbitrary curve, but the central positive same-stock mass and its global dispersed parameters remain unpaid.
