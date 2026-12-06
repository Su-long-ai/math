# Preselected old CM palette: one small root of a genuine degree-nine polynomial

**Pure cubes only, on an actual matching selected from the original positive scalar excess. The unrestricted eighth moment is OPEN.** A high-order sign palette can be imposed at the *old* places before the genuine \(D\mid t\) projection. This is not a typical-prime argument conditional on a divisor of \(t\). At every live old place it separates all 24 nonaligned cube-root assignments from the three simultaneous CM rotations of the actual formal branch. Their inverse-\(x\) cubes give a single rational degree-nine polynomial, a uniquely isolated old root and an exact rational Newton quotient. Neither the polynomial nor the quotient has a supplied small menu.

## 1. Direct old positive supplier with a physical pair palette

Use the bank \(p\in[X,2X)\), \(X=\exp\sqrt{\log n}\), of primes
\[
 p\equiv11\bmod12,\qquad \ell_p=P^+(p+1)>p^\beta,\qquad
 2/3<\beta<0.679
\]
with a fixed strict slack in the exponent. It has \(\gg X/\log X\) primes: the [dyadic inert large-factor proof](https://github.com/Su-long-ai/math/blob/91641e767a7f6d7840d2f0d6f4686817c1753e4c/notes/support-three-bank-inert-large-prime-component.md) works verbatim with modulus \(12q\) instead of \(3q\) for shifted prime factor \(q>3\). Indeed the combined condition is the single fixed unit residue \(-1\bmod12q\). The reference logarithmic mass is \(X/4+o(X)\); on the Bombieri–Vinogradov range, the ordinary Brun–Titchmarsh bridge, and the averaged dyadic Brun–Titchmarsh range the local main factor is \(1/\varphi(12q)=1/(4(q-1))\). The full dyad and ordinary (not necessarily prime) moduli in the [primary mean upper, Li eq. (4)](https://arxiv.org/pdf/2508.18285v3) are unchanged. Finite factors and higher powers are \(o(X)\) even without the fixed restriction; the exceptional-moduli upper \(o(X)\) remains valid on the subfamily \(12q\) by the same trivial progression bound and dyadic sum. Thus the strict integral gap is exactly the same after normalization by \(X/4\).

For a fixed actual ordered raw pair \(P=(x,y)\), score \(a=x^3+y^3>0\), write \(\mathsf P=[x:y:\sqrt[3]{a}]\in E_1\). Discard torsion pairs before measuring any \(D,t\). On the fixed \(E_1\) there are only finitely many torsion points of degree at most three (Northcott at canonical height zero), and each fixes one ratio \(x:y\); there are only \(O(n)\) actual such pairs. The \(x=y\) pairs also number just \(n\). With \(T=\int|\sum_{x\in A}e(x^3\alpha)|^8\ge n^{5+\delta}\), removing both sets from its physical *binary sum* polynomial loses at most \(O(n)\) in the fourth norm, negligible compared with \(T^{1/4}\).

At prime \(p\) the canonical reduction \(\overline{\mathsf P}\) exists for every unit score because the cube map in \(\mathbf F_p\) is bijective. Let \(c_p=(p+1)/\ell_p\) and \(\pi_p\mathsf P=[c_p]\overline{\mathsf P}\) on the fixed \(E_1(\mathbf F_p)\), of order \(p+1\). For each fixed nontorsion physical pair, the bad primes \(p\) where \(\pi_p\mathsf P=O\) occupy \(o(1/\sqrt{\log n})\) of the bank, by the same uniform height sum over multiples \(j\ll X^{1-\vartheta}\) as in the inert proof, with \(2/3<\beta<\vartheta<0.679\). Nonunit score, raw aliases within a pair, and the [actual whole-\(A\) root eligibility on all large subproducts](https://github.com/Su-long-ai/math/blob/68279cb55665e60879502162d3ed3d88c5bb05e7/notes/support-growing-small-prime-native-product.md) cost \(o(1)\) of the unordered \(D\)'s independently for each fixed pair. Here \(D\) has \(k=\lfloor(1+\gamma)\sqrt{\log n}\rfloor\) distinct factors, \(0<\gamma<\delta\) fixed; the fraction statement for the high-order failure uses the union bound over \(k\) positions, before conditioning on any level.

At each factor select independently one sign from every unordered \(\{B,-B\}\) for \(B\in E_1(\mathbf F_p)[\ell_p]\setminus\{O\}\). Keep a pair only when \(\pi_p\mathsf P\) belongs to this palette at all its factors. On eligible \(D\)'s it costs exactly \(2^{-k}=n^{-o(1)}\) for a fixed pair, independently from actual head/tail affine screens in the raw and score fields, which retain the usual disjoint dictionaries. This **is a pair mask**, not a root mask. To apply it, use from the start
\[
 C_D(\alpha)=\sum_{P=(x,y)} w_{D,P}\,e(a(P)\alpha),\qquad 0\le w_{D,P}\le1 ,
\]
with its genuine physical orientations and masks, not a pair mask inserted after a mixed-character discovery. As the marginal over \(D\) and all screens is uniformly \(\ge n^{-o(1)}\) for each retained actual pair, deterministic pair weights in \([0,1]\) give the exact same common marginal for all of them. Jensen on the fourth power then gives \(\sum_D\mathbb E\|C_D\|_4^4\ge \#\{D\}\,Tn^{-o(1)}\). The actual nonnegative function \(|C_D|^2\) has Fourier coefficients \(B_{D,t}\) counting weighted signed differences \(a(P)-a(Q)=t\). Its positive translate projection gives
\[
 \sum_{t:D\mid t} B_{D,t}^2\ge \|C_D\|_4^4/D .
\]
The \(t=0\) term over all \(D\)'s costs \(n^{5+\gamma+o(1)}\) by the actual nonzero binary cubic sum bound. The stock of \(D\)'s has \(\#\{D\}/D_{\max}=n^{-o(1)}\), so we can fix one actual screen per \(D\) and still retain \(Tn^{-o(1)}\) **nonzero** projected mass.

At this same \((D,t)\) sort by the physical score \(a(P)\equiv a(Q)\equiv s\bmod D\). Cauchy costs at most \(D\), giving
\[
 \sum_{D,s}D\,E_{4,\mathrm{priv}}(\mathcal M_{D,s})\ \ge Tn^{-o(1)} .
\]
Here \(\mathcal M_{D,s}\) are the actual remaining pairs in the disjoint isolated dictionaries and one residue \(s\). They can be taken unweighted for this inequality (the weighted selected contribution is bounded by the literal count); scores stay units. They are still partial matchings, since a true head and the common \(s\) determine the score residue of its tail, with unique physical lift modulo \(D\). The usual exact repeat cost is \(L\sum_{D,s}D m_{D,s}^2\): any repeated physical root repeats its matching edge, and equality of exact scores has only divisor-subpower factors. The bound \(\sum_{D,s}m_{D,s}^2\le Ln^4\) is still the [true old matching second moment](https://github.com/Su-long-ai/math/blob/64c4642e5ed0d193cc16105c533583b1e0b3253f/notes/support-native-matching-pair-quotient-energy.md), using a nonzero exact score difference for the \(D\)-attachment and the original \(D\) inventory for equality. Hence the repeat cost is power-small. This recovers the same superquadratic matching ratio with exterior \(D\), now with every old \(\pi_p\mathsf P\) nonzero and every two such projected pair points nonopposite. No preselected *existing* rare exact-\(D,t\) stock is claimed to be intersectable at bank density.

The [true three-bank extraction](https://github.com/Su-long-ai/math/blob/39b52883da820b3a3b77b9dc30109548e5a6805f/notes/original-three-bank-elliptic-matching-contact.md) applies to these same restricted physical partial matchings: all hypotheses are the actual old isolation, unit common color, true matching ratio and pure scores, and its separately named \(U,V\), old live \(R_0\), exact extra depth \(h\), four independent endpoint cubeclasses and exterior \(D\) ledger are unchanged. Here and below \(V\) still marks the **full** fresh point, never just its projected prime-order component.

## 2. Every nonaligned local assignment has unit inverse-\(x\)

Fix an exact transition \(P,Q\) in this matching at an actual live old \(p\mid R_0\). In the canonical inert branch let \(\mathsf P,\mathsf Q,\mathsf R\) be the three normalized Fermat points, \(\mathsf R\) the literal rational Vieta third point normalized by its own score. Their actual reductions satisfy \(\overline{\mathsf R}=-\overline{\mathsf P}-\overline{\mathsf Q}\) by original collinearity in the same unit score cubic. They are all finite affine points; original liveness makes the rational Vieta denominator a unit and all three scores reduce to \(s\). A finite point cannot be the flex origin. Write \(B_1=\pi_p\mathsf P,\ B_2=\pi_p\mathsf Q\); these are nonzero and \(B_1+B_2\ne O\) by the preselected old sign palette. Thus the third also has nonzero \(\ell_p\)-component.

Use the order-three CM automorphism \(\omega\) and the actual reductions over \(\mathbf F_{p^2}\). The rational \(\ell_p\)-line \(\Gamma=E_1(\mathbf F_p)[\ell_p]\) and \(\omega\Gamma\) are independent in \(E_1[\ell_p]\). Indeed if \(\omega B\) for \(0\ne B\in\Gamma\) were rational over \(\mathbf F_p\), the inert Frobenius conjugation would imply \((\omega-\omega^2)B=0\). That endomorphism has degree 3, disjoint from \(\ell_p>3\). Since the rational line has order \(\ell_p\) (the factor occurs once in \(p+1\)), this is the full two-dimensional independence statement needed.

The point in the \((i,j,k)\)-th hypothetical cube-root assignment is
\[
 Z_{ijk}=\omega^i\mathsf P+\omega^j\mathsf Q+\omega^k\mathsf R,\qquad 0\le i,j,k<3 .
\]
All 27 assignments are considered **whether or not each is a global Galois conjugate** of the real point. On applying \([c_p]\) to its reduction the result is
\[
             (\omega^i-\omega^k)B_1+(\omega^j-\omega^k)B_2 .
\]
If two exponents equal, outside the completely diagonal case this is a nonzero coefficient multiplying one of \(B_1,B_2,B_1+B_2\). The coefficient has degree 3 and is invertible on the \(\ell_p\)-torsion. If all are different, after factoring a CM rotation the two coefficients are \(\omega-1,\omega^2-1\), independent on \(\Gamma+\omega\Gamma\): their determinant in the \(1,\omega\) basis is \(3\). Thus each of the 24 nonaligned assignments has nonzero projected reduction. In particular it does not reduce to \(O\) **or** to either point \(x_W=0\) (those are killed by 3, which divides \(c_p\)). Its \(x_W\) in the good integral Weierstrass model \(y_W^2=x_W^3-432\) is a unit. This tests hypothetical branches, not only the real branch or a fixed pair of conjugates.

The three aligned assignments are CM rotations of the actual \(Z_{000}\). At a true live old \(p\) its formal parameter has exact valuation \(2\nu_p\), \(\nu_p=v_p(t)\), by the [literal Vieta depth computation](https://github.com/Su-long-ai/math/blob/871bf1b52cffcb3ffab953821a1c87b5ebb1186d/notes/support-native-vieta-shape-and-cm-jet.md). The regular coordinate \(\alpha=1/x_W=w^2+O(w^8)\) has valuation \(4\nu_p\); rotations preserve it. This calculation is integral at the compatible canonical \(\mathbf Q_p\) cube roots and their other choices in the unramified quadratic extension.

## 3. A degree-nine quotient, its Newton coordinate and the fused price

Every global \(Z_{ijk}\) is nontorsion. The two independent original score classes provide two different nonzero CM character components, and the Vieta point can cancel at most one of them. This argument holds after any nonzero CM rotations of the summands, since rotations preserve their character subspaces. Thus neither \(x_W=0\) nor \(Z_{ijk}=O\) occurs globally. Form the monic polynomial of degree 9 with roots
\[
                \xi_{ij}=x_W(Z_{ij0})^{-3},\qquad 0\le i,j<3 ,
\]
counting assignments with multiplicity, and take its primitive integral scaling \(G_P(T)\), where the subscript denotes the **whole transition** \(P,Q\). It is rational: the full set of 27 assignments is Galois-stable, and simultaneous addition of an exponent rotates \(Z\) by \(\omega\) without changing this cubed coordinate. The displayed nine values are exactly this orbit multiset. All fields and degrees are bounded, and the heights are \(O(\log M)\) by the fixed group formulas. This is not a minimal polynomial assertion.

At every true old live \(p\), the nine values consist of just one of valuation \(12\nu_p\) and eight units, including multiplicities. The primitive leading coefficient is a unit (the rational monic form is integral locally). Therefore the constant term \(A_0=G_P(0)\) has exact valuation \(12\nu_p\), and \(A_1=G_P'(0)\) is a unit, since modulo \(p\) the zero small root is simple. In particular the single exact rational Newton quotient
\[
             K_P=-A_0/A_1
\]
is defined and has \(v_p(K_P)=12\nu_p\), and
\[
              K_P\equiv x_W(Z_{000})^{-3}\pmod {p^{24\nu_p}}.
\]
This follows by one Taylor step at zero with the small root integral, including all error terms from degree \(\ge2\). Equivalently \(K_P=1/\sum_{i,j}x_W(Z_{ij0})^3\). On two genuine co-binned transitions the old \(w\)-values agree to \(2\nu_p+h\), so the \(\xi\)-values agree to \(12\nu_p+h\) (factor the difference of inverse-\(x\) cubes). The exact rational quotients agree to \(12\nu_p+\min(h,12\nu_p)\). This last assertion represents old contact at a single rational unary label; it need not hold at a fresh prime.

For a same-\(t\) comparison of two transitions with four independent original endpoint score classes, the two degree-nine polynomials have **no** common root. Any such root equality for any two hypothetical assignments would imply \(Z_{ijk}=\pm\omega^b Z'_{i'j'k'}\): equality of inverse-\(x\) cubes gives \(x\) up to a cube root of unity, and after rotation a Weierstrass \(x\)-fibre has just the two signs. In the common Kummer compositum, the four independent nontorsion original components occupy four distinct character spaces and there are only two competing Vieta components. At least two original components survive any such signed sum. This argument does not assume independence of either Vieta class from the original ones.

The nonzero, polynomial-height integer \(\operatorname{Res}(G_P,G_{P'})\) therefore has the actual divisibility
\[
 \boxed{\displaystyle V\prod_{p\mid R_0}p^{12v_p(t)+h}\mid \operatorname{Res}(G_P,G_{P'}).}
\]
The old divisibility follows from the compatible unique small roots and the integral resultant identity. At a fresh \(q\mid V\) the actual common full point has order \(>3\), so its \(x_W^{-3}\) is integral and both canonical values agree; the same Bézout proof works even if other fresh roots need not be integral. The parent theorem's original count and separate genuine divisor \(U\mid t\) stay intact. The degree-27 uncompressed inverse-\(x\) polynomial is \(G_P(T^3)\) with the same primitive scaling. Its resultant is the **cube** of this degree-nine resultant. The corresponding exponents \(36v_p(t)+3h\) and \(V^3\) are therefore not an extra independent divisibility gain.

Given the actual \(t\) and one whole polynomial \(G_P\), its at most nine roots, and three cube roots for each of them, give a bounded list of possible actual fields of definition of the real \(Z\) by the odd-degree Weierstrass \(y\)-recovery over \(\mathbb Q(\omega)\). The [original exact small-field receiver](https://github.com/Su-long-ai/math/blob/2db30b3b3e983a5a8527acfef011a982e5afffc8/notes/support-cm-field-of-definition-receiver.md), with its stated finite endpoint trimming, bounds actual transitions per supplied \(G_P,t\) by \(L\). This does not bound the number of realized polynomials or imply a comparable bound from \(K_P\) alone. The old base precision increase over the unsaturated inverse-\(x\) comparison is accompanied by changes to the coordinate and root-field heights. The conclusion is the genuine one-root/other-units separation, rational Newton quotient, and fused integer relation, not a scalar upper bound.

[Regression](https://github.com/Su-long-ai/math/blob/6f67350b67cc84f1fa545a2e53a9df3ab2010786/experiments/check_support_old_cm_orbit_palette.js): actual pairs \((462,1223),(429,1015)\) and \((20,1187),(338,940)\), \(t=803255731=71\cdot1471\cdot7691\), old \(p=7691,s=107,\ell_p=641>p^{.674}\), and the four projected pair points fit an actual common sign palette. Both transitions have exactly 3 aligned plus 24 unit branches; their degree-nine reductions descend and have a unique simple small root. Old formal difference valuation is 3, and the genuine inverse-\(x\)-cube difference and Newton-quotient difference both have valuation 13; none of the eight unit roots happens to overlap for this fixture. At the separately measured fresh prime 23 the full points agree as \((3,3)\), order 24; the fresh large-prime-order upgrade is a separate asymptotic statement, not asserted for this small fixture. The eight roots and their four score classes are genuinely distinct and independent, respectively.
