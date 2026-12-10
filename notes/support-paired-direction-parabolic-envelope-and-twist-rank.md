# Paired-direction parabolic envelopes: an unmarked pure-cubic bound

Let \(f(z)=z^3+\kappa z\) with fixed integer \(\kappa\), and \(A\subset[1,M]\cap\mathbb Z\) the actual positive raw alphabet, \(n=|A|\), \(L=M^{o(1)}\). Work on genuine \(H\ne0\) (discarding a fixed finite initial range or fixed finite exceptional levels, when needed, is harmless). A positive quartet is **accepted** if it belongs to some rational affine two-plane whose cut at its score \(H=\sum f(z_i)\) is the union of an affine line and an irreducible parabola, and, up to permutation, the line direction is
\[
                   D=(a,-a,b,-b),\qquad ab\ne0 .
\]
No assumptions on the raw total \(S=\sum z_i\); line, plane, arrangement and \(S\) may all be selected after seeing all eight true roots.

**Unmarked pure bound.** For \(\kappa=0\), at each \(H\) there are at most \(Ln\) accepted physical quartets. Thus all associated original four-against-four octets number at most \(Ln^5\). This extends the [constant-\(S\) case](./support-positive-quartet-hadamard-plane-forecast-and-sharp-parabola.md) to arbitrarily varying \(S\) in this entire paired-direction class. Two-active directions were already dealt with there. Four-active directions without opposite partners are not included.

**General prediction.** For any fixed \(\kappa\), the union of all accepted parabola points sharing **one predicted affine line** costs \(Ln\) per exact score \(H\). Consequently, even if every complete opposite true quartet separately proposes \(J_H\) affine lines, the entire original tally is at most \(L n\sum_H J_H m_H\). The arbitrary-line envelope is stronger than bounding one parabolic cut per prediction. To use it, the prediction must specify the line, not just assert the existence of some parabola.

## 1. Physical envelope and height from a single actual quartet

The affine line is rational: the rational cubic restriction has a unique degree-one factor over the algebraic closure, since the nonsingular parabola is geometrically irreducible; Galois therefore fixes the line. Since the coefficient of the squared line parameter in the score vanishes, write the two line midpoints \(u,v\) with \(a^2u+b^2v=0\). If \(u=v=0\), the entire line has score zero. Otherwise they have opposite signs; exchange pairs so \(u>0>v\). The linear coefficient then implies the two line half-gaps \(j_0,k_0\) satisfy \(k_0=(b/a)j_0\). Translating along the line gives its centered basepoint \(C=(u,u,v,v)\), with
\[
            u^3+v^3+\kappa(u+v)=h=H/2.
\]
Here \(a^2\ne b^2\) because otherwise \(v=-u\) and \(h=0\). The line itself has no positive quartet.

Given a physical accepted \(z\), put
\[
 P=\tfrac12(z_1+z_2),\quad Q=\tfrac12(z_3+z_4),\quad
 J=\tfrac12(z_1-z_2),\quad K=\tfrac12(z_3-z_4),\quad
 p=P-u,\quad q=Q-v,\quad W=bJ-aK .
\]
As \(z\) is not on the line, the selected plane is exactly the span of the line and \(z\). Let \(Z=z-C\). The highest cubic of the restriction to this plane is \(\sum_i(sZ_i+tD_i)^3\); its \(t^3\) term vanishes. The \(st^2\) coefficient is \(3\sum D_i^2 Z_i=3\sum D_i^2z_i>0\), so the line direction is a simple leading root. The remaining binary quadratic has a repeated root, since the other component is a parabola. Its discriminant vanishes and gives
\[
 3(\textstyle\sum D_i Z_i^2)^2-4(\textstyle\sum D_i^2 Z_i)(\textstyle\sum Z_i^3)=0,
 \qquad 3pqW^2+(a^2p+b^2q)(p^3+q^3)=0.                 \tag{1}
\]
The second identity follows by expanding the two pairs and using
\((a^2p+b^2q)(pJ^2+qK^2)-(apJ+bqK)^2=pq(bJ-aK)^2\).
This step needs neither a third observed plane point nor a supplied height for an adaptive line.

