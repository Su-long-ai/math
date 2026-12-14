# The leading sextic pays for an entire source-root slot

**An averaged height improvement to (1) of the
[true vector fibre note](original-true-vector-sextic.md).** In the
same positive recut for a fixed integral cubic, with any prescribed
\(J\)-entry list of true vectors \((A,B)\) per full source,
the bound improves to
\[
 \boxed{\quad W\lesssim
 n^5+J n^4\,\min\{n,\,1+(M/n^2)^{1/6}\}.\quad}                     \tag{1}
\]
Here \(\lesssim\) hides \(M^{o(1)}\) and constants depending on the
fixed cubic. In particular at \(M\le n^{2+o(1)}\) the list can
have **\(n^{1+o(1)}\) entries per source**. For instance it can
be indexed by an additional root of \(X\); the index need not be
announced. This is a list of *actual integer vectors*, not of
projective directions or of residues. It is not known that such
lists intercept a subpower fraction of arbitrary excess.

The point is that one individual scalar source coordinate makes
the simultaneous infinity polynomial vary with degree **12**.
After an appropriate bounded projection its primitive height
normally pays for the entire \(M^{1/6}\) loss at critical height.

## 1. A bounded projection, uniform as the last source coordinate varies

Use the forms \(L,Q_2,F_3\) from the preceding note. Pay the
excluded sources, the bounded exceptional list of quadratic
components, and the conjugate cubic intersections exactly as
there. Also set aside \(O(n^3)\) sources with repeated coordinates,
at cost \(\lesssim n^5\) altogether. We only consider geometrically
integral sextic curves on the six-simple-point locus.

Freeze three distinct positive tail coordinates \(x_1,x_2,x_3\).
Write \(t=x_4\), and let
\[
     C_t(z)=\operatorname{Res}_Y(L,Q_2,F_3,z\cdot Y)
\]
be the ordinary homogeneous resultant. This is an integral
polynomial in \(t,z\) after a fixed clearing of constants. Its
coefficients have size \(M^{O(1)}\). Its degree in \(z\) is six.
We use the usual homogeneous resultant properties: vanishing
exactly at a common projective zero, multidegrees given by the
products of the other degrees, and invariance on adding a
homogeneous multiple of one form to another. The last property
also follows by applying the invertible shear to the universal
irreducible resultant: its scalar multiplier and inverse are
polynomials in the shear parameter, hence identically one.

**No finite base value.** For every complex \(t\), \(C_t\) is not
identically zero in \(z\). Indeed \(L=0\) cannot contain a Fermat
line: the two pairs of any such line include a pair of the first
three, whose positive distinct coefficients \(x_i^2+c\) cannot
cancel at a ratio cubing to \(-1\). Here \(c=\kappa/3\) and the
tail has been taken large enough. Also \(Q_2\) has rank at least
three and cannot vanish on the whole plane. If its plane section
and \(F_3\) shared a component, it would be a line or a conic;
the latter also forces a residual Fermat line. Thus only finitely
many points need to be missed by a hyperplane.

**Degree exactly 12 in \(t\).** In the rational function field replace
\[
 Q_2 \longmapsto Q_2-\frac{t}{t^2+c}Y_4 L,\qquad
 L \longmapsto t^{-2}L .
\]
The resultant becomes \(t^{-12}C_t\). At infinity the two
modified forms tend to \(\sum_{i\le3}x_iY_i^2\) and \(Y_4\),
respectively. The ternary Fermat cubic is smooth, so has no
component of that ternary conic. The limiting resultant is
therefore a **nonzero polynomial in \(z\)**. This proves both
the degree and nonvanishing of the leading coefficient.

For a particular good source and any one of its geometrically
integral fibres there is a projection to two affine coordinates
\((u\cdot Y,v\cdot Y)\), with \(u,v\) from an absolute bounded
integer box, satisfying:

1. \(C_T(u)\) has degree 12 in the indeterminate \(T\), and is
   nonzero at the current \(t\). The polynomials \(C_T(u),C_T(v)\)
   have no common complex root.
2. The projection is base-point-free on the projective curve,
   birational onto a degree-six image, with six distinct points
   at infinity.

