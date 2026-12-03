# All-depth nonpure physical four-shift sections are Du Val K3 at the fifth-scale cut

**Proved, for any fixed depressed linear coefficient \(\kappa\ne0\).** The statement concerns the same eight genuine roots and exact native labels as the original positive source. No transfer to a ternary star is used. It settles the residual characteristic-zero geometry of the all-deep case, but does not sum over the genuine four-vector addresses.

Let \(A\) be a set of \(n\) actual normalized integer roots of height \(O_P(M)\), \(P(z)=z^3+\kappa z\), \(e=(1,1,-1,-1)\), and \(F(x)=\sum_i e_iP(x_i)\). Let \(x,y\in A^4\) be all distinct, with \(t=F(x)=F(y)\ne0\), \(u=y-x\), and native nonzero shore score change \(J=P(y_1)+P(y_2)-P(x_1)-P(x_2)\). The original marks satisfy \(p\mid t,\ q\mid J\). Put
\[
 S=\sum_i e_i u_i,\qquad C=\sum_i e_i u_i^3,\qquad X=x+u/2.
\]
The actual projective shift section \(V_{u,t}\) is given by
\[
\begin{split}
G(X,W)&=\sum_i e_i\left[X_i^3+(3u_i^2/4+\kappa)X_iW^2\right]-tW^3,\\
Q(X,W)&=3\sum_i e_i u_iX_i^2+(C/4+\kappa S)W^2 .
\end{split}
\tag{1}
\]
The first equation is the average and the second the difference of the two actual endpoint scores. Given an ordinary integer cubic \(a_3z^3+a_2z^2+a_1z+a_0\), this is the standard fixed normalization \(z\mapsto 3a_3z+a_2\), \(\kappa=9a_3a_1-3a_2^2\), with scores scaled by \(27a_3^2\); the finite bad normalization primes do not enter the native bank.

## 1. Paid global exclusions

One may discard a fixed bounded interval of normalized roots and work on the one-sign tail, on which \(P\) is injective. For each fixed excluded root, fixing the three same-tuple companions, then two opposite-tuple roots, leaves a nonzero signed binary cubic score; the standard binary divisor factorization costs \(O_\epsilon(M^\epsilon n^5)\) over all fixed excluded roots. Binary differences are nonzero on disjoint roots and binary sums are nonzero on this tail. To exclude \(u_i=\pm u_j\) or any bounded value of \(|u_i|\), fix the actual source quartet and one freely varying target coordinate. A second target coordinate is fixed by the raw relation, and the remaining two again form a nonzero signed binary cubic score, so the total is \(O_\epsilon(M^\epsilon n^5)\). In particular take
\[
 u_i\ne0,\quad u_i^2\ne u_j^2\ (i\ne j),\quad u_i^2/4+\kappa/3\ne0
\]
and discard \(|u_i|\le B_\kappa\) with a fixed \(B_\kappa\) large enough that \(v^2-vw+w^2+4\kappa\ne0\) whenever \(|v|,|w|>B_\kappa\).

The exact layers \(C=0\) and \(C+4\kappa S=0\) each cost \(O_\epsilon(M^\epsilon n^4)\). Indeed, choose two slots \(i,j\) for which \(v=e_i u_i,w=e_j u_j\) have the same sign (there is always such a pair). Fix the two **other actual chords**, a total of \(O(n^4)\) choices. The first layer fixes nonzero \(v^3+w^3\), and the second fixes nonzero \(v^3+w^3+4\kappa(v+w)\); it does not matter if the chosen same-sign slots are in different shores. In either case
\[
 v^3+w^3+\lambda(v+w)=(v+w)(v^2-vw+w^2+\lambda),\qquad \lambda=0\text{ or }4\kappa ,
\]
so the ordered \(v,w\) lie in a divisor-size list. With all four shifts known, \(Q=0\) fixes a binary definite quadratic norm in the two remaining centered roots. Multiplying by \(4\) clears the half-integers. Outside the zero norm, the standard imaginary quadratic ideal divisor count is uniform since the norm and the coefficients have polynomial height. At zero there is at most one pair. Recover the target roots by their actual shifts. In all these cuts \(p,q\) attach only as divisors of the original nonzero \(t,J\). Thus the stated fifth-scale budget includes the original markings.

