# Rational forecasts for the full resultant versus one native gap code

**A real conditional integer selector, not a forecast forced at arbitrary
fixed cubic level.** A full source block may supply an arbitrary rational
function of bounded degree predicting one target quotient from another.
Two distinct projective poles give a genuinely divisor-size menu of
the entire target block. One-pole forecasts give at worst \(M^{o(1)}n\)
actual targets, even without a generic nondegeneracy assumption on
the source. This excludes such a furnished forecast at the true
\(p,d\)-only marked square.

## 1. Two real rational quantities with an integral ratio

Use monic depressed \(f(x)=x^3+kx\), normalized real roots in
one actual set of size \(n\), and polynomial heights. For a true
four-root block \((a,b;c,e)\) of nonzero score \(d\), let
\[
 h=a+b-c-e\ne0,\quad X=(a-c)(a-e),\quad U=(b-c)(b-e),\quad
 R=XU,\quad C=X/h,\quad Z=R/h.
\]
Use the genuine nonzero-gap sector, so \(X,U,C,Z\ne0\).
These agree with one entry and the resultant code of the
[real rational gap notes](true-rank-one-gap-codes-at-ordered-native-lock.md).
In particular, fixed \(d,C\ne0\) determines only \(M^{o(1)}\)
genuine labelled blocks. The essential divisor property is
\(\ell\mid h,\ \ell\nmid d\Rightarrow \ell\nmid X\): at the pole
\(R\) is a unit, as in the [resultant-over-height proof](native-resultant-shift-curvature-and-balancing.md).
Both rational codes scale by constant powers under the same
affine depression, \(C\mapsto D C,\ Z\mapsto D^3 Z\); a furnished
bounded-degree rational forecast stays bounded degree with
polynomial coefficient height. Thus the argument may also be
applied to original integral cubics and affine records.

Suppose a nonzero rational forecast \(Z=F(C)\) is furnished,
with bounded degree and polynomial coefficient height and no
pole at the tested \(C\). Set \(G(T)=F(T)/T\); then
\(U=G(C)\in\mathbb Z\setminus\{0\}\). The forecast can be
chosen with all first-block information, including the exact
level, but without seeing any of the target roots. Our count
is uniform over that choice.

A constant \(G\) immediately gives an \(M^{o(1)}n\) bound:
a nonzero integral \(U\) has divisor-many signed pairs
\((b-c,b-e)\); choose the actual \(b\), recover \(c,e\) and
solve the scalar cubic for \(a\). If the constant is nonintegral
or zero nothing is counted. Assume \(G\) nonconstant below.

## 2. Projective denominator values are divisor-size menus

Write \(G=A_0/B_0\) in coprime rational polynomials with
integer coefficients after a common clearing. Homogenize them
to degree \(m=\max(\deg A_0,\deg B_0)\) as \(A_*,B_*\).
They have no common zero on \(\mathbf P^1\) over the algebraic
closure: at finite points this is coprimality, and at infinity
at least one has its top degree \(m\). The primitive integral
representative \(C=x/y\), \(y>0,\ (x,y)=1\), satisfies
\[
 B_*(x,y)\ne0,\qquad B_*(x,y)\mid A_*(x,y)
\]
because \(U\) is an integer. Their gcd divides a fixed nonzero
integer \(D_0\) of polynomial height. Indeed in each of the two
affine charts rational Bézout followed by coefficient clearing and
homogenizing gives an identity whose right side is a fixed nonzero
integer times a power of \(x\), respectively a power of \(y\).
A prime dividing \(x\) does not divide \(y\), and vice versa,
so the product of the two integer constants suffices for their
gcd, including all valuations. The bounded-degree operations
have polynomial coefficient heights. Hence \(B_*\) has divisor-many
signed values, uniformly in the supplied genuine forecast.

If \(B_*\) has at least two distinct projective roots, every one
of these nonzero values \(B_*(x,y)=D_1\) gives only \(M^{o(1)}\)
primitive pairs \(x,y\) of the actual polynomial height. Here
is the uniform justification for arbitrary fixed degree. Write
\(B_*(X,Y)=b Y^\nu\prod (X-\alpha_iY)^{m_i}\) over a splitting
field of bounded degree. The finite roots \(\alpha_i\), counted
distinctly here, have polynomial conjugate heights, and each
\(b\alpha_i\) is integral by its rescaled polynomial. Therefore
the evaluated integral linear factors
\(b x-(b\alpha_i)y\), and \(y\) if \(\nu>0\), have nonzero
product with multiplicities equal to \(b^{\deg B_0-1}D_1\).
In this case \(\deg B_0\ge1\). Every factor's ideal divides
that fixed nonzero integer ideal. Bounded extension degree
gives divisor-many ideal choices; existing generators for each
ideal differ by units. Their embedding logs range over
\(O(\log M)\) boxes because all evaluated linear factors have
polynomial size, and their nonzero fixed product bounds every
embedding below. The log-unit packing separation is uniform in
bounded degree: ratios with all embedding absolute values in
a bounded interval satisfy monic integer polynomials of bounded
degree and coefficients, and the kernel consists of boundedly
many roots of unity. So each factor has only \(M^{o(1)}\)
possible exact values. Two nonproportional linear factors
determine \(x,y\). Multiplying the divisor menus proves the claim.
Consequently **at least two different projective poles of \(G\)**
give a divisor-size whole target block selector by the exact \(C\)
bound of §1. A pole at infinity counts if \(B_*\) vanishes there.

