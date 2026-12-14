# One orientation: a bounded exceptional list of true sextic fibres

**An unconditional receiver for the original integer problem, not a
supply theorem.** Use the notation of the
[mixed chord note](original-mixed-chord-rectangle-cone.md). Write \(X\)
for the \(n\) depressed raw coordinates; after common reflection we
may assume they lie on the positive increasing tail of
\(g(t)=t^3+\kappa t\). Removing the \(O_f(1)\) omitted roots costs
\(M^{o(1)}n^5\) original octets: the fourth moment is
\(\lesssim n^2\) by the nonzero-difference divisor argument, hence
the seventh absolute moment is \(\lesssim n^5\) by the trivial
supremum. This note treats the **positive recut** with four true
source roots \(P=(x_i)\), four true target roots \(Y=(y_i)\), and
\(\sum g(x_i)=\sum g(y_i)\) as integers. Coordinates are \(O_f(M)\).

After seeing \(P\), prescribe up to \(J\) pairs of *integer* readings
in a single fixed orientation
\[
 A=\sum_i(3x_i^2+\kappa)(y_i-x_i),\qquad
 B=\sum_i(y_i-x_i)^3.
\]
The number of accepted ordered octets is at most
\[
 \boxed{\quad M^{o(1)}
 \left[n^5+J n^4\min\{n,M^{1/6}\}\right].\quad}                  \tag{1}
\]
In particular at \(M\le n^{2+o(1)}\) this pays the fifth scale
even for \(J\le n^{2/3+o(1)}\). Permitting boundedly many
permutations costs a bounded factor. The term \(n^5\) is charged
**once**, not per entry of a menu.

## 1. Witness for a nonempty open set of sources

Put \(c=\kappa/3\) and use the forms
\[
 L=\sum_i(x_i^2+c)Y_i,\quad Q_2=\sum_i x_iY_i^2,\quad
 F_3=\sum_iY_i^3,\quad
 Q=Q_2-\sum_i(x_i^2-c)Y_i,\quad F=F_3+\kappa\sum_iY_i.
\]
At true balance, prescribing \((A,B)\) is equivalent to prescribing
\((L,Q)\): \(A=3L-\sum_i(3x_i^2+\kappa)x_i\) and
\(B=\kappa\sum_i x_i-3Q\).
Write \(C=F(P)\). We count the fibres
\[
                          L=l,\quad Q=q,\quad F=C.                    \tag{2}
\]
Here and below a form also denotes its evaluation on the displayed
variable. All geometric statements about points and lines, unless
explicitly real, are over an algebraic closure.

Outside a proper algebraic subset of sources of bounded degree, the
following hold:

1. \(L=0\) is a plane in \(\mathbb P^3\) and cuts \(Q_2=0\) in a
   smooth conic; \(L=Q_2=F_3=0\) consists of six simple points.
2. For **each** pair of these points, the line they span misses
   **every** line of the Fermat surface \(F_3=0\).

Here is a small certificate, with all arithmetic reproducible in the
[finite ledger](../experiments/original_true_vector_curve.py).
For \(c=0\) reduce the integer source \((144,300,101,291)\) modulo
307. For \(c=1\) use \((39,72,38,19)\) modulo 151.
In the chart \(Y_1=1\) the triples \((Y_2,Y_3,Y_4)\) are respectively

* \( (10,25,294),(43,150,106),(104,208,178),(167,19,250),
     (230,251,27),(272,16,112)\);
* \( (28,121,19),(32,70,134),(44,144,58),(54,49,85),
     (107,103,106),(109,123,131)\).

The conic is smooth since all \(x_i\ne0\) and
\(\sum_i (x_i^2+c)^2/x_i\ne0\).
These primes split \(r^3=-1\). The lines on \(F_3=0\)
are precisely \(Y_i=rY_j,\ Y_k=sY_l\), with a partition into
pairs and \(r^3=s^3=-1\). Indeed, on a line the coordinates
are binary linear forms; cubes of at most four pairwise
nonproportional nonzero forms are independent by Vandermonde.
No direction can occur just once and there must be at least two
directions, giving the stated pairings. The certificate checks
that no such line lies in \(L=0\). Consequently the plane cubic
cannot contain the conic (there would be a residual line; the
smooth Fermat surface contains no plane). Bézout makes the six
listed points the complete reduced intersection. For each pair
\(U,V\) and each of the 27 lines one verifies the nonvanishing of
\[
 (U_i-rU_j)(V_k-sV_l)-(V_i-rV_j)(U_k-sU_l).
\]
This last test rules out incidence, not just containment.

These are open tests: on the locus of six simple points the
ordered distinct pairs form a finite étale family, and incidence
with any of the finitely many Fermat lines is closed there.
Equivalently one can take the product of the displayed
nonvanishings on the split cover in a common affine chart.
The certificates lift to characteristic zero at the same integer
sources: each simple point lifts by Hensel in the affine chart,
the determinants stay nonzero, and the plane and conic tests
also persist. Any \(c\ne0\) follows from \(c=1\) by scaling the
source by \(\sqrt c\) over the algebraic closure, multiplying the
forms \(L,Q_2\) by nonzero scalars. Thus the excluded locus is
contained in the zero set of a nonzero polynomial of bounded
degree (with \(f\) fixed). It contains at most \(O_f(n^3)\) sources
in \(X^4\) by the polynomial grid bound. Each costs \(\lesssim n^2\)
targets **in total**: fix the first two, then a prescribed nonzero
binary sum has subpower representations by factoring
\[
            g(y)+g(z)=(y+z)(y^2-yz+z^2+\kappa).
\]
The positive tail ensures the sum is nonzero.

