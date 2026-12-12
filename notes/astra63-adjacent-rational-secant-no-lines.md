# Two adjacent true rational readings: a line-free cubic-height receiver

**PROVED — actual integer two-reading bound \(O_{\kappa,\varepsilon}(M^{1/3+\varepsilon})\) per gated source and rational pair, no target line-pruning.** This is not a supply of early menus, an improvement of the 36 finite-field points, or a closure of the unrestricted eighth moment. It sharpens the \(M^{1/2+o(1)}\) real receiver in [the balanced-dyad endpoint, §4](https://github.com/Su-long-ai/math/blob/b57d12308130d7b828c14fbff23cfd1076db8780/notes/support-astra63-balanced-dyad-secants-and-rational-fans.md#4-a-true-two-parameter-affine-curve-without-imposing-the-two-binary-scores-over-mathbb-q).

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

Every remaining geometrically irreducible component of degree \(d\ge3\) contributes \(O(M^{1/d}\log^{O(1)}M)\) integer targets by [Binyamini–Cluckers–Novikov, Theorem 2 and (27)](https://arxiv.org/pdf/2302.04209#page=7), with fixed ambient dimension and \(d\le12\). Components not defined over \(\mathbb Q\) can also simply be intersected with a conjugate to bound their rational points. Zero-dimensional components have bounded total size. With §2 this proves the stated \(M^{1/3+\varepsilon}\) true bound uniformly.

## 4. Two true uses and the still unpaid selection

For arbitrary sparse actual roots and any predeclared menu of at most \(J\) **exact rational** adjacent pairs per source, the covered original count is
\[
     O_{f,\varepsilon}\bigl(M^\varepsilon[n^5+J\,n^4 M^{1/3}]\bigr).       \tag{3}
\]
Each bad source lies on a fixed nonzero polynomial and there are \(O(n^3)\) such sources. At most \(M^\varepsilon n^2\) target rows have a given exact score: choose its first two slots, then a nonzero complementary binary score fixes divisor-many roots by the cubic difference factorization; the zero complementary score case has at most \(O(n)\) choices on either binary block (a fixed score has at most three one-root preimages). This pays all gated sources absolutely, with no target line-pruning and no prime sum. At the critical height \(M\le n^{2+o(1)}\), a menu of \(n^{1/3+o(1)}\) pairs already costs \(n^{5+o(1)}\).

On the genuine ordinary balanced dyad of the cited endpoint, polynomially many source gates fail at only \(O(H^3)\) source owners before Jensen; insert them in the original fixed roster of that construction. Every such source and true prescribed rational pair has at most \(H^{1/3+o(1)}\) actual targets on the undilated ambient height \(H\). As each marked edge names boundedly many primes, the greedy matching of distinct witnessing prime, exact target, and rational pair there loses at most \(H^{1/3+o(1)}+O((\log H)^2)\) records per selection. Its genuinely many source fans can therefore reach \(H^{2/3-o(1)}\). Across that dyad any prime-independent rational menu of \(H^{2/3-\eta}\) entries per source covers only a power-small portion for fixed \(\eta>0\) of the original \(\gg H^5/\log H\) certified marks. Padding the roots by the common multiplier preserves actual readings. This is still just an endpoint, not an excess counterexample; prime-adaptive residue menus and the earlier planted-cell phenomena are not the same assertion.

None of these arguments selects a small menu from an unrestricted hypothetical excess, or supplies large physical \(H(d)\) on many needed numerators. Two real measurements are better than treating their fibre as an arbitrary curve, but the central positive same-stock mass and its global dispersed parameters remain unpaid.
