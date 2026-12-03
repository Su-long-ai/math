# The coupled degree-six ternary polynomial charts occur at finitely many nonpure levels

Fix \(\kappa\in\mathbb Z\setminus\{0\}\). The true positive-tail ternary companions of a four-root level whose carrier is a rational-polynomial chart of maximal degree at most six are all payable at \(n^5M^\epsilon\) in the original eighth moment, **without** a menu of supplied charts. More precisely, the exceptional integer ternary scores \(T\) of the irreducible-score sextic branch are on a finite list depending only on \(\kappa\). This is a finiteness theorem about the levels, not a claim of having enumerated that list, and it uses Siegel.

The original main eighth-moment estimate remains open: no concentration of an arbitrary root set on polynomial charts has been established. The pure-cube bounded-degree one-place case is already treated by its [geometric finite cubeclass menu](one-place-rational-charts-rigidity-and-score-cubeclasses.md); this note is the fixed-nonzero-\(\kappa\) extension.

## 1. Reduce once to a fixed rational moduli curve

Use the [ternary degree and Picard exits](support-ternary-carrier-degree-and-picard-exits.md). If \(f(Z)-T\) is reducible over \(\mathbb Q\), charge the literal virtual binary root. Singular surfaces, irrational-section exceptional levels, and nonplanar degree-three or degrees not divisible by three are paid there. For a genuine degree-six polynomial chart at any other level, the curve is a quadric section and, with \(s=x+y,v=x-y\) the highest-degree pair's sum and gap, has \(v=A s^2+B s+Cz+D,\ A\ne0\). The normalization has \(\deg s=3,\deg z=5,\deg v=6\) in the irreducible-score branch on the positive tail. If the degree-six polynomial map has lower-degree image, the image degree divides six. Degree one or two is already paid; the generic degree-three image would be a plane section with all its infinity intersection at a rational flex. That plane is \(x+y=\text{constant}\) after permutation (restriction to the boundary Fermat curve), and the positive-tail constant-sum argument excludes its polynomial parametrizations. Thus the genuine degree-six quadric form suffices, without a birationality assumption on the original chart.

The [separated-sextic trace calculation](support-ternary-sextic-separated-trace-exit.md) pays \(C=0\). In the other case use its rational leading and trace normalizations:
\[
 S=t^3+p t+q,\quad Z_*=Y-\tfrac{c^2}{4}S,\quad
 Y=(cS+x)t+(-3S+y)(t^2+2p/3),\quad V=V_0+cY,
 \quad V_0=6S^2+bS+d .
\]
Here the subscript or the star always denotes a **normalized** variable: if \(a\ne0\) is the rational common coordinate scale, the physical parameters obey
\[
 \kappa=a^2 k,\qquad T=a^3 T_* .
 \tag{1}
\]
This normalization is over \(\mathbb Q\), using the cusp relation between the two leading coefficients as in the separated note.

For clarity the exact coefficient system used below is as follows. Define \(A_1=cS+x,\ B_1=-3S+y,\ U=S-q\), and put
\[
\begin{aligned}
 P(S)&=p A_1^2-3U A_1 B_1-\tfrac{p^2}{3}B_1^2
            -\tfrac{3c}{2}S V_0-\tfrac{3c^4}{16}S^2-k,\\
 N(S)&=A_1^3 U+\tfrac{2p^2}{3} A_1^2 B_1-pU A_1 B_1^2
                   +B_1^3(U^2+2p^3/27),\\
 Q(S)&=-N(S)-\tfrac34 S V_0^2-(\tfrac14-c^6/64)S^3
                -(1-c^2/4)kS+T_* .
\end{aligned}
\]
Equate every coefficient to zero. Successively \([S^4]Q,[S^2]P,[S^3]Q,[1]P,[1]Q\) solve uniquely for \(b,x,d,k,T_*\) as polynomials in \(c,p,q,y\) with rational coefficients; the leading coefficients of \(P,Q\) already match. Thus the full parameter locus \(\mathcal V\) is cut out by the remaining three polynomials \([S]P,[S^2]Q,[S]Q\) in four affine variables, and the two normalized physical labels \(k,T_*\) are regular functions on it. This description is used even at \(c=0\), so no limit statement depends on evaluating formulas with zero denominators there.

Set \(R=c^2+12p\). If \(c\ne0,R=0\), \([S]P=0\) forces \(3y^2+1=0\), so no rational point occurs. On \(cR\ne0\) set \(c=2u,\ R=12r,\ y=2rv/3\). Eliminate \(q\) by
\[
 q=\frac{(2u-4v)(8u^2-12r)+8uv^2}{216}+\frac{u}{36r^2}.
\]
Take the numerators \(F,G\) of the remaining \([S^2]Q,[S]Q\) in these coordinates, with reduced denominators. Both denominators are products of nonzero constants and powers of \(r\), so no new case is included on \(ur\ne0\). They have degrees \(4,6\) in \(v\) with leading coefficients \(-16r^4u,64r^4u^2\), respectively.

