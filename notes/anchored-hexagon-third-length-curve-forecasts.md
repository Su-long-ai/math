# Supplied contact-digit curves at real two-anchor hexagons

This extends the fixed-line divisor in the [true third-row lattice
cover](anchored-hexagon-third-row-lattice-lines.md). It is a score
completion result for supplied predictors, not a mechanism forcing
a predictor in every heavy flower.

Use the same real anchors \(x,y\), exact nonzero score
\(d_0=f(y)-f(x)\), prime \(q\), and actual mate \(a\).
Put
\[
 C=(c-x)/q^2,\qquad \lambda=(b-d)/q^2,\qquad
 L(C)=f(x+q^2 C)-f(a)+d_0 .
\]
Then \(\lambda\ne0\) and the exact identity is
\[
 \begin{aligned}
 L(C)&=q^2\lambda\bigl(b^2+bd+d^2+k\bigr),\\
 4L(C)/(q^2\lambda)&=3(b+d)^2+q^4\lambda^2+4k .
 \end{aligned}
 \tag{1}
\]
At the fixed two anchors all but \(O(M^\eta)\) actual \(a\)'s
have \(L\) irreducible over \(\mathbb Q\): a rational root would
give a rational root \(c_*\) of the monic
\(f(c_*)=f(a)-d_0\), hence an integer. Divisors of the nonzero
\(d_0=f(a)-f(c_*)\), then a quadratic in the remaining root,
give the number of such exceptional \(a\)'s. As in the linked
note these cost \(O(M^\eta n/Q)\) over the whole light anchor
fibre, choosing an actual \(c\) and completing the opposite
third pair at a nonzero exact score.

## 1. A supplied polynomial in the two short digits

Let \(F(C,\lambda)\) be a nonzero integral polynomial of bounded
degree and polynomial height, selected before the moving
\((b,c,d)\). Assume it has no factor depending only on \(\lambda\),
and assume \(F(C,0)\) is not divisible by \(L(C)\) in \(\mathbb Q[C]\).
In particular the specialization is nonzero. Then the number
of actual completions on \(F(C,\lambda)=0\), at fixed \(x,y,q,a\)
outside the exceptional set, is \(O(M^\eta)\).
Indeed \(\lambda\mid L(C)\) by (1) and \(\lambda\mid F(C,0)\)
by reducing the auxiliary equation modulo \(\lambda\).
It therefore divides the nonzero integer
\(\operatorname{Res}_C(L,F(C,0))\) (or the nonzero constant
specialization itself). Its height is polynomial in \(M\).
Each nonzero \(\lambda\) from this divisor list determines
\(O(1)\) values of \(C\): if an integer value of \(\lambda\)
annulled every coefficient of \(F\) in \(C\), it would give a
vertical factor. The exact score is quadratic in \(d\) with
nonzero leading coefficient \(3q^2\lambda\), and gives at most
two completions per remaining \((C,\lambda)\).

This applies in particular to every nonvertical curve whose
nonzero specialization \(F(C,0)\) has \(C\)-degree at most two.
A factor \(\lambda\) can be stripped since the genuine contact
has \(\lambda\ne0\). Other vertical factors correspond to
supplied constant lengths and use the [different determinant
bound](anchored-deep-third-length-and-sharp-fibre.md), not this
divisor argument. General higher-degree curves can contain all
three zeros of \(L\) in their \(\lambda=0\) section; the resultant
would then be zero.

## 2. Every nonconstant rational forecast \(\lambda=T(C)\)

Every supplied nonconstant rational function \(T\in\mathbb Q(C)\)
of bounded degree and polynomial height gives \(O(M^\eta)\)
actual completions per \((x,y,q,a)\) outside the same exceptional
set. The rational function is used only where defined.
All values \(T(C)\) and \(L(C)/T(C)\) at a completion are integers,
by (1).

If either rational function is not a polynomial, write it in
coprime reduced integral numerator and denominator \(P,V\),
with \(V\) nonconstant. For each allowed \(C\) one has
\(V(C)\mid P(C)\), hence \(V(C)\mid\operatorname{Res}(P,V)\ne0\).
The resultant has polynomial height and each fixed \(V(C)\)
has only boundedly many preimages. Reduced coefficients keep
polynomial height by fixed-degree rational polynomial arithmetic.
So there are divisor-many \(C\), and \(T\) fixes \(\lambda\)
before the nonzero quadratic score completion.

Otherwise both factors in \(L=T\cdot (L/T)\) are polynomials.
Irreducibility of \(L\) and nonconstancy of \(T\) force \(L/T\)
to be a nonzero rational constant. At an actual point it is
divisible by \(q^2\) as an integer, again by (1); otherwise there
are no points. In the allowed case (1) gives the fixed definite
binary norm
\[
 (q^2\lambda)^2+3(b+d)^2=4L/(q^2T)-4k .
\]
A negative target has no points; a zero target forces
\(\lambda=0\) and is excluded. A positive target of polynomial
height has only divisor-many integer representations by the
fixed form \(X^2+3Y^2\), for example by unique factorization
in the Eisenstein integer ring. This fixes \(\lambda\) and the
third sum up to that subpower count, and each \(\lambda\)
has boundedly many \(C\) from the nonconstant polynomial \(T\).
Parity only removes candidates.

Thus a uniformly supplied menu of \(J\) such genuine rational
forecasts per \((a,q)\) costs \(O(M^\eta(nJ+n/Q))\) over the whole
light anchor: each actual \(a\ne y\) has only one possible band
\(q\) by its square gap. A constant forecast is not included,
and no short menu of the nonconstant forecasts is forced.
