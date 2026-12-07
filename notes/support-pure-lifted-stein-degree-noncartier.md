# Raw degree divisibility for a possibly non-Cartier cubic Stein lift

**Unrestricted scalar E8 OPEN.** This replaces the Cartier hypothesis *for degree divisibility alone* in the [actual rational degree-three Stein lift](https://github.com/Su-long-ai/math/blob/403ba8c00dea702254051092ca56582942a17400/notes/support-pure-lifted-stein-cartier-degeneration.md). It applies even to the opposite cube-class cone exceptions. It does not apply the separate Cartier degree-18/27/36/45 exclusions in any non-Cartier case.

In the remaining pure level-six independent chart, let the actual first Stein base be rational of degree three and the original pure raw surface have actual degree \(D\). Write the literal scores \(a=P(T), b=P(T)-C\) and assume the preliminary paid cases have been removed. Thus \(P\) and \(P-C\) are separable, irreducible cubics over the fixed \(K\supset\mu_3\), their two root fields are both \(K(\sqrt[3]C)\), and the depressed linear coefficient is nonzero, as in the [actual finite score fibres](https://github.com/Su-long-ai/math/blob/080581c5a9cc2f2d23389da29175f2ee3ce94c67/notes/support-pure-cubic-stein-finite-norm-shape.md). We prove
\[
                               D\equiv0\pmod 9.
\]

## 1. Resolve the honest lift by a smooth fibre product

Let \(Z_a,Z_b\subset\mathbb P^3\) be the two projective smooth cubic surfaces with their one literal cubic relation and with projection coordinates \((T:H)\):
\[
         x^3-y^3=P_h(T,H),\qquad
         z^3-w^3=P_h(T,H)-CH^3 .
\]
These are smooth since the two binary cubics have distinct roots. In either surface blow up the three distinct Fermat directions at \(T=H=0\), the fixed base points of this pencil. Denote the resulting surfaces by \(X_a,X_b\), hyperplane pullbacks by \(H_a,H_b\), the fibre classes by \(F_a,F_b\), and the three exceptional sections on each by \(E_{a,i},E_{b,j}\). The resolved pencils are elliptic fibrations: the smooth generic fibres are the physical two chord elliptics; singular fibres are exactly at respective score zero (three distinct reduced lines), disjoint between the two fibrations, and both fibres at \(T=\infty\) are smooth. The fibre product \(\mathcal F=X_a\times_{\mathbb P^1}X_b\) is consequently a smooth projective threefold (at every point at least one of the two morphisms to the base is smooth). Write \(F\) for the pullback of a point of the common base and suppress pullback notation for the \(H\)'s.

The original lift is \(\mathcal W\subset\mathbb P^5\) with these two score equations. To compare hyperplane classes, write the two pencil pairs as \((s_a T,s_a H)\), \((s_b T,s_b H)\) on the blowups: \(s_i\) is the exceptional-product section of \(\mathcal O_{X_i}(H_i-F_i)\). The rational map from \(\mathcal F\) to \(\mathcal W\) uses
\[
       (x s_b,\ y s_b,\ z s_a,\ w s_a,\ s_a s_b T,\ s_a s_b H).
\]
They are sections of \(H_0=H_a+H_b-F\). Substitution into the two cubics verifies the map. It is birational on the usual affine open, and its base ideal is exactly \((s_a,s_b)\) near every one of the nine disjoint common sections \(C_{ij}=E_{a,i}\times_{\mathbb P^1}E_{b,j}\). Indeed each of the two pairs has a nonzero coordinate there; elsewhere one of \(s_a,s_b\) is a unit. Blow up these nine smooth curves, with exceptional divisors \(\mathcal E_{ij}\). The resulting morphism to \(\mathcal W\) pulls the hyperplane back to \(H_0-\sum\mathcal E_{ij}\). This construction does not ask whether the prime divisor \(S'\) on \(\mathcal W\) is Cartier.

## 2. Degree computation without the nine strict-transform multiplicities

Let \(Y\) be the strict transform of \(S'\) in \(\mathcal F\), an actual Cartier divisor on this smooth threefold. Its class is a sum \(\pi_a^*L_a+\pi_b^*L_b\) for line bundles on the two \(X_i\). To see this first restrict to the actual generic product over \(K(T)\): the elliptics from the independent cubic twists have no homomorphism over this field. Remove the restrictions of the line bundle to the two zero-section elliptics; see-saw identifies a remaining normalized cross bundle with a homomorphism of the two elliptics, hence it is trivial. The two actual restriction classes extend by taking closures of divisors on the regular surfaces \(X_i\). The difference is vertical in \(\mathcal F\); each vertical component is pulled back from one of the two surfaces since only one fibre is ever singular at a given base point. Absorb these into the two \(L_i\). This step is over \(K\); it would be wrong to make the no-homomorphism assertion after adjoining both cube roots.

Put \(e_i=L_i\cdot H_i,\ d_i=L_i\cdot F_i\) on \(X_i\). On the common section \(C_{ij}\), the normal bundle in \(\mathcal F\) is \(\mathcal O(-1)\oplus\mathcal O(-1)\), since it is the transverse intersection of the two pulled-back exceptional-section divisors. Moreover \(H_0\cdot C_{ij}=-1\) (\(H_a,H_b\) contract their exceptional sections, and \(F\) has degree one). Thus the blowup intersection rules give
\[
    \mathcal E_{ij}^3=2,\qquad H_0\mathcal E_{ij}^2=1,\qquad
    H_0^2\mathcal E_{ij}=0,\qquad
    Y\mathcal E_{ij}^2=-Y\cdot C_{ij}.
\]
In particular \((H_0-\sum\mathcal E_{ij})^2\mathcal E_{ij}=0\). Thus whatever the multiplicity of \(Y\) along \(C_{ij}\), it cancels in the raw degree, and
\[
 \begin{aligned}
      D
       &= H_0^2\cdot Y-\sum_{i,j}Y\cdot C_{ij}\\
       &=6(e_a+e_b)-3(d_a+d_b)
                     -3(e_a+e_b-d_a-d_b)\\
       &=3(e_a+e_b).
 \end{aligned}
\]
For the middle equality, \(H_i^2=H_i\cdot F_i=3\), \(F^2=0\), and \(\sum E_{i,j}=H_i-F_i\) on each pencil surface. Intersections using two classes from one factor and one from the other multiply the first surface intersection by the other class's generic fibre degree. The map on the true proper generic row is birational, so this is the raw degree \(D\) of the actual projective surface, not a degree of a threefold or a representative guessed in the polynomial ring.

## 3. The diagonal cube-class exception still has degrees in \(3\mathbb Z\)

By blowup, \(e_i\) is the hyperplane degree of an arithmetic line bundle class on the original cubic surface \(Z_i/K\). Diagonalize its binary score form as in the [actual cone calculation](https://github.com/Su-long-ai/math/blob/403ba8c00dea702254051092ca56582942a17400/notes/support-pure-lifted-stein-cartier-degeneration.md#1-the-actual-lift-and-its-six-local-cone-tests). The coefficient ratio has class \(C\), noncube. If the two moving coefficients are independent modulo cubes, or just one is zero modulo cubes, the Galois action contains an individual coordinate scaling. Its quotient on the geometric diagonal cubic is \(\mathbb P^2\), so invariant Picard rank is one, generated integrally by the primitive hyperplane class. In particular every degree is a multiple of three.

In the remaining case the two coefficients have opposite nonzero classes. After extending geometrically and rescaling the diagonal cubic to \(x^3+y^3+u^3+v^3=0\), the Galois generator scales \(u,v\) by opposite cube factors. For \(a,b\in\mathbb Z/3\) consider the lines of the two pairing types
\[
  B_{a,b}:\ x=-\zeta^a u,\quad y=-\zeta^b v,\qquad
  C_{a,b}:\ x=-\zeta^a v,\quad y=-\zeta^b u .
\]
Within one pairing type, the three lines with a fixed phase sum \(a+b\) are pairwise skew and cycle under this action. Across the two types a line of sum \(r\) meets a line of sum \(s\) only if \(r=s\), by substituting their two coordinate relations. Take the three \(B\)'s of sum zero and the three \(C\)'s of sum one. These are six skew lines in two Galois orbits. In the geometric blowdown of those six lines to \(\mathbb P^2\), the Picard basis is \(h,E_1,\dots,E_6\) and the hyperplane is \(3h-\sum E_i\). The Galois group fixes \(h\) (it preserves the hyperplane and the sum of the exceptional classes) and permutes the two orbits of exceptional classes. Hence every invariant integral class is an integer combination of \(h\) and the two orbit sums. All three have hyperplane degree divisible by three. This proves the arithmetic degree divisibility even in the genuinely nontrivial invariant class group; it does not assert local Cartier descent there.

Consequently \(e_a,e_b\in3\mathbb Z\), and Section 2 proves \(D\in9\mathbb Z\) without the Cartier condition. The actual positive-degree normalized projection still imposes \(D\ge18\) as before. Non-Cartier \(D=18,27,\dots\), positive-genus first Stein bases and the diffuse alternative remain open.