# Odd cyclic isogenies of the nonpure chord family give only subpower many true scores

**Unrestricted scalar eighth moment OPEN.** This is an arithmetic input for the genus-two gluing argument on actual nonpure crossed surfaces. A rational cyclic isogeny of odd prime degree on one of the two actual chord elliptics forces its score into a subpower set: for order-three lines there is a fixed elliptic curve, and for each possible prime \(\ell\ge5\) the explicit modular pullback has genus at least three. This note does not duplicate the separate Tate-inertia estimate for two isomorphic prime torsion modules.

## 1. Chord family, modular pullback and the real score price

Fix the integer linear coefficient \(\kappa\ne0\) in \(f(z)=z^3+\kappa z\). At first physical score \(a\), the complete chord curve \(f(u)-f(v)=a\) is birational, on its genuine nonzero-gap chart, to
\[
                 E_a:\quad y^2=x^3-12\kappa x^2-432a^2 .
\tag{1}
\]
For actual nonzero \(a\) with smooth curve one checks
\[
 c_4=(48\kappa)^2,\qquad
 \Delta_{E_a}=-16\cdot432^2 a^2(16\kappa^3+27a^2),\qquad
 j(a)=\frac{-4096\kappa^6}{a^2(16\kappa^3+27a^2)}.
\tag{2}
\]
The factor 16 in the elliptic discriminant, as distinguished from the monic cubic discriminant, is needed for the branch value \(1728\).

Suppose an actual crossed characteristic-zero surface supplies a rational cyclic subgroup of prime order \(\ell\) on \(E_a\) over its score Stein field, inside its rational function field. It specializes at each smooth genuine rational physical point with smooth elliptic (1): over that normal open the \(\ell\)-torsion is finite étale; the generic Galois-stable subgroup extends as the corresponding clopen components, and the group law continues to preserve them. Equivalently extend the generic section of the finite étale scheme of cyclic lines. Thus the specialized \(a\in\mathbb Q\) is a true rational score supporting an actual \(\mathbb Q\)-rational \(\ell\)-isogeny. This is not an assertion that arbitrary residue lines lift.

For every \(\ell\ge5\), let \(Y_\ell\) be the normalization of the pullback
\[
                 \mathbb P^1_a \ \xrightarrow{j(a)}\ \mathbb P^1_j
                       \ \xleftarrow{\ j\ }\  X_0(\ell).
\]
Over algebraically closed characteristic zero the Galois closure of the right arrow is \(\operatorname{PSL}_2(\mathbb F_\ell)\), on the \(\ell+1\) lines: reduce the standard generators of \(\operatorname{SL}_2(\mathbb Z)\) modulo \(\ell\), and \(\Gamma_0(\ell)\) is the line stabilizer. The action on lines is faithful in the projective group. This simple nonsolvable group is disjoint from the solvable Galois closure of the left degree-four map, whose group embeds into \(S_4\). Thus the pullback is geometrically connected of degree \(\ell+1\) over the \(a\)-line.

Its ramification is explicit:
* \(j=0\) has the sole preimage \(a=\infty\), of local degree four. The modular inertia generator here has order three on the lines. Raising it to the fourth power changes neither the cycle type nor the \(r_0\in\{0,2\}\) fixed lines (the roots of the characteristic quadratic with discriminant \(-3\)).
* The only preimages of \(1728\) are two double points; after clearing denominators \(j(a)-1728\) is proportional to \((a^2+8\kappa^3/27)^2\). This kills the projective inertia of order two.
* At the cusp \(j=\infty\), the three \(a\)-places are \(0\) of order two and the two simple zeros of \(16\kappa^3+27a^2\). In the modular line action, unipotent cusp inertia is one \(\ell\)-cycle and one fixed line. Its first and second powers have the same ramification contribution \(\ell-1\).

Riemann–Hurwitz therefore gives the **exact** value
\[
     2g(Y_\ell)-2
       =-2(\ell+1)+\frac{2(\ell+1-r_0)}3+3(\ell-1)
       =\frac{5\ell-13-2r_0}{3} .
\tag{3}
\]
In particular \(g(Y_\ell)\ge3\) for every prime \(\ell\ge5\). The first two genera are \(3,4\) at \(\ell=5,7\). This computation uses the normalized pullback; the modular curve itself at these levels need not have positive genus.