Normalize \(b=1,\lambda=a/b\), so \(v=-\lambda^2u\). Then
\[
 F(\lambda,u)=(1-\lambda^6)u^3+\kappa(1-\lambda^2)u-h=0.          \tag{2}
\]
Regarding \(F\) as a cubic over \(\mathbb C(\lambda)\), a rational-function root cannot be finite at \(\lambda=1\) because \(h\ne0\); if it has an integer pole order \(m\ge1\), then the cubic term has order \(1-3m\), strictly below the order \(1-m\) of the linear term (or that term vanishes) and the constant order zero. Thus \(F\) is irreducible over \(\mathbb C(\lambda)\). Its constant \(-h\) also makes it primitive in \(\mathbb C[\lambda][u]\). Let \(G\) be the left side of the second equation (1) in these variables, with the true \(P,Q,J,K\) now held fixed. At \(\lambda=0\),
\[
              G(0,u)=Q\big((P-u)^3+3J^2(P-u)+Q^3\big).
\]
This degree-three polynomial has nonzero \(u^2\) coefficient \(3PQ\), whereas \(F(0,u)=u^3+\kappa u-h\) has none. Therefore \(F\) cannot divide \(G\) in \(\mathbb C[\lambda,u]\), and their resultant in \(u\) is nonzero. After clearing the fixed denominators from the true half-sums and \(h\), this is a bounded-degree integer polynomial of height \(M^{O(1)}\), uniformly for actual \(z\). Every rational \(\lambda\) arising from an accepted quartet is a root of it; rational-root divisibility gives polynomial height (strip an initial power of \(\lambda\) if necessary). Taking coprime integer representatives \(a,b\) therefore gives \(|a|,|b|\le M^{O(1)}\), and applying rational-root divisibility again to (2), whose \(u^3\) coefficient is nonzero, gives \(u,v\) of polynomial height. The proof is valid even when the chosen plane contains only one actual inventory row.

## 2. All parabolic planes over a line form a small rational menu

Because \(q=Q-v>0\) and \(a^2p+b^2q=a^2P+b^2Q>0\), (1) rules out \(p\ge0\). Thus \(\rho=-p/q>0\), and (1) implies \(\rho\le1\). With \(Y=\rho W/q\), the exact plane invariant satisfies
\[
                        3Y^2=\rho(b^2-a^2\rho)(1-\rho^3).           \tag{3}
\]
Each such \((\rho,Y)\) prescribes the two independent linear relations \(p=-\rho q\) and \(W=(Y/\rho)q\), hence the entire affine plane. The case \(\rho=1,Y=0\) is included. Since \(ab(a^2-b^2)\ne0\), the quintic has distinct roots \(0,b^2/a^2,1,\zeta_3,\zeta_3^2\); the smooth completion is genus 2. The branch points (including infinity) are individually rational over the **fixed** field \(k=\mathbb Q(\zeta_3)\), so the Jacobian has all its \(2\)-torsion rational over \(k\), generated by branch-point differences. A smooth integral genus-two model and its Jacobian have good reduction away from primes over \(6ab(a^6-b^6)\), by the distinct branch-point model.

