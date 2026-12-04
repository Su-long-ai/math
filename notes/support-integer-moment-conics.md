# Exact nondegenerate conics through the two actual matching products

Use the same original fixed five-root prefix and literal integer completion as in [the exact line theorem](support-integer-affine-moment-lines.md):
\[
 F=f(y)+f(u)-f(v),\quad Y=x-y,\ U=x-u,\ V=x-v,\qquad
 q_1=Y(V-U),\quad q_2=U(V-Y).
\]
Work in the retained smooth signed cubic surface \(S\subset \mathbb P^3_{\mathbb Q}\), with \(\operatorname{Pic}(S_{\bar{\mathbb Q}})^{G_{\mathbb Q}}\otimes\mathbb Q=\mathbb Q H\). This includes \(\kappa\ne0\) with \(f(z)+F\) irreducible and the smoothness exceptions removed, by the [original Picard proof](support-nonpure-cubic-pencil-sections.md); it also includes the pure noncube \(F\ne0\) proved in the line note. Keep all literal score equations; only the additional moment-curve constraint is new.

**Theorem.** For any nondegenerate exact rational affine conic \(\mathcal D\) in the genuine \((q_1,q_2)\)-plane, the integer completion fibre has size
\[
                   \ll M^{1/6}(\log(2M))^{C},
\]
uniformly over all such conics and all original prefixes in this retained sector. The conic may be moved after any fixed actual pivot and have arbitrary rational slope and coefficients. Crucially the result includes parabola-type conics **tangent** to the target line at infinity, even in the three exceptional directions \(q_1,q_2,q_1-q_2\). No old weighted lower, actual conic supply, or count for excluded Picard sectors is asserted here.

## 1. The original projective moment map has no hidden base point

Let \(q_i^h\) be the homogeneous degree-two matching products in the three gap coordinates. The projective map
\[
                   q:S\longrightarrow\mathbb P^2,\qquad
                       [W^2:q_1^h:q_2^h]
\]
has no base point. At \(W\ne0\) this is immediate. At \(W=0\) the actual cubic is \(Y^3+U^3=V^3\). If \(q_1^h=q_2^h=0\), the four alternatives choose \(Y=0\) or \(V=U\), and \(U=0\) or \(V=Y\). In the first three alternatives two variables vanish and the cubic forces the third vanish; in the last all three agree and the cubic again forces zero. There is no projective point. Thus \(q^*\mathcal O(1)=\mathcal O_S(2H)\). Since this class is ample, no curve can be contracted; the projective morphism is finite (and dominates the target plane).

Pull back the projective closure of \(\mathcal D\). This is a Cartier divisor of class \(4H\) and total degree 12. A rational point belonging only to non-Galois-fixed geometric components belongs to an intersection of distinct conjugates, hence at most boundedly many such rational points can contribute. For a Galois-fixed geometric integral component \(C\), Picard rank one gives \(C=mH\) with integer \(m\ge1\): the scalar is integral by intersection with any geometric line of \(S\). Since the map is finite, \(C\) dominates \(\mathcal D\); on the normalization its degree is \(3m\), from
\[
          2\deg(C)=\deg(q|_C)\deg(\mathcal D)
                   =2\deg(q|_C).
\]
It suffices to exclude \(m=1\), the case of an actual plane cubic.

## 2. Two distinct target points at infinity: parity

Let \(W_{\mathrm{tar}}=0\) be the target line at infinity. Its pullback is **exactly** the divisor of \(W^2\); after normalization of \(C\) all multiplicities are even. If \(\mathcal D\) meets \(W_{\mathrm{tar}}\) at two distinct geometric points, each is simple. All ramification multiplicities of \(q|_C\) above either point are therefore even, so \(\deg(q|_C)=3m\) is even. Hence \(m\ge2\).

## 3. The target parabola chart and the candidate plane at infinity

Now \(\mathcal D\) is tangent to the target line at infinity. Its unique intersection is rational. Choose two rational independent affine-linear moment coordinates \(R,T\), where \(R=a q_1+b q_2\) vanishes in that direction, and \(T\) is complementary. A nondegenerate tangent conic is exactly
\[
                            T=p R^2+\ell R+s,\qquad p\ne0.
\]
Indeed its leading homogeneous part on the target infinity line is a nonzero scalar times \(R^2\); the coefficient of \(W_{\rm tar}T\) cannot vanish, since otherwise the full quadratic would factor geometrically in only \(W_{\rm tar},R\). Thus \(R\) has exactly a simple pole at the unique target infinity point. On the normalization of \(C\) it follows from \(q^*W_{\rm tar}=2C_\infty\) that
\[
                       \operatorname{div}_\infty R(q)=C_\infty ,
\]
with \(C_\infty\) the pullback of \(W=0\), multiplicities included. In particular the homogeneous source numerator \(R^h=a q_1^h+b q_2^h\) vanishes on the support of that divisor. On every branch at infinity its vanishing order equals the order of \(W\), since \(R(q)=R^h/W^2\) has exactly that pole order.