At \(j(a)\notin\{0,1728,\infty\}\) a rational cyclic line gives a rational point on the smooth pullback open and hence on \(Y_\ell\). The exceptional \(a\) in the excluded fibers are already finite for fixed \(\kappa\). By [Mazur, *Rational isogenies of prime degree*, Theorem 1](https://www.math.columbia.edu/~goldfeld/Mazur-Goldfeld1978.pdf#page=2), the only prime levels \(\ell\ge5\) that can appear at rational specializations are \(5,7,11,13,17,19,37,43,67,163\). By [Faltings, *Endlichkeitssätze für abelsche Varietäten über Zahlkörpern*](https://link.springer.com/content/pdf/10.1007/BF01388572.pdf), each fixed normalization \(Y_\ell\) has only finitely many rational points. Thus **all these scores together are a finite set depending on the fixed \(\kappa\)**, not on the crossed \(C\), the concentrating surface, its geometric degree, the glue integer, or the height cutoff. We do not need an effective implementation of Faltings or an argument uniform in unbounded modular level. This treats genuine source-variable cyclic degrees as well: any one prime divisor of such a cyclic kernel supplies the corresponding line.

## 2. The rational 3-line is a fixed elliptic problem

For a rational cyclic 3-line on (1), the \(x\)-coordinate of the two opposite nonzero 3-torsion points is rational. The flex condition obtained by comparing the sum of the three tangent intersections is
\[
             x^3(x-16\kappa)=1728a^2(x-4\kappa).
\tag{4}
\]
Equivalently \(4f_E(x)(3x-12\kappa)-f_E'(x)^2=0\) for the Weierstrass cubic \(f_E\) in (1). In the genuine smooth nonzero-score case \(x=0\) or \(4\kappa\) cannot occur in (4). Setting
\[
                         Y=24\sqrt3\,a\,\frac{x-4\kappa}{x}
\]
gives the **fixed** elliptic curve
\[
                      Y^2=x(x-16\kappa)(x-4\kappa)
\tag{5}
\]
over \(\mathbb Q(\sqrt3)\), independent of the varying \(a\). At true integer scores a monic form of (4) bounds and makes integral any rational root \(x\), with polynomial height even for large \(M\); \(Y\) then has polynomial height. The Mordell–Weil lattice on this fixed nonsingular curve has only \((\log M)^{O_\kappa(1)}\) such points by canonical height comparison. Equation (4) reads \(a\) up to sign. This treatment does not require a rational 3-torsion **point** on \(E_a\); a rational line is enough.

Consequently a cyclic isogeny with an odd prime factor on one of the actual \(E_a,E_{a-C}\) in a fixed-\(C\) surface is paid at \(L\) actual scores. A lone rational 2-line is not covered: the separate even-glue argument uses genuinely matching rational 2-torsion data on the two chord elliptics. Given each score, the physical upper and lower nonzero chord scores have only divisor-many true lifts. Opposite zero-score rows and finitely many singular-score levels remain the standard explicitly paid cuts. In particular this contribution is within the required fifth scale on the original weighted roster.

## 3. A distinct 3-module diagnostic, not needed for the general Tate argument

For a short Weierstrass curve \(y^2=x^3+A x+B\) in characteristic zero, the monic 3-line quartic is \(x^4+2A x^2+4B x-A^2/3\). The cubic resolvent for partitions of its four roots into two pairs is, after \(z=w+2A/3\), exactly \(w^3+\Delta/27\). Indeed for \(x^4+p x^2+q x+r\) the paired products have cubic \(z^3-pz^2-4rz+4pr-q^2\). Thus an isomorphism of actual 3-torsion modules identifies these resolvent representations and, after adjoining the fixed \(\zeta_3\), their cyclic cube-root discriminant fields. A resulting cubeclass relation descends through the degree-two norm. The constant factor \(-16\cdot432^2\) in (2) may contribute a **fixed factor** to the relation; it must not be treated as automatically a cube.

For the actual \(a,b=a-C\), let \(D(w)=w^2(16\kappa^3+27w^2)\). Outside finitely many true \(C\) (differences of its three geometric roots), the common prime support of \(D(a)\) and \(D(a-C)\) is supported on the fixed nonzero resultant \(\operatorname{Res}(D(X),D(X-C))\), of polynomial height in \(M\). A cubeclass relation involving both values therefore restricts their individual cubeclasses to a subpower list; a relation involving only one already gives its list. Moreover \(w\) and \(16\kappa^3+27w^2\) have gcd dividing the fixed \(16\kappa^3\), so the latter values have subpower cubeclass lists as well. If \(16\kappa^3+27w^2=d z^3\) for one such cubefree coefficient, use \(X=3dz,\ Y=27dw\) on
\[
                         Y^2=X^3-432\kappa^3d^2.
\]
The point \((0,12\kappa d\sqrt{-3\kappa})\) is a nonzero flex of order 3 over the **fixed** field \(\mathbb Q(\sqrt{-3\kappa})\). The polynomial-height true score \(w\) and coefficient \(d\) yield polynomial-height points; [M. Dujella, Theorem 1.1 and Corollary 1.3](https://arxiv.org/pdf/2312.03655) bound them by \(L\) uniformly. This supplies a separate exact arithmetic diagnostic at the small 3-torsion level, not a substitution for the general prime-to-isogeny comparison or a claim that the original stock forces a torsion-module isomorphism.

[Regression](https://github.com/Su-long-ai/math/blob/28a90deff42a4f63746ffc086335d2695f93b09a/experiments/nonpure-chord-rational-isogeny-modular-genus-check.js) verifies the 3-flex formula on 73,440 substitutions, 1,440 exact \(j=1728\) identities, 10,625 quartic resolvent checks, and the ten relevant modular pullback genera. The Galois, Faltings and uniform-height arguments are separate.
