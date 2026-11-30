# A coefficient-sensitive determinant bound in rectangular boxes

This is a reusable affine version of the lattice-factor idea
of [Ellenberg–Venkatesh, Proposition 1 and Remarks 2–3](https://math.stanford.edu/~akshay/research/tdd.pdf).
It keeps different coordinate weights and the scaled height of
the actual curve. The balanced two-generator cubic closure has
a shorter separate proof by [a birational
change](balanced-cubic-weierstrass-blowup-cut.md), so it does
not rely on the general estimate recorded here.

Fix positive rational \(b,\kappa\), and boxes
\(|x|\le X=n^b,\ |y|\le L=n^\kappa\).
Let \(Q\in\mathbb Z[x,y]\) be an absolutely irreducible primitive
nonconstant polynomial of fixed degree at most \(d\) and coefficient
height at most \(n^A\), with \(A\) fixed. Put
\[
 D=\max_{[x^iy^j]Q\ne0}(bi+\kappa j),\qquad
 B=\log_n\max_{i,j}|[x^iy^j]Q|X^iL^j .
\]
Then the number of its boxed integer points is
\[
 \ll_{d,A,b,\kappa,\eta}
 n^{\,\max(0,b\kappa(2D-B)/D^2)+\eta}
 \qquad(\eta>0).
\tag{1}
\]
In particular \(B\ge D\); when one only uses \(B=D\), this has
the ordinary unequal-box exponent \(b\kappa/D\). Translation of
the box is allowed by applying (1) to the **translated primitive
polynomial** and its own \(B,D\). There is no assertion that the
pretranslation coefficient height gives the gain.

## Weighted lattices

Take a large fixed weight cutoff \(W\), a multiple of the
rational weight mesh, and let \({\cal M}_W\) be the coefficient
lattice on all monomials of weight \(bi+\kappa j\le W\).
Endow its real span with the Euclidean metric in which these
monomials are orthogonal of lengths \(X^iL^j\). This is the
unweighted Euclidean metric on the scaled coefficient vectors
of \(F(Xx,Ly)\). Let \(\Gamma=Q{\cal M}_{W-D}\), of rank
\(m=\operatorname{rank}{\cal M}_{W-D}\), and let
\(s=\operatorname{rank}{\cal M}_W-m\).
Weighted degree is additive in products by the domain property
for the top weighted forms. Gauss's lemma and primitivity
of \(Q\) imply that \(\Gamma\) is exactly the integral
polynomials in this space vanishing on the curve, hence is
saturated. The dual annihilator \(\Gamma^0\) in the dual
integer lattice has rank \(s\) and determinant
\(\det\Gamma/\det{\cal M}_W\). One can see the ratio directly:
extend a basis of the saturated \(\Gamma\) to an integral
basis of \({\cal M}_W\), and use the orthogonal projection of
the remaining vectors and ordinary Euclidean duality.

Multiplication by a unit-norm nonzero polynomial in the fixed
coefficient spaces is injective, and the exterior volume of
its \(m\) images of the input basis has a positive minimum
on the compact unit sphere of such multipliers. This is
true uniformly for all multipliers in the fixed weight space,
including a degree drop. Consequently, after choosing the
orthonormal scaled input basis and multiplying by \(Q(Xx,Ly)\),
\[
 \det\Gamma^0\gg_{W,d}
     n^{mB-S_W},\qquad
 S_W=\sum_{W-D<bi+\kappa j\le W}(bi+\kappa j).
\tag{2}
\]
Indeed the input coefficient lattice contributes
\(\prod_{bi+\kappa j\le W-D}X^iL^j\), and division by the
full lattice determinant leaves precisely the reciprocal
of the indicated shell product. A max norm for \(Q\)
is equivalent to its Euclidean coefficient norm.

## Detected by smooth congruence classes

Every integer point of the curve in the box gives a
functional in \(\Gamma^0\) of Euclidean norm at most
\(\sqrt{\operatorname{rank}{\cal M}_W}\), since its values
on the normalized monomials are bounded by one.
Take points reducing to one smooth affine point modulo
a prime \(p\). All \(s\)-row evaluation minors in the
original integer monomial coordinates are divisible by
\(p^{s(s-1)/2}\). In fact near the common residue solve
by the \(p\)-adic implicit function theorem for the
coordinate whose partial derivative is a unit. On the
other coordinate, of the form \(t_0+pu\), each evaluated
monomial has an integral power series with the coefficient
of \(u^j\) divisible by \(p^j\). In an evaluation determinant
the powers of \(u\) selected from different columns must
be distinct after collecting the expansion, so the minimal
total is \(0+\cdots+(s-1)\). The implicit function argument
also follows by formal recursion and the uniqueness of
Hensel lifting on this residue class.

If \(s\) such evaluations were independent, their wedge
would be an integer multiple of a primitive wedge of
\(\Gamma^0\) in the dual integer lattice; the multiple
would be divisible by \(p^{s(s-1)/2}\), since the primitive
wedge has coprime integer coordinates. Its Euclidean norm
would be at least \(p^{s(s-1)/2}\det\Gamma^0\), whereas the
bounded norms of the evaluations give an upper depending
only on \(W\). Thus a prime larger than
\(C_W n^{2(S_W-mB)/(s(s-1))}\) ensures that each smooth
residue class spans a smaller evaluation subspace. It
then lies on a bounded-degree auxiliary polynomial not
divisible by \(Q\); Bézout bounds its actual points by
\(O_{W,d}(1)\).

An actual nonsingular integer point has at least one
nonzero partial derivative of polynomial height. Select
a fixed sufficiently large number of primes of size
\(\asymp n^\vartheta\), for the positive exponent
\(\vartheta\) below; their product exceeds that height.
The point reduces smoothly at some selected prime.
Partial derivatives may fail at some points, not all
simultaneously. For each prime the nonzero primitive
reduction of \(Q\) has only \(O_d(p)\) zeros, even if
it becomes reducible. Actual singular points cost
\(O_d(1)\) by Bézout. This covers all points without
assuming one prime of globally good reduction.

## Exponent calculation

For the fixed rational weights, the counts in the
fixed-width weight shell satisfy
\[
 m=\frac{W^2}{2b\kappa}+O_{b,\kappa,d}(W),\qquad
 s=\frac{WD}{b\kappa}+O_{b,\kappa,d}(1),\qquad
 S_W=\frac{W^2D}{b\kappa}+O_{b,\kappa,d}(W).
\]
For the last two facts, scale to coprime integer weights.
The number of nonnegative solutions of the resulting
linear equation at weight \(u\) is \(u/(b\kappa)\)
with the appropriate mesh factor, up to a bounded
error. Sum over the fixed shell. There are finitely
many possible \(D>0\), and \(B\) is bounded under the
coefficient-height condition. Hence
\[
 \frac{2(S_W-mB)}{s(s-1)}
        =b\kappa\,\frac{2D-B}{D^2}+O_{d,A,b,\kappa}(W^{-1}).
\]
Choose \(W\) large in a fixed part of \(\eta\), then
\(\vartheta=\max(0,b\kappa(2D-B)/D^2)+\eta\).
The chosen primes exist in a fixed-factor interval
by the prime number theorem, and the per-class
count proves (1). Real exponent endpoints can also
be approached by slightly enlarging the boxes to
fixed rational weights, provided a strict margin
is available.