Here is the full rank bookkeeping used both here and below. At any prime away from the isogeny degree and the bad-reduction set, every Kummer class of a rational point is unramified: extend the isogeny to the good abelian scheme, where it is finite étale, so the fibre above the section is finite étale over the local integers. For the Jacobian in (3), rational \(2\)-torsion identifies all Kummer coordinates over \(k\) with \(k^\times/k^{\times2}\). Being unramified at a prime away from 2 forces the valuation to be even. The field \(k\) has class number one, so these classes have representatives in \(S\)-units with dimension \(O(1+|S|)\) for the fixed field, where \(S\) includes the primes above \(6ab(a^6-b^6)\). Four Kummer coordinates give Jacobian rank \(O(1+\omega(6ab(a^6-b^6)))\). This is \(O(\log M/\log\log M)\) for a line with an actual hit by §1. By [Dimitrov–Gao–Habegger, Annals of Mathematics 194 (2021), Theorem 1.1](https://annals.math.princeton.edu/2021/194-1/p04), the number of rational points of a smooth genus-two curve is at most \(c^{1+\mathrm{rank(Jac)}}\), with \(c\) absolute over a fixed degree field. Applying it over \(k\) gives \(L\) possible planes per line. Faltings alone, without this rank bound and uniform quantitative theorem, would not give an acceptable absolute constant for a line varying with the original data.

For any such plane the irreducible conic panel meets the true hyperplane \(z_3=\text{given original root}\) in at most two points: \(z_3\) is nonconstant on the plane since its coefficient on \(D\) is \(b\ne0\), and a line in the plane cannot be contained in the irreducible conic. One actual root therefore gives at most two admissible quartets in that plane. This gives \(Ln\) at every named predicted line and proves the general prediction.

## 3. Pure-cubic intercept catalogue without predictions

When \(\kappa=0\), it remains to count the possible lines for a fixed \(H\), since \(u,v\) determine \(a^2/b^2=-v/u\) up to finitely many slope signs and give the centered line exactly. We use the following bounded-height twist estimate:
\[
     \#\{(u,v)\in\mathbb Q^2:u^3+v^3=h,\ 
           \operatorname{ht}(u),\operatorname{ht}(v)\le M^{O(1)}\}
                 \ll M^{o(1)}                                         \tag{4}
\]
uniformly for \(h\ne0\) of polynomial height. Fix bounds for the polynomial-height exponents. Write \(h=s^3 h_0\) with \(s\) rational and \(h_0\) a signed cube-free integer of polynomial height, and work on \(E_{h_0}:\ x^3+y^3=h_0\), after division by \(s\). Take a flex at infinity as origin. Over \(k=\mathbb Q(\zeta_3)\) the CM automorphism \([\zeta_3]\) scales the projective third coordinate. The degree-three isogeny \(\varphi=1-[\zeta_3]\) has kernel the three \(k\)-rational points at infinity, and \([3]\) is a unit times \(\varphi^2\). The same unramified finite-étale Kummer argument as in §2, now for \(\varphi\), bounds \(E_{h_0}(k)/\varphi E_{h_0}(k)\) by cube classes in \(S\)-units, where \(S\) is above \(3h_0\). Indeed the diagonal plane cubic is smooth away from \(3h_0\), and the kernel, cyclic of order three, is identified with \(\mu_3\) over \(k\). Passing through \(\varphi^2\) gives the ordinary rational rank \(r\ll 1+\omega(3h_0)\).

Map \(E_{h_0}\) into the fixed \(E_1\) by \((x,y)\mapsto (x/\sqrt[3]{h_0},y/\sqrt[3]{h_0})\). The fixed-curve comparison between the canonical height and the logarithmic affine coordinate heights holds with absolute constants (the hyperplane at infinity is linearly equivalent to \(3O\)). A nonzero affine coordinate \(X\) of an image point has \(X^3=x^3/h_0\) rational with nonzero \(p\)-valuation for every \(p\mid h_0\); the numerator times denominator of \(X^3\) is at least \(\operatorname{rad}(h_0)\). Thus its height \(h(X)=h(X^3)/3\) is at least \(\tfrac16\log\operatorname{rad}(h_0)\). A non-torsion point cannot be only at infinity, so the minimal positive canonical height is \(\gg 1+\log\operatorname{rad}(h_0)\): the comparison gives this for large radicals, and for the finitely many small cube-free twists the positive lower bound follows from Northcott (indeed all images have degree at most three). The torsion subgroup is uniformly bounded by Northcott for height-zero degree-at-most-three points of the fixed \(E_1\).

All points being counted have canonical height \(O(\log(2M))\). We pack the free group \(E_{h_0}(\mathbb Q)/\mathrm{tors}\), of rank at most the \(r\) bound over \(k\); all difference points used in the spacing argument are likewise rational on the twist. In this free group the square root of the canonical height is a Euclidean norm with the above lower bound for nonzero differences, so packing half-spacing balls bounds the count by
\[
             C(1+C\sqrt{\log(2M)/(1+\log\operatorname{rad}(h_0))})^r.
\]
Put \(B=\log(2M)\), \(D=1+\log\operatorname{rad}(h_0)\). For \(D\ge\sqrt B\), use \(r\ll D/\log(2D)\) and the boundedness of \(x\log(1+C/\sqrt x)\) for \(0<x\ll1\), \(x=D/B\), to get logarithm \(O(B/\log B)\). For \(D\le\sqrt B\) the logarithm is \(O(\sqrt B\log B)\). This proves (4) uniformly. Combining (4), the true one-hit height guard and the per-line genus-two menu proves the unmarked \(Ln\) quartet bound. No uniform integral-point conjecture, BSD or GRH is used.

