# Picard classification and uniform rational-curve cut for true noncube ternary stars

Consider the actual positive triple level \(x^3+y^3+z^3=L\), \(L\) a positive noncube integer, in the [rooted flower](support-native-rooted-polynomial-flower-at-both-actual-pairs.md). The statements apply to actual specified carriers at arbitrary heights, before the two native prime restrictions. No forced carrier menu or main theorem is asserted.

## Noncube cubic surface, complete intersection degrees

Let \(X_L\subset\mathbf P^3\) have equation \(X^3+Y^3+Z^3=L W^3\) and hyperplane class \(H\). Its 27 geometric lines, for each of three choices of pair \(i,j\) amongst \(X,Y,Z\), are
\[
X_i=-\omega^a X_j,\quad X_k=\alpha\omega^b W
\qquad(\alpha^3=L,\ a,b\in\mathbf Z/3).
\]
They are distinct and by the standard line theorem generate the geometric Picard group over \(\mathbf Q\), which is torsion-free (the six-point plane blow-up). The pure cubic splitting field is \(S_3\), since \(T^3-L\) is irreducible and has discriminant \(-27L^2\). For each choice of pair, the cyclic subgroup cycles the \(b\)'s and complex conjugation interchanges \(a=1,2\). The two orbit sums are \(H,2H\), respectively one plane section and two conjugate plane sections. Averaging the generating classes gives \((\operatorname{Pic}\bar X_L\otimes\mathbf Q)^G=\mathbf QH\); \(H\cdot\ell=1\) for a geometric line makes the integral invariant group exactly \(\mathbf ZH\).

A geometrically integral curve \(C\) defined over \(\mathbf Q\) thus has class \(mH\) and degree \(d=3m\). Over the algebraic closure it is cut on \(X_L\) by a degree-\(m\) ambient form, since \(H^0(\mathbf P^3,\mathcal O(m))\to H^0(X_L,\mathcal O(m))\) is onto by the cubic equation. The subspace of degree-\(m\) forms vanishing on \(C\) is rationally defined; pick a rational member not vanishing on \(X_L\). Its degree-\(3m\) zero-divisor must be \(C\) scheme-theoretically. Adjunction gives \(p_a=1+3m(m-1)/2\). Thus all degree-at-most-five geometric carriers with enough actual points are planes, even without a genus hypothesis. Degree six is the quadric case.

## Recovering all heights and paying rational multi-pole carriers

Suppose a geometrically integral \(C\subset\mathbf P^3\) of fixed degree \(d\) holds more than \(d^2\) actual points \([x:y:z:1]\) in the box of height \(M\). By Bézout its degree-\(d\) ideal component equals their evaluation kernel. Its rational equations have a basis of polynomial height, by matrix minors. They cut out \(C\) set-theoretically: for an outside point \(P\), take a line through \(P\) missing \(C\), then project from a center on that line to a plane. The resulting curve has degree at most \(d\), and its equation pulled back misses \(P\); multiply by a linear form nonzero at \(P\) to attain degree \(d\). In particular the original curve descends, even if the initial specification was over \(\mathbf C\).

Now suppose the geometric genus is zero. There are boundedly many singular points (generic projection birational to a plane curve of degree \(d\), with fibres of size at most \(d\), and isomorphism over the smooth plane locus). A generic center lies on at most finitely many secants by the dimension-three secant incidence. Choose three distinct actual smooth points and prescribe their sources to be \(0,1,\infty\). Parametrize by a degree-\(d\) tuple \([A_1:A_2:A_3:B]\). Use the recovered equations, the three projective image equations, one nonzero coefficient normalized to 1, and the inverse of a nonzero homogeneous resultant between two bounded integer combinations of the four unknown forms as equations in the coefficients. Such combinations exist: use one nonzero form, then choose a combination avoiding each of its at most \(d\) geometric roots. This system has exactly one geometric solution in the selected affine chart. Any basepoint-free degree-\(d\) tuple mapping into \(C\) is nonconstant, maps onto \(C\), and is birational since \(d\) is the image degree. The parametrization is the normalization; two differ by a source automorphism fixing the three specified points. It is therefore rational.

