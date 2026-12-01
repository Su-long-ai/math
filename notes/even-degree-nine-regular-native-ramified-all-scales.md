# All regular native score-ramified primes in the pure even chart

In the mixed pure-cubic even-\(t\) degree-nine chart, **all**
regular native primes ramified in the actual score cubeclass
have the absolute \(O_\eta(M^\eta n^3)\) marked square-contact
bound at \(p\gg M^{1/4}\), with no small-height cutoff.
Polynomial chart height suffices, as in the existing fixed
integer parameter and profile argument. The
[integral-source theorem](even-degree-nine-regular-native-ramified-integral-chart.md)
treats the weighted source minimum \(\theta_0=0\); below is
the negative-source extension. No affine reciprocal is assumed,
and unramified native primes are not covered.

## Negative weighted source minimum

Write \(\theta_0=-N<0\). The
[leading profile without an affine reciprocal hypothesis](even-degree-nine-nonflat-ramified-leading-profile.md)
gives \(N\) a positive integer and, on \(u=p^{-N}x\), the
rescaled \(a,b,h,k,K,C\) are integral with \(h,k,K,C\)
of positive valuation and \(l\) a unit.
Here the weights for \(a,k\) are two, for \(b,h,K\) are
three, for \(l\) one and for \(C\) twelve. Use
\(R=x^3-3kx-h\), \(T=ax^2+bx-2ak\), \(Z=(x+l)R+T\)
in the **rescaled** coordinates. With \(e=v_p(\sigma)\) and
\(H=v_p(h)\) in these notations, the physical coordinates are
\[
  s=\sigma p^{-3N}R(x),\qquad
  z=\sigma p^{-4N}Z(x),\qquad
  v_p(C)=v_p(L)-3e+12N .
\]
The actual \(s,z,t\) are units at a regular native prime.
We have \(H\not\equiv0\bmod3\) and \(v_p(k)>2H/3\);
for every rational \(x\),
\(v_p(R(x))=\min(3v_p(x),H)\).

If \(3v_p(x)>H\) and \(s\) is a unit, then \(e=3N-H\),
so
\[
                 v_p(C)>3H+3N.
\]
Put \(\alpha=v_p(a),\ \beta=v_p(b),\
s_0=\beta-\alpha,\ \kappa=v_p(k)\).
The exact field relation and score constant have the same
valuation rules as before rescaling:
\[
 H=\min(\kappa+s_0,2\kappa-s_0),\qquad
 v_p(C)=
 \begin{cases}
 3\alpha+\kappa+4s_0=3\beta+H,&s_0<\kappa/2,\\
 3\alpha+2H,&s_0>\kappa/2.
 \end{cases}
\]
The omitted equality \(s_0=\kappa/2\) would give zero
valuation of the score-class representative \(k(a/b)^2\),
contrary to ramification. In the first case \(s_0<H/3\),
so \(3\beta>2H+3N\) also gives \(3\alpha>H+3N\).
In the second case \(s_0>H/3\), so \(3\alpha>H+3N\)
also gives \(3\beta>2H+3N\).
Hence all three terms of \(T(x)\) have valuation greater
than \(H+N\), using \(v_p(x)>H/3\) and \(\kappa>2H/3\).
On the other hand \(x\) is a nonunit, \(l\) a unit, and
\(R(x)\) has valuation \(H\). Therefore \(Z(x)\) has
valuation \(H\). Its physical value has valuation
\(e-4N+H=-N<0\), impossible. This excludes the saturated
case by the physical \(z\)-coordinate alone.

In the other case \(3v_p(x)<H\). In the original parameter
write \(r=v_p(u)=v_p(x)-N\), which may now be negative.
The unit physical \(s\) gives \(v_p(\sigma)=-3r\).
The original coefficients satisfy
\(v_p(h_{\rm original})>3r\) and
\(v_p(k_{\rm original})>2r\), by reversing the scaling.
Thus \(S(p^r y)\) is an integral cubic in \(y\) reducing to a
unit times \(y^3\), and \(y=u/p^r\) is an actual unit.
For prescribed \(s\bmod p^2\), unit derivative gives at most
three possible classes of \(y\bmod p^2\).

Use the fixed integer inverse-parameter denominator \(D\)
from the
[integral parameter profiles](even-degree-nine-integral-parameter-square-contact.md).
The integer coordinate is \(r_{\rm int}=Du\). Necessarily
\(r+v_p(D)\ge0\) for any actual smooth parameter, even when
\(r<0\). The leading denominator of \(S(r_{\rm int}/D)\)
has \(p\)-exponent \(3(r+v_p(D))\); the standard profile
pitch has \(p\)-part \(p^{r+v_p(D)}\).
Within each such profile the additional \(y\bmod p^2\)
condition therefore adds a relative factor \(p^2\) to
its pitch. Every profile has diameter \(O(BM^{1/3})\)
for pitch \(B\), whereas \(p^2\gg M^{1/2}\).
There are \(O_\eta(M^\eta)\) profiles, so each fixed
prescribed physical residue has only \(O_\eta(M^\eta)\)
actual mates (with a bounded sign factor for \(t\)).
Singular inverse plane points cost their bounded per-curve
list, as before.

Finally each such native prime divides the fixed nonzero
\(L=O(M^3)\), so only boundedly many band primes attach
to a first triple. The existing finite chart list through
a first triple and its already paid exceptions yield the
stated \(O_\eta(M^\eta n^3)\) bound.
