# One doubled ninth head at class six

**A geometry and arithmetic exclusion for a supplied surface.** Use the
[signed true-stock setup](original-quadric-anchor-colours.md#1-reduction-to-one-common-surface-on-each-actual-level),
the [four-head notation](original-bounded-four-head-surface-divisor.md)
and the head bounds in [the ninth-scale transfer](original-high-ninth-surface-strata.md).
This is not a supply of surfaces or a scalar eighth-moment bound.
In particular the raw variables are the signed, translated and scaled
**original** integer roots. At infinity let
\[
 {\cal F}:\ X^3+Y^3+Z^3+W^3=0,\quad E_x={\cal F}\cap\{X=0\}
\]
and similarly for the other coordinates. Write \(B_i\) for the smooth
Stein curve over the raw \(i\)-line, of degree \(b_i\) over that line.

## 1. A rational branch is enough

A quadratic Stein cover of a sextic or ninth head with a **finite rational
branch point**, of any genus, is paid in this setting. Indeed, as in
[the quadratic calculation](../notes/original-quadratic-double-anchor-and-four-head-divisors.md#1-twofold-integer-anchors-pell-or-a-true-quadratic-parameter),
finite branch forms have bounded degree and polynomial height and a true
unramified rational lift fixes the square-class scaling at polynomial
height. In a squarefree polynomial model we can thus write
\[
                 u^2=(Bx-A)D_1(x)
\]
with \(A,B\) coprime, \(B>0\), integral coefficients of polynomial height,
and \(D_1(A/B)\ne0\). A rational \(u\) at an integer anchor is an integer.
Outside boundedly many roots, any prime occurring to odd order in
\(Bx-A\) divides the nonzero integer resultant
\({\rm Res}(Bx-A,D_1)\). Its polynomial height yields at most \(L\)
possible signed squarefree kernels. Keep one kernel per true level
by pigeonholing, at subpower loss.

For clarity, this uses a **family** bound, not a pointwise estimate
on the number of rational points of elliptic curves. Each selected
profile \(Bx-A=Dk^2\) contains at least
\(R/(LM^{1/d_i})\ge n^{2/3+\delta-o(1)}\) distinct true anchors (the
exponent is \(7/9+\delta-o(1)\) at a ninth). The proof linked above gives
pair intersections \(\ll L\), total size at most \(2n\) for distinct
profile sets in a single slot, and \(T_8(B)\ll L\sqrt M\,|B|^4\) on
each such set of anchors. Cauchy on the disjoint assigned level lists and
Hölder therefore cost at most \(LM^{1/16}T^{7/8}n^{1/2}=o(T/L)\).
Genus-zero quadratic bases are already paid by the same note (including
the Pell case). A nonconstant map from the fixed Fermat elliptic curve
to a positive-genus Stein curve **over the rationals** is also enough:
the image has genus one and acquires a rational origin. The isogeny
gives rank zero by Fermat's theorem for exponent three, and Mazur gives
a uniform torsion bound. A map over the complex numbers alone does
**not** give this rank conclusion.

## 2. The only first shape

Suppose \(d=6\), with exactly one doubled ninth, in head \(x\). Then
\(v_x=0\); each other \(v_i\ge2\), so all three are exactly two and
\[
                              P_\infty=(YZW)^2
\]
after rational scaling. On the geometric generic \(x\)-fibre the two
conjugate degree-nine components are cut by cubic sections. Their
boundary divisors are supported on the fixed nine distinct points of
\(YZW=0\) on \(E_x\), so transitivity over \(\mathbb C(x)\) makes them
equal. Normalize both boundary sections to \(YZW\). The unique
normalized equations in a fixed pure-cube gauge are defined over the
quadratic Stein field, whose squarefree discriminant polynomial we
denote by \(\Delta(x)\) (including its scalar).

As in [the finite-place and infinity valuation argument](original-seventh-eighth-double-ninth-footprints.md#3-normal-forms-at-an-unramified-higher-genus-eighth-head),
the two affine cubic factors multiply exactly to \(P\) in the score
ring: their degrees and boundary fix the scalar. At any finite place
the constant top gives minimum coefficient valuation at most zero
for both factors; their product has nonnegative valuation, so both
are integral. At infinity rescale the three other variables by \(x\);
each factor grows at least as \(x^3\), the product at most as \(x^6\).
These valuations are multiplicative by the integral reductions of
the monic ternary score equation. This includes ramification at
infinity, measuring growth relative to the pole order of \(x\).
Trace and anti-trace give
\[
             P=G^2-\Delta(x)L_0^2,\qquad
       \deg G\le3,\quad 2\deg L_0+\deg\Delta\le6,\quad L_0\ne0 .
\]
All equalities are modulo the true score; \(G,L_0\) are rational
polynomials in normal form. We have \(\deg\Delta\ge3\) by §1.

The anti-trace square cannot reach degree six. Otherwise the two top
factors on \({\cal F}\) have product \((YZW)^2\); their irreducible
divisor components must be coordinate curves. Each is therefore a
coordinate monomial up to scalar, and restriction to \(E_x\) makes
both equal to \(YZW\), since the three coordinate triples there are
disjoint. This contradicts the nonzero top difference. Thus \(G_3=YZW\)
as a section after normalization. Use a representative with this
actual cubic term by subtracting a constant times the score polynomial.

The order-two conditions at \(E_y,E_z,E_w\) imply that the degree-five
part of \(P\) vanishes on all three curves. There is no term of order
one in the homogenizing variable in the depressed ambient cubic.
The trace-square contribution \(2YZW G_2\) already vanishes there.
Hence an anti term of degree five is impossible: for discriminant
degree five this would be a nonzero multiple of \(X^5\); for degree
three it would be \(cX^3\ell^2\), requiring a nonzero linear section
\(\ell\) vanishing on three different coordinate plane cubics. It follows
after absorbing the constant \(L_0\) into the scale that
\[
             P=(yzw+Q_2+Q_1+q)^2-\Delta(x),\qquad
                      \deg\Delta\in\{3,4\}.                       \tag{1}
\]
Here \(Q_j\) is a rational homogeneous form of degree \(j\) in the
four affine coordinates.

On a geometric generic ninth component over \(x\), the nine boundary
points are simple. At exactly six of them \(y\) has a simple pole and
at the other three its numerator vanishes. Thus the \(y\)-map has
degree six. It factors through \(B_y\) by passing to normalizations
and using the rational map of the surface on its generic slice.
Consequently \(b_y\mid6\). Of the two possibilities for movable
class four (four plane components or two sextics), only the latter
remains. In particular \(B_y\) is another double cover.

## 3. Recovering a rational branch

Blow up the \(y\)-pencil with \(Y=yt\), with \(t\) the homogenizing
variable. Its order-two normal polynomial on \(E_y\) is
\[
             (yZW+Q_2(X,0,Z,W))^2-aX^4,                           \tag{2}
\]
where \(a=0\) for degree three and \(a\) is the leading coefficient
for degree four.

For degree three, if \(-Q_2/(ZW)\) is nonconstant, (2) gives a
rationally defined graph over the Fermat curve. Though doubled in
(2), its generic point is regular on the strict transform: the
coefficient of \(t\) on the graph is minus the leading coefficient
of \(\Delta\) times \(X^3\), nonzero. The resulting map to \(B_y\)
over \(\mathbb Q\) is paid by §1. If the ratio is constant, both
conjugate sextic components have boundary \(ZW=0\), since each of
the six fixed zeros has multiplicity two in the product. Each is a
simple boundary point on either component with \(X\ne0\). This gives
a simple pole of \(x\), impossible since \(B_x\) ramifies at infinity
and the \(x\)-map factors through it. Pair independence guarantees
the maps in use are nonconstant.

For degree four choose \(c^2=a\) over \(\mathbb C\). The two pencils
\(yZW+Q_2\pm cX^2\) on \(E_y\) are basepoint free. Indeed at a zero of
\(ZW\) we have \(X\ne0\), so at most one pencil could have a basepoint
there. It would give a single simple fixed point for generic \(y\),
since \(ZW\) has simple zeros. Transitivity of the two conjugate
sextics over \(\mathbb C(y)\) forbids such a point of multiplicity
one in their combined boundary. Each sign therefore gives a morphism
\[
                h:E_y\longrightarrow\mathbb P^1_y,\quad
                h=-\frac{Q_2(X,0,Z,W)\pm cX^2}{ZW}
\]
of degree six. Its graph is generically regular on the strict
transform by the derivative in \(y\). Thus \(h\) factors through
\(B_y\) over \(\mathbb C\). If not already paid, \(B_y\) has genus
one, and the intermediate map is an étale isogeny of degree three
after choosing origins.

Its translation kernel preserves the six poles of \(h\), all
Fermat flexes. With a flex origin the nine flexes are exactly the
three-torsion; since every kernel translation sends a flex to a
flex, the kernel also preserves the complementary three flexes
\(X=0\). It must be the group generated by
\[
                 (X:Z:W)\longmapsto (X:\omega Z:\omega^2 W),
                      \qquad \omega^3=1,\quad\omega\ne1 .
\]
Indeed this fixed-point-free automorphism is a translation (a
nonidentity linear part would give a fixed point by surjectivity
of its difference from the identity), and cycles those three
points. A translation is determined by its value at one point.
Invariance of \(h\) under this diagonal action forces
\(Q_2(X,0,Z,W)=bZW+b'X^2\) with \(b,b'\in\mathbb Q\): a degree-two
identity on the plane cubic is a polynomial identity. Hence
\(h=-b+\rho X^2/(ZW)\) with \(\rho\ne0\). The three points \(X=0\)
have ramification index two at the finite **rational** value
\(y=-b\). Since the intermediate isogeny is étale, that value is
a branch point of \(B_y\to\mathbb P^1_y\), exactly the arithmetic
case in §1. This completes the exclusion.