## 2. Irreducible projection, generic field degree one

The [exact resultant and finite-field irreducibility certificate](../experiments/check_support_ternary_sextic_moduli_certificate.py) verifies
\[
  \operatorname{Res}_v(F,G)=\mathrm{const}\cdot u^2 r^{24} H(u,r)
\]
where \(H\) has bidegree \((20,32)\), is primitive in \(r\) over \(\mathbb Q[u]\), and \(H(1,r)\) has degree \(32\) and is irreducible modulo \(103\). The certificate computes the actual resultant rather than assuming an output factorization, and checks the two Rabin conditions \(\gcd(H(1,r),r^{103^{16}}-r)=1,\ r^{103^{32}}\equiv r\pmod{H(1,r)}\) over \(\mathbb F_{103}\). Gauss's lemma and specialization of full \(r\)-degree prove \(H\) irreducible in \(\mathbb Q[u,r]\).

There is exactly one positive-dimensional \(\mathbb Q\)-component of \(F=G=0\) on \(ur\ne0\). Indeed projection to \((u,r)\) is finite there since \(F\) has unit leading coefficient over the Laurent ring. Every curve component dominates \(H=0\) in this open set. At the generic point of \(H=0\), the specialized polynomials in \(v\) have a common factor of degree exactly one: the Sylvester determinant has valuation exactly one at the discrete valuation for \(H\), so its reduction has corank at most one; the leading coefficients remain units. Therefore the dominant component is birational to \(H=0\). Possible isolated components contribute finitely many fixed normalized parameters, hence finitely many physical \(T\)'s by (1). If \(H=0\) is not geometrically integral, its rational points are contained in the finite intersections of distinct conjugate geometric components. Finite projection to \((u,r)\) again gives only finitely many fixed parameters. Thus it is enough to use the geometrically integral dominant component and its nonsingular projective normalization \(\mathcal C\).

## 3. Eight distinct finite moduli boundary points give eight physical poles

There are eight distinct \(y\)-values satisfying
\[
  1215y^8-7020y^6-486y^4-108y^2-1=0 .
\]
For each, take \(c=p=0,\ q=(y^3-y)/(18y^2+2)\) in the original affine locus \(\mathcal V\) of §1. The exact coefficient computation (also in the certificate) gives a point with \(k=0,\ T_*=q^2y^3\ne0\). The octic is squarefree and none of these values has \(y^2=-1/3,-1/9,1,0\).

Every such point is on the closure of the coupled locus. At each point a component of the three-equation locus in four affine variables has dimension at least one by the principal ideal theorem. Locally \(T_*\ne0\), and the \(c=0\) locus with \(T_*\ne0\) is finite over \(\overline{\mathbb Q}\) by the [same separated coefficient formulas](support-ternary-sextic-separated-trace-exit.md#2-two-rational-contradictions): \(p=0\) gives the octic, and \(p\ne0\) gives \(y=3q\ne0\), \(4p^3+27q^2+1=0,\ 3p^5-5p^3-1=0\). No component through the point can therefore be contained in \(c=0\). Nor can a component with \(c\) nonzero generically be contained in \(R=0\), since that would force \(y^2=-1/3\) identically, inconsistent with its value at the chosen point. It follows that the closure of the coupled locus contains the eight original points. In the geometrically integral case of §2 they belong to the one curve component; normalization gives at least eight distinct places, since their images have distinct \(y\)-values. There \(k\) vanishes and \(T_*\) is regular and nonzero.

If \(k\) vanishes identically on the component, it supplies no nonzero physical \(\kappa\). Otherwise use the finite normalized cover corresponding to adjoining \(a\) with \(a^2=\kappa/k\), for any fixed nonzero integer \(\kappa\). On every component of that cover dominating \(\mathcal C\), the physical rational function \(T=a^3T_*\) has poles above all eight indicated places, since \(T^2=\kappa^3 T_*^2/k^3\). These are at least eight distinct geometric poles on each such projective component. An actual polynomial chart supplies a rational point of this cover; points where normalization need not lift rationally are confined to a finite exceptional set, giving only finitely many physical values. The same applies to components not geometrically integral, by intersections with conjugates.

Finally the normalization minus the poles is finite over the affine \(T\)-line. Therefore rational points with **integer** \(T\) are \(S\)-integral on it for a fixed finite set of primes: generators of the integral closure over \(\mathbb Q[T]\) satisfy monic equations over \(\mathbb Z[1/N,T]\) for a fixed common denominator \(N\), and their rational values are then in \(\mathbb Z[1/N]\). [Siegel's theorem in the geometric-pole form](https://annals.math.princeton.edu/2004/160-2/p09) gives only finitely many such rational points as there are more than two geometric poles. All fixed \(\kappa\ne0\) coupled sextic levels \(T\) are thus finite, as required. All finiteness constants can depend on the fixed cubic. The result does not force any of these low-degree carriers from an arbitrary original source.