## 2. Geometric integrality, including the boundary

On the retained set \(Q\) has rank five over \(\mathbf C\). At infinity \(W=0\) the two equations are diagonal. A singular point of their intersection in \(\mathbf P^3\) would satisfy \(X_i=\lambda u_i\) on its nonempty support, with \(\lambda\ne0\), and consequently \(\sum_{i\text{ in support}} e_i u_i^3=0\). No support of size one works; size two would give \(u_i=\pm u_j\); size three is ruled out by Fermat for exponent three, also for signed integers; size four would give \(C=0\). The quadric at infinity is smooth, and the diagonal cubic is not a multiple of it (compare coefficients of \(X_i^2X_j\)). Thus the infinity section is a smooth complete intersection curve. It is connected by the complete intersection Koszul sequence, hence geometrically integral.

The full section is a pure-dimensional complete intersection, again by irreducibility of the quadric and the boundary calculation. Every surface component meets the hyperplane at infinity in a curve and the full surface is smooth there by the same Jacobian criterion. Therefore only one geometric component can meet the integral boundary, and there is no other component. The complete intersection is unmixed and generically reduced, so it is geometrically integral.

## 3. Isolated affine singularities, all of type \(A_k\)

On \(Q=0\), affine singularities of \(G=0\) are critical points in the smooth affine quadric. The Lagrange multiplier \(\mu\) gives, with \(d=\kappa/3\),
\[
 X_i^2-2\mu u_iX_i+u_i^2/4+d=0,\qquad
 X_i=\mu u_i+r_i,\qquad r_i^2=(\mu^2-1/4)u_i^2-d .
\tag{2}
\]
Substitution in \(Q=0\) gives **exactly**
\[
 6\mu^2 C+6\mu\sum_i e_i u_i^2 r_i-C/2=0.
\tag{3}
\]
In particular a solution has \(\mu\ne0\). The four polynomials for \(r_i^2\) have simple, pairwise disjoint zeros: their normalized squared root values \(1/4+d/u_i^2\) are nonzero and distinct. Consequently the four square classes in \(\mathbf C(\mu)^\times/\mathbf C(\mu)^{\times2}\) are independent, by taking valuations at their simple zeros. In the resulting multiquadratic field, flipping just one \(r_i\) shows that the left side of (3) is not zero. Its norm is a nonzero polynomial in \(\mu\), since each \(r_i\) is integral over \(\mathbf C[\mu]\). Each conjugate has growth \(O(|\mu|^2)\) at infinity, so the norm has degree at most \(32\). Any possible affine singularity therefore belongs to finitely many Lagrange multipliers and the corresponding finite root choices in (2). This proof does not hold the original roots real or assume that a virtual singular point is an actual record.

The Hessian on the tangent space of the affine quadric is the restriction of
\[
 \operatorname{Hess}(G-\mu Q)=6\operatorname{diag}(e_i r_i).
\tag{4}
\]
If all \(r_i\ne0\), its restriction to a codimension-one space has rank at least two. If one \(r_i=0\), it is the only one, and the normal to the quadric has \(i\)-th coordinate \(6e_i u_iX_i=6e_i\mu u_i^2\ne0\). Thus in that case the tangent space is a graph over the three other directions and the restriction has rank three. By the analytic splitting lemma an *isolated* hypersurface singularity with these ranks is either an ordinary node or has normal form \(w_1^2+w_2^2+w_3^{k+1}\) over \(\mathbf C\), i.e. \(A_k\). One can also bound \(k\) uniformly: when all \(r_i\ne0\), the analytic critical scheme on the smooth quadric is isomorphic to the Lagrange critical scheme (the multiplier is uniquely and regularly determined), (2) solves all four \(X_i\) as analytic functions of \(\mu\), and the remaining equation is (3); its local order is at most that of the norm, hence at most \(32\). Rank three is \(A_1\).

The isolated Du Val resolution of this projective complete intersection is a K3: adjunction gives trivial canonical class; the Koszul sequence gives \(H^1(\mathcal O)=0\); and the rational double points are rational and crepant. This upgrades the original [nondeep smooth section](support-true-four-shift-barycentric-smooth-k3.md) without assuming the small-prime normalized shift still has a barycentric direction in the all-deep case.

