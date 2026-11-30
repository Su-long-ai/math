# All bounded-degree one-place curves on actual pure-cube triple fibres

Let \(A\subset[1,M]\) have size \(n\). Fix a positive integer \(D_0\).
Among exact eight-root pure-cube collisions of nonzero block score
\(d\), with eight distinct actual roots, suppose the three signed roots
left after exposing one whole block and one root of the other lie on
a geometrically integral rational curve of degree at most \(D_0\)
having **one place at infinity**. Then the number of such collisions
is \(O_{D_0,\eta}(M^\eta n^5)\). No list of curves has to be supplied.
The curve need not be defined over \(\mathbb Q\), and there is no
coefficient-height hypothesis. The degree bound is fixed and the
result does not imply that general collision triples lie on these
curves.

## 1. The finite geometric inventory on a fixed surface

For \(L\ne0\), write
\[
 S_L:\ X^3+Y^3+Z^3=L T^3,\qquad E=S_L\cap\{T=0\}.
\]
A one-place curve is an integral projective curve \(C\not\subset E\)
whose normalization over \(\overline{\mathbb Q}\) is
\(\mathbf P^1\), and on whose normalization the pullback of \(E\) has
just one **geometric preimage**. Thus two branches at the same point
of \(E\) do not qualify. In a parameter with this place at infinity
the normalization map on the affine chart is a triple of polynomials;
its maximal coordinate degree is exactly \(\deg C\). Conversely, a
nonconstant polynomial map has one-place image: its projective
extension lifts to the normalization of its image; this map between
projective curves is surjective, and the whole inverse image of the
boundary lies at a single parameter point. This uses characteristic
zero; the normalization is rational by Lüroth's theorem.

