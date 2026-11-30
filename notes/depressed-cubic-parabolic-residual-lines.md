# Parabolic residual lines for a depressed cubic with a linear term

The [height-free pure-cube argument](all-parabolic-fibres-via-fano-and-quartic-height.md) has a useful coefficient-uniform part which does not require a Fermat threefold. This note separates that part from the Fano-rank argument, which does **not** currently transfer.

Let \(f(z)=z^3+kz\) in signed coordinates, with \(k\in\mathbb Z\) of polynomial height. At \(d\ne0\) consider
\[
 X_{k,d}:\quad \sum_{i=1}^4 z_i^3+k T^2\sum_{i=1}^4 z_i=dT^3.
\]
Use actual points \(T=1\) with four distinct absolute values in \(A\subset[1,M]\), \(n=|A|\), as in the pure-cube case. We count actual points on geometrically integral rational parabolas, and require each point to lie on no rational affine line in \(X_{k,d}\). We may assume that \(X_{k,d}\) is smooth: its affine singular points require \(3z_i^2+k=0\) for all \(i\), giving at most five levels for any fixed \(k\), and its Fermat infinity section is smooth. The finitely many exceptional actual levels cost \(O_\eta(M^\eta n^4)\) in square mean by the usual binary-score bound (on the monotone sign piece of the actual input). Allow a fixed polynomial-height bound on \(|d|\) as well.

Four unconditional assertions:
1. For **each supplied residual rational line \(L\)** of any height, all its parabolic actual points on this level together have size \(O_\eta(M^\eta n)\).
2. **All** residual lines with a support-two direction at infinity may instead be allowed together: the same \(O_\eta(M^\eta n)\) bound holds, with no line supplied or height assumption.
3. Among support-four residual directions lying on a geometric Fermat line at infinity, at most \(O_\eta(M^\eta H^{2/3})\) directions of projective integer height \(\le H\) can occur at this exact \(d\). For \(H\) of polynomial height these directions contribute together \(O_\eta(M^\eta n H^{2/3})\) actual points. This does not control the whole high-height stratum.
4. Every rational support-four infinity direction carries at most six actual residual lines at a fixed nonzero level. Off the geometric Fermat lines, all directions of height \(\le H\) together therefore contribute \(O_\eta(M^\eta n H^{4/3})\) for polynomial-height \(H\).

## 1. Uniformity in an individually supplied line

The cubic threefold has the same leading Fermat surface at infinity, and the new term has no quadratic or cubic contribution in the affine coordinates of an infinity plane section. A residual line at infinity would be one of the three rational Fermat cancellation lines. In a plane through such a line the two signed pair sums are fixed, both nonzero at a four-distinct point of the prescribed signs. Its residual affine section has nondegenerate binary quadratic highest part \(3h u^2+3j v^2\), not a double infinity point; the \(k\) term does not change this. Thus a contributing residual \(L\) is affine.