## 2. Plane quadratic components occur for boundedly many readings

Fix a nonexcluded source. Homogenize (2) in \(\mathbb P^4\).
The intersection at infinity is exactly the six simple points.
Every component meets infinity and is one-dimensional: a larger
component would have a positive-dimensional intersection there,
and three equations have codimension at most three. This is a
complete intersection of degree six. At infinity the rank-three
Jacobian in the direction variables makes each point smooth on
the curve, with transverse section by infinity. Each component
thus occurs once, and there are no embedded components by the
complete-intersection property. On every component at least one
original affine coordinate is nonconstant. Cutting by its \(n\)
possible values bounds the full fibre by \(6n\).

Suppose an affine plane contains a degree-two plane divisor of (2),
either an irreducible conic or two intersecting distinct lines.
Its direction is a two-dimensional vector space \(D\) spanned by
two of our six points. The divisor has two distinct points at
infinity by transversality. The form \(Q_2|_D\) is not zero
(the plane conic at infinity contains no line), so the quadratic
on that affine plane is a scalar multiple of the divisor.
Consequently \(F_3|_D=h Q_2|_D\) with \(h\) a **nonzero** linear
form: otherwise \(\mathbb P(D)\) itself is a Fermat line.

Choose a fixed two-dimensional complement of \(D\) in the four
direction coordinates. Write the plane as \(v+D\), with \(v\)
in this complement. Let \(Q_1=Q-Q_2\). Divisibility on the plane
requires, for every \(Z\in D\),
\[
 F(v+Z)-C=(h(Z)+b)
  \left[Q_2(Z)+2\sum_i x_i v_i Z_i+Q_1(Z)+R^2\right],                \tag{3}
\]
where \(R^2=Q(v)-q\). There are just four ordinary unknowns:
two coordinates of \(v\), and \(b,R\). Using a square loses no
possibilities over the algebraic closure. The equations of
degrees \(2,1,0\) in \(Z\) have degrees at most \(1,2,3\)
respectively in these four unknowns.

There is no nonzero common zero of their top parts (using those
respective degrees). Otherwise homogenizing jointly would give
the polynomial identity
\[
 F_3(tv+Z)=(h(Z)+bt)
  \left[Q_2(Z)+2t\sum_i x_i v_i Z_i+t^2R^2\right].
\]
If \(v=0\), the \(t,t^2\) terms force \(b=R=0\).
If \(v\ne0\), the displayed linear factor gives a line on the
Fermat surface in the plane \(\mathbb P(\langle v,D\rangle)\)
which meets \(\mathbb P(D)\). This contradicts §1.
So the affine system (3) has boundedly many solutions:
its projective homogenization has no points at infinity, hence
is finite, and the degrees are bounded. For each solution,
\(l=L(v),q=Q(v)-R^2\) are determined. There are only 15 choices of
\(D\). This proves that **only \(O(1)\) pairs of readings per source**
can have such a plane quadratic divisor. Charge their whole fibres by
\(O(n)\) per source.

## 3. The remaining real points and the sixth-root exponent

For a real fibre the affine quadric in the three-dimensional
hyperplane \(L=l\) is a sphere after a real affine change of
coordinates, since \(Q_2\) is positive definite. The empty and
zero-radius cases cost at most one point. For positive radius,
a complex line on this sphere and its complex conjugate meet:
in standard coordinates align the isotropic direction by a real
rotation and complex scaling as \((1,i,0)\). Translating the base
point along that line makes its first two coordinates zero by
orthogonality to the direction; its last coordinate is then the
positive or negative real radius. There is no real line on this
sphere. Hence a line component forces an intersecting pair of
lines and the exceptional case of §2. A geometric conic component
is planar and was likewise paid in §2.

A remaining geometrically reducible sextic must therefore split
as \(3+3\). Neither component is conjugation-invariant, since its
three distinct points at infinity would then include a real one,
impossible for \(Q_2\). All its real points consequently lie in
the intersection of two distinct cubics, a bounded set by Bézout.
For a geometrically integral fibre use [Castryck, Cluckers,
Dittmann and Nguyen, Theorem 3](https://arxiv.org/pdf/1904.13109#page=4)
for **affine** curves in fixed ambient dimension, degree six,
and height \(O_f(M)\). It gives \(O_f(M^{1/6}\log(3M))\)
integer points uniformly in the coefficients. Comparing also
with \(6n\), summing over the named readings and adding the two
separately charged exceptional inventories proves (1).

## 4. True directions of large primitive height

For a projective reading \([a:b]\) with coprime coordinates
and \(bA-aB=0\), all vectors equal \(j(a,b)\). At height
\(H=\max(|a|,|b|)\) there are \(O_f(1+M^3/H)\) choices.
If only a window of width \(W\) for \(B\) is possible, and \(b\ne0\),
one may instead take \(1+W/|b|\). These prices apply with arbitrary
full-source adaptation and are summed over named directions.
For example, when \(M=n^{2+o(1)}\), one direction of height at least
\(M^3 n^{-2/3-o(1)}\) per source is paid at fifth scale.
No bound on the number of *different* high directions taken by
one source is asserted. Replacing a residue reading by a preferred
low-height representative would not be a legitimate use of (1).