To choose \(u\), avoid the leading coefficient polynomial and
\(C_t(u)=0\); the latter ensures \(u\cdot Y\ne0\) on all six
directions. The function \(u\cdot Y\) is nonconstant and gives a
separable function-field extension of degree at most six.
To choose \(v\), first avoid \(C_\tau(v)=0\) at the at most
12 complex roots \(\tau\) of \(C_T(u)\), possible by no finite
base value. Avoid the at most 15 hyperplanes equating two
projected infinity ratios. Finally avoid the linear conditions
equating the images of \(v\cdot Y\) under two distinct embeddings
over the function field of \(u\cdot Y\). Each is proper since
the coordinate functions generate the field. Thus \(v\cdot Y\)
is a primitive element. These are boundedly many nonzero
polynomials of bounded degree, so an integer grid of fixed size
suffices at each stage. The projective map uses the unchanged
homogenizing coordinate together with the two linear forms;
there is no base point. Birationality then preserves degree by
pulling back a general line. Any affine point of the image has
at most six original points over it by cutting with an affine
\(u\)-level.

## 2. Height of the point set at infinity

For each of these projections let
\[
             G_t=\gcd(C_t(u),C_t(v)),\qquad
             H_t=|C_t(u)|/G_t\ge1 .
\]
In the primitive integral plane equation of the image the
supremum norm of the leading binary sextic is at least \(H_t\).
Indeed the binary form \(C_t(su+rv)\) is, up to sign, the
product of the six linear tests of incidence with the six
directions, up to a common nonzero scalar. This follows from
its degree and its six distinct projective zeros. Rotating
\((s,r)\) by \((r,-s)\) converts these to the six actual
projected infinity points, so it agrees up to scalar with
the leading form of the plane equation. The two extreme
coefficients are \(C_t(u),C_t(v)\) up to signs. The full
integer content of the binary form divides their gcd, which
proves the lower bound.

Use [Castryck, Cluckers, Dittmann and Nguyen,
Corollary 4.2.4](https://arxiv.org/pdf/1904.13109#page=19)
on this irreducible primitive **plane** equation at height
\(O_f(M)\). At degree six, using the first term in their minimum,
the count upstairs is
\[
                         \lesssim 1+M^{1/6}H_t^{-1/36}.               \tag{2}
\]
Indeed for \(K\ge H_t\ge1\), \(K^{-1/36}\log K\ll
H_t^{-1/36}\log(3H_t)\), and \(H_t\le M^{O(1)}\).
There is no need to bound the lower-order coefficients or assume
a good-reduction estimate.

## 3. Low heights are rare even on arbitrary sparse integers

Fix the first three coordinates and one of the finitely many
projection pairs satisfying the polynomial conditions in §1.
All possible values \(G_t\) divide a single nonzero integer
\(\Delta\) of size at most \(M^{O(1)}\): take the univariate
resultant of \(C_T(u),C_T(v)\) and use the integral Bézout
identity. There are only \(M^{o(1)}\) such positive divisors.

For a fixed \(G=G_t\) reduce \(C_T(u)/G=N(T)/q\) with integer
coefficients and \(\gcd(q,\operatorname{content} N)=1\). Its
degree is 12, \(1\le q\le M^{O(1)}\). To have \(H_t\le H\)
we need \(q\mid N(t)\), \(|N(t)|\le qH\). For every prime power
\(p^a\Vert q\) the first condition occupies at most 12 residue
classes mod \(p^{\lceil a/12\rceil}\). Otherwise take 13 such
integers in distinct classes. In Lagrange interpolation for
\(N\), every denominator has valuation at most
\(12(\lceil a/12\rceil-1)<a\). Every coefficient would then
be divisible by \(p\), a contradiction. By CRT the admissible
integers lie in at most \(12^{\omega(q)}=M^{o(1)}\) progressions
of a common step at least \(q^{1/12}\). The real sublevel lies
in at most 12 intervals of length at most \(2(qH)^{1/12}\):
factor \(N\), whose leading coefficient is a nonzero integer,
and use the nearest complex root. Each progression thus
contributes \(O(1+H^{1/12})\) integers.

Consequently the number of sources admitting any such projection
of height \(H_t\le H\) is
\[
                    \lesssim n^3 H^{1/12}\qquad(H\ge1).
\]
This count allows the projection to vary with the fibre, since
the *entire* fixed finite grid was included before summing.
Taking the least admissible height per source and splitting at
\(H=n^{12}\), dyadic summation gives
\[
             \sum_P H_{\min}(P)^{-1/36}\lesssim n^{4-1/3}.
\]
Indeed the low-height terms sum to
\(\lesssim n^3(n^{12})^{1/12-1/36}\), and the rest cost at
most \(n^4(n^{12})^{-1/36}\). Sum (2) for the \(J\) fibres
per source and compare with the \(6n\) bound to obtain (1).

This does not suppress the omitted radial entropy of a single
residue direction. For a named reduced rational direction at
critical height, it suffices for instance that its height be
at least \(M^3/n^{1+o(1)}\), or that its possible radial integer
multipliers lie in a list of length \(n^{1+o(1)}\). The number
of *different directions* per full source is still unbounded
by this argument.
