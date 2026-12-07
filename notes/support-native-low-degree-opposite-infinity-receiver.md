# Low-degree native fibres: the opposite horizontal infinity receiver

This is a self-block geometric continuation of the [actual alternate surface-pole calculation](https://github.com/Su-long-ai/math/blob/a9e4e6c1ebff11a54f0bfbe931cd69b8b98ac901/notes/support-native-alternate-surface-pole-criterion.md). It treats the low raw degree left by the high-degree infinity argument, and gives a compound treatment of nonpure genus three and of higher genus. **It is a signed upper, not an excess-specific signed lower or the main theorem.**

Work with a genuine old \(C\ne0\), old common score \(a\bmod p\) at the old \(p\mid t\), and two smooth old chord cubics
\[
 E_a:\ f(u)-f(v)=a,\qquad E_b:\ f(U)-f(V)=b=a-C,\qquad f(z)=z^3+\kappa z.
\]
Use the same geometrically integral native curve \(X\subset E_a\times E_b\) on the source and target, with both chord projections dominant. The argument is over the algebraic closure, in characteristic zero or sufficiently large characteristic relative to the raw degree. We identify exceptions requiring characteristic-zero arithmetic separately below. The opposite horizontal orientation means replacing the *actual* lower pair \((U,V)\) by \((-V,-U)\), and doing the same on the source. Oddness of \(f\) makes this preserve the old lower score and gap, hence the old \(G,R\) and \(p\mid t\). It does not say that the two alternate phases are equal.

## 1. Algebraic prerequisites and the exact exceptional comparison

Let \(e\) be raw projective degree and \(d_1,d_2\) the degrees of the two chord maps on the normalization. Each original chord cubic has three transverse places at infinity, with its two coordinate pole orders both one. At a place of \(X\), both coordinates of a given old chord have the same pole order \(m_i\), counting zero when finite. Thus the sums of the pole orders are \(3d_i\), and the sum of \(\max(m_1,m_2)\) is \(e\).

Unequal \(m_1,m_2\) anywhere gives the genuine order-two-type pole of the cited calculation. Otherwise all infinity places are balanced, \(d_1=d_2=d\) and \(e=3d\). At a balanced place put
\[
 v/u\to\omega,\quad U/u\to\rho,\quad V/U\to\eta,
 \qquad \omega^3=\eta^3=1,\quad \rho\ne0.
\]
At least one of the two orientations has \(\rho^3\ne1\), since the opposite orientation changes \(\rho\) to \(-\eta\rho\). In an orientation with \(\rho^3\ne1\), the leading linear functional in the relative phase, up to a nonzero scalar, has coefficients
\[
 \lambda(\omega,\eta,\rho)
 =\left(\frac{\rho}{(\rho-1)^2},\
         \frac{\eta\rho}{(\eta\rho-\omega)^2},\
        -\frac{1}{(\rho-1)^2},\
        -\frac{\omega}{(\eta\rho-\omega)^2}\right).
\tag{1}
\]
This applies to differences of the actual source coordinates. For example the first rational factor
\((x-u)/(U-u+x-X_0)\) changes between two sources by
\(u^{-1}(\rho\Delta x-\Delta X_0)/(\rho-1)^2+o(u^{-1})\).
Its accompanying true score difference has order \(3m_1\), giving the order \(2m_1\) pole. All four entries in (1) are nonzero. The functional is usable unless constant on the source curve. If constant on the same \(X\), it gives an affine hyperplane containing \(X\). An affine hyperplane section of the irreducible raw product has degree at most \(9\), so this step alone handles \(e>9\).

When \(e=6\) or \(9\), this hyperplane is unique if it exists: two distinct hyperplanes would put \(X\) in a plane, and a nonzero old cubic restriction on the plane cannot contain a curve of degree \(>3\). Both restrictions cannot vanish on that plane, because their irreducible common surface is the product of degree nine, not a plane. Write its normal in the original coordinates as \((A,B,D,E)\); all four coefficients are nonzero. If the unflipped pole is available and (1) is proportional to this normal, the ratio of its first and third entries gives
\[
 \rho=-A/D,\qquad \omega/\eta=AE/(BD).
\tag{2}
\]
The second identity uses the hyperplane's leading equation \(A+B\omega+\rho(D+E\eta)=0\). For the opposite orientation the normal becomes \((A,B,-E,-D)\) and the slopes become \((\omega,\eta^{-1},-\eta\rho)\). Thus proportionality in that orientation requires
\[
 \omega\eta=AD/(BE).
\tag{3}
\]
We only use (2)–(3) as necessary conditions.

## 2. Degree nine: the complete section supplies an uncancelled pole

If \(d=3,e=9\), the affine hyperplane section above has \(X\) as its entire curve (also projectively, by degree and purity of the proper intersection). The nine pairs of chord infinity directions \((\omega,\eta)\) have leading plane equation \(A+B\omega+\rho(D+E\eta)=0\). If \(A+B\omega=0\) or \(D+E\eta=0\) for some slope, the section meets the corresponding coordinate-chord infinity vertex. This is an unequal-order place on \(X\), already usable. Otherwise each pair gives a balanced place with finite nonzero \(\rho\). The two conditions (2)–(3) cover at most six of the nine pairs, and at least one orientation is available at each. At an uncovered place the leading functional is not proportional to the unique hyperplane, so it is nonconstant on \(X\).

## 3. Degree six: the two remaining slope pairs separate the normal

Suppose \(d=2,e=6\). The affine hyperplane can be written as equality (up to an additive constant) of nonconstant linear functions on the two old elliptics. Their projective map degrees \(\delta_1,\delta_2\) are 2 or 3. Indeed each of three infinity points is a simple possible pole; a nonzero linear expression with both coefficients nonzero can cancel at at most one of them. On a smooth projective elliptic the resulting map to \(\mathbf P^1\) is finite. The section is an open of its fibre product with the other map, and there are no vertical or horizontal component curves. On the projective product the degrees of projection, counted with generic multiplicity, are \((\delta_2,\delta_1)\). The generic fibre product is reduced, since the map extensions are separable.

The component \(X\) already uses \((2,2)\). Mixed degrees 2 and 3 leave a projection degree zero on one side and positive on the other, impossible. If both are three, the remaining component is unique and has degrees \((1,1)\); its normalization supplies an isomorphism of the two old elliptics. This case is impossible for geometrically nonisogenous old elliptics. Over the arithmetic Stein field, the same conclusion holds when \(X\) is geometrically integral and defined there and the old elliptics are only known to be nonisogenous **over that field**: uniqueness descends the hyperplane and the unused \((1,1)\) component, hence descends the isomorphism. This latter argument is a characteristic-zero exclusion and only transfers to good specializations of the carrier.

It remains \(\delta_1=\delta_2=2\). Now \(X\) is the full fibre product. The deleted infinity slopes are \(\omega_0=-A/B,\ \eta_0=-D/E\), cube roots of unity. The other two slopes of each factor have simple poles of their respective linear function. Each of the resulting four pairs is a genuine balanced infinity branch of the normalization: both maps are unramified at these simple poles over the common infinity point. At the two different *diagonal* pairs
\[
 \omega/\omega_0=\eta/\eta_0\in\{\zeta,\zeta^2\},\qquad \zeta^3=1,\ \zeta\ne1,
\]
the ratio \(\rho=-(B/E)(\omega_0/\eta_0)\) is the same. These pairs cannot have (3), because their products differ from \(\omega_0\eta_0=AD/(BE)\). If the opposite orientation is available, it therefore already gives a nonconstant leading form. If neither opposite orientation is available, both original forms are available. Their ratios of second to first coefficients in (1) are
\[
  \frac{(\rho-1)^2}{\eta(\rho-\omega_0/\eta_0)^2},
\]
different at the two distinct \(\eta\)'s. Thus they cannot both equal the fixed ratio \(B/A\). One of the actual branches works in all cases.

Finally \(d=1\) itself identifies the two old elliptics (over the field of the actual curve), so it is absent under the same nonisogeny hypothesis.

## 4. Nonpure genus three, higher genus, and weighted scope

For fixed nonpure \(\kappa\ne0\) the two old elliptics on a dominant characteristic-zero native fibration are geometrically nonisogenous: the finite \(j\)-pole sets of the two old score families are unequal shifts. On the same old original stock, the [odd/even low-genus theorem](https://github.com/Su-long-ai/math/blob/3ffce33a8d2612684077f4b013a9280f3bfbc46c/notes/original-all-native-genus-two-surfaces-odd-glue.md), [common-polar genus-three deletion](https://github.com/Su-long-ai/math/blob/831a94a94298c9db3fc027b6325dd76aa909770f/notes/support-nonpure-genus-three-common-polarization.md), and [isogenous-complement deletion](https://github.com/Su-long-ai/math/blob/f39e9b283f9ee322e137107f71067c05319b7ea2/notes/support-nonpure-genus-three-isogenous-complement.md) retain their original opposite weights. The remaining genus-three case, including the two coprime levels on a genuinely third nonisogenous elliptic, requires no further torsion arithmetic to run this particular **signed upper**. Unequal poles, degree \(>9\), and §§2–3 cover all remaining degrees with two dominant projections. The identical local geometry also covers higher genus with those projections. This does not bound its rational points or pay its *positive* mass. For pure cubes one cannot invoke geometric nonisogeny of the old twists over an algebraically closed field; the arithmetic Stein-field argument and the existing dependent-cubeclass deletion must be applied before spreading to finite fields.

At a usable branch the relative phase is not Artin–Schreier at any admissible \(p>2\max m_i\), since its pole order is \(2m_i\). For a fixed nontrivial additive mode, the exception of equal leading score cuts a hyperplane section of the same source curve of bounded size per source. The Weil bound on the normalized target curve then gives off-exception Gram entries \(O_D(\sqrt p)\), and the exceptional entries are \(O_D(p)\). With \(O_D(p)\) source states the complete self-block operator norm is \(O_D(p^{3/4})\). Nontrivial rank-one tame Mellin factors of bounded ramification type do not change this estimate. At the chosen branch both alternate gaps are nonconstant, so each original alternate denominator failure cuts only \(O_D(1)\) target points per source. This does not permit arbitrary edge-dependent additive modes or arbitrary pairwise post-masks.

This conclusion is over geometric target curves and thus does not require a rational pole. To attach it to a characteristic-zero carrier, retain its good reductions and ordinary native score slices where the asserted normalized geometry spreads out. New exceptional mod-\(p\) fibres, intersections of nonrational components, and the union over prime and carrier names must still be charged in the exact chosen sampler. The same raw \(p\mid t\) and score–ratio labels survive the permitted opposite orientation; the signed lower has to use the resulting **literal phase**, not the old forward phase unconditionally. If several physical carriers or geometric Stein components appear in one old box, the statement controls the genuine **self** blocks only. Any positive co-binning loss must be accounted for before using this upper; no unrestricted mixed-carrier upper follows.

### Direct nonpure finite-field gate (no preservation of nonisogeny needed)

The local proof of §§2–3 does not require the distinct old elliptics to be nonisogenous over the algebraic closure: in each place it uses that the old elliptic curves are **not isomorphic** (projection degree one on the two sides would give the very same function field). The geometric nonpure condition can therefore be checked directly at the actual old finite field. At a smooth old native slice,
\[
 j_\kappa(a)=-4096\kappa^6/[a^2(16\kappa^3+27a^2)] .
\]
For \(p\nmid 6\kappa C\), the equality \(j_\kappa(a)=j_\kappa(a-C)\) gives
\[
 B_{\kappa,C}(a) =
 a^2(16\kappa^3+27a^2)-(a-C)^2(16\kappa^3+27(a-C)^2)=0\pmod p ,
\]
a cubic in \(a\) with leading coefficient \(108C\). This is an explicit menu of at most three native residues. It can also be charged in the old prime *selection*: for a true old exact score and exact \(C\), an integer zero of \(B_{\kappa,C}\) uses at most three exact \(a\)'s per \(C\) (ordinary nonzero old chord divisor lifts); any other polynomial-height value excludes only \(O(\log M/\log P)\) primes in a bank \(p\asymp P\). This is not a claim that a fixed, adversarially selected prime already has low weight on those residues without a native cap. Once this gate and old smoothness hold, §§2–3 apply separately to every geometric reduced native component of bounded degree with both dominant projections, without preserving nonisogeny in the specialization. Degree \(<p\) ensures separability for all the nonconstant maps used here. For pure cubes the \(j\)-gate is unavailable; the arithmetic Stein and spreading conditions in §4 remain.

The supplement [native_low_degree_opposite_infinity.mjs](https://github.com/Su-long-ai/math/blob/5eba501a1695042b331a5a1ffb6dcef3dc747d31/experiments/native_low_degree_opposite_infinity.mjs) enumerates \(66{,}150\) degree-nine normals and \(918\) degree-six normals at \(p=7,13,19,31,37\); all required availability and incompatibility tests pass, including \(1{,}518\) proportionality checks against (2)–(3). It tests the finite leading-form algebra, not point counts or a signed lower.
