# Degree three: exactly two connected ninth heads

**Supplied-cut payment, not the scalar moment.** Take the same true
signed score, substantial stock, and common \(T,R,Q_0\) as in
[the cubic triple-plane companion](original-cubic-triple-plane-or-one-connected-ninth.md).
The critical height is \(M\le n^{2+o(1)}\) and the argument below works
for any fixed \(\delta>0\) under \(T\ge n^{5+\delta}\). Here exactly
two heads, called \(x,y\), are connected ninths; exclude a triple-plane
head by the companion. Write \(z,w\) for the two other heads. Their
orders are positive and sum to at most three, so they are either
\((1,1)\) or \((2,1)\), up to interchange. At order one the options
are a connected sextic or a double plane; at order two the head is
a single plane. All lower degree coordinates below use the same
affine representative, subtracting a constant multiple of the true
score to fix the homogeneous cubic top.

## 1. A two-ninth palette and a fractional linear walk read

At a ninth head the specialized cubic is determined by the selected
true curve, up to scale and its ternary score. Use its pure-cube
gauge. The single-valued rule applied with \(r_9=M^{1/9}\) gives
\(LJ_9\) values of any unchanged normalized colour read directly at
that head, \(J_9=1+r_9 n^6/(TR)\). Two such successive choices use at
most \(LJ_9^2\) joint colours, on a substantial stock. At a sextic
head they cannot give bounded ambiguity in the true anchor, since
\[
  \frac{LJ_9^2}{s}\le L\left(\frac{R n^3}{T}
                      +\frac{r_9^2 n^{15}}{T^3R}\right)
          \le L(n^{-\delta}+n^{-5/9-4\delta}).
\]
The same palettes are valid when a true sextic reads
\(Z=V(t)/\alpha_H\) where \(t\) is the fixed physical root, the
nonzero \(\alpha_H\) is a level-dependent rational of polynomial
height, and \(V\) is a fixed nonconstant fractional linear map in
each class. Restrict to nonzero finite \(V(t)\), at cost \(Ln\) per
level. For a linear \(V\) this is the four-walk argument in §2 of
the companion. To see why general fractional linear \(V\) also works,
first rescale it to \(V(t)=(t+r_1)/(t+r_2)\), with \(r_1\ne r_2\);
the map with constant numerator is the reciprocal of an affine
read, which obeys the same bound. For an actual product \(k\ne1\)
the equation \(V(a)V(b)=k\) gives
\[
 ((1-k)a+r_1-kr_2)((1-k)b+r_1-kr_2)=k(r_1-r_2)^2\ne0.
\]
After clearing polynomial-height denominators this has only \(L\)
pairs by integer divisors. The product \(k=1\) has at most \(n\)
pairs, since it specifies \(a+b=-r_1-r_2\). Consequently the
multiplicative energy of this one-root image is \(\le Ln^2\).
This is exactly the coefficient \(\ell^2\) bound in the
prime-exponent character proof for the four-walk count, at each
real score angle even with the additive phases on \((a,b)\).
The actual score and the multiplicative scale cancel together.
Thus a class with \(q\) left labels and \(v\) selected right scores
has at most \(L\sqrt{nqv}\) incidences. Sum over the palette and use
the sextic transfer:
\[
 \frac{T}{L M^{1/6} n^3}\ \le\ \frac{(Ns)^2}{NQ_0}
                  \ \le\ L n J_9^2 .
\]
The lower exponent is at least \(5/3+\delta\), and the upper at
most \(\max(1,13/9-4\delta)\), apart from subpower losses. This is
impossible. Throughout, polynomial height for rational coefficients
comes from the fixed-degree evaluation minors on a rich actual
divisor, not from a generic complex component. Any normalization or
shift introduced below has polynomial height as well.

## 2. Orders one and one: remove double planes first

The infinity form, in its score gauge and up to scale, is
\[
                      P_3=zw(ax+by+cz+dw).                          \tag{1}
\]
Write \(Q_2+\ell+\eta_0\) for the remaining lower polynomial.
At a double-plane head the generic quadratic specialization
factors into two conjugate affine linear forms. To justify using
ordinary polynomial factorization here, their product cuts the
same divisor on the generic ternary score cubic; there is no
quadratic in the ideal of that cubic. Its homogeneous quadratic
part is the corresponding product of their homogeneous linear
directions.