## 3. One finite pole, including the only residual integrality branch

If \(B_*\) has just one projective root and it is finite,
Galois invariance makes its location \(\theta\) rational.
It has polynomial height and \(B_*\) is a constant times
\((x-\theta y)^m\); there is no additional pole of \(G\) at
infinity. The divisor value in §2 gives \(M^{o(1)}\) possible
nonzero rational \(x-\theta y\). The signed integer
\(g=h/y=X/x\) is interpreted as \(h/y\) if desired; its absolute
value is \(\gcd(|h|,|X|)\). It is supported on \(d\), by the
actual pole property. It too has \(M^{o(1)}\) possible
values by bounded-height smooth support. Hence we may fix one
possibility for
\[
                  X-\theta h=m_0\ne0 .
\]
Here \(m_0\) is rational of polynomial height. Now
\(U(h)=G(\theta+m_0/h)\) is a polynomial in \(h\), since the
single denominator is a power of \(T-\theta\) and the numerator
has no larger degree. The difference between the two genuine
adjacent products is
\[
                 U-X=(b-a)h .
\tag{1}
\]
If \(U(0)-m_0\ne0\), integrality of \(b-a\) forces \(h\) to
divide the nonzero fixed numerator of this constant after one
common coefficient clearing. Indeed multiply (1), reduce it
modulo \(h\), and use \(X=\theta h+m_0\). Thus \(h\), hence \(C\),
has a divisor-size menu, and so does the full target. The only
remaining case is \(U(0)=m_0\), equivalently \(G(\infty)=m_0\);
when \(G\) is strictly proper this case is impossible.

In the remaining case \(b-a=L(h)\) for a specified polynomial
\(L(h)=(U(h)-\theta h-m_0)/h\).
Fix one actual \(a\) in at most \(n\) ways. The exact score
after substituting \(X=\theta h+m_0\) and \(b=a+L\) is
\[
 \begin{split}
 d={}&h^3-3h^2L+3hL^2-3Xh+3XL\\
     &-3a h^2+6ahL+6aX+(3a^2+k)h .
 \end{split}                                                     \tag{2}
\]
For verification, put \(t=a-c,u=a-e\), so \(tu=X\),
\(t+u=h-L\), and expand the four cubes relative to \(a\).
If \(\deg L\ge2\), the term \(3hL^2\) has strictly maximal
degree. If \(L=\ell h+O(1)\), including a constant or zero
\(L\) with \(\ell=0\), the cubic coefficient is
\(1-3\ell+3\ell^2=3(\ell-\tfrac12)^2+\tfrac14>0\).
The other terms of (2) have degree at most two in this case.
Thus for every actual \(a\) the polynomial in \(h\) is
nonconstant. It has only boundedly many possible \(h\), and
then \(b,c+e,ce\) are fixed since \(X=a^2-a(c+e)+ce\).
This gives \(M^{o(1)}n\) targets over all divisor choices.

## 4. One pole at infinity

The remaining one-pole case is \(G\) a nonconstant polynomial.
The possible reduced \(y\)'s in §2 are divisor-size since
\(B_*\) is a constant times \(y^m\). The true \(h\) has primes
only among those of \(d y\) by the actual pole property, so
there are divisor-many \(h\)'s. At a fixed \(h\) and actual \(a\),
put \(X=h C\) and \(L=G(C)/h-C\). Then (2) is a polynomial in
\(C\). If \(\deg G\ge2\), \(3hL^2\) has strictly highest degree,
and is nonzero since \(h\ne0\). If \(G\) is linear of nonzero
slope \(v\), put \(\ell=v/h-1\). The quadratic coefficient of
(2) in \(C\) is \(3h\ell(\ell+1)\). It vanishes only if \(v=h\),
since \(v\ne0\). This makes \(L\) constant; the linear coefficient
is \(3h(2a+L-h)\). Except at the single exceptional \(a\) it
does not vanish. At the exceptional \(a\), the value
\(c+e=2a+L-h\) is zero. On the usual common nonzero-sign root
piece this is impossible; even without that, at fixed \(a,h,L\)
choose \(c\) in at most \(n\) ways and then \(e=-c\) and \(b\)
are fixed. Only one exceptional \(a\) receives this cost for
each \(h\). Thus here too the total is \(M^{o(1)}n\).
No result about many integral points of a generic high-degree
plane curve is invoked.

## 5. True weighted scope

Over all real \(p,d\) marked bins, the first complete labelled
block has raw budget \(M^{o(1)}n^4/P\). If it prescribes an
arbitrary list of \(J\) of the above rational forecasts between
target \(C,Z\), the actual pairs contained in their graphs cost
\(M^{o(1)}J n^5/P\). For lists only of the two-pole (or the
divisor-size subcases) type the budget improves to
\(M^{o(1)}J n^4/P\). At the original \(p,d\)-only squared
lower \(T/(P^2(\log n)^{O(1)})\), \(T\ge n^{5+\delta}\),
\(P=n^a\), these respectively save a power for
\(J\le n^{\delta-a-\xi}\) and \(J\le n^{1+\delta-a-\xi}\)
with fixed slack. Extra genuine labels are counted by divisors
on their true gaps, not charged as freely varying curves.
The bound is not inferred for an arbitrary curve that is not a
rational graph \(Z=F(C)\), and the original cubic equality has
not been shown to furnish one of these short rational lists.
