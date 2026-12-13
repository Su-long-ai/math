# Fully multi-affine degree-nine fibres: true coefficient lines

**Conditional stratum payment, not a bound on the unrestricted moment.**
This closes the fully multi-affine case left out of
[connected degree-nine cubic colours](original-connected-ninth-fibre-cubic-colours.md).
Retain the genuine signed roots and original weights from
[the true quadric colours](https://github.com/Su-long-ai/math/blob/3b8e0657/checkpoints/original-quadric-anchor-colours.md).
At critical height \(M\le n^{2+o(1)}\) and fixed excess
\(T\ge n^{5+\delta}\), this note pays a substantial stock on supplied
irreducible class-three cuts with all four heads geometrically connected
of degree nine, **provided their common cubic gauge is fully
multi-affine**. Here fully multi-affine includes lower terms, not merely
the homogeneous top. The signs are absorbed in the individual roots;
the proof needs signed height and the same tail transfer, not positivity.
It needs no extra prime or both ends of a secant.

## 1. One genuine affine coefficient line per level

Use the transfer at a chosen head \(i\). After dropping the bounded
exceptional anchors per level and performing the usual dyadic choices,
one actual geometrically integral rich ninth-degree curve is selected
at each of \(N\) true ternary totals \(K\). Write \(R\le r_H<2R\) for the
same original multiplicity dyad at every head, \(Q_0=T/R^2\), and
\(L=n^{o(1)}\) for absorbable losses. The transfer gives
\[
 Nrs\ge T/(LR),\quad Nr\le n^3,\quad
 s\ge T/(LRn^3),\quad R\ge T/(Ln^4),\quad R\le Ln^2,\quad
 r\le Lr_*,\quad r_* = \max(1,M^{1/9}),
 \qquad I\ge Ns/L.                                                   \tag{1}
\]
These are the same bounds as in the connected ninth-fibre note,
with re-selection after any restriction, not simultaneous
regularization at four heads.

Write each supplied genuine affine cut, up to one nonzero scalar,
\[
 P_H(X)=\sum_i U_i\prod_{j\ne i}x_j
           +\sum_{i<j}B_{ij}x_ix_j+\sum_i b_i x_i+c .
                                                                        \tag{2}
\]
Every \(U_i\ne0\); if \(U_i=0\) its affine head slice would have
degree at most two and hence each component degree at most six.
At head \(i\), divide by \(U_i\). The seven lower coefficients of the
specialized ternary polynomial trace a physical nonconstant affine
line \(\ell_{H,i}\subset\mathbb R^7\) as \(x_i\) varies. Its derivative
in the three quadratic coordinates has the nonzero entries
\(U_\ell/U_i\), with \(\ell\) the omitted surviving slot.
The selected ternary curve at its true \(K\) determines its
normalized coefficient vector \(t_K\). Indeed a second degree-three
equation would have to cut the same degree-nine divisor on the
ternary cubic surface, so differs by a scalar and possibly a multiple
of the score cubic; square-free gauge excludes any nonzero score
multiple. This uses the connected ninth-degree (nonexceptional)
specialization, not the vanishing of an arbitrary cubic on a few
sample points.

Choose a generic real linear map \(\pi:\mathbb R^7\to\mathbb R^2\)
that preserves nonzero directions, distinguishes all the finitely
many distinct coefficient lines, and is injective on all distinct
selected coefficient vectors. Each is an avoidable proper algebraic
condition on \(\pi\). For head \(i\), write the line as \(a_H+v_H x\),
with \(v_H\ne0\), where \(x\) is the true signed deleted root. Lift the
mark \((K,t_K)\) to \((\pi(t_K),K)\), and each physical level to
\[
              C_H=\{(\pi(a_H+v_H x),\,H-g(x)):x\in\mathbb R\},
                \qquad g(x)=x^3+\kappa x .                            \tag{3}
\]
Every actual incidence survives. These are distinct genuine cubic
graphs along projected lines. For a fixed line coordinate \(z\) they
are \(K=H-g(a z+b)\), \(a\ne0\); the real cubic leading coefficient
determines \(a\), the quadratic coefficient determines \(b\), and
the constant then determines \(H\). In particular this is not
a multiset of repeated physical curves.

## 2. Three degrees of freedom and the ruled surfaces

Apply [Sharir–Solomon, Theorem 1.4](https://arxiv.org/pdf/2007.04081#page=7)
to the family of all (3). The family is constructible over
\(\mathbb C\) of fixed complexity, and the degrees-of-freedom
condition in that theorem is on real points (their §1.3).
Indeed use the two standard affine charts for the projected line,
parameterized by its slope and intercept; in either chart the last
coordinate is a graph \(Az^3+Bz^2+Cz+D\) with \(A\ne0\) and
\[
             (3AC-B^2)^3=27\kappa^3 A^4 .                             \tag{4}
\]
Over \(\mathbb C\) this equation, with the nonvanishing guard, is
exactly the coefficient image of \(H-g(a z+b)\): choose
\(a^3=-A\) and \(b=-B/(3a^2)\), using one of the three choices of
\(a\) to realize \(3AC-B^2=3\kappa a^4\) when \(\kappa\ne0\);
the constant then defines \(H\). When \(\kappa=0\) the same identity
gives \(C=-3ab^2\) for every cube-root choice. Over \(\mathbb R\),
the real cube root gives exactly the real family. The chart is an
algebraic coefficient chart for the curve cut out by the projected
line and the cubic graph; it is of constant complexity in the
usual algebraic parameter space for fixed-degree curves.

Two distinct curves meet at most three times. Three distinct real
points on one curve have distinct projected line coordinates
\(z_1,z_2,z_3\), fixing the projected line. The cubics through the
given data have the interpolation expression
\[
            Q(z)+A(z-z_1)(z-z_2)(z-z_3),\qquad \deg Q\le2.
\]
The coefficient of \(A^2\) in \(3AC-B^2\) is
\(3\sum_{i<j}z_i z_j-(\sum_i z_i)^2
=-\frac12\sum_{i<j}(z_i-z_j)^2\ne0\).
Thus (4) is a nonzero polynomial of degree six in \(A\) and gives
at most six curves. If the projected points are not collinear with
distinct coordinates, there is no curve. This checks the real
three degrees of freedom uniformly, including \(\kappa=0\).

Here is the required bound for infinitely ruled irreducible
surfaces, even for rulings by the complexified family. If the
projection to the coefficient plane is not dominant, any such
surface containing a member projects onto its line, and by
irreducibility is the vertical plane over that line. It only
contains labels of one original physical coefficient line type.
Otherwise at a generic smooth point the surface is locally the
analytic graph \(K=F(t_1,t_2)\) (generic separability in
characteristic zero). For a fixed line direction through that
point, its vertical plane meets the surface in only finitely
many curve components, since the entire irreducible surface
is not that plane. Infinitely many ruling curves thus give
infinitely many projected directions. The fourth directional
derivative of \(F\), a binary homogeneous polynomial of degree
four, vanishes in them all since all rulings have cubic last
coordinate. The same holds at generic nearby points. All fourth
partial derivatives therefore vanish identically on an analytic
open set, giving one polynomial \(F\) of degree at most three;
by irreducibility the surface is this polynomial graph.

Expanding \(F(t+zv)=F(t)+A_1(v)z+A_2(v)z^2+A_3(v)z^3\), at
every generic \(t\) equation (4) forces the directional identity
\[
 (3A_1 A_3-A_2^2)^3=27\kappa^3 A_3^4                              \tag{5}
\]
in \(v\), because it holds in infinitely many directions.
Here \(A_3\ne0\) is independent of \(t\). If \(\kappa\ne0\), the
factor multiplicities in (5) give \(A_3=cL_1^3\) for a fixed
linear \(L_1\). Then \(L_1\mid A_2\); dividing by \(L_1^2\)
and reducing modulo \(L_1\) once more gives \(L_1^2\mid A_2\),
and finally \(L_1\mid A_1\). If \(\kappa=0\), \(A_3\) cannot
have three distinct linear factors: it divides \(A_2^2\).
The case \(A_3=c L_1^2 L_2\) with \(L_2\) not proportional to
\(L_1\) gives \(A_2\) proportional to \(L_1L_2\) (possibly zero)
and \(A_1\) proportional to the fixed \(L_2\) at every such \(t\).
That would make \(F\) univariate in \(L_2\), contradicting this
cubic part. For \(A_3=cL_1^3\), again \(A_1\) is divisible by
\(L_1\). In all cases \(F=F_0(L_1(t))\) is univariate in a fixed
linear coordinate. Every contained **real** marked graph (3) must
have the same \(H\): the fixed polynomial \(F_0\) is represented
as \(H-g(a z+b)\) with \(z=L_1(t)\). Even if this coordinate
is complex, \(H\) is unique: for \(\kappa\ne0\) the same coefficients
fix \(a^3,a^4\) and then \(a,b,H\); for \(\kappa=0\), replacing
\(a\) by a cube-root multiple replaces \(b\) by the same multiple,
so \(b^3\) and \(H\) are unchanged. Hence a nonvertical infinitely
ruled surface contains at most one true label.

## 3. A small palette of heavy physical lines

The incidence theorem, with \(q\) the maximum occupancy on an
infinitely ruled surface, reads
\[
 I\ll N^{3/7}Q_0^{6/7}+N^{3/5}Q_0^{2/5}q^{2/5}+N+Q_0 .
\]
Let
\[
 J_1=n^\eta\left(1+\frac{r_* n^{9/2}}{\sqrt T R^{3/2}}\right)
\]
with sufficiently small fixed \(\eta>0\). Call a coefficient line
heavy if it carries more than \(Q_0/J_1\) labels in the eligible
stock. There are at most \(J_1\) heavy lines. If the light labels
alone carried a substantial stock, apply (1) to that stock. Its
ruled-surface parameter is at most \(\max(1,Q_0/J_1)\).
When \(Q_0/J_1<1\) there are no light labels. If the selected
number of active curves is at most \(Q_0/J_1\), one may use
the planar projection clause in the incidence theorem, or
simply apply the theorem to the selected labels padded up
to \(\lceil 2Q_0/J_1\rceil\) by generic distinct family curves.
The generic added curves have distinct projected lines and
can be taken with all their normalization levels \(H\) distinct
from each other and from the retained levels. Thus the maximum
occupancy is still at most \(\max(1,Q_0/J_1)\), the padded
size is \(O(Q_0)\), and the strict \(q<|\mathcal C|\) holds.
This padding is only an incidence upper bound, not a claim
of extra true labels.

The terms \(N+Q_0\) are negligible by (1):
\(s\gg n^\delta/L\) and \(Q_0/(Ns)\le Lr_*/R\).
For the leading term, (1) gives
\[
 \frac{N^4s^7}{Q_0^6}
 \ge \frac{TR^5}{Lr_*^4 n^9}
 \ge \frac{T^6}{Lr_*^4 n^{29}}
 \ge \frac{n^{1/9+6\delta}}L.
\]
The other term would require \(N^2s^5/Q_0^4\ll L/J_1^2\).
But (1) gives
\[
             \frac{N^2s^5}{Q_0^4}\ge \frac{TR^3}{Lr_*^2 n^9}.
\]
The definition of \(J_1\) contradicts this, absorbing \(L\) in
\(n^\eta\). Therefore on any substantial substock only
\(LJ_1\) coefficient-line types are needed at this head. We
may then restrict again and repeat at a different head, with the
same original \(R,T,Q_0\).

## 4. Two line colours recover the whole physical cut

Choose distinct heads \(i,\ell\) and complementary slots \(j,k\).
The direction of each line, read in its three quadratic positions,
gives the ratios among the three \(U\)'s other than the head.
The two three-element lists overlap in two nonzero coefficients.
Thus two line types fix every \(U_i\) up to one joint nonzero scalar.
Use that scalar to put all coefficients in the same scale.

The shared coefficient vector in \((x_j,x_k)\) when both deleted
variables are set to zero is a point on both projected coefficient
lines (projection here means retaining the four coordinates
\(x_jx_k,x_j,x_k,1\), not \(\pi\) of (3)). The directional
vectors of these two shared affine lines are, respectively,
\[
       (U_\ell,B_{ij},B_{ik},b_i),\qquad
       (U_i,B_{\ell j},B_{\ell k},b_\ell).
\]
If these are not proportional, their intersection gives a unique
point. Since the first coordinates of both directions are nonzero,
this selects exactly one full point on each known coefficient line,
the two actual intercepts at the formal heads \(0\). The intercepts
give all coefficients not involving both heads, and the known drift
in the linear \(x_\ell\) position at head \(i\) gives \(B_{i\ell}\).
Its scaling is fixed by the known nonzero drift \(U_\ell\).
Hence the two line types determine \(P_H\) up to scale.
Restrict once to one such ordered pair of heads if some pair works.

It remains to consider the case that all six shared directional
pairs are proportional. For \(u_i=1/U_i\), symmetry gives
\(B_{ij}=\tau u_i u_j\) for a common \(\tau\), and \(b_i=\rho u_i\)
for a common \(\rho\). Indeed for each fixed \(j\),
\(U_iB_{ij}\) is then independent of \(i\ne j\), and exchanging
\(i,j\) makes \(U_i U_j B_{ij}\) constant; likewise
\(U_i b_i\) is independent of \(i\). Write \(Z_i=u_i x_i\);
for \(\lambda=\prod_iU_i\ne0\), the normalized cut becomes
\[
     \lambda^{-1}P_H=e_3(Z)+A e_2(Z)+B e_1(Z)+C .
\]
Two head lines again determine the loading ratios, with one common
normalization chosen. In these loaded coordinates the line of
coefficients of \((e_2,e_1,1)\) away from one head is precisely
\[
                (Z_i+A,\quad A Z_i+B,\quad B Z_i+C).
\]
Its direction, normalized by its first coordinate, is \((1,A,B)\).
The unique point on it with first coordinate \(A\) then gives \(C\).
So even the proportional case yields at most \(LJ_1^2\) full
physical polynomials after restriction to two palettes.

## 5. Pay fixed complete cuts on the true grid

A full \(P_H\) above can be taken rational of coefficient height
\(M^{O(1)}\), irrespective of the supplied initial coefficient
height. In the fixed multi-affine monomial space, take evaluation
minors on the true retained words. They give a polynomial-height
nonzero rational vector. A nonzero such polynomial not vanishing
on \(W_H\) intersects it properly in a bounded-degree curve,
with \(O(n)\) grid points by a generic choice of a nonconstant
coordinate on each curve component. Each eligible \(H\) has
\(\gg R/L\gg n\) marks (we may keep the original eligible
levels when forming coefficient-line types); hence the rational
minor vector must vanish on \(W_H\). Its class is exactly the
given class three and the complete cubic score is excluded by
the square-free gauge, so it equals \(P_H\) up to scale. In
particular \(P_H\) is geometrically irreducible in the ambient
affine space: any factor of degree one or two that contained the
irreducible \(W_H\) would contradict its true degree nine,
because the score cubic is irreducible and not a factor of a
lower-degree polynomial.

For each fixed such polynomial, fix \(x,y\) and write
\[
         A(x,y)zw+B(x,y)z+C(x,y)w+D(x,y)=0 .
\]
The polynomial \(A\) is nonzero (indeed its two linear
\(x,y\) coefficients in the fully multi-affine case are nonzero).
Also \(BC-AD\ne0\) as a polynomial: otherwise the bilinear
form factors over \(\mathbb Q(x,y)\), and primitivity and
Gauss's lemma factor it in the polynomial ring, contrary to the
preceding irreducibility. When \(A(BC-AD)\ne0\), factor the
true integer equation as \((Az+C)(Aw+B)=BC-AD\).
The divisor bound gives at most \(L\) pairs for each \(x,y\).
The exceptional \((x,y)\)'s on the two plane zero sets are
\(O(n)\) and each nonzero specialized equation has \(O(n)\)
grid pairs. The common zero set of all four coefficient
polynomials is zero-dimensional: a positive-dimensional
component would give a nonconstant common polynomial factor
contrary to primitivity. The boundedly many fully empty equations
there contribute \(O(n^2)\). This proves \(Ln^2\) true grid words
per full polynomial, counted over all levels because each
physical word has only one true \(H\).

The total absolute weight is at most \(LRn^2J_1^2\). Relative to
\(T\), it is bounded by
\[
 L n^{2\eta}\left(\frac {n^4}{T}+
     \frac{r_*^2 n^{11}}{T^2 R^2}\right)
 \le L n^{2\eta}\left(\frac{n^4}T+
     \frac{r_*^2 n^{19}}{T^4}\right)=n^{-c}
\]
for small \(\eta\), since \(r_*^2\le n^{4/9+o(1)}\).
This contradicts a substantial stock and proves the asserted
payment, inside the connected ninth-fibre transfer. No graph
coordinates are made modular and no missing real level is supplied.

**Provenance and scope.** This is a theoretical checkpoint using
the cited real incidence theorem and true transfer. It changes no
code and has no new finite run. Disconnected degree-nine heads,
other sparsity patterns outside the stated cubic gauge, and the
upstream supply of a nonredundant polynomial cut remain separate.