If \((a,b)\ne(0,0)\), at head \(z\) the first normal form is
\(zA+tC\), with \(A=w(ax+by+dw)\) on the Fermat curve. Its divisor
cannot be even: the other line would have to contain all three
distinct points on \(w=0\), hence be \(w=0\) itself. Thus the normal
ratio is nonconstant, and the Fermat curve maps dominantly over
\(\mathbb Q\) to the quadratic Stein base as in the
[quadratic first-normal argument](../notes/original-quadratic-double-anchor-and-four-head-divisors.md#2-the-fermat-first-normal-graph-and-degree-five).
The quadratic base cannot ramify at infinity. Indeed the
homogeneous quadratic of the actual specialization divided by
\(z\), as \(z\to\infty\), has two distinct projective factors
\(w\) and \(ax+by+dw\). If there were geometric ramification, the
two conjugate directions, extended as projective points over
the local valuation ring, would have equal reductions: the
inertia automorphism is trivial on the residue field. Their
product has the indicated limit with two distinct factors,
a contradiction. This does not require the normal ratio to have
only simple poles. The Stein base has genus at most one by the
Fermat map, and now the genus-zero case is the two-finite-branch
Pell/divisor payment. In genus one the map gives a rank-zero
isogeny image, so only boundedly many actual anchors. The same
argument holds at \(w\).

Suppose next \(a=b=0\), and there is a double plane at \(z\).
If \(d=0\), the homogeneous quadratic of the specialization
is independent of \(z\). Its two line directions cannot be
different: over the geometric head field the factors of that
fixed quadratic would have distinct constant directions that
cannot be interchanged by the quadratic geometric Galois group.
Thus the top is a square of a fixed homogeneous linear form.
All affine linear coefficient vectors are parallel to that form.
Their \(z^2\) coefficient is \(cw\), where \(c\ne0\); hence the
form is \(w\) and the entire cut depends only on \(z,w\).
The resulting dependent pair is already paid.

Take \(d\ne0\). The block quadratic in \(x,y\) has rank at most
one: the coefficient of \(z\) in the determinant of the
homogeneous specialization matrix is \(d\) times its determinant,
which must vanish identically for a product of two linear forms.
If the block is zero, at least one factor has zero homogeneous
\(x,y\)-part, and by conjugacy both do. This again leaves a
dependent \(z,w\) pair. If the block has rank one, both factors'
\(x,y\)-parts are proportional to its one linear form \(u\);
no second independent direction can occur elsewhere in the
specialization, including its affine terms. Normalize through a
nonzero \(x^2\) or \(y^2\) coefficient of the block and complete
the square over \(\mathbb Q\); the whole polynomial is
\[
                  (u(x,y)+r z+t_0 w+b_0)^2+F(z,w).
\]
If \(F=A(z)w^2+B(z)w+C(z)\), then \(A(z)=d z+O(1)\),
\(B(z)=cz^2+O(z)\), \(\deg C\le2\) in this normalization. In the
independent variable \(u\), generic factorization forces
\(B^2=4AC\). Comparing degrees gives \(c=0\); then \(B\) is
affine and divisible by \(A\), from its simple root. Thus
\[
                       F=d(z+z_0)(w+s_0)^2.                         \tag{2}
\]
The order at \(w\) is indeed one, because \(Q_2|_{w=0}\)
contains the nonzero block \(u^2\). This head cannot also be
double-plane: for a generic fixed \(w\), (2) gives a nonzero
linear \(z\)-coefficient after the independent variable change
\(U=u+r z+t_0 w+b_0\), so the affine quadric is irreducible.
It is therefore a connected sextic under the standing list
of generic head types.

The ninth head opposite the chosen diagonal normalizer reads
\(d\), \(r\), \(t_0\), and \(s_0=([zw]P-2rt_0)/(2d)\) in the
same normalization. Indeed the retained \(xz,xw\) (or \(yz,yw\))
coefficients give \(2r,2t_0\) when the corresponding loading of
\(u\) is one. This is a single-valued unchanged palette. At
the genuine selected \(w\)-sextic the linear coefficient at
that active \(x\) or \(y\) reads the translated constant
\(t_0 w+b_0\); the other coefficients of the square are read
from its quadratic part. Subtract the square and the linear
\(z\)-coefficient is \(d(w+s_0)^2\). This gives bounded ambiguity
for the anchor with the palette of §1, completing all double-plane
possibilities with orders one and one.

## 3. Both order-one heads are connected sextics

At \(z\) the homogeneous quadric top is \(zA+C\), with
\(A=w(ax+by+dw)\); at \(w\) interchange \(z,w\) and \(c,d\).
Ignore in both tests the coefficient \(q_{xy}=[xy]Q_2\).
Every other coefficient in these two homogeneous readings is
available from the union of the two unchanged ninth-head
palettes, except of course the anchor itself.

First suppose the ninth heads share a nonzero ruler: one of
\(c,d\) in (1), or a nonzero unchanged \(z^2,w^2\) coefficient
of \(Q_2\). Each ruler is visible in both heads. In that common
normalization fix the two palettes and read the two projected
vectors \(A,C\) at each low head. If \(A\ne0\) and \(A,C\)
are independent, the projective reading of \(zA+C\) determines
\(z\), and similarly for \(w\). If \(A\ne0\) but they are
dependent the true projected vector is \(A(z+r)\), with \(r\)
read from the palette. The exceptional anchor \(z=-r\) costs
\(Ln\) per level.

It remains to explain the case with neither a shared ruler nor
independence. If there is no ruler then \(c=d=[z^2]Q_2=[w^2]Q_2=0\)
and \(ab\ne0\), since each ninth specialization has a nonzero cubic
top. If \([x^2]Q_2\ne0\), the \(y\)-head reads its ratio to \(a\)
and \([xw]Q_2/a\), and the true \(z\)-sextic reads
\((az+[xw]Q_2)/[x^2]Q_2\), recovering \(z\). Use the symmetric
test for \([y^2]Q_2\ne0\). Otherwise the two diagonals vanish,
and the two ninth palettes give
\[
    r_x=[xw]Q_2/a,\quad r_y=[yw]Q_2/b,\qquad
    s_x=[xz]Q_2/a,\quad s_y=[yz]Q_2/b .
\]
If \(r_x\ne r_y\), the true \(z\)-sextic reads the ratio of its
\(xw,yw\)-coefficients:
\((a/b)(z+r_x)/(z+r_y)\). This is the fractional linear walk
case, with an arbitrary unknown scale \(b/a\). The \(w\)-sextic
likewise pays \(s_x\ne s_y\). Otherwise the two equalities give
the same projected dependence \(A(z+r),A'(w+s)\) as in the
shared-ruler case and supply its shifts \(r,s\) without ever
normalizing the two high heads to a common scale.

Assume both \(A,A'\ne0\) and both projected dependencies hold.
Center \(Z=z+r,\ W=w+s\), where the shifts have the genuine
palette just established. Matching all their coefficients gives
\[
 P=ZW(ax+by+cZ+dW+\gamma)+q_{xy}xy
                       +p_x x+p_y y+p_z Z+p_w W+\eta .               \tag{3}
\]
For example the projected dependence at \(z\) imposes
\([x^2]Q_2=[y^2]Q_2=0\) and
\(([xw],[yw],[w^2])Q_2=r(a,b,d)\); the second dependence
gives the symmetric entries \(s(a,b,c)\). The \(zw\)-coefficient
is absorbed by the choice of \(\gamma\), all remaining terms
being affine except the deliberately untested \(q_{xy}\).

If \(q_{xy}\ne0\), use it as denominator for any nonzero
homogeneous ruler among \(a Z,b Z,d Z\) at head \(z\). This gives
a variable-scale affine walk read \(Z/\alpha_H\); the shape
palette uses just \(r\). Otherwise if \(p_x\) or \(p_y\) is
nonzero, first center the surviving \(W\) in the known colour:
the corresponding linear coefficient in \(x\) or \(y\) is
then \(p_x\) or \(p_y\), independent of \(Z\). Normalize by a
nonzero \(a Z,b Z,d Z\) and invert the ratio. This is again the
variable-scale affine walk, now in the \((r,s)\) palette. Remove
\(Z=0\) at fixed-anchor cost. If \(p_x=p_y=q_{xy}=0\), clear
the global fixed polynomial-height denominators so that the
true equation shows \(W\) divides the corresponding integer
multiple of \(p_z Z+\eta\). More explicitly put fixed
polynomial-height integer denominators on \(Z,W\) and all
coefficients, and write an integral equation with a factor
\((D_Z Z)(D_W W)\) on its first term; its other terms in \(W\)
have the factor \(D_W W\). For each true \(Z\) a nonzero
remainder gives only \(L\) possible \(W\)'s. A zero value of
\(p_z Z+\eta\), unless identically zero, fixes a raw root and
costs \(Ln\) per level. Use the complementary true binary score
cap for the nonzero cases. Reverse if \(p_z=\eta=0\) but
\(p_w\ne0\). Identically vanishing affine remainder makes (3)
reducible and cannot give the selected integral class-three
divisor.

Finally, \(A=0\) or \(A'=0\) means \(P_3=z^2w\) up to interchange
and normalization. Take exactly that gauge, with \(c=1\),
\(A_w=z^2\); the preceding independence test at \(w\) works
unless the projected constant vector is a multiple of \(z^2\).
Then \([x^2]=[y^2]=[xz]=[yz]=0\) in \(Q_2\). Put
\(W=w+[z^2]Q_2\) using the unchanged shift palette. A nonzero
\(q_{xy}\) gives the ratio \(W/q_{xy}\), already paid. Otherwise
write the exact polynomial as
\[
 P=W(z^2+q_{zw}z+q_{xw}x+q_{yw}y+h_w W+\lambda)
                                  +p_xx+p_yy+p_z z+\eta .
\]
Normalize the true \(w\)-sextic by its \(z^2\)-coefficient \(W\).
Any nonzero \(p_i\) for \(i=x,y,z\) is read up to \(W^{-1}\)
from the corresponding linear coefficient by subtracting the
known \(q_{iw}\) from the two palettes. Its reciprocal gives the
variable-scale affine walk. If all three vanish, the integral
divisor \(D_W W\) divides a polynomial-height fixed multiple
of \(\eta\), giving only \(L\) anchors unless \(\eta=0\), in
which case the full cut factors. This completes the order-one pair
without assuming first-normal \(A\ne0\) at both heads.

## 4. Orders two and one

Write \(v_z=2,v_w=1\). Then \(P_3=z^2w\) in a fixed gauge, and
\(v_z=2\) forces \(Q_2\) divisible by \(z\). Thus
\[
 P=z^2w+z(\alpha x+\beta y+\gamma z+\lambda w)
                 +\ell_xx+\ell_yy+\ell_z z+\ell_w w+\eta .
\]
If \((\alpha,\beta)\ne(0,0)\), the homogeneous quadratic at
\(w\) has distinct linear factors \(z\) and
\((w+\gamma)z+\alpha x+\beta y\), each defined over the geometric
head field; the two full affine factors of a doubled plane
would have to be conjugate and could not interchange these
two distinct fixed directions. Hence \(w\) is a connected sextic.
The appropriate ninth head reads the unchanged
\((\alpha,\gamma)\) or \((\beta,\gamma)\); \(w\) is recovered
from the ratio of the \(z^2\)-coefficient to \(xz\) or \(yz\).
If \(\alpha=\beta=0\), splitting into two planes would force
\(\ell_x=\ell_y=0\) since the homogeneous top is a square of \(z\);
this is a paid dependent \(z,w\) pair. In the remaining connected
case one of \(\ell_x,\ell_y\) is nonzero, survives in the opposite
ninth colour, and gives the necessary normalizer for the
\(z^2\)-coefficient \(w+\gamma\). This finishes the remaining
class-three two-ninth configuration.

All conclusions concern actual marked points on a supplied
surface. No finite computation or general surface supply is
being claimed.
