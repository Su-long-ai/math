# A curve after four actual endpoints: divisors on the collapsed dyad

**Proved for true integer records.** This is a supply-free upper bound,
not the unrestricted eighth moment. No positivity, affine-record,
prime, height-to-cardinality, spacing or lifting hypothesis is
required for the integer assertion. We allow constants depending
on the fixed cubic and the fixed degree ceiling, and write
\(\lesssim\) for a loss \(O_\epsilon((2M)^\epsilon)\) for every
\(\epsilon>0\).

For \(f(t)=at^3+bt^2+ct+d\), use the true alphabet \(X=3aA+b\)
and \(g(x)=x^3+\kappa x\), \(\kappa=3(3ac-b^2)\). Indeed
\(g(3at+b)=27a^2 f(t)+\mathrm{constant}\). In the dyad lemma
the four endpoint sets may even be different, of size \(O(n)\)
and height \(O_f(M)\); sign changes are allowed. Set
\[
 H(u,x)=g(x+u)-g(x)=u^3+3xu^2+(3x^2+\kappa)u,\quad
 a(u,x)=(3x^2+\kappa)u,\quad c(u)=u^3 .
\]
A dyad consists of \(x\to x+u,\ z\to z+v\).
For a **fixed nonzero true score** \(D\) and a nonzero polynomial
\(R\in\mathbb C[A,C]\) of degree at most \(r\), the claim is
\[
 \boxed{\ 
  \#\{H(u,x)+H(v,z)=D,\ R(A,C)=0\}\lesssim n,\qquad
  A=a(u,x)+a(v,z),\quad C=u^3+v^3 .
 \ }                                                            \tag{1}
\]
Coefficients may have arbitrary height. The curve is chosen for the
dyad, **not** chosen separately for each of its endpoint values.
See [the applications](../checkpoints/original-true-adjacent-curve-menu.md)
for adaptive choices after *another* four endpoints and the modular
distinction. Unlike prescribing one coordinate or one rational
slope, (1) includes irreducible curves of any fixed degree.

## 1. Which boundary can absorb every divisor?

A specified nonzero true score difference has \(\lesssim1\)
ordered pairs: the gap divides it and then one solves a quadratic.
A zero score difference has \(O(n)\) pairs. Thus (1) already pays
all \(uv=0\), and we may assume \(D=O_f(M^3)\).

Over \(\mathbb C\), the single-chord curve \(H(u,x)=D\) is
absolutely irreducible. Indeed
\[
                 3u(2x+u)^2=4D-u^3-4\kappa u .
\]
Dividing by \(3u\) gives a nonsquare with a simple pole at 0;
the polynomial is primitive in \(\mathbb C[u][x]\) since \(D\ne0\).
Let \(\Omega_D\) be the Zariski closure of its image in
\((a(u,x),c(u))\). This is an irreducible plane curve as the second
coordinate is nonconstant. For the two actual chords put
\[
 U=C,\qquad V=(D-A-C)/3=u^2x+v^2z,\qquad
 W=A/3=u(x^2+\kappa/3)+v(z^2+\kappa/3).
\]
A necessary equation for the image of a single chord, hence also
for its closure, is
\[
                  [3(UW-V^2)]^3=\kappa^3 U^4.                      \tag{2}
\]
In fact on that chord \(3(UW-V^2)=\kappa u^4\).
We need only necessity; no reverse parametrization is being used.

For true dyads with \(uv\ne0\), (2) costs \(\lesssim1\):

