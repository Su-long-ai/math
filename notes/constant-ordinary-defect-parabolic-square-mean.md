# Square mean for all constant-ordinary-defect parabolic conics

For pure cubes, consider all actual positive four-distinct
points \(x=(x_1,x_2;y_1,y_2)\) in \(A^4\), \(A\subset[1,M]\),
at nonzero score \(d=x_1^3+x_2^3-y_1^3-y_2^3\), lying on
**any** geometrically integral rational parabolic conic
contained in that score level, on which the ordinary
defect is constant. A parabolic conic means a plane conic
with one double point at infinity in the sense of
intersection multiplicity; its projective curve itself
is smooth. Write \(B(d)\) for this true profile. Then
\[
             \boxed{\sum_{d\ne0}B(d)^2\ll_\eta M^\eta n^4},
           \qquad n=|A|.                                      \tag{1}
\]
No direction, chart, or even the ordinary defect is
supplied. This differs from the
[marked bound for a supplied direction](closed-crt-parabolic-infinity-cut.md).
It does not treat a parabolic conic on which the ordinary
defect varies linearly (or quadratically).

In the balanced coherent mixed extraction this implies
that the entire constant-defect parabolic stratum in
**either** actual block contributes negligibly at
\(T/(P_0 R_0^2)\), by Cauchy and actual divisor label counts:
the mixed upper is \(O_\eta(M^\eta n^2\sqrt T)\), and
\(P_0 R_0^2 n^2=o(\sqrt T)\) at \(T\ge n^{5+\delta}\),
\(P_0=n^{1/2+\delta/8}\), \(R_0=n^\kappa\),
\(2\kappa<3\delta/8\), with small intermediate exponents.
There is no assertion that all remaining paths lie on
parabolas.

## 1. The quadratic direction is a crossed pairing

