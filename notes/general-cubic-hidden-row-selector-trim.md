# Extending the hidden-row straight and conic cuts to a fixed cubic

This is a conditional selector bound in the
[partial-transpose](crt-partial-transpose-octagons.md) inverse.
The pure-cube cofactor argument in
[the hidden-row note](crt-hidden-row-resultant-curve-selector.md)
uses a root divisor; here it is replaced by a divisor of the
fixed derivative polynomial. Nothing below forces a selector
on the entire generic fibre.

Fix a cubic \(P(X)=\alpha X^3+\beta X^2+\gamma X+\zeta\)
with integral coefficients, and use the same actual \(A,p,q,r\)
and five anchors as in the
[five-anchor difference cut](crt-five-anchor-resultant-differences.md).
Let \(a,b,c\) be the prime exponents, \(s=a+b+c<1\),
and \(\mu=1-a-b-2c>0\).
As before use \(x,y,z=y_3\) as the three unknowns,
and \(z_0=x_3\) as the known actual mate of \(z\).
The anchor value \(W\) is defined by
\(P(x)-P(y)=P(z)-W\).
The reducible \(P(Y)-W\) cases can be removed if \(a+2b+2c<1\).

The other input is an adaptive polynomial selector \(F(u,v)=0\),
where \(u=(x-y)/p\ne0\) and \(v=(z_0-z)/p\).
Its coefficients may depend on the five anchors and all primes,
and have bounded polynomial height. We show that **every
nonzero affine or quadratic selector**, including vertical
components, is negligible for a compatible explicit choice of
parameters. This is not an assertion that \(F\) is supplied
by the CRT graph.

## 1. Nonvertical curves for the exact binary stride

A completed tuple satisfies
\[
 u\mid T(v),\qquad T(V)=\bigl(P(z_0-p V)-W\bigr)/p .
\]
Here \(P(z_0)-W\equiv0\pmod p\) is necessary for a lift, so
\(T\) has integer coefficients. It is irreducible over
\(\mathbb Q\) once \(P(Y)-W\) is.
Discard factors \(u\) in \(F\); they have no allowable roots.
For each nonvertical factor \(F_1\) of degree at most two,
\(F_1(0,V)\) is a nonzero polynomial, and coprime to \(T(V)\)
by degree. The integer resultant, after clearing
denominators of bounded polynomial height, is nonzero.
Since \(u\mid F_1(0,v)\) as well, its signed divisors contain
all possible \(u\). A fixed \(u\) allows at most two values
of \(v\), because \(F_1\) has no vertical factor. This determines
the actual \(z\), leaving a nonzero binary \(P\)-difference
for \(x,y\). Thus a nonvertical affine or conic selector
costs \(M^\eta\) per five anchors, as for pure cubes.

## 2. Trim derivative-divisor colors without spoiling the high moment