* If \(\kappa\ne0,\ U\ne0\), the rational
  \(w=3(UW-V^2)/(\kappa U)\) has \(w^3=U\), so is integral.
  But \(u^3+v^3=w^3\) with all three integers nonzero contradicts
  [Fermat's theorem for exponent three, Theorem 4](https://people.math.ethz.ch/~salamon/PREPRINTS/FERMAT.pdf#page=7).
  If \(U=0\), then \(v=-u\) and \(V=0\) forces \(z=-x\),
  giving \(D=0\) by oddness.
* If \(\kappa=0\),
  \(UW-V^2=uv(vx-uz)^2\), so
  \((x,u)=m(a,b),\ (z,v)=l(a,b)\) with coprime integers \(a,b\).
  Then \(D=((a+b)^3-a^3)(m^3+l^3)\). Both factors are nonzero,
  and all entries have polynomial height. There are divisor-many
  splittings and divisor-many solutions of each nonzero binary
  cube difference or sum. This also covers bases equal to zero.

This step matters: treating the boundary equation as a generic
extra cut would leave precisely the case in which the elimination
integer below need not be nonzero.

## 2. Bounded-height compression off the boundary

Discard all \(\Omega_D\) hits just paid for. Remove all factors
of \(R\) defining \(\Omega_D\); the residual polynomial still
vanishes at every remaining hit and does not vanish identically
on \(\Omega_D\). If there are no remaining hits we are done.

There is such a polynomial, denoted by \(P\), with **integer**
coefficients of polynomial height and degree at most \(r\).
To see this, take the evaluation matrix of all monomials of
degree at most \(r\) on the finite remaining list of integer
\((A,C)\). Its kernel has a rational basis given, after clearing
denominators, by minors of bounded size, hence height
\((2M)^{O_{r,f}(1)}\). The complexified kernel is not contained
in the linear space of polynomials vanishing on \(\Omega_D\), by
the preceding residual polynomial. Thus some basis element works.
There is no simultaneous denominator assumption on the original
coefficients, nor a claim that the replacement has no new zeros.

It follows by Bézout that the system
\[
             H(u,x)=D,\qquad P(a(u,x),u^3)=0                       \tag{3}
\]
has \(O_r(1)\) complex solutions. Mark their first bases \(x\)
and gaps \(u\) separately as exceptional. All true records with
exceptional **first base** cost \(\lesssim n\): choose the first
endpoint \(x+u\) in \(O(n)\) ways and finish the nonzero residual
score by divisors. A zero residual occurs for at most three such
choices and costs \(O(n)\) each. All records with exceptional
**second gap** \(v\ne0\) likewise cost \(\lesssim n\): choose \(z\),
then finish the first chord, with at most two exceptional \(z\)'s
where its required score vanishes.

## 3. The elimination and the finite fibre

For a remaining \(x\), the integer
\[
             N_x=\operatorname{Res}_u(H(u,x)-D,P(a(u,x),u^3))
\]
is nonzero by (3), has polynomial height, and **\(v\mid N_x\)**.
Indeed both polynomial values at the actual \(u\) vanish modulo
\(v\), since the second chord contributes multiples of \(v\)
to all three coordinates. The integral resultant identity applies
also for composite \(|v|\); the first polynomial is monic.
Thus there are \(\lesssim1\) choices for the signed \(v\).

With \(x,v\) now fixed and \(v\ne0\), work in the remaining
\((u,z)\)-plane. The equation
\[
            H(u,x)+H(v,z)=D                                      \tag{4}
\]
is absolutely irreducible: completing the square in \(z\)
gives the square of \(2z+v\) equal to a polynomial of degree
three in \(u\). Were
\(P(a(u,x)+a(v,z),u^3+v^3)\) zero on (4), set \(u=0\)
and choose a complex \(z\) solving \(H(v,z)=D\).
This would put \(v\) in the **exceptional gap list** of (3),
which has already been removed. Consequently Bézout gives
\(O_r(1)\) completions. Summing over \(O(n)\) first bases proves (1).

In particular, compressing a curve after a *fifth* anchor cannot
be justified by this argument. Then (3) would vary with that base;
even a conic can be tuned to contain all three conjugate boundary
readings for the prescribed base. Compare the special
[five-anchor moving selectors](moving-secants-five-anchor-degree-two.md),
where a separate exceptional-resultant analysis is required.