## 4. Arithmetic consequences that survive the resolution

Let \(\pi:\widetilde V\to V_{u,t}\) be the minimal resolution and \(L=\pi^*\mathcal O(1)\). For every geometric line or irreducible conic \(E\) on the original surface, \(E\) is a smooth projective rational curve in its own right. The map from its open smooth-locus portion to \(\widetilde V\) extends on \(E\) by properness. As a section of the separated map \(\pi^{-1}(E)\to E\) it is a closed immersion, so is the smooth strict transform \(\widetilde E\). Adjunction gives \(\widetilde E^2=-2\) and \(L\cdot \widetilde E=d\in\{1,2\}\).

The Hodge index form is negative definite on \(L^\perp\), since \(L^2=6>0\); the geometric Picard rank is at most \(20\). With the positive metric defined by negating the form, the classes \(\widetilde E-(d/6)L\) lie on a sphere of radius \(\sqrt{2+d^2/6}\). For different curves of the same degree their squared distances are \(4+2\widetilde E\cdot\widetilde E'\ge4\). Unit-ball packing bounds the number of such curves by an absolute constant, uniformly even when the projective section is not smooth. Every one contains \(O(n)\) actual sparse-root points. For Hodge index and the Picard rank facts see [Huybrechts, *Lectures on K3 Surfaces*, Picard Group](https://www.cambridge.org/core/books/abs/lectures-on-k3-surfaces/picard-group/0FFE84C56E2FA804CCAB4B5BEAD80B0E).

This is the only low-degree-curve input of the existing [fixed-address native-congruence determinant proof](support-true-four-shift-k3-native-congruence-determinant.md). The projection, birationality, and sextic leading monomial in that proof require geometric integrality but not smoothness: the center lies off \(Q,G\), and the image has leading \(x_3^6\) because \(u_3\ne-u_4\). Coordinate \(x_4\) cannot be constant on this nondegenerate complete intersection, so the same quadratic/cubic root-sum argument still proves birationality. The genuine native upper score change \(J\equiv0\bmod q\) keeps the same leading binary quadratic when \(q\nmid\gcd(u_1,u_2)\). Thus outside the stated fifth-scale exception, the bound
\[
 \#\{\text{actual roots at }u,t,q\}
 \ll_\epsilon M^\epsilon\bigl[n+\max(1,K)^2+\max(1,K)M^{1/3}\bigr],\qquad
 K=M^{1/\sqrt6}q^{-1/(4\sqrt6)},
\]
extends to the nonpure all-deep part under the same native-prime unit condition; in the unmarked case take \(q=1\). The old \(O(M^\epsilon n)\) bound remains stronger if the native mask itself gives raw injectivity. This is not a uniform statement about good reduction modulo a given small or native prime.

Separately, any singular point that **is** one of the true source tuples can already be removed at \(O_\epsilon(M^\epsilon n^4)\). For fixed actual \(x\) on the regular tail, affine gradient proportionality is \(\nabla F(y)=\lambda\nabla F(x)\); hence \(y_i^2=\lambda(x_i^2+d)-d\). As functions of \(\lambda\), the four linear radicals again have pairwise distinct branch zeros, since \(d\ne0\) and actual \(x_i^2\) are distinct. The exact equation \(F(y)=t\) is
\[
 \sum_i e_i[\lambda(x_i^2+d)+2d]\,y_i-t=0.
\]
Its norm under independent flips is a nonzero bounded-degree polynomial, so only boundedly many actual \(y\) are possible for each \(x\). This last arithmetic assertion is narrower than the geometric form needed for determinant, which admits virtual singularities.

## 5. Exact regression and boundary of the result

The [regression](../experiments/true_four_shift_du_val.py) symbolically checks (1)--(4) and exhibits an affine ordinary node with \(\kappa=-3,\ u=(50,102,5,108),\ t=-4,\ \mu=1/2,\ X=(26,52,7/2,53)\). This is a genuine **algebraic** virtual singularity of the retained directional surface family; it is not asserted to come with large native marks or a growing true-support family.

The remaining scalar task is a global weighted aggregation over the actual full displacements, scores, and native selectors, or a genuinely supplied lower-dimensional exact carrier. A Du Val K3 bound at a single address does not force such a carrier.
