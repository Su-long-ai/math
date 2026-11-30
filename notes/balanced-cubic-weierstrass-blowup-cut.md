# A birational coefficient-height cut for the balanced Weierstrass branch

This finishes the *local* auxiliary curve count left by the
[balanced cubic top-form cuts](balanced-cubic-top-form-cuts.md).
It is not a claim that the spectral high set lives in a fixed-rank
carrier. In particular it does not settle the original scalar
cubic eighth-moment estimate.

Let \(P\in\mathbb Z[x]\) be a fixed cubic with leading coefficient
\(p_3\ne0\). Let \(a/q_0\) be a reduced convergent, with
\(q_0=n^{5+O(\zeta)}\), and keep the actual congruence
\[
 G(x,k)=aP(x)+k\equiv0\pmod {q_0}.
\]
We count actual integer points in a local \(x\)-box of width
\(X\le n^{4/3+O(\zeta)}\) and a \(k\)-box of width
\(L\le n^{1+O(\zeta)}\). The remaining absolutely irreducible
primitive auxiliary factor has the shape
\[
 F(x,k)=A x^3+A_2x^2+B xk+C k^2+D x+E k+F_0,\qquad AC\ne0.
 \tag{1}
\]
Let \(R=ap_3 F-AG\),
\(g=\gcd(q_0,\text{all coefficients of }R)\), and \(q'=q_0/g\).
Here \(R\ne0\), as its \(k^2\) coefficient is \(ap_3 C\ne0\).
The assertions hold uniformly in polynomial-height coefficients.
The absence of a genuine \(k^2\) term is covered by the separate
rational graph cut.

**Claim.** The number of actual points on (1) in the box is
\[
 O_{P,\eta}\!\left(n^{3/10-(\log_n g)/150+O(\zeta)+O(\eta)}\right)
   +O_{P,\eta}\!\left(n^{O(\eta)}\right).
 \tag{2}
\]
In particular there is a fixed exponent gap below \(n^{1/3}\)
for sufficiently small losses.

## 1. The exact modulus makes the root box thinner

On any counted point, \(R/g\equiv0\pmod{q'}\).
Substituting \(k=-aP(x)\pmod{q'}\) gives the polynomial
\[
 U(x)=(R/g)(x,-aP(x))\equiv0\pmod{q'} .
\]
It has degree six: \(R\) contains no \(x^3\), and no other
monomial of \(R\) has composed degree six except \(k^2\).
As in the [top-form cuts](balanced-cubic-top-form-cuts.md),
the distinct top degrees \(i+3j\) of the basis monomials for
\(i\le2\) give an injective triangular coefficient map.
For primes not dividing \(p_3\) the diagonal entries are units
as \(a\) is a unit modulo \(q_0\); bad primes remove only a
fixed factor, because the triangular determinant has bounded
valuation there. Consequently the roots lie in
\(O_{P,\eta}(M^\eta)\) actual APs
\[
 x=x_0+S t,\qquad S\gg_P (q')^{1/6}.
\]
Take the AP coordinate and the \(k\)-coordinate relative to
integer origins near their interval endpoints. In these
coordinates their respective sizes are bounded by
\[
 X'\ll_P 1+X/S\ll_P n^{1/2+(\log_n g)/6+O(\zeta)},\qquad
 L'\ll 1+L\le n^{1+O(\zeta)}.
\]
No power of \(n\) for the residue classes is hidden in this
width; the number of classes was counted separately.

Make the substituted polynomial primitive and call its
\(k^2\) coefficient \(C'\). Its shape is still (1), with
nonzero cubic top coefficient and constant \(k^2\) coefficient.
Most importantly
\[
 |C'|\gg_P g .
 \tag{3}
\]
Here is the exact content check. If \(\ell^b\Vert g\) and
\(w=v_\ell(p_3)<b\), then coefficientwise
\(ap_3 F\equiv AG\pmod{\ell^b}\). Since both \(F,G\) are
primitive at \(\ell\), \(v_\ell(A)=w\), and after division
\(F\equiv uG\pmod{\ell^{b-w}}\) for a local unit \(u\).
The affine substitution and translations preserve the nonzero
coefficient of \(k\) of \(G\) modulo \(\ell\), so the content
divided out afterward is an \(\ell\)-unit. The coefficient of
\(k^2\), absent from \(G\), retains divisibility by
\(\ell^{b-w}\). At primes with \(b\le w\) all lost factors
are bounded in terms of \(p_3\). Multiplying gives (3).

## 2. Put the quadratic coefficient into the top form

Discard at most three points per AP with the translated
integer index \(k=0\), using the nonzero cubic at fixed \(k\).
For the others, apply the injective integer change
\[
 (t,k)\longmapsto (w,k),\qquad w=tk.
\]
Clear denominators by multiplying the equation by \(k^3\).
In the new coordinates the polynomial is
\[
 A'w^3 + A_2'w^2k+B'wk^3+C'k^5
             +D'wk^2+E'k^4+F_0'k^3 .
 \tag{4}
\]
It has degree five, with **unique top form \(C'k^5\)**.
The monomial exponent map is injective, so (4) stays
primitive. It is absolutely irreducible: after localizing
at \(k\ne0\), the change is an automorphism and the factor
\(k^3\) is a unit; (4) has no actual factor \(k\) because
its nonzero \(w^3\) coefficient survives. This checks that
no additional component was introduced in clearing
denominators.

The new integer points lie in a square of side
\[
 H\ll (1+X')L'\ll n^{3/2+(\log_n g)/6+O(\zeta)} .
\]
Apply the coefficient-sensitive square-box estimate of
[Ellenberg–Venkatesh, Remark 2](https://math.stanford.edu/~akshay/research/tdd.pdf):
for a primitive irreducible degree-\(m\) polynomial with
top homogeneous part \(F_m\), it gives
\(O_{m,\eta}(H^{1/m+\eta}\|F_m\|^{-1/m^2}+H^\eta)\).
For (4) the first term, using (3), is bounded by
\[
 H^{1/5+\eta}|C'|^{-1/25}
 \ll n^{\,3/10+(\log_n g)/30-(\log_n g)/25+O(\zeta)+O(\eta)}
 = n^{\,3/10-(\log_n g)/150+O(\zeta)+O(\eta)} .
\]
Summing the divisor-sized AP choices and adding the
discarded fixed-index points proves (2).

The coefficient gain here is from moving the actual
\(k^2\) coefficient into the top homogeneous form by an
injective birational substitution. It does not assume an
elliptic rank bound, any nonuniform version of Siegel's
theorem, or a favorable choice of a Weierstrass model.
