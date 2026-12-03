# Native B04/B09 free-corner poles, anchored prediction, and complete-character Gram

This uses the signed physical role of [the pointed two-axis core](support-native-pointed-two-axis-theta-core.md#6-a-genuine-signed-b04-theta-on-exactly-these-physical-edges). A constant pair of genuinely used physical roots \(a,x\) are the selected roots of the fixed anchor pair and its row arm on the **known q-native vertical shore**. A selected root \(y\) of the other column arm and the corresponding opposite root \(z\) complete the signed chords \(c=(x,z)\), \(d=(-y,-a)\). The actual labels are
\[
 \zeta_y(z)=
 \frac{(a-y)[P(x)+P(y)-P(a)-P(z)]}{x+y-a-z},
 \qquad \theta_y(z)=\lambda(c,d)/\mu(c,d),
\]
with the original B09 cofactor functions
\[
 Q(u,v)=u^2+uv+v^2+\kappa,\quad
 \lambda=\frac{Q(-y,-a)}{Q(x,z)}-\frac{a-y}{x-z},\quad
 \mu=\frac{Q(-a,z)}{Q(-y,x)}-\frac{a+z}{x+y}.
\]
No extra character or readout on an independent prime is inserted. Statements about complete sums below refer to the actual native field \(\mathbf F_q\), \(q>3\). The noted causal arithmetic cut is separate from the complete-field estimate.

## 1. Exact poles and no univariate degeneracy

Fix \(a,x,y\) with the original signed raw/score injectivity and distinct physical roots. At
\[
 z_y=x+y-a,\quad H=x+y-a-z=0,
\]
the numerator's cubic difference is
\[
 P(x)+P(y)-P(a)-P(z_y)=-3(x-a)(y-a)(x+y)\ne0\bmod q .
\]
Consequently \(\zeta_y\) has a true simple pole at \(z_y\), and a pole of order two at infinity. The unit quantities \(Q(-y,x),a-y,x+y\) are the genuine signed cofactor and raw-difference units. At infinity,
\[
 \theta_y(z)\sim (a-y)Q(-y,x)z^{-3}.
\]
At \(z_y\),
\[
 Q(-y,-a)-Q(x,z_y)=3(a-x)(x+y),\qquad
 Q(-a,z_y)-Q(-y,x)=3(x-a)(y-a).
\]
Thus \(\mu(z_y)\) is finite nonzero, and \(\lambda(z_y)\) is finite nonzero or has a pole if \(Q(x,z_y)=0\). In particular \(\theta_y\) does not have a zero at \(z_y\). Any fixed nontrivial Laurent monomial \(\zeta_y^u\theta_y^v\) is therefore nonconstant: at infinity its order detects \(2u-3v\), and if that vanishes the exponents have the same sign and the genuine finite \(\zeta_y\) pole detects them. Each of \(\zeta_y,\theta_y\) alone has bounded-degree fibres; the bounds are uniform in the physical anchors.

## 2. A global causal modular predictor cut

Freeze the **two whole actual chords** of the known q-native vertical shore, costing \(O(n^4)\) choices. Their nonzero exact score change reads the divisor-many original \(q\)'s. Choose the actual selected root \(y\) on the opposite shore in \(O(n)\) ways. If a bounded or subpower menu predicts \(\zeta_y(z)\), \(\theta_y(z)\), or one of the just-described fixed bounded-degree Laurent monomials modulo that \(q\) after this freeze, it predicts \(z\bmod q\) with bounded multiplicity by §1. The original signed raw \(q\)-mask makes this a bounded menu of **actual** \(z\)'s. The two unused opposite-shore mates have one fixed exact nonzero binary cubic difference (read from the known whole shore and the selected \(y,z\)), and cost \(M^\epsilon\) by the divisor bound. An exact zero difference would force the true mates to coincide on the monotone tail.

This yields \(O_\epsilon(M^\epsilon n^5)\) original records, including the attached original \(p\) by its usual nonzero exact orthogonal increment. The predictor can depend on the already known whole shore, \(q\), and \(y\), but **not on the as-yet unbound original transverse \(p\)** or a separate free anchor: after those tags are allowed the fixed CRT array may already supply \(z\), at a price not covered by this count. Exact characteristic-zero predictor versions also follow, without raw residue injectivity.

## 3. Uniform complete native companion Gram

For fixed \(a,x\) and a set \(Y\) of distinct admissible \(y\)'s, write
\[
 K(y,z)=e_q\!\left(\xi\zeta_y(z)\right)\chi\!\left(\theta_y(z)\right)
\]
on its live chart and zero at the finitely many excluded \(z\)'s in each row. The column variable here runs over the **complete field**. If \(\xi\ne0\), the additive difference of any two distinct rows has a true simple pole at \(z_y\), because \(z_{y'}\ne z_y\). This excludes the Artin-Schreier exception regardless of the accompanying multiplicative quotient.