Suppose \(m=1\) so \(C=S\cap\Pi\) is a geometrically integral plane cubic for a rational projective plane \(\Pi\). Write \(\Lambda=\Pi\cap\{W=0\}\); it is a rational line because the original Fermat boundary is geometrically integral and cannot be this entire \(C\). Its intersection with the Fermat cubic is a rational effective divisor of degree three.

If \(a b(a+b)\ne0\), the boundary zeros of \(R^h\) are exactly the six directions from the line note. In particular they have no degree 1 or 2 point over \(\mathbb Q\), so a rational degree-three divisor supported there must have **three distinct** geometric points. The binary quadratic restriction \(R^h|_\Lambda\) vanishes at these three points and therefore identically. But \(R^h=V(aY+bU)-(a+b)YU\) is a nondegenerate plane conic in the infinity plane, with doubled-matrix determinant \(-2ab(a+b)\), so cannot contain a line. Contradiction.

## 4. The three exceptional directions

Up to scaling, an exceptional \(R^h\) is exactly one of
\[
 Y(V-U),\qquad U(V-Y),\qquad V(Y-U).
\]
If the Fermat intersection with \(\Lambda\) has three distinct points, the same binary quadratic argument gives that \(\Lambda\) is one of the corresponding two line factors. If it has repeated points, a repeated closed point must have degree one because it is part of a rational divisor of degree three. In each exceptional chart the only rational boundary zero is the expected one: \([0:1:1]\) for \(q_1\), \([1:0:1]\) for \(q_2\), and \([1:-1:0]\) for \(q_1-q_2\) (by the exponent-three Fermat theorem). No other rational zero can fill a remaining simple slot. Thus the repeated case is a triple flex, and \(\Lambda\) is its tangent line. For \(q_1\) and \(q_2\) these tangents are respectively \(V-U=0\) and \(V-Y=0\), already line factors. For \(q_1-q_2\) there is a single additional tangent \(Y+U=0\).

If \(\Lambda\) is a factor, its defining linear form is **constant** on the affine plane \(\Pi\). Then \(R\) is affine-linear there. The conic equation would have to hold identically on \(\Pi\), since its restriction \(T-P_2(R)\) has degree at most two and cannot vanish on the geometrically integral plane cubic without being zero. This never happens, as can be checked with the indicated complementary moment coordinate:
\[
\begin{array}{c|c|c|c}
R &\text{constant on }\Pi & T & \text{variable at fixed }R\text{ and its nonzero square coefficient in }T\\\hline
q_1 &Y=\lambda&q_2& U \text{ with }V-U\text{ fixed};\ +1\\
q_1 &V-U=\lambda&q_2& U \text{ with }Y\text{ fixed};\ +1\\
q_2 &U=\lambda&q_1& Y \text{ with }V-Y\text{ fixed};\ +1\\
q_2 &V-Y=\lambda&q_1& Y \text{ with }U\text{ fixed};\ +1\\
q_1-q_2 &V=\lambda&q_1& U \text{ with }Y-U\text{ fixed};\ -1\\
q_1-q_2 &Y-U=\lambda&q_1& U \text{ with }V\text{ fixed};\ -1
\end{array}
\]
The displayed choices keep \(R\) fixed also when \(\lambda=0\); if \(R\) is then constant on the entire plane, it already cannot dominate a parabola. Affine translations or scalings of \(R,T\) do not change the conclusion.

Finally \(\Lambda:Y+U=0\) implies a genuine constant \(y+u=C_0\) on the original affine plane. The only boundary point is \([1:-1:0]\) with \(Y-U\) a unit in a local homogeneous chart. Because \(R^h=V(Y-U)\) has order equal to the order of \(W\) on each normalized infinity branch, \(V/W\), hence the actual \(v\), is bounded there. Meanwhile \(y\) and \(u=C_0-y\) each diverge. If \(C_0\ne0\), then \(f(y)+f(C_0-y)\) has quadratic leading term \(3C_0y^2\), so cannot satisfy the actual score with bounded \(v\). If \(C_0=0\), the score reduces to \(f(v)=-F\) and the plane section is a union of lines over the algebraic closure, not a geometrically integral cubic. This last exceptional parabola is excluded too.

## 5. Integer count and scope

Every Galois-fixed geometrically integral component now has degree \(3m\ge6\), and the sum of degrees is at most 12. Apply [Binyamini–Cluckers–Kato, Corollary 8, equation (23)](https://arxiv.org/pdf/2401.03982) directly in the actual \(O(M)\) integer box of \((Y,U,V)\), and add the bounded nonfixed intersections. A degenerate but nonzero rational quadratic condition is also covered separately: if it splits into rational lines use the exact line bound, and if it is a conjugate line pair, a rational point lies in their intersection (or there are no affine rational points). The displayed theorem is uniform even if the rational conic coefficients are large; it uses the original prefix and score, not a probabilistic model of point labels. It does not say a large native family already supplies exact conics or a third independent measuring prime.

[Regression](../experiments/check_support_integer_moment_conics.js) checks the base-point algebra in finite fields, the six literal plane-factor restrictions and the exceptional score cancellation identity. Those checks illustrate, not replace, the characteristic-zero divisor and field arguments.