## 4. Open distinctions

* For fixed \(\kappa\ne0\), the remaining catalogue for paired \(D\) imposes \(u^3+v^3+\kappa(u+v)=h\) and \(-uv\) a rational square. With \(t=u+v\ne0,\ X=1/t,\ s^2=-uv,\ d=u-v\), its exact relations are \(3(s/t)^2=hX^3-\kappa X^2-1\) and \(3(d/t)^2=4hX^3-4\kappa X^2-1\). In general this is the genus-four biquadratic fibre product of two elliptic covers of the \(X\)-line. The branch cubics have \(h\)-dependent splitting fields; the fixed-field Kummer rank argument in §2 cannot simply be used on this catalogue. The conditional per-line result is nevertheless unconditional for a supplied line.
* Four-active nonpaired directions are not handled by this catalogue. In the pure case one necessary condition for such a line is that the product of its four rational direction entries be a square: using \(B_D(x,y)=\sum D_ix_iy_i\), the direction is isotropic, the centered intercept is an isotropic vector in \(D^\perp\) not proportional to \(D\) because \(H\ne0\), and the induced nondegenerate binary form on \(D^\perp/\langle D\rangle\) must be split. Its discriminant condition is exactly \(\prod D_i\in\mathbb Q^{\times2}\). This is only a necessary condition, not a count or classification.
* For the strictly positive score, no real line contains three physical same-level points: the restriction of the real score to a line segment in the positive orthant is strictly convex. Consequently three physical same-level points on a real plane determine a rational plane, and an irreducible parabola with a unique linear residual factor on that rational plane has rational factorization. This rules out irrationality as a loophole for physically rich planes; it does not imply that general quartets lie on any accepted parabola, or bound unions over one- or two-point irrational presentation planes. Generic absolutely irreducible cubic cuts and nonparabolic cuts are outside the envelope theorem. The unrestricted eighth moment remains open.

## 5. Nonconstant, private original witness and exact regression

This enlargement is genuine well beyond the old constant-total class. Take
\[
 U=(1,12,-9,-10),\quad D=(19,-19,-143,143),\quad
 C=(20449,20449,-361,-361).
\]
Then the line \(C+wD\) has constant pure score \(H_0=\sum C_i^3>0\), and the cubic part of the repeated direction satisfies \(\sum U^3=\sum D U^2=0\). Write \(A_0=\sum UD^2=-383838\), \(B_0=\sum CU^2=2899764\), \(C_0=2\sum CUD=-8444436\), \(E_0=\sum C^2U\). The genuine residual of the two-variable slice is precisely
\[
 \sum_i(C_i+yU_i+wD_i)^3-H_0
                =3y(A_0w^2+B_0y+C_0w+E_0).
\]
Put \(w=t/N\) with integer \(t\in[-57.1N,-56.9N]\), take \(y=-(A_0w^2+C_0w+E_0)/B_0\), and scale all four coordinates by \(B_0N^2\). This gives actual positive integers of size \(O(N^2)\) with the same scaled score. On the stated compact parameter interval, all coordinates are positive and strictly monotone, and the four coordinate ranges are disjoint: this also follows directly by taking endpoint values and derivative signs of the four fixed quadratics. Thus the alphabet of these coordinates has \(n\asymp N\), raw height \(M\asymp N^2\), and \(\asymp\sqrt M\) true private quartets in this plane. The true integer raw total varies strictly because \(\sum D=0\), \(\sum U=-6\), and \(y\) is strictly monotone here. In the old constant-total union every covered quartet had \(S\mid4H\) (in the two-active case use \(S=c+d\) and the integer raw gap \(c-d\) in \(4H=S^3+3S(c-d)^2+4\kappa S\)). Hence at most \(L\) rows even admit an *alternative* old constant-total presentation. The slope label is the actual rational point \((13/19,-20202/361)\) of (3).

