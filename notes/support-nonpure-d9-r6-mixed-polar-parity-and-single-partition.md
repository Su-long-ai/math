# D9 mixed rational polar poles: only the (4,1,1) outer partition remains

At a **rational** pole of \(l^2/k^3\) where the normalized index-one raw coefficients really require a largest weighted polar dilation, the possible residue multiplicity partition of \(r\) reduces to \((4,1,1)\), with \(Z\)-multiplicities \((2,3,3)\) at the same roots. Here \(k,l\ne0\); neither this last escape nor the other shape-curve gates are asserted to close. In particular this does not prove the unrestricted eighth moment. Notation and the valuation assumption are those of the [mixed stationary gate](https://github.com/Su-long-ai/math/blob/ea01b32d1ad31b64c3f7777a59438ff8875ffc7b/notes/support-nonpure-d9-r6-mixed-polar-stationary-gate.md).

## 1. A mixed-to-pure leading equation at each tested radius

Let \(e=3v(m)/2>0,\ \beta=v(l)/3>0,\ v(k)>2\beta\) in that raw equation. At a residue disc let the local leading multiplicities of \(r,Z,W\) be \(a,b,c\), respectively; their relation is \(2c=3b-a\). Centre at the mean of the local zeroes of \(Z\). At a radius of valuation \(\lambda>0\) no deeper than the first \(Z\)-zero split or the first score visibility \(\beta/b\), the normalized \(Z\) is integral with degree \(b\) in its reduction. Every root of \(Z-\zeta\) in this disc, for an actual score root \(f_k(\zeta)=l\), lies inside that radius: the three scores have valuation \(\beta\), distinct leading coefficients then, and one applies the monic local Weierstrass factors. The same holds for all actual \(r=0\) roots there, because \(r\) divides \(f_k(Z)-l\). Thus \(R=r/\tau^a\) (after \(t=t_0+\tau T\), \(v(\tau)=\lambda\)) has degree-\(a\) reduction. The full sextic at \(r=0\) is still \( (f_k(X)-l)^2\); the three actual score labels have exactly two total \(r\)-roots each, counted with multiplicity.

Set \(Z_1=Z/\tau^b,W_1=W/\tau^c\) and
\[
            l_1=l/\tau^{3b},\qquad k_1=k/\tau^{2b},\qquad
            m_1=m\tau^{a-b}.
\]
This preserves the exact equation
\[
         4(l_1-Z_1^3-k_1 Z_1)=3R W_1^2+m_1^3 R^3+4m_1 k_1R .
\tag{1}
\]
The third event is \(e+(a-c)\lambda=0\), equivalently \(v(m_1)=0\); ignore it if unreachable. Up to and including the first of these three events \(v(m_1)\ge0\) and \(v(k_1)>2v(l_1)/3\ge0\). Thus in (1) both terms containing \(k_1\) are strictly smaller. The Gauss valuation of \(W_1\) is nonnegative by (1) and the unit Gauss norm of \(R\). Its reduction has degree \(c\): \(Z_1^3\) has highest degree \(3b\), and if \(v(m_1)=0\) then \(b>a\) (a genuine resonance at positive scale), so the \(R^3\) term has lower degree. The norm of \(W_1\) is therefore a unit. The pure leading equation, exactly including the resonance, is
\[
  4(\bar l_1-\bar Z_1^3)
      =3\bar R(\bar W_1+\epsilon_1\bar R)(\bar W_1-\epsilon_1\bar R),
 \qquad \epsilon_1^2=-\bar m_1^3/3 .
\tag{2}
\]
If \(v(m_1)>0\), the two leading factors on the right coincide. At an invisible split with \(v(m_1)>0\), recurse on each child using the **exact** (1), preserving \(v(k_1)>2v(l_1)/3\). No exact factorization into \(W_1\pm\epsilon R\) at nonzero \(k_1\) is assumed. For an exterior child, the nonstationary outside gate applies directly to (1).

For example, \((a,b)=(1,1)\) is ruled out by score visibility (the only possible first event has three simple roots but only one \(R\)-root). In \((2,2)\) visibility has at least four odd roots but only two \(R\)-roots, and an earlier split into \(1+1\) forces a \((1,1)\) child. At any visible split before resonance the three-fibre odd-root bound is \(b+2\le a\); at \(b=3\) the all-simple fibre among the three score labels additionally needs three actual roots of that \(R\)-label, exceeding the exact multiplicity two. These give the same local \((5,3),(3,3)\) exclusions as in the [pure resonance calculation, §§1–3](https://github.com/Su-long-ai/math/blob/048517685e30b2b768bcd9311c7e79cd10401ed7/notes/support-nonpure-d9-r6-index1-pure-polar-resonance-p17.md). In the invisible split tests there, an exterior child when all \(R\)-roots are in one other child has \(\bar R'\ne0\), and is now excluded by the mixed gate. At resonance the pure polynomial-abc arguments in that calculation operate precisely on (2). All centres for the distinguished whole local degree-five/six/nine reductions can be their Galois-invariant mean; individual intermediate geometric children need not be rational for the local comparisons.

Consequently:
* the pairs \((1,3),(2,4)\) force respectively \(\beta=e,4e/3\), ruling out global \((3,2,1)\);
* \((5,1)\) is excluded by the same invisible split in \((5,5)\), which has \(a=b\) so preserves \(e\) but strictly reduces \(\beta\);
* the partition \((6)\) would be the single monomial residue, by the outside gate since no exterior stationary root of this \(r\) exists. The depression of \(r\) sets the centre to zero, contradicting maximality of the largest raw scale.

The multiplicity count \(\deg Z=8\), parity, and the \(1,1/2,2\) gates give no partitions other than these, \((4,2)\), \((4,1,1)\), and \((3,3)\).

## 2. Transfer of the raw local rational tests, not just mod-17 assertions

The pure polynomials of the three relevant local degree patterns \((\deg R,\deg Z_1,\deg W_1)=(2,4,5),(3,5,6),(3,7,9)\) with nonzero level and \(m_1=1,k_1=0\), and the section conditions from the [pure calculations §§4, 6, 7](https://github.com/Su-long-ai/math/blob/048517685e30b2b768bcd9311c7e79cd10401ed7/notes/support-nonpure-d9-r6-index1-pure-polar-resonance-p17.md), in fact have **no rational solutions**. It is not enough to quote the finite enumeration without checking denominators.

For this denominator check view a hypothetical rational solution over \(\mathbb Q_{17}\), with the old depressed monic raw \(R\) and leading normalization. The leading \(Z_1,W_1\) are \( -3,6\) in the first two patterns, and \(-3u^2,6u^3\) in the third. In the third use a pure uniformizer root and source dilation, with common raw division, to give \(u\) unit (this needs at most quadratic ramification, with the same residue \(\mathbb F_{17}\)); the coefficient of \(R^3\) stays 1. If any lower raw coefficient has a pole, choose a largest weighted pole dilation with respective weights given by the actual raw degrees, and with scalar a power of a totally ramified uniformizer root. The pure polar equation holds with coefficient of \(R^3\) of positive valuation, because \(3\deg R-3\deg Z_1<0\) and the dilation scalar has negative valuation. The level is integral by the constant coefficient, and reduces to zero by the three-fibre odd bound (\(b+2>a\) in all three). The rescaled residue root partitions of \(R\) are impossible except the single monomial:
* degree two and degree four: if both \(R\)-roots are simple, each \(Z_1\)-multiplicity is at least three. Otherwise the sole \(R\)-root needs multiplicity at least four in \(Z_1\).
* degree three and degree five: split partitions \((1,1,1)\) and \((2,1)\) require at least nine and seven degrees in \(Z_1\). In the single-root case there is no stationary exterior point, hence no other \(Z_1\)-root by the pure outside test.
* degree three and degree seven: the only possible non-single split \((2,1)\) uses \((2,4),(1,3)\), demanding two different \(\beta\)'s at the same \(e\). In the single-root case use the same outside test.

These are exactly the local pure resonance tests, whose polynomial degrees are within their characteristic-17 range. A single root of depressed monic \(R\) is centred at zero and forces the three monomial residues; it contradicts maximality of the weighted pole dilation. Hence normalized lower coefficients were integral. The separate zero-level check below proves that the level reduces to nonzero. The further linear section coefficients are integral: \(R^2,Z_1,R,1\), or \(R^3,Z_1,R^2,R,1\), respectively, have distinct source degrees and unit leading coefficients. The actual F17 enumerations with unit leading coefficients and nonzero score now apply.

**Zero-level residual check.** If the integral pure degree-five, -six or -nine chart were to have level reducing to zero while the coefficient of \(R^3\) is a unit, write its reduced identity
\[
  -4Z_1^3=3R(W_1+\epsilon R)(W_1-\epsilon R),\quad \epsilon^2=-1/3 .
\]
The degrees of \(W_1,\ R,\ Z_1\) are as above, so the two \(W_1\) factors have degree \(c\), difference \(2\epsilon R\), and all distinct roots among the \(b\) roots of \(Z_1\). Divide their common gcd \(D=\gcd(W_1+\epsilon R,W_1-\epsilon R,R)\), of degree \(g\le a\). Mason gives \(c-g\le b-1\), as in the same pure resonance check. For \((2,4,5)\) this forces \(g=2\), all four \(Z_1\) roots distinct. Dividing by \(R\) gives two coprime monic cubic powers of distinct linear factors differing by a nonzero constant. For \((3,5,6)\) it forces \(g=2\) or 3; with \(g=2\) all five \(Z_1\) roots are distinct and \(R/D\) leaves a simple root in a cube after common-factor division. With \(g=3\) the two quotients are coprime cubes of linear polynomials differing by nonzero constant. For \((3,7,9)\) \(g=3\), likewise the quotients are coprime cubes of quadratics. The common-factor division in \(g=a\) gives \((Z_1/R)^3\) a product of the two coprime quotients, so the cubic powers conclusion holds without a separability assumption on \(R\). The two polynomial cubes of positive degree cannot differ by a nonzero constant (factor over the algebraic closure). This excludes every zero-level reduction. Mason degrees are below 17. Therefore the finite no-solution tests apply to the regular reduction without missing nonzero rational levels divisible by 17.

In the original mixed polar problem at a rational place, a coefficient field with rational residue suffices: use fractional powers of a uniformizer at that place, and the actual means of the distinguished root clusters. For the \((2,4,5)\) and \((3,5,6)\) local reductions the resonance radius is \(e/3\), use \(\tau=\Lambda^{-1}\); for \((3,7,9)\) it is \(e/6\), use \(\tau=\Lambda^{-1/2}\). They give \(m_1=1\) exactly in (1). Because their leading equations have \(k_1=0\) and unit \(l_1\), they are the same rational polynomial tests just proved empty. Their respective lowered section conditions follow exactly from the old pure-residue section coefficients: the genuine section coefficients are integral by the ten distinct degree argument, and after reduction its outer equation is pure. The roots distinguishing strong versus weak discs, or distinguished by unequal \(Z\)-multiplicities, are individually rational in the residue. No assertion of emptiness over the algebraic closure is required.

Thus \((4,2)\) is excluded: its multiplicity-two disc needs at least four \(Z\)-roots, and four gives the first test. If it has six, the opposite disc has two and the literal section coefficient comparison gives opposite \(\pm12(b-a)^{10}\). For \((3,3)\), the two allocations \((1,5)\) with exterior double, or \((1,7)\) with no exterior root, give the second and third tests. A local \((3,3)\) is already excluded by §1. The one new allocation not accounted for by the pure exterior stationary bound is \((1,1)\) and a sextuple exterior zero.

## 3. A formal anti-tangent eliminates the sextuple exterior allocation

There is only one stationary exterior point for \((3,3)\), the midpoint of the two \(r\)-roots. The latter are opposite after depression. Enlarge the residue constants if needed, and rescale both to \(\pm1\) by a unit source dilation and its weighted raw coordinate change. These preserve (1) for changed \(m,k,l\) and preserve the exact section form. The sole candidate outer model is
\[
   r=(t^2-1)^3,\quad Z=-3(t^2-1)t^6,\quad W=6t^9 .
\]
The unique section of the required form has \(\bar L=0\) and
\[
 W^2=36r^3+36Z^2+216rZ+108r^2-108Z+108r+36 .
\]
The identity is direct and uniqueness follows from distinct degrees of its remaining ten monomials. This outer model is not ruled out just by the section. Instead use the involution
\[
    (r(t),Z(t),W(t),L)\longmapsto(r(-t),Z(-t),-W(-t),-L).
\]
It preserves the two exact equations, \(m,k,l\), the raw leading constants and the depression. The residue is fixed. If a full DVR solution were not fixed, take the first difference between it and its reflection and divide by the least valuation among those differences. Reducing gives a nonzero **anti-invariant** tangent to the two equations at the displayed outer model; subtracting the equations kills their common even parameters exactly, and all higher-order difference terms vanish. This argument does not assume the solution variety formally smooth.

Write \(s=t^2,\ \dot r=tP(s),\ \dot Z=tU(s),\ \dot W=V(s)\), where the degrees are at most \(1,3,4\), respectively. In particular the coefficient of \(t^5\) in \(\dot r\) is zero by depression. The first equation yields
\[
        3(s-1)^2 s^2 U+3s^5P+(s-1)^3 V=0 .
\]
It forces \((s-1)^2\mid P\) and hence \(P=0\). In the section derivative the terms \(2W\dot W-W\dot L\) are divisible by \(t s^4\), while the remaining term is precisely \((72Z+216r-108)\dot Z\). Its multiplier at \(s=0\) is \(-324\ne0\), forcing \(s^4\mid U\). Therefore \(U=V=0\) and \(\dot L=0\); \(\dot L(r,Z)=0\) implies its three coefficients are zero by distinct degrees. All other section coefficients are invariant and cannot contribute. This contradiction shows that any such lift has \(r,Z\) even, \(W\) odd, and \(L=0\) **exactly**. It cannot be the birational/index-one chart. The numerical/local tripling example in the mixed exterior gate remains valid; it does not lift with this exact global degree-nine section in index one.

We are left with \((4,1,1)\), with \(Z\)-multiplicities \((2,3,3)\) and \(\beta=e\). The two simple discs use the same one of the three score labels (the heavy disc uses the other two twice). No contradiction is claimed there: its linearized anti-invariant direction can be nonzero, unlike §3.

[Regression](../experiments/check_support_nonpure_d9_r6_mixed_polar_parity.py) explicitly verifies the anti-tangent coefficient rank, vanishing at \(s=0\), and the actual section special fibre. It does not prove that any remaining local deformation gives a true shape component.