The discarded head is enlarged if needed so that \(P'(x)\ne0\)
on actual roots. For \(d\ge n^\rho\) define
\(A_d=\{x\in A:d\mid P'(x)\}\), where \(\rho>0\)
is to be fixed. Then \(\sum_d |A_d|\ll_{P,\eta}M^\eta n\)
by the divisor bound for \(|P'(x)|\).
For a small parameter \(\lambda>c\), call a color heavy when
\(|A_d|>n^{1-\lambda}\). There are at most
\(M^\eta n^\lambda\) heavy colors.

The actual roots in \(A_d\) belong to at most \(M^\eta\)
ordinary progressions of step \(\gg_P d^{1/2}\).
Indeed completing the square in the fixed integral quadratic
\(P'(X)=A_0X^2+B_0X+C_0\) gives the necessary condition
\((2A_0x+B_0)^2\equiv B_0^2-4A_0C_0\bmod d\).
For each prime power \(\ell^e\Vert d\), a square equation
gives at most four classes with effective period at least
\(\ell^{e/2}\) (if the right-hand side is zero, use divisibility
by \(\ell^{\lceil e/2\rceil}\); otherwise divide the forced
even valuation and solve a unit square congruence).
CRT and the fixed affine map give the claim.

Assign each root of the union of heavy colors to one heavy
color, then one such actual progression, so the pieces are
disjoint. In a progression of pitch \(g\) the parametrizing
polynomial \(P(x_0+gj)\) has polynomial-height coefficients
and the index interval length is \(O(1+M/g)\).
The uniform localized
[cubic eighth-moment bound](cubic-length-band-energy.md#uniform-localized-bound-with-ambient-height)
in the index has constant \(M^\eta\) for such coefficient
height: its proof uses only the ordinary-defect range,
the signed divisor factorization \(3\alpha_g S+2\beta_g\),
and the binary difference bound. Thus by Minkowski and
Cauchy, the norm of the entire heavy union is at most
\[
 O_{P,\eta}\bigl(M^\eta n^{3/4+\lambda/2-\rho/16}\bigr).
\]
For \(\rho>8\lambda+2\delta\) and sufficiently small \(\eta\)
this is \(o(n^{3/4-\delta/8})\). Its removal preserves the
near-maximal hypothesis up to reducing its constant,
which can be absorbed by making the high-set exponent
slightly larger.

On the remaining actual set all colors have size
\(\le n^{1-\lambda}\). The total number of nonidentical
ordered pairs in a common color is at most
\(\sum_d|A_d|^2\ll M^\eta n^{2-\lambda}\).
Averaging this **whole sum** of actual CRT aliases over
prime triples shows one can cap every intersection of
a true \(R\)-cell with every such color at
\(n^{1-s-\lambda+O(\delta)}\), deleting \(o(n^{1-\delta})\)
extra roots for most triples. Indeed each nonzero
ordinary difference has only \(O(1)\) prime labels, and
each overlarge color-cell costs at most its alias count
divided by its cap minus one. Summing over colors before
the deletion is essential.

## 3. Vertical lines at long actual stride

Short gaps may first be removed in the inverse exactly by
the local interval trim in
[the pure-cube note](crt-hidden-row-resultant-curve-selector.md):
for \(H=M n^{-\kappa}\), remove heavy intervals if
\(\kappa>4\lambda_s+\delta\) and cap all interval/CRT
intersections with loss \(n^{\lambda_s}\);
\(\lambda_s>b+c\) makes every mark of a gap \(\le H\)
negligible. This uses the same uniform localized fixed-\(P\)
moment bound. In particular assume below that the
fixed vertical \(u\ne0\) gives \(L=|pu|\ge M n^{-\kappa}\).

For a completed vertical line one needs \(P(z)\equiv W\bmod L\).
The adjacent matchings ensure \((L,qr)=1\): the two roots in
the \(p\)-pair have different \(q\) and \(r\) residues.
The chosen \(u\) fixes \(z\bmod q\) (using \(x\equiv z\bmod q\)
and the known \(y\bmod q\)), and \(z\bmod r\) is already known.

For clarity, for a fixed \(g=\gcd(L,|P'(z)|)\) and prime power
\(\ell^e\Vert L\), put \(j=\min(e,v_\ell(P'(z)))\).
If \(j<e\), split permitted roots by their class modulo
\(\ell^{j+1}\); there are at most \(O_P(\ell^j)\)
such classes because the degree-three congruence has
at most three roots mod \(\ell\), except finitely many
fixed primes absorbed in \(O_P(1)\). Within a class two
distinct integers differing to valuation \(m\ge j+1\)
have \(P\)-difference of valuation exactly \(m+j\),
by Taylor expansion. Thus all permitted roots in that
class lie in one residue class modulo
\(\ell^{\max(j+1,e-j)}\). If \(j=e\), use the trivial
partition into at most \(\ell^e\) classes, with effective
period at least \(\ell^{e-j}=1\).
Multiplying over primes yields at most \(M^\eta g\)
classes of effective spacing at least \(L/g\).
Combining with the fixed \(q,r\) residues gives at most
\[
 M^\eta\bigl(g+M g^2/(Lqr)\bigr)
\]
actual candidates \(z\) for this fixed gcd. There are
divisor-many choices of \(g\). For \(g\le n^\rho\) the
total is \(M^\eta(n^\rho+n^{\kappa+2\rho-b-c})\).
Otherwise \(g\) is one of the previously capped derivative
colors and \(z\) lies in a specified \(R\)-cell, since
its \(p\)-residue is known from \(z_0\). The total over
these \(g\)'s is at most \(M^\eta n^{1-s-\lambda+O(\delta)}\).
Each surviving \(z\) leaves a fixed nonzero binary
\(P\)-difference for \(x,y\), again divisor-sized.

For example take \(a=.86,b=.005,c=.002\),
\(\lambda_s=.009,\ \kappa=.05,\ \lambda=.003,\ \rho=.026\).
Then \(\mu=.131\), \(\rho>8\lambda\),
\(\kappa>4\lambda_s\), and the displayed exponents for
vertical completions are strictly below \(\mu\)
with sufficiently small \(\delta,\eta\).
The number of actual five-anchor choices is
\(p^3q^3r^4D_R^5\), so any fixed bounded-degree list
of affine or quadratic selectors, including all vertical
factors, can be removed at a fixed saving against the
inverse. This remains a proof of what happens on marked
curves, not a cover theorem for arbitrary off-diagonal
completions.