Choose an affine rational parameter on the conic, so
all four coordinates are polynomials of degree at most
two of that parameter (the elementary affine plane
argument in [the integer-progression note](closed-crt-parabolic-infinity-cut.md#2-true-integer-valued-quadratic-progressions)
does not require height bounds for this purpose). Their
nonzero vector of leading quadratic coefficients has
zero ordinary defect and zero cube defect. Hence if
its common sums on both sides are nonzero, its two
pairs agree as multisets: subtract their Newton cube
identities to equate the products. In that case
permute slots so that the direction is \((a,b;a,b)\).

If the common sums are zero, the vector is
\((a,-a;b,-b)\). When \(a^2=b^2\), it still gives a
crossed match after permuting. Otherwise the coefficient
of degree five in the scalar polynomial, and the
vanishing of the same ordinary coefficient, force the
two original group sums to be constant individually.
Their two group centers are nonzero because at the
chosen actual point all roots are positive. The
difference of their cubic scores is consequently a
nontrivial binary quadratic form in their half-gaps,
equal to a constant. Since the half-gaps are
polynomials, factor this quadratic into two linear
forms over \(\mathbb C\). If the constant is nonzero
both forms must be constant. If it is zero one
linear factor vanishes identically and the half-gaps
are proportional, so the whole image is in a line.
Neither gives a genuine conic. Thus we may use
leading vector \((a,b;a,b)\) in every remaining case.

For these matched pairs let \(c_1,c_2\) be the centers
and \(u,v\) the signed half-gaps:
\[
 (x_1,y_1)=(c_1+u,c_1-u),\qquad
 (x_2,y_2)=(c_2+v,c_2-v).
\]
We have \(u+v=H\), constant, and
\[
 d/2=3u c_1^2+3v c_2^2+u^3+v^3.                      \tag{2}
\]
Both \(u,v\) have degree at most one. When \(a^2\ne b^2\)
the degree-five term of (2), together with constant
\(u+v\), forces both gaps to be constant. The same
binary-quadratic argument (with nonzero \(u,v\) at a
four-distinct point) then makes the image a line, a
contradiction. The same argument rules out constant
\(u,v\) even when \(a^2=b^2\). It remains that
\(a=\pm b\ne0\) and \(u\) is a nonconstant affine
parameter.

If necessary replace \((x_2,y_2)\) by
\((-y_2,-x_2)\). This preserves \(H,d\), makes the
leading coefficients of \(c_1,c_2\) opposite, and
only replaces the allowed root set by \(A\cup(-A)\)
of size at most \(2n\). Both new roots are nonzero,
and all cross-sign chord gaps are still nonzero:
within the changed pair this follows from original
distinctness, and between it and the other pair it
follows from opposite actual signs. There are only
finitely many such permutations and sign changes
to sum over.

## 2. Exact classification of the remaining coefficient relations

Take the rational affine parameter \(t=u-H/2\), so
\(u=H/2+t,\ v=H/2-t\). Define \(Y=c_1+c_2\) and
\(W=c_1-c_2=A_2t^2+B_1t+C_0\) with \(A_2\ne0\).
Here \(Y\) is at most linear. If \(H=0\), (2) would
give \(d/2=3tYW\) identically; putting \(t=0\) contradicts
\(d\ne0\). Thus \(H\ne0\). Equation (2) is equivalent
to saying
\[
         \frac H4(Y^2+W^2)+tYW+Ht^2
              =d/6-H^3/12
\tag{3}
\]
is constant. Its degree-four and degree-three
coefficients yield
\[
                 Y=-\frac H4(A_2t+B_1).
\]
The remaining degree-two and degree-one equations,
after multiplication by 64, are respectively
\[
 H(A_2^2H^2+16A_2 C_0+64)=0,\qquad
 2HB_1(A_2H^2+8C_0)=0 .
\]
Equivalently
\[
 C_0=-A_2H^2/16-4/A_2,\qquad
                 B_1(A_2^2H^2-64)=0.               \tag{4}
\]
These are exact coefficient comparisons over \(\mathbb Q\),
not p-adic approximations.

Take the *other* pairing of the unlike signs. Its centers
and half-gaps are
\[
 g=(Y+2t)/2,\quad h=(Y-2t)/2,\qquad
 U=(W+H)/2,\quad V=(-W+H)/2 .
\tag{5}
\]
They correspond to \((x_1,y_2)\) and \((x_2,y_1)\) in
the current orientation. In particular \(U+V=H\).

### Case A: \(B_1=0\), an absolute Pell pair bank

For \(t\ne0\) put \(K=A_2t^2/2\). Substituting
(4)–(5) gives
\[
                   U=K-g^2/K,\qquad V=h^2/K-K .
\tag{6}
\]
It follows that \(U^2+4g^2,\ V^2+4h^2\) are rational
squares. At \(t=0\) the same conclusion follows because
\(g=h=0\). Each actual chord \((x,y)\) in (5) therefore
satisfies the purely integer condition
\[
                  (x-y)^2+4(x+y)^2=z^2,\qquad z\in\mathbb Z.
\tag{7}
\]
A rational square root of this integer is automatically
integral. For any nonzero actual \(x\), condition (7)
implies
\[
                     (5y+3x)^2-5z^2=-16x^2 .
\tag{8}
\]
The uniform nonzero quadratic norm bound gives
\(O_\eta(M^\eta)\) eligible \(y\) of the allowed height
(see the [binary norm proof](crt-eight-path-score-fibres.md#1-an-adaptive-two-length-cut)
or fix the real quadratic field \(\mathbb Q(\sqrt5)\)
and count divisors and logarithmically many units).
So the entire actual pair bank in (7) has
\(O_\eta(M^\eta n)\) chords even when parameters
for the conic vary arbitrarily. The total profile
mass in this case is \(O_\eta(M^\eta n^2)\). At a
fixed nonzero scalar \(d\), choose one such chord
and complete the other genuine nonzero cube
difference by its gap divisors. This gives
\(O_\eta(M^\eta n)\) per level and square mean
\(O_\eta(M^\eta n^3)\).

### Case B: \(B_1\ne0\), a resonant constant-center family

Now \(A_2 H=\pm8\). If \(A_2H=8\), (5) gives
\(g=G=-HB_1/8\) constant. If \(A_2H=-8\),
\(h=-HB_1/8\) is constant and we swap the two
matched pairs. Use \(G\) for the constant center,
\(h\) for the other, \(U,V\) for their half-gaps.
Equation (2) in this alternate pairing reads
\[
 d/2=H^3+3HG^2 +3V(h^2-G^2-H^2+HV).
\]
Since \(V\) is a nonconstant polynomial (its
quadratic term in (5) is nonzero), the constant
product on the right must be zero. Hence
\[
                 d=2H(H^2+3G^2),\qquad
                 h^2=G^2+HU.                       \tag{9}
\]
This yields both an absolute total bound and a
fixed-level one, without ever enumerating the
conics. For the total bound, choose the two
actual constant-center endpoints and one actual
other endpoint \(x=h+V\), at most \(O(n^3)\)
possibilities, fixing \(G,U,x\). Using \(H=U+x-h\)
in (9), the other center satisfies the nonzero
monic quadratic
\[
           h^2+Uh-(G^2+U^2+Ux)=0 .
\]
There are at most two choices of \(h\), and the
other endpoint is \(2h-x\). For fixed \(d\ne0\)
we instead first choose \(H,G\). Since they
are half-integers at actual integer points,
\[
                4d=(2H)\bigl((2H)^2+3(2G)^2\bigr)
\]
gives divisor-many \(H\)'s and at most two \(G\)'s
each. One actual root of the constant-center
chord determines its mate, and then (9) gives
at most two choices of \(h\), fixing its two
endpoints via \(V=H-U\). This is
\(O_\eta(M^\eta n)\) per exact level. Multiplying
by the total mass \(O(n^3)\) proves the fourth
square-mean scale for Case B.

The sum of the two cases, across the fixed finite
orientation choices, proves (1). The classification
and estimates concern genuine conics and real integer
points; they do not assert that a point on one of the
counted norm patterns necessarily lies on such a conic.

## 3. Extension to every fixed integral cubic

The bound (1) holds for the same parabolic stratum of
a fixed integral cubic \(P\), on the score level
\(P(x_1)+P(x_2)-P(y_1)-P(y_2)=d\ne0\). Indeed, after
a fixed integral affine change of root variable and
score rescaling, one can write the depressed polynomial
as \(f(z)=z^3+kz\) with a fixed integer \(k\). For
\(P(x)=a x^3+b x^2+c x+e\) take \(z=3ax+b\) and
\(k=9ac-3b^2\); the remaining additive constant cancels
between signs. A global sign of \(z\) can be changed
if necessary, reversing the depressed score. This
keeps actual integer heights \(O_P(M)\), preserves
parabolic directions up to affine change, and only
rescales the ordinary defect.

The finitely many transformed roots on the wrong
side of any fixed positive tail cutoff can be bounded
separately, uniformly in \(d\). Each fixed exceptional
root occurs in at most \(O(n^3)\) four-root blocks
in total. At fixed \(d\), choose its same-sign mate
in at most \(n\) ways and complete the prescribed
other **sum** of two \(f\)-values. A nonzero sum has
divisor-many lifts from
\[
 f(u)+f(v)=(u+v)(u^2-uv+v^2+k).
\]
A zero sum has only \(O_P(1)\) lifts in the original
transformed input: \(u+v=0\) uses one of the finitely
many nonpositive roots, and the quadratic factor
zero confines both actual coordinates to a fixed
bounded region. Thus these exceptional-root profiles
also cost \(O_{P,\eta}(M^\eta n^4)\) in square mean.

On the remaining one-sign tail, additionally make
\(f\) injective and one-sign. Since \(f\) is odd,
it is injective on the symmetrization of this tail,
so the finite orientation normalization from §1
does not introduce zero scores of nonzero actual
chords. Along a constant-ordinary-defect parabolic
conic the pure-cube subtotal is the constant
\[
                         d_0=d-2kH .
\]
The classification in §§1–2 uses only the constancy
of \(d_0\); the sole step where its nonzero value
was used was to rule out \(H=0\). If \(H=0\), here
\(d_0=d\ne0\), which is still impossible. Thus the
same two cases apply. The Pell condition is unchanged,
and fixed-\(d\) completion in its case simply uses the
nonzero binary difference divisor bound for \(f\).
The total-count relation \(h^2=G^2+HU\) is unchanged
in the resonant family, while the fixed-level formula
becomes
\[
                   4d=(2H)\bigl((2H)^2+3(2G)^2+4k\bigr).
\]
Again choose \(2H\) as a signed divisor of \(4d\) and
solve a quadratic for \(2G\). These are exactly the
same total and supremum exponents. In particular the
bound is not limited to levels \(d_0\ne0\) for the
pure-cube part.

### Comparison with explicit parametrizations

Choudhry's [*Expressing an integer as a sum of cubes of
polynomials*, Theorem 1](https://arxiv.org/abs/2311.07325)
gives, among other examples, a quadratic polynomial
family at levels \(r^3+s^3\). Its signed ordinary sum is
constant \(r+s\) and the constant center of one alternate
pair is \((r-s)/2\), in agreement with the resonant
fixed-level formula in (9). That explicit family does not
give a square-mean bound on arbitrary input sets, nor a
classification of varying-defect conics.
