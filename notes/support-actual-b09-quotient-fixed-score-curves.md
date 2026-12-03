# The true B09 quotient restricted to two complete directed score cubics

**Result.** Let \(p>3\), \(f(X)=X^3+\kappa X\) over \(\mathbf F_p\), and \(G,D\ne0\). On the genuine source and target chord curves
\[
 E_G:f(x)-f(y)=G,\qquad E_D:f(a)-f(b)=D ,
\]
the complete matrix of the original joint additive and Mellin phase defined below has norm \(O(p^{3/4})\). If \(G\ne D\), each source row may use a different nontrivial frequency vector on the two true additive gauges and the **literal** quotient. If \(G=D\), the additive voltages vanish and every row must have nonprincipal Mellin frequency. Neither inertness nor a nonsingularity assumption on the original score cubics is necessary. Thick physical submatrices gain a quarter power; this does not give a saving on arbitrary exact-carry matchings between the two ports.

## 1. The score geometry and an uncancelled witness

Put \(j=x-y,\ s=(x+y)/2,\ r=a-b,\ m=(a+b)/2\), and \(R(X,Y)=X^2+XY+Y^2+\kappa\). In the original directed chart the quotient and two available additive gauges are
\[
 \theta=\frac jG\,\frac{(f(a)-f(x))N_s}{B_s},\quad
 N_s=\frac{D-(G/j^2)r^2}{r},\quad
 B_s=(a-x)R(b,y)-(b-y)R(a,x),\qquad
 Z_1=\frac{(G-D)r}{j-r},\quad Z_2=\frac{(G-D)(a-x)}{j-r}.
\]
The alternate vertical gauge uses \(f(b)-f(y)\) instead of \(f(a)-f(x)\). The algebra below works for either. This is the moving quotient, not one of the separately estimated product factors. Define each matrix entry to be \(\rho_s(\theta)e_p(\xi_s Z_1+\eta_s Z_2)\) on the original live chart and zero where the formula is deleted. One may impose the standard fixed-degree root-distinctness and nonzero-denominator flags. This convention does not include arbitrary edge-dependent deletions.

Over \(k=\overline{\mathbf F}_p\) the target curve is irreducible: its gap form \(m^2=D/(3r)-r^2/12-\kappa/3\) has a simple pole at \(r=0\), and its polynomial presentation in \(k[r,m]\) is primitive. The source argument is the same. Their smooth projective normalizations have genus at most one. The affine source curve has at most \(2p\) points and the map to its first root has geometric degree three: the irreducible polynomial \(f(x)-f(y)-G\) is monic up to sign in \(y\) of degree three.

Choose \(\lambda\in k^\times\) with \(\lambda^2=D/G\), and when \(G=D\) choose \(\lambda=-1\). In either case \(\lambda\ne1\). At \(r=\lambda j\) the two target midpoints \(\pm m\) are distinct unless
\[
  D=r(r^2/4+\kappa).
\]
This cuts at most six source points, since for a fixed \(j\) there are at most two source midpoints. Delete also \(s=0\) (boundedly many points). On each of the two remaining target branches \(r-\lambda j\) is a uniformizer and \(N_s\) has a simple zero.