For the pure nonprincipal multiplicative mode, write
\[
 L_y(z)=(x-z)Q(-y,-a)-(a-y)Q(x,z),\qquad
 M_y(z)=(x+y)Q(-a,z)-(a+z)Q(-y,x).
\]
Then the ratio \(\theta_y/\theta_{y'}\) agrees with \(L_yM_{y'}/(M_yL_{y'})\) up to a unit scalar; the other denominator \((x-z)Q(x,z)\) is common and cancels. The exact symbolic resultant is
\[
 \operatorname{Res}_z(L_y,M_y)
 =3(x-a)(y-a)(a+x)^2(x+y)
 [a^2x+a^2y-a\kappa-ax^2+2axy+\kappa x+2\kappa y+x^2y+2y^3].
\tag{1}
\]
Its leading \(y\)-coefficient is \(6(x-a)(a+x)^2\ne0\), so \(L_y,M_y\) are coprime outside \(O(1)\) row parameters. The discriminant of \(M_y\) has leading \(y^4\)-coefficient \(1\), so \(M_y\) is also squarefree outside \(O(1)\). Exclude additionally \(M_y(x)=0\), at most two \(y\)'s because its \(y^2\) coefficient is \(-(a+x)\). Select a simple root \(z_*\) of each remaining \(M_y\), not \(x\) or \(-a\). For any competing parameter \(y'\), the two conditions \(L_{y'}(z_*)=0,\ M_{y'}(z_*)=0\) are nonzero polynomials in \(y'\) of degree at most two, by the nonzero leading coefficients \(x-z_*\) and \(-a-z_*\). Thus at most four rows \(y'\) can interfere with this pole. All other row quotients have a simple pole and hence are not perfect powers of any nontrivial character order. The excluded bounded menu of \(y\)'s costs \(M^\epsilon n^5\) globally on the actual marked inventory: freeze the original whole shore and \(q\), fix \(y\) from that menu by injectivity, choose actual \(z\), and finish the remaining exact binary difference.

Apply the standard complete mixed/Weil bound, e.g. [Mérai–Shparlinski–Winterhof, Lemma 3.1](https://www.ricam.oeaw.ac.at/files/reports/22/rep22-33.pdf#page=9), after excluding the constant-size union of singular points in a pair of rows. Off-diagonal complete \(z\) inner products are \(O_P(\sqrt q)\), except for a bounded number per row in the purely multiplicative case, where use \(O(q)\). The degeneracy difference proof is symmetric; alternatively use the resulting row-sum bound of the Hermitian Gram. In particular for every nonprincipal \((\xi,\chi)\) and good \(Y\),
\[
 \boxed{\|K:\ell^2(\mathbf F_q)\to\ell^2(Y)\|\ll_P
              (q+|Y|\sqrt q)^{1/2}.}
\tag{2}
\]
The [regression](../experiments/true_pointed_voltage_native_poles.py) checks (1), the exact pole identities and the first two high-degree coefficients.

## 4. Precise scope of the cancellation

Equation (2) applies to **separable row/column weights**, or any given bounded sum of products with the corresponding norm bound. The original physical allowed set of \((y,z)\) is not a priori a product: on a fixed original \((p,q)\) row pair, each selected \(y\) determines a q-column and its possible \(z\) through the actual singleton array. Extending an individual physical matching to the complete field and applying (2) can lose the entire wanted scale. Even without \(p\) the exact mate difference gives an integral rank-one representation but naïve Cauchy gives only the usual \(M^\epsilon n^2\) per anchored shore. The cut in §2 uses actual physical companions and does retain the original markings. No independent q phase or complete-column replacement is claimed for the general pointed theta or fixed relative-word fan.

## 5. A paired-label forecast may depend on the extra original prime

The map
\[
 (y,z)\longmapsto(\zeta_y(z),\theta_y(z))
\]
over the live two-coordinate chart is dominant and generically finite for each fixed actual \(a,x,q\). On the true divisor \(z=x+y-a\), \(\zeta\) has a pole and \(\theta\) has generic finite nonzero residue
\[
 -\,\frac{(x+y)Q(-y,x)}{(y-a)Q(x,x+y-a)}.
\]
The residue has a pole in its own rational variable at \(y=a\): \(x+a\) and \(Q(-a,x)\) are units by the actual signed mask; if \(Q(x,x)=0\), it only increases pole order. Thus the residue is nonconstant. Distinct powers of \(\zeta\) in any polynomial relation in the two functions would have different valuations at this divisor, because any nonzero polynomial in the residue of \(\theta\) is nonzero there. This proves independence.

The image of the positive-fibre-dimension locus has dimension zero, since the domain has dimension two and the map is generically finite. Its cardinality is \(O_P(1)\) by fixed-degree elimination, so there are only boundedly many *exceptional paired output labels*, depending on \(a,x,q\) alone. On any other output label the two cleared polynomial equations have \(O_P(1)\) live solutions by Bézout. For the exceptional output labels, use their bounded menu of first voltage coordinates after choosing the remaining actual \(y\), as in §2. That argument costs \(M^\epsilon n^5\) globally and does **not** need to enumerate the transverse \(p\) for this exceptional subfamily.

Consequently, on the nonexceptional part it is enough to supply a subpower menu of simultaneous **elementary** \((\zeta,\theta)\) labels after freezing only the two whole q-native chords. Unlike a single-label forecast, this paired forecast may freely depend on the original transverse \(p\): enumerate \(O(n)\) choices of root-scale \(p\), recover boundedly many *both* \(y,z\) by the original \(q\)-mask, and finish the remaining two actual mates by the binary exact difference. The combined weighted positive removal remains \(M^\epsilon n^5\). Dependence on further free roots/independently selected outer words is not paid; the currently supplied fixed **relative word** label is not this paired elementary forecast.