We show directly that \(S_1\) has only finitely many such curves of
bounded degree over \(\overline{\mathbb Q}\). The nondominance argument
is the elementary log-volume argument behind the obstruction to
\(\mathbb A^1\)-uniruledness; see also [Keel–McKernan](https://arxiv.org/abs/alg-geom/9707016)
for the general theory and [Choi–van Garrel–Katz–Takahashi](https://arxiv.org/abs/1810.02377)
for enumerative context. No curve-counting formula is needed here.

For each \(1\le m\le D_0\), take the finite-type reduced coefficient
space of triples \(X(t),Y(t),Z(t)\) of exact maximal degree \(m\)
satisfying \(X(t)^3+Y(t)^3+Z(t)^3=1\) identically. For any irreducible
component \(B\), homogenization gives a morphism
\(\Phi:B\times\mathbf P^1\longrightarrow S_1\), with last coordinate
\(s^m\) in \((t:s)\), and the other coordinates homogenized to degree
\(m\). There are no base points: on \(s\ne0\) the last coordinate is
nonzero, and on \(s=0\) some leading coefficient is nonzero. Scheme
theoretically \(\Phi^*E=m(B\times\{\infty\})\).

The smooth cubic \(S_1\) has \(K_{S_1}=-E\) by adjunction. The smooth
hyperplane section \(E\) therefore permits a nowhere-vanishing
generator \(\omega\) of \(K_{S_1}(E)\), a two-form nonvanishing off
\(E\) with only a logarithmic pole along \(E\). Over the smooth locus
of \(B\), the pullback of this form has at most a logarithmic pole at
\(B\times\{\infty\}\): in local coordinates the equation of \(E\) pulls
back to a unit times \(s^m\), and its logarithmic differential pulls
back to \(m\,ds/s+d\log(\text{unit})\). For any smooth \(b\in B\) and
tangent vector at \(b\), contract \(\Phi^*\omega\) against this vector
using the product tangent splitting, then restrict to the
\(\mathbf P^1\) fibre. The result is a global section of
\(\Omega^1_{\mathbf P^1}(\log\infty)=\mathcal O_{\mathbf P^1}(-1)\),
hence zero. On a dense open the fibre derivative of \(\Phi\) is
nonzero (the maps are nonconstant and characteristic is zero).
Since the two-form is nondegenerate on the target affine surface,
every base derivative is then proportional to this fibre derivative.
Thus \(\Phi\) cannot be dominant to a surface in characteristic zero.
The irreducible closure of its image is exactly one curve, also
containing the images at the singular points of \(B\).
The coefficient space has finitely many components, so this gives
the claimed finite inventory. In particular all those image curves
are defined over one fixed finite Galois extension \(K_{D_0}/\mathbb Q\),
which we enlarge to contain a primitive cube root of unity \(\zeta\).

## 2. A cube-class obstruction from the order-three twist

Fix \(\theta^3=L\), and transport \(S_L\) to \(S_1\) by
\([X:Y:Z:T]\mapsto[X:Y:Z:\theta T]\). On the affine chart this scales
the three coordinates by \(1/\theta\). If \(C\subset S_L\) is a
one-place curve defined over \(\mathbb Q\), its transported curve
\(C_1\) is in the fixed inventory. For
\(\sigma\in{\rm Gal}(\overline{\mathbb Q}/K_{D_0})\), write
\(\sigma\theta=\zeta^j\theta\). The equality \(\sigma C=C\) gives
\(\sigma C_1=\tau^{-j}C_1\), where \(\tau\) multiplies all three affine
coordinates on \(S_1\) by \(\zeta\). But \(\sigma C_1=C_1\).

No one-place curve in the inventory can be invariant under
\(\tau\) or \(\tau^2\). An invariant curve induces an automorphism
of its \(\mathbf P^1\) normalization preserving its unique infinity
place. On the complementary affine line this automorphism has order
dividing three, so has an affine fixed point (including the identity
case). Its image would be an affine fixed point of \(\tau\) or
\(\tau^2\) on \(S_1\). The only possible affine fixed coordinates are
\((0,0,0)\), which are not on \(S_1\).
It follows that \(j=0\) for all \(\sigma\) and
\[
                    \sqrt[3]{L}\in K_{D_0}.
\]
If the positive cube-free part of \(|L|\) is \(\kappa\), a rational
prime \(p\mid\kappa\) must ramify in \(K_{D_0}\): an unramified
valuation above \(p\), normalized to have value one on \(p\), has
integer value group, whereas \(\theta^3=L\) forces
\(3v(\theta)=v_p(L)\notin3\mathbb Z\).
Consequently \(L\) belongs to a fixed finite menu of rational cube
classes, depending only on \(D_0\). This is a necessary menu, not
an explicit classification of which classes occur.

For every \(L\), the inventory of geometric curves on \(S_L\)
has the same bounded size by transport. A member not defined over
\(\mathbb Q\) has only \(O_{D_0}(1)\) rational points: each such point
lies on a distinct Galois conjugate, and the two curves intersect in
at most \(D_0^2\) geometric points. One can see the last bound by a
general projection to a plane, separating the finitely many
intersection points and keeping the two image curves distinct,
and then using Bézout. In particular outside the cube-class menu
there are at most \(O_{D_0}(1)\) rational points on the union of
all the geometric curves under consideration, even without
supplying a curve or its parametrization.

## 3. The unnormalized eight-root count

Expose the full actual first block and its common exact nonzero
score \(d\). By permuting roles, take the exposed corner of the
second block to be its negative root \(c\in A\). The three residual
signed coordinates \(a,b,-e\) give the fibre above with
\(L=d+c^3\). The case \(L=0\) is impossible by Fermat's theorem for
exponent three since all three roots are nonzero.

For classes in the fixed menu write \(L=\kappa u^3\) with \(u\) a
signed integer. The equation \(c^3-\kappa u^3=-d\ne0\) gives
\(O_{D_0,\eta}(M^\eta)\) choices of \(c,u\) by the
[pure-cubic binary norm bound](triple-pair-product-powerclass-cuts.md#1-cubic-ring-divisor-bound-for-one-cube-class);
for \(\kappa=1\) this is ordinary factorization. After choosing one
further actual root \(a\), the difference \(b^3-e^3=L-a^3\) is
nonzero by distinctness and again has divisor-many completions.
Thus menu levels cost \(O_{D_0,\eta}(M^\eta n^5)\) over the \(n^4\)
outer choices, even counting all points on those levels.

Outside the menu, choose the corner in \(n\) ways and use the
\(O_{D_0}(1)\) geometric rational-point bound. The same count
follows. A positive exposed corner instead is handled by negating
all signed roles and \(d\), changing no cube class because \(-1\)
is a cube. The cube-class conclusion is for pure cubes: the same
log-volume argument on other fixed smooth cubic surfaces gives a
different [all-score record cut](one-place-triple-surface-record-cut.md),
but the order-three isotrivial twist of the moving triple score
does not persist for a nonzero depressed linear term.