**No moving collision with either original vertical.** Consider the incidence \(r=\lambda j,\ f(a)=f(x)\). If it has a curve component, its projection dominates the irreducible source curve (a fixed source allows at most two targets), and work in the function field of that component. For \(\kappa\ne0\) the factor \(a^2+xa+x^2+\kappa\) in \(f(a)-f(x)\) is irreducible over \(k(x)\) by its nonsquare discriminant \(-3x^2-4\kappa\). Its roots are not in \(k(E_G)\), a cubic extension of \(k(x)\). If \(a\) is such a root, its quadratic conjugate \(a'\) over \(k(E_G)\) also obeys \(f(a')=f(x)\) and \(f(a'-\lambda j)=f(x)-D\). Subtracting these latter cubics gives
\[
  3\lambda j(a-a')(\lambda j-a-a')=0.
\]
Since \(a+a'=-x\), this would put \(E_G\) in the line \(x+\lambda j=0\), a contradiction. The remaining possibility is \(a=x\). For \(\kappa=0\) all possibilities are \(a=\alpha x\), \(\alpha^3=1\). In these cases \(b=(\alpha-\lambda)x+\lambda y\). Substituting into \(f(b)=f(x)-D\) gives a cubic vanishing identically on \(E_G\), so it is a scalar multiple of its defining polynomial, or is zero. Its mixed cubic terms force \(\lambda=\alpha\), since \(\lambda\ne0\) and characteristic exceeds three. Now \(b=\alpha y\) and \(D=G\), but then our choice \(\lambda=-1\) is not a cube root of unity. For the other vertical exchange \(x,y\) and \(a,b\), hence \(G,D\) with \(-G,-D\), keeping \(\lambda\) unchanged. Thus each own vertical collision set is zero-dimensional and, by bounded degrees, removes only \(O(1)\) source rows in absolute total for any \(G,D,\lambda\).

The identity
\[
 B_s=(D-G)+2(s-m)\big(j(2s+m)+r(s+2m)\big)
\]
shows that the values of \(B_s\) at \(m\) and \(-m\) differ by \(4(r-j)sm\ne0\). Therefore at least one of those two algebraic target points gives a simple zero of the full quotient with no own vertical or denominator cancellation. The point need not be rational over the residue field.

## 2. Only boundedly many comparisons spoil that witness

Fix a good source and the target witness just obtained. A competing source on \(E_G\) can have \(N_{s'}=0\) there only when \(j'^2=j^2\), at most four source points. For the denominator, \(B_{s'}(a,b)\) as a polynomial in \(x',y'\) has top homogeneous part \(x'^2y'-x'y'^2\), not a scalar multiple of \(x'^3-y'^3\). Bézout gives at most nine source points where the competing denominator vanishes. Either competing vertical also vanishes on at most nine points (fix \(f(x')\) or \(f(y')\) and then the other cubic). Thus only \(O(1)\) competing rows can spoil the chosen simple multiplicative witness. This remains true for per-row characters of different orders: embed their powers into one primitive character of the field, so the exponent at the witness is the fixed row's nonzero exponent modulo \(p-1\). If only the *competing* Mellin character is nonprincipal, use its own witness; the fixed purely additive row has no competing Mellin divisor to exclude.

When both rows' Mellin characters are principal and \(G\ne D\), additionally delete the bounded number of source rows where the target gap \(r=j\) is ramified. The two target first roots at that gap are distinct. A nontrivial vector \((\xi_s,\eta_s)\) therefore has nonzero numerator \((G-D)(\xi_s j+\eta_s(a-x))\) on at least one of them, and the original additive combination has a **simple** pole there. The other row's phase cannot cancel it unless \(j'=j\), which has at most two source solutions. If \(G=D\), this additive case is not claimed: both additive gauges are identically zero.

## 3. Complete bound and the exact physical limitation

On the smooth normalized target curve delete the finite poles, zeros, and chart cuts. Every deleted set here has uniformly bounded cardinality per row; for example the top homogeneous terms of \(B_s\) in the target coordinates are \(ab^2-ba^2\), so its zeros do not contain the target cubic. Coordinate, gap, vertical and numerator cuts cannot contain it either. Bounded missing affine singular points affect the sum by \(O(1)\).

For nonexceptional row pairs the geometric rank-one trace sheaf of their joint character has nontrivial inertia: a nontrivial tame Kummer exponent at the multiplicative witness, or a simple wild Artin–Schreier pole in the purely additive case. Tame and wild factors cannot cancel in the mixed case. The genus, number of punctures, and Swan conductors are bounded by the fixed rational degrees; the tame exponents can vary without increasing the conductor. Thus \(H_c^2\) and \(H_c^0\) vanish and the Euler characteristic formula bounds \(\dim H_c^1\) by an absolute constant. [Deligne, Weil II, §§3.3.1, 3.3.4](https://pmihes.centre-mersenne.org/item/10.1007/BF02684780.pdf) bounds the complete target correlation by \(O(\sqrt p)\). This is an estimate on a complete normalized curve, not an application of a rational-line Weil sum on an elliptic curve.

There are \(O(p)\) typical comparisons and only \(O(1)\) exceptions per row. Schur on \(KK^*\) gives \(O(p^{3/2}+p)\), hence \(\|K\|\ll p^{3/4}\). The \(O(1)\) removed source rows contribute at most \(O(\sqrt p)\) by Hilbert–Schmidt if restored. Independent source and target deletions and their old atom envelopes \(B_1,B_2\) preserve the bound \(O(p^{3/4}\sqrt{B_1B_2})\).

For the [actual two-port B09 formula](support-original-full-hq-fibres-via-two-true-cubic-projections.md), reversal of the second port gives source both directed scores \(G\), target both scores \(D\), \(H=Z_{2,1}-Z_{2,2}\) and \(Q=-(G/D)\theta_1\theta_2\). At a single fixed nontrivial \((\xi,\rho)\) the full **complete** product \(E_G^2\to E_D^2\), independently compressed on the two record sides and with the actual physical frequencies, is therefore an \(O(p^{3/2})\) tensor operator. This saves against \(p^2\) on a complete fixed-\((G,D)\) thick tensor plane. A true fixed exact nonzero \(t\) is not that plane: under raw injection, the first chord of a fixed \(G\) cell has only \(O(p)\) choices, and its other chord has the predetermined exact complementary score and at most the usual divisor multiplicity \(M^{o(1)}\) (nonzero exact score chart). The trivial norm of the resulting actual block can already be \(pM^{o(1)}\). Thus the tensor bound alone does not save on that compressed block, does not sum different \(G,D\) for free, and does not manufacture an original signed lower. 

[Regression](../experiments/check_support_actual_b09_quotient_fixed_scores.js): 118,316 true geometric source checks, including split and inert primes and three pure/nonpure coefficients, with target midpoints checked even in a quadratic extension of the field containing \(\lambda\). It found 104,636 good simple geometric witnesses (4,756 equal-score checks), never had both denominator evaluations vanish on a good gap, and independently evaluated 101,777 actual complete residue-curve mixed correlations. The maximum observed comparison count of own vertical exceptions was 22 and the maximum normalized complete correlation was 2.518. These are tests, not assertions of optimal constants.
