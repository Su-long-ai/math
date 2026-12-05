# No constant tangent direction in the four literal horizontal recuts

For a generic actual source quartet, **every** rank-three linear projection of its four horizontal recuts has a three-dimensional image on the full true target cubic level. Equivalently, the four-word image hypersurface is not a cylinder in **any** constant direction. Source-adaptive slope choices are allowed. On an exceptional two-dimensional target surface, the correct replacement remains [rank-two dominance](./support-two-linear-recut-projections.md).

## 1. A common nondegenerate chart

Write the four genuine source-only recuts as
\[
 E_1=(x,y;u,v),\quad E_2=(x,u;y,v),\quad
 E_3=(v,u;y,x),\quad E_4=(v,y;u,x).
\]
They preserve the exact level \(t=f(x)-f(y)-f(u)+f(v)\). Let \(J_i,K_i\) be their two signed gaps, \(G_i\) the upper score and \(P_i=J_iK_i\). In target gap/score coordinates \((r,s,g)\), their literal words, up to the common harmless choice of overall signs, are
\[
 H_i=(g-G_i)a_i,\qquad
 a_i=a_i(r,s)=\frac{rs-P_i}{(r-J_i)(s-K_i)}.
\]
The full genuine cubic target projects dominantly and generically separably onto \((r,s,g)\): away from \(rs=0\), each real/native directed chord's head satisfies its true quadratic, since \(f(z)-f(z-r)=r(3z^2-3rz+r^2+\kappa)\) and the second target chord has exact score \(g-t\). The raw affine cubic is geometrically irreducible in characteristic \(>3\) (its leading homogeneous form is a smooth irreducible Fermat cubic in projective three-space); the generic quadratic pair is a finite separable lift. Thus it suffices to work on the full affine gap–score three-space. Neither property is assumed for a thin supplied target component.

Discard the following **uniform** proper bounded-degree source locus in characteristic zero and sufficiently large good characteristic: zero gaps; shared \(J_i\)'s or shared \(K_i\)'s; the four determinants in (2) below being zero. These tests depend on the actual source and not on the projection matrix.

## 2. Two successive independent pole tests

Let \(v\ne0\) be a vector in the kernel of a chosen rank-three output projection. If its image were nondominant then the four-vector of words \(H\), with its three formal derivatives, would satisfy identically
\[
 0=\det\bigl(v,a, (g-G)a_r,(g-G)a_s\bigr).                       \tag{1}
\]
This is a necessary differential condition in every characteristic, including when a dependent image's equation is inseparable in one designated coordinate. One can use the function-field dimension bound on the rank of differentials of the three projected functions.

At \(r=J_i\), only row \(i\) can have a pole. Its unique double-order coefficient in (1) comes from \(a_{i,r}\), and is a nonzero rational function of \(s,g\), since \(J_i\ne0\). Taking this coefficient gives
\(\det(v_{-i},a_{-i},((g-G)a_s)_{-i})=0\) after setting \(r=J_i\). No other row has an \(r\)-pole. At \(s=K_j\) for each \(j\ne i\), row \(j\)'s only double coefficient is the \(s\) derivative: it survives because \(K_j(J_i-J_j)\ne0\) and \(g\) is free. With \(k,l\) the two remaining rows, this gives
\[
       v_k a_l(J_i,K_j)-v_l a_k(J_i,K_j)=0 .
\]
For the three cyclic triples of the three remaining indices \((j,k,l)\), the relevant determinant, up to the indicated ordering, is
\[
 D_i=a_l(J_i,K_j)a_j(J_i,K_k)a_k(J_i,K_l)
      -a_k(J_i,K_j)a_l(J_i,K_k)a_j(J_i,K_l).                    \tag{2}
\]
Thus \(D_i\ne0\) gives \(v_{-i}=0\). Two indices already force \(v=0\). For nonvanishing as polynomials one can use just the actual pure source \((19,21,6,14)\), for which \(t=126\), the gap lists are \((-2,13,8,-7)\) and \((-8,7,2,-13)\), and, with the other indices in increasing cyclic order,
\[
       (D_1,D_2,D_3,D_4)=(-19/250,481/500,62/125,-91/500).
\]
There is also a factored identity for the first determinant. With \(A=J_1,B=K_1,C=J_2,D=K_2=C+B-A\), multiply (2) by
\[
       (A-C)(A+B)(A+D)(D+C)(-A-D)(A-C)
\]
(the product of directed \(J\)- and cyclic \(K\)-denominators); the result is
\[
       A(A^2+CD)(C+B)(A-C)(B-A).
\]
The proof needs no prime-dependent choice of this witness. The cleared nonzero polys depend only on actual gap differences; they do not vanish identically on any full level. Indeed \((J_1,K_1,J_2)\) vary independently there: after they are fixed, the change of the common raw translate leaves a quadratic with nonzero leading coefficient \(3(J_1-K_1)\) in the level equation.

## 3. What this pays on the original source

In characteristic zero, the bounded-degree exceptional source costs \(O(n^3)\) actual four-root rows by grid zero counting, and hence \(M^{o(1)}n^5\) actual eight-root matches (each nonzero exact \(t\) row has at most \(M^{o(1)}n^2\) actual opposite rows by the directed cubic divisor bound). The opposite zero-score subcase pays separately by pinning the two genuine roots with score \(t\) and letting the equality pair vary. The standard \(t=0\) scalar contribution already costs \(M^{o(1)}n^4\).

On a **typical independent small measuring prime**, use only the diffuse three-dimensional source and target stock with actual raw residue cap \(p^{-3+\eta}\) as in [the carrier cut](./support-raw-three-slot-hot-carrier.md). The bad sources cost \(O(p^2)p^{-3+\eta}\) on each such source piece. For every remaining source, every choice of rank-three projection, and any fixed-degree nonzero polynomial in its three outputs, the target zero set is proper and uniformly bounded degree on the full raw cubic, hence has \(O(p^2)\) raw residue cells. The relative target cost is \(O(p^{-1+\eta})\), with the true \(|\mathrm{piece}|/B_t\) and \(B_t^2/T\) weights retained. This applies to a menu (sum the individual incidence costs); coefficients and rank-three linear choices may depend on the **whole** actual source. If a level/generic reduction was not diffuse, no three-dimensional conclusion was inferred. The algebra and the cap do not claim the same estimate for a prime nominated because it divides that level.

This is a collective geometry receiver. It does not give low-complexity forecasts on arbitrary scalar excess, guarantee uniformity over the full \(p^4\) output alphabet, or price a varying prime name. See [finite pole and rank tests](../experiments/check_support_three_recut_projections.js).