For a polynomial-height affine \(L\), its parabolic planes with one actual line-free point are counted by the [same infinity projection](parabolic-residual-line-uniform-directions.md#2-a-uniform-count-of-parabolic-planes-per-bounded-height-line): that calculation only uses the branch quartic of the fixed Fermat surface at infinity, or its explicit genus-one or genus-two model on the special directions. In the elliptic degeneracies, an actual line-free point together with \(L\) again gives a polynomial-height plane, hence polynomial-height infinity point. Thus at most \(O_\eta(M^\eta)\) planes actually contribute, with \(O(n)\) points each by degree-two slicing.

For an arbitrary-height support-four direction, project the threefold through \(L\) and cut by the quartic cone \(D_\ell=0\) of the [height-free argument](all-parabolic-fibres-via-fano-and-quartic-height.md#2-a-fixed-residual-line-needs-no-a-priori-height-bound). Both the quartic's geometric integrality and its degree are properties of the same Fermat infinity surface. The only uses of the affine cubic in that argument are: a plane through \(L\) has a residual conic (smooth threefold has no plane); a generically singular residual parabola has no rational affine line-free point on its open base; and the cubic coefficients have polynomial height in the height-recovery step. All hold for \(X_{k,d}\). Thus either the singular conic case gives a bounded-degree curve cut, or the geometrically integral \((3,4)\) complete intersection applies. Its low-height quartic evaluation relation again gives either a bounded-degree curve cut or a polynomial-height recovery of \(L\) from its singular locus. In the latter case only the **per supplied bounded-height line** count is needed; no counting of all Fano lines is used here. The support-two case is included in §2 below. This proves assertion 1.

## 2. All sparse infinity directions at once

Up to permuting signed slots, a support-two residual direction is \(\ell=(1,-1,0,0)\), and the corresponding line is \((t,-t,u,v)\), by the vanishing quadratic coefficient in the affine expansion. In particular
\[
                         u^3+v^3+k(u+v)=d.                   \tag{1}
\]
A nondegenerate actual point \(x\) on the parabola has \(h=x_1+x_2\ne0\). As before the doubled infinity point \(V\) cannot be \(\ell\) (triple contact would require \(h=0\)). Also \(V_1^2=V_2^2\); the canceling choice makes the joining infinity line a Fermat line or the same direction, which is excluded by the extra component or triple contact. Hence \(V=(1,1,a,b)\) after normalization with
\[
                   2+a^3+b^3=0,\qquad
 a=2(x_3-u)/h,\quad b=2(x_4-v)/h.                            \tag{2}
\]
To bound its height uniformly without knowing the line, combine (1) with \((x_3-u)^3+(x_4-v)^3=-h^3/4\) from (2). Their sum is a nonzero degree-two polynomial in \(u,v\), since \(x_3,x_4\ne0\) occur as its quadratic coefficients. The first plane cubic is geometrically irreducible for every \(k,d\ne0\): in \(U=u+v,W=u-v\) it becomes \(3U W^2+U^3+4kU-4d=0\), whose quadratic-over-\(\mathbb C(U)\) ratio has a simple pole at \(U=0\); primitivity in \(U\) follows from \(d\ne0\). Thus the intersection is finite and fixed-degree elimination bounds the rational heights of \(u,v\), hence \(a,b\), by \(M^{O(1)}\). By [Tran's plane cubic estimate](https://arxiv.org/pdf/1605.07856), the fixed smooth elliptic cubic \(2+a^3+b^3=0\) has only \(O_\eta(M^\eta)\) rational points of this height. Here its rank is fixed, so the theorem with a sufficiently large fixed descent integer gives the required arbitrary small power.

Crucially, for each such **fixed** \(V\), the offsets \(u,v\) in (2) have a common denominator dividing \(D=2D_V\), where \(D_V\) is a common denominator for \(a,b\). Thus (1) counts only integer \(U_0=D u,W_0=D v\) in
\[
 (U_0+W_0)\bigl(U_0^2-U_0W_0+W_0^2+kD^2\bigr)=dD^3.
\]
There are \(O_\eta(M^\eta)\) signed choices of \(U_0+W_0\ne0\), and each gives a nonconstant quadratic for \(U_0\), with leading coefficient 3 in the parenthesis after eliminating \(W_0\). This counts every contributing sparse \(L\) in subpower total, without bounding the rank of the moving elliptic equation (1). The plane through \(L,V\) is then fixed. Degree-two slicing gives the asserted \(O_\eta(M^\eta n)\) actual points. The finite list of slot permutations changes only constants.

## 3. Matched support-four directions have a restricted cube class

If a rational support-four infinity direction lies on a geometric Fermat line, it admits a signed cancellation matching. Reorder signed slots so its primitive integral representative is \(\ell=(A,B,-A,-B)\), with \(AB\ne0,\ \gcd(A,B)=1\). An affine line based at \(z\) in this direction has no \(t^2,t\) terms in its score. With
\[
 h=z_1+z_3,\quad j=z_2+z_4,\quad s=z_1-z_3,\quad w=z_2-z_4,
\]
this says \(A^2h+B^2j=0,\ Ah s+B j w=0\). The linear \(k\) term contributes no slope because \(\sum_i\ell_i=0\). If \(h=0\), also \(j=0\) and the exact level vanishes, so \(h\ne0\). The equations therefore give \(s/A=w/B\); shift along the line to make both differences zero. Write \(h=B^2 t,\ j=-A^2 t\), with rational \(t\ne0\), so now
\[
  4d=(B^2-A^2)t\bigl[(B^4+A^2B^2+A^4)t^2+4k\bigr].         \tag{3}
\]
In particular \(A^2\ne B^2\). In the reduced expression \(t=u/v\), \(v>0\), put \(D_1=B^2-A^2\), \(D_2=B^4+A^2B^2+A^4\). Then
\[
                     4d\,v^3=D_1 u(u^2D_2+4kv^2).
\]
For any prime \(\lambda\nmid 6d\) dividing \(D_1\), \(\lambda\mid v\). Also \(\lambda\nmid uD_2\) because the fraction is reduced, \(\gcd(A,B)=1\), and \(\gcd(D_1,D_2)\) has only the possible prime 3. The bracket is a unit, so
\[
                    v_\lambda(D_1)=3v_\lambda(v).
\]
Since \(\gcd(B-A,B+A)\) divides 2, each \(B\pm A\) separately has cubefree part supported on \(6d\). Write \(B-A=C_-m_-^3,\ B+A=C_+m_+^3\), with positive cubefree \(C_\pm\) and signed nonzero \(m_\pm\). There are \(M^{o(1)}\) choices for \(C_-,C_+\) since they divide \(\operatorname{rad}(6d)^2\). If \(\max(|A|,|B|)\le H\) there are \(O(H^{1/3})\) possibilities for each \(m_\pm\). This proves the \(O_\eta(M^\eta H^{2/3})\) direction bound.

For each direction, equation (3) has at most three rational roots; the centers-zero normal form above recovers its at most three affine lines. When \(H\) is polynomial, the rational-root theorem makes their heights polynomial. Assertion 1 then yields the claimed \(O_\eta(M^\eta n H^{2/3})\) contribution. In the small-\(p\) both-open mixed inverse this prunes the support-two case and, on either side, the matched support-four range \(H^{2/3}\le n^{\delta-a-\xi}\) with fixed positive margin \(\xi\): choose the other block freely, fixing \(d\), and bound the actual marked labels by divisor-many per completed pair. This does not cover high matched directions, support-four directions off the Fermat lines, or the generic unstructured cubic fibre. The Fermat threefold's uniform Fano rank argument has not been proved when \(k\ne0\).

## 4. A bounded line multiplicity for every support-four direction

For arbitrary rational support-four \(\ell\) on the Fermat infinity surface, an affine line \(b+t\ell\) lies on the level exactly when
\[
 B_\ell(b)=0,\qquad 3Q_\ell(b)+k\sum_i\ell_i=0,\qquad
                     F(b)+k\sum_i b_i=d .
\]
The first two equations are the true coefficients of \(t^2,t\). Choose one linear complement to \(\ell\) inside \(B_\ell=0\) so that \(b\) is unique for the line. The induced \(Q_\ell\) on this plane is nondegenerate: \(Q_\ell\) is nondegenerate in four variables and \(\ell\) is the radical of its restriction to \(B_\ell=0\). The second equation is now a binary quadratic at a fixed level. If that level is nonzero, its affine curve is geometrically integral and is invariant under \(b\mapsto-b\). It cannot be contained in the third equation: its left side is odd in \(b\), while \(d\ne0\). At quadratic level zero, the two geometric linear components both contain \(b=0\), which fails the third equation. In either case Bézout gives at most six geometric solutions, and hence at most six rational lines. This avoids any general uniform rank hypothesis for a **supplied** direction.

A rational point on a geometric line of the Fermat surface is on one of the rational paired lines (the nonzero coordinate ratios must be rational cube roots of \(-1\)). Thus the other directions of height at most \(H\) number \(O_\eta(H^{4/3+\eta})\) by [Heath-Brown's rational point bound in this coplanar-rational-lines case](https://matwbn.icm.edu.pl/ksiazki/aa/aa79/aa7913.pdf). Combine the six-line bound with assertion 1 above. At polynomial height \(H\), absorb the small extra power of \(H\) into \(M^\eta\). This yields the claimed aggregate and an additional mixed prune for \(H^{4/3}\le n^{\delta-a-\xi}\) in the small-\(p\) inverse. It does not bound the unsupplied high-height directions.

## 5. The precise remaining Fano-rank input, for \(k\ne0\)

There are exactly **six** geometric Eckardt points on every smooth \(X_{k,d}\) here. This makes the arithmetic input for a full generic-\(k\) parabolic estimate quite explicit.

Write \(\Phi(z,T)=F(z)+kT^2\sum z_i-dT^3\). At a point \(P\) of a smooth cubic, the tangent section is a cone with vertex \(P\) only if the quadratic \(Q_P(Z)=D\Phi(Z)(P)\) vanishes on the tangent hyperplane \(D\Phi(P)(Z)=0\): on that hyperplane expand \(\Phi(Z+tP)=\Phi(Z)+t Q_P(Z)\). For a cone the section equation is independent of the vertex coordinate, so the quadratic is divisible by the tangent linear equation and has rank at most two.

If \(P=(v,1)\) is affine, its polar quadratic has four diagonal entries \(3v_i\), the last column's off-diagonal entries \(k\), and last diagonal \(k\sum_i v_i-3d\). Three nonzero \(v_i\)'s already give rank at least three. If some \(v_i\ne0\) and some \(v_j=0\), the \(i,j,T\) minor is \(-3v_i k^2\ne0\), again ruling out the cone. The all-zero \(v\) is not on \(X_{k,d}\). At infinity, \(P=(v,0)\) gives the diagonal polar \(\sum_i3v_i Z_i^2+k(\sum_i v_i)T^2\). Rank at most two forces support exactly two and \(\sum_i v_i=0\). Conversely each \(P=[e_i-e_j:0]\) gives the cone in \(z_i+z_j=0\), with base the smooth plane cubic
\[
 E_{k,d}:\ U^3+V^3+kT^2(U+V)=dT^3 .
\]
It is smooth whenever the threefold is smooth (a singular base point also gives a singular threefold point by filling the canceled pair with stationary opposite coordinates). Thus the classification holds over the algebraic closure and all six vertices are rational.

By [Roulleau, Lemmas 4 and 8](https://arxiv.org/pdf/1001.4855), the six elliptic curves of the Fano surface are exactly these cone families and their translated Albanese tangent directions are \(e_i-e_j\). A rational line at infinity gives the rational Albanese embedding. Taking three independent directions, the induced sum map from \(E_{k,d}^3\) yields a three-dimensional abelian subvariety up to isogeny. The quotient \(B^{(2)}_{k,d}\) is an abelian surface over \(\mathbb Q\). Thus the Albanese, up to rational isogeny, decomposes as \(E_{k,d}^3\times B^{(2)}_{k,d}\). In a rational Weierstrass chart for the elliptic curve, put \(x=T/(U+V)\), \(y=(U-V)/(U+V)\), then \(X=12dx\) and \(Y=36dy\), to get
\[
 E_{k,d}: \quad Y^2=X^3-12kX^2-432d^2 .
\]
For fixed nonzero \(k\), its \(j\)-invariant varies with \(d\); the fixed Fermat elliptic-power Kummer argument does not apply.

**Conditional reduction only.** If
\[
 \operatorname{rank}E_{k,d}(\mathbb Q)+
 \operatorname{rank}B^{(2)}_{k,d}(\mathbb Q)=o(\log M)
\]
uniformly in the allowed fixed power height range, then **all** parabolic actual points at a nonsingular nonzero \(d\) satisfy \(O_\eta(M^\eta n)\). Indeed the Fano surface has fixed degree in the Albanese theta polarization (its class is \(\Theta^3/3!\) in dimension five). [Uniform Mordell–Lang](https://arxiv.org/pdf/2105.15085) bounds the rational lines outside the six elliptic families by a subpower number; there is no abelian surface translate in the general-type Fano surface. Lines in the six families have support-two infinity directions and are already covered in aggregate by §2. Each remaining line uses §1, regardless of height. The required rank statement for the moving elliptic curve and the surface is **not** obtained here.