[GitHub Actions 48617993388, job 149408150620](https://github.com/Su-long-ai/math/actions/runs/48617993388/job/149408150620) passed [the exact script at commit 50e3dea7](https://github.com/Su-long-ai/math/blob/50e3dea7d98e0c0de287b39cdaa16cb36c86cb7e/experiments/support-positive-hadamard-plane-forecast-and-sharp-parabola.py), verifying 101, 1001 and 5001 private actual quartets at the three scales \(N=500,5000,25000\). All had distinct true \(S\), all were outside every old constant-total plane by the divisor test, and the polynomial residual, discriminant and hyperelliptic expression were verified exactly. This is not evidence of an eighth-moment counterexample: it supplies \(\asymp n\) rows on one level, and its whole family is paid by this note.

## 6. Two additional nonpure families

**Uniformly bounded intercept denominators, no other forecast.** Fix an integer \(d_0>0\) and accept arbitrary paired-line parabolic planes for which \(d_0u,d_0v\) are integers. Set \(U_0=d_0u,V_0=d_0v,S_0=U_0+V_0\ne0\) (otherwise \(H=0\)). The exact line score gives
\[
                d_0^3 H/2=S_0^3-3S_0U_0 V_0+\kappa d_0^2 S_0 .
\]
Thus \(d_0^3H/2\) is an integer and \(S_0\) divides it. Each \(S_0\) determines \(U_0V_0\), so \(L\) centered lines per \(H\) follow and (3) gives the full unmarked \(Ln^5\) on this subfamily also for \(\kappa\ne0\). Even a polynomial-height prescribed common multiple \(d_0\) of the intercept denominators is allowed per \(H\), or in a fixed size menu per full opposite quartet; it must be supplied, not selected separately from each candidate right quartet.

**Fixed direction pair with varying raw total.** Fix a rational line direction \(D=(a,-a,b,-b)\) and a rational repeated direction \(R\), with \(ab(a^2-b^2)\ne0\), \(\sum R\ne0\) and \(\kappa\ne0\). There are \(L\) true integer points per score \(H\) across all corresponding parabolic slices, with the implied constants allowed to depend on these two fixed directions and \(\kappa\). After centering, the line is \(mC_0+wD\) with a fixed rational \(C_0=(b^2,b^2,-a^2,-a^2)\). The directions and center are linearly independent: in \(\langle C_0,D\rangle\), \(\sum_i D_i^2 R_i\) would vanish, whereas an irreducible parabola with a distinct, simple line-leading root forces this coefficient nonzero. Therefore a fixed rational left inverse recovers \(m,y,w\) of uniformly bounded denominators from any actual integer point \(mC_0+yR+wD\). Its exact non-line component is
\[
 A w^2 + B m y + C m w + E m^2 + \kappa\textstyle\sum R_i/3=0,
\]
with all \(A,B,C,E\) fixed rational and \(A=\sum D_i^2R_i\ne0\). After clearing the bounded coordinate denominators and coefficient denominators, this implies a fixed-coefficient square congruence \(A' W^2\equiv c_0\bmod |m'|\), where \(m',W\) are constant multiples of \(m,w\) made integers and \(A'c_0\ne0\) is a fixed integer. There are \(O(2^{\omega(m')})\) residues: away from fixed bad primes there are at most two roots per prime power, and at the finitely many bad primes the valuation of the fixed nonzero right side bounds the extra multiplicity. The centered line score is a fixed cubic in \(m\) with nonzero cubic coefficient, so there are at most three \(m\) for a given \(H\), and the true positive roots satisfy \(z_i\ll 1+|m|\) since their total cubic score is \(O(1+|m|^3)\). The fixed left inverse gives \(|W|\ll 1+|m'|\), so only constantly many residue periods occur. Finally the parabola equation fixes \(y\) at each \(w\) (a vanishing linear-in-\(y\) coefficient would not give an irreducible parabolic factor). This gives the claimed \(L\) integer points and also explains why scaling the pure witness with the same two directions cannot produce a dense fixed-\(\kappa\ne0\) nonconstant slice.

These statements do not show that true octets admit a small direction menu or a common denominator for the nonpure intercept catalogue.

## 7. Unpaired four-active direction: exact genus-three reduction

Fix a rational direction \(D\) with all four entries nonzero, \(\sum D_i^3=0\), and **no** opposite pairing. This excludes every proper nonempty vanishing subsum of \(d_i=D_i^3\): a two-term vanishing subsum forces both opposite pairs, a one-term sum cannot vanish, and a three-term vanishing subsum forces the remaining \(d_i=0\). Any repeated leading direction \(R\) of an irreducible parabola about a line of direction \(D\) gives \(T_i=R_i/D_i\) on the projective complete intersection
\[
        \mathcal V_D:\quad \sum_i d_i T_i^2=\sum_i d_i T_i^3=0.        \tag{5}
\]
Over \(\mathbb C\) the quadric is smooth. At a singular point the two gradients are proportional, so all its nonzero \(T_i\) are identical. With no proper vanishing subsum, the only possible singular point is \((1:1:1:1)\). It is an ordinary node. In the affine chart \(T_4=1\), write \(T_i=1+x_i\) for \(i\le3\), and \(L_j=\sum_{i\le3}d_i x_i^j\). The equations are \(2L_1+L_2=0\) and \(3L_1+3L_2+L_3=0\). Their restriction to the smooth quadric has leading quadratic \(3L_2/2\) on the tangent plane \(L_1=0\). The diagonal form \(\sum_{i\le3}d_i x_i^2\) is nondegenerate, and its normal vector to \(L_1=0\) is \((1,1,1)\) of norm \(-d_4\ne0\). Thus the tangent quadratic is nondegenerate and has the two distinct directions of an ordinary node. The curve is reduced, since a nonreduced component would have infinitely many singular points. It is geometrically irreducible: on the smooth quadric the divisor is of class \((3,3)\); any two complementary effective nonzero parts of classes \((a,b)\) and \((3-a,3-b)\) have intersection number \(3(a+b)-2ab\ge3\), whereas distinct components here could only intersect at the ordinary node, once. The arithmetic genus is 4 and its one node gives normalization of genus 3.

There are also only \(O(1)\) score-\(H\) affine lines for each fixed \(D\), uniformly in \(H\ne0\). In the quadratic form \(B_D(X,Y)=\sum_iD_iX_iY_i\), the center \(C\) lies in \(D^\perp\) by the quadratic coefficient of the line parameter, and its class in the nondegenerate binary quotient \(D^\perp/\langle D\rangle\) solves \(B_D(C,C)=-\kappa\sum_iD_i/3\), by the linear coefficient. Choose a rational linear section of this quotient; the score \(\sum f(C_i)\) is well-defined on the conic because it is constant under translation by \(D\) there. For \(\kappa=0\) the null conic consists of two homogeneous lines over \(\mathbb C\), and the nonzero-score condition cuts each in at most three points, since the score on that line is homogeneous cubic. For \(\kappa\ne0\), the constant on the conic is nonzero since \(\sum D_i=0\) would force pairing. The smooth affine conic is invariant under \(C\mapsto-C\); the section's score is odd, so it cannot be identically the nonzero \(H\) on that conic. Bézout again gives at most six centers.

It follows by Faltings that each **fixed rational unpaired direction** admits at most \(O_D(1)\) parabolic planes for each \(H\): each chosen line uses one of the finitely many rational smooth points of (5), pulled back to its normalization. The singular point would mean \(R\) is the line direction and is ineligible. The same single-root line-intersection argument bounds the planes by \(O_D(n)\) quartets per \(H\), since \(D\) has all coordinates nonzero. Thus any fixed finite menu of such directions is fully paid for both pure and nonpure cubics. This is not a uniform assertion for a polynomial-height direction chosen after the rows: that would require a uniform variable-curve rank bound (or another genuinely uniform point estimate for (5)) and, separately, a count of active directions per true \(H\). The degree-three geometric cut alone does not supply either quantity.