For clarity, this uniqueness gives polynomial height by bounded-size polynomial elimination. In a degree-compatible Buchberger algorithm, degree after \(k\) nonzero appended remainders is at most the initial degree times \(2^k\); each new leading monomial avoids divisibility by all earlier ones. Dickson's lemma plus finite branching bounds \(k\) in terms of the fixed input degree and variable count, so the number of rational arithmetic operations is bounded and heights remain polynomial. The zero-dimensional quotient has a bounded standard monomial basis; the characteristic polynomial of multiplication by a coordinate annihilates it at the unique solution. The rational root theorem bounds each coefficient of the parametrization. For an actual affine point, its rational parameter has polynomial height by solving one nonzero binary equation \(A_i-x_i B=0\) and applying the rational root theorem.

For primitive integer parameters \(u,v\), \(B(u,v)\ne0\) divides all \(A_i(u,v)\). Two fixed combinations without a common root and the resultant relations in the two affine charts give \(B(u,v)\mid D\) for a nonzero polynomial-height integer \(D\). If \(B\) has two distinct geometric zeros, then it has either two independent rational linear factors or a nonlinear irreducible factor. In the first case use two divisor values to recover \(u,v\); in the second use the [binary norm argument](support-true-ternary-noncube-plane-cuts.md#2-divisor-arguments-with-height-uniformity), valid for any fixed degree (ideal divisors and log-unit packing). This costs \(O_{d,\epsilon}(M^\epsilon)\) for every rational carrier with multiple infinity poles. If \(B\) has one zero, it is a rational linear power and the affine coordinates become polynomials of max degree exactly \(d\). The [positive one-place obstruction](support-true-ternary-noncube-plane-cuts.md#3-one-place-obstruction) excludes \(d\le5\). These rational normalization arguments also apply in the nonpure tail setting of that note, though the Picard calculation above is specific to the pure noncube surface.

Separately, [Castryck–Cluckers–Dittmann–Nguyen, Theorem 3](https://msp.org/ant/2020/14-8/ant-v14-n8-p09-s.pdf) gives \(O(d^3 M^{1/d}(\log M+d))\) actual points on any integral affine curve in dimension three, regardless of genus. At \(M=n^{2+o(1)}\), no specified fixed-degree carrier with \(d>2/\delta\) can hold \(n^\delta\) points. This cannot pay arbitrary menus.

## Exact one-place degree-six frontier

Put \(S=f+g,\ B_0=f-g\), with \(h\) the third root polynomial. Degree six and positivity force \(\deg(S,h,B_0)=(3,5,6)\): constant \(S\) was ruled out in the plane note (its genus-one or negative cusp argument does not require degree three). The infinity point is the rational flex \(O=[1:-1:0:0]\). The quadric section meets the smooth Fermat infinity curve in the divisor \(6O\); its infinity quadric is a scalar times \(S^2\), since these sections have the same divisor and restriction is injective. In the affine chart the quadric equation is therefore \(S^2+\operatorname{linear}(f,g,h)+\operatorname{const}=0\). The coefficient on \(B_0\) is nonzero by the leading degree. The curve is smooth at \(O\) since \(h/B_0\) vanishes simply on its unique normalization branch (local intersection multiplicity one); a rational sextic must account for its arithmetic genus four in affine singularities.

Write \(B_0=aS^2+b_0S+c_0h+d_0\), \(a\ne0\), and scale the root coordinates by \(a\) to make the quadratic coefficient one. Depress the source cubic \(S\) by translation. If the leading coefficients of \(S,h\) are \(A,e\), then \(4e^3=-3A^5\), so \((e/(-18))^3=(A/6)^5\) and \(A/6\) is a rational cube. Source scaling gives the exact remaining equation
\[
 S=6t^3+bt+c,\qquad h=-18t^5+\cdots,\qquad
 B_0=S^2+uS+vh+w,\qquad 4h^3+3SB_0^2+S^3=4L'.
\]
Here \(L'\) is a rational rescaling by a cube. If \(v=0\), then \(h^3\in\overline{\mathbf Q}(S)\), but \(h\) is not, by pole orders five and three. The degree-three extension \(\overline{\mathbf Q}(t)/\overline{\mathbf Q}(S)\) is cyclic, and preserving the depressed \(S\) a nontrivial automorphism fixes infinity and must be \(t\mapsto\omega t\). Hence \(b=0\) and \(h=t^2(-18t^3+k)\); highest remaining coefficient gives \(k=-5c-2u\). Substituting \(r=t^3\), exact elimination in the residual coefficients of positive degree gives
\[
 10935c^8-18360c^6+9936c^4-1152c^2-256=0.
\]
See [the exact regression](../experiments/ternary_noncube_sextic_v0.py). No rational root is possible: the leading coefficient is a 7-unit, so a rational root has 7-integral denominator, but no residue mod 7 is a root. For \(v\ne0\) use the full elimination below; a direct small-field check in the initial variables would not bound rational denominators.

## Closure of \(v\ne0\) and the bounded-degree consequence

The separate [exact regression](../experiments/ternary_noncube_sextic_v_nonzero.py) closes the other branch. Its arithmetic is over \(\mathbf Q\) until the final univariate test; there is no assumption that the original parameters are \(11\)-integral.

Substitute \(t=vT\), \(S=v^3 s\), \(h=v^5 h_1\), \(B_0=v^6 B_1\) in the final normal form. Relabel scaled coefficients and then \(T\) as \(t\). This gives
\[
s=6t^3+bt+c,\quad h_1=-18t^5+\cdots,\quad B_1=s^2+us+h_1+w,\quad
4h_1^3+3sB_1^2+\lambda s^3=4L_1
\]
with \(\lambda=v^{-6}\ne0\) and \(L_1\ne0\). Put \(k=c+u\), \(\beta=b/6,\gamma=(s-c)/6\). Comparison of the top five coefficients in the last identity gives \(H=h_1+s/4=A(s)t+B(s)(t^2+2\beta/3)\) in the cubic field \(\mathbf Q(s)[t]/(t^3+\beta t-\gamma)\), where
\[
A=s+k/3+b^2/18-7/216,\qquad B=-3s+b/3-2k+5/18.
\]
As \(h_1\) has pole order five at infinity it is not in \(\mathbf Q(s)\), and hence \(H\)'s minimal polynomial is genuinely cubic. In this field the characteristic polynomial is \(H^3+Q_1H-Q_0\), with
\[
Q_1=(3A^2\beta-9AB\gamma-B^2\beta^2)/3,\quad
Q_0=(27A^3\gamma+18A^2B\beta^2-27AB^2\beta\gamma+2B^3\beta^3+27B^3\gamma^2)/27 .
\]
The exact input relation after replacing \(h_1\) by \(H-s/4\), with \(R=s^2+(u-1/4)s+w\), gives the coefficient identities
\[
R_1=(3/16)s^2+(3/2)sR-Q_1=0,\qquad
R_2=3sR^2+(\lambda-1/16)s^3-4L_1+4Q_0=0 .
\]
The regression verifies the leading reconstruction, the cubic resultant, and the following small exact elimination.

* If \(b=0\), then \(R_1(0)=c(36k-5)(72k-7)/7776\). On \(c=0\) the positive-degree coefficient relations force \(\lambda=0\); on each of \(k=5/36,7/72\) those relations and \(R_1=0\) give the unit ideal. Here forcing \(\lambda=0\) suffices independently of the zero-degree relation determining \(L_1\).
* If \(b\ne0\), then \(R_1(0)=0\) forces \(A(0),B(0)\) either both nonzero or both zero. In the latter case \(s\mid h_1\) and \(L_1=0\), impossible. Write \(j=A(0)/B(0)\ne0\); then \(c=b^2/(54j)-bj/3\) and \(A(0)+B(0)/6=(2b+1)^2/72\). If \(j=-1/6\) this forces \(b=-1/2\); eliminating \(w\) by the coefficient of \(s\) in \(R_1\), the coefficients of \(s,s^2\) in \(R_2\) have gcd \((k-1/18)^2\) up to a constant. But then \(A(0)=B(0)=0\).
* In the generic branch \(j\ne-1/6\), necessarily \(b\ne-1/2\). Solve \(A(0)=jB(0)\) for \(k\), and the coefficient of \(s\) in \(R_1\) for \(w\). Insert these and the expression for \(c\) into the \(s,s^2\) coefficients of \(R_2\). Strip powers of the known nonzero \(2b+1\); the resultant in \(j\) is a nonzero rational constant times \(b^{14}(2b+1)^{16}P_{20}(b)\). The primitive degree-20 factor has \(11\)-unit leading coefficient and no residue root modulo \(11\), both shown by the regression. Any rational root would be \(11\)-integral by the rational root theorem, a contradiction.

This proves there is no positive one-place rational degree-six curve on a pure noncube level. In combination with height-uniform multipole counting and the Picard degree restriction, every specified geometric rational carrier of degree at most eight is now \(O_\epsilon(M^\epsilon)\) on physical positive triple points. The next geometric rational case is degree nine (a cubic section); the smooth genus-one plane remainder and an arbitrary unstructured true hub remain open.
