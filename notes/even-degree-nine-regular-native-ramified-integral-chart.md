# A full regular native bound at integral ramified chart primes

In the true pure mixed degree-nine chart, suppose a native prime
\(p\gg M^{1/4}\) ramifies in the actual score cubeclass \(L\),
and the weighted source minimum of the
[ramified leading profile](even-degree-nine-nonflat-ramified-leading-profile.md)
is \(\theta_0=0\). This means that the raw canonical coefficients
\(k,h,a,b,l\) are \(p\)-integral before dividing out any amplitude.
There is **no archimedean height cutoff** beyond polynomial
chart height. Then each first actual triple and chart has
\(O_\eta(M^\eta)\) actual regular \(p^2\) mates.
Since such \(p\) divide the fixed nonzero score \(L\),
the ordered marked count is \(O_\eta(M^\eta n^3)\)
after summing all these native primes and the
[finite chart lists](one-place-elliptic-triple-incidence.md).
This does not pay for the negative ramified source minimum,
nor for native primes not ramified in the score.

Use the canonical formulas
\[
 S=\sigma R,\quad Z_{\rm actual}=\sigma Z,\quad
 t^2=-\tfrac43\sigma^2 P,\quad
 R=u^3-3ku-h,\quad Z=(u+l)R+T,\quad T=au^2+bu-2ak,
\]
\[
 RP=Z^3+KR^3-C,\quad P=V^2W,\quad
 K=1/4,\quad C=L/\sigma^3 .
\]
The exact field relation is \(a^2k^2+abh+kb^2=0\).
Let \(v=v_p\) and \(H=v(h)\).
The ramified field gives \(H>0,\ H\not\equiv0\bmod3\),
and \(3v(k)>2H\). For every rational \(u\),
\[
                  v(R(u))=\min(3v(u),H).
\]
Indeed the two candidate depths are unequal, and the term
\(-3ku\) is strictly deeper than whichever is smaller.

The true
[regular native prime condition](large-q-hexagon-actual-cap-banks.md#1-the-three-true-q-derivatives-can-be-distinct-units)
requires that each of the three underlying signed roots have
unit derivative. For the pure cubic and \(p>3\) this means
each actual root is a \(p\)-unit. Distinct derivatives of
the first two roots also give that \(s,t\) are units,
and the third root \(z\) is a unit.

## 1. The saturated amplitude is impossible

The unit condition on \(s=\sigma R(u)\) implies either
\(v(\sigma)=-3v(u)\) with \(3v(u)<H\), or
\(v(\sigma)=-H\) with \(3v(u)>H\).
Here we rule out the latter.

Put \(\alpha=v(a)\), \(\beta=v(b)\), \(s_0=\beta-\alpha\),
\(\kappa=v(k)\). In the ramified mixed field,
\(H=\min(\kappa+s_0,2\kappa-s_0)\) and \(s_0\ne\kappa/2\).
The exact score constant satisfies
\[
 v(C)=
 \begin{cases}
 3\alpha+\kappa+4s_0,&s_0<\kappa/2,\\
 3\alpha+2H,&s_0>\kappa/2.
 \end{cases}
\]
This is comparison of the four terms of
\(C=a^3h^2-8a^3k^3-3a^2bhk+b^3h\), as in the
[unit-root arithmetic](even-degree-nine-linear-reciprocal-ramified-d-denominator.md).
Saturation gives \(v(C)>3H\) because \(v(L)>0\).
In the first case this inequality is \(3\beta>2H\),
and \(3s_0<H\) then gives \(3\alpha>H\).
In the second case it directly gives \(3\alpha>H\),
and \(3s_0>H\) gives \(3\beta>2H\).
Thus always
\[
                 \alpha>H/3,\qquad \beta>2H/3.
\]

At the actual \(u\) of a regular point, \(3v(u)>H\);
the three terms of \(T\) have valuation greater than \(H\).
Hence \(z/s\equiv l\pmod p\), and \(l\) is a unit.
Also, dividing \(RP=Z^3+KR^3-C\) at this point by
\(R^3\) shows
\[
        t^2/s^2\equiv-\tfrac43(l^3+K)\pmod p.
\]
As \(t\) is a unit, \(l^3+K\) is a unit.

To obtain a further necessary residue relation, take an
element \(\pi\) of valuation \(H/3\), replace \(u=\pi x\),
and use the adapted polynomials
\[
 \widetilde R=R(\pi x)/\pi^3,\quad
 \widetilde Z=Z(\pi x)/\pi^3,\quad
 \widetilde P=P(\pi x)/\pi^6,\quad
 \widetilde C=C/\pi^9 .
\]
They satisfy
\(\widetilde R\widetilde P=\widetilde Z^3+
K\widetilde R^3-\widetilde C\).
All are integral by the coefficient depths above, and reduce to
\[
 \bar R=x^3-\bar h,\qquad \bar Z=l\bar R,\qquad
 \bar P=(l^3+K)\bar R^2 .
\]
Here \(\bar h\) denotes the nonzero rescaled field constant.
Also \(W(\pi x)\) reduces to \(l^3+K\): at the original
scale \(a,b,h,k\) vanish, and the factorization of
\(x^6((x+l)^3+K)\) with \(l^3+K\) a unit forces
\(\bar V=x^3,\ \bar W=(x+l)^3+K\).
Thus \(V(\pi x)/\pi^3\) is integral and reduces to \(\bar R\),
by the exact factorization and monicity.

At the adapted scale suppress tildes and let \(v_0\) be an
actual root of the scaled \(V\), and \(r\) the root of \(R\)
in the same residue disk. Both \(R'\) and \(Z'\) are units,
with \(Z'/R'\equiv l\).
Neither \(Z(v_0)\) nor \(R(v_0)\) is zero: the exact equations
\(Z(v_0)^3+K R(v_0)^3=C\) and
\(Z(v_0)^2 Z'(v_0)+K R(v_0)^2 R'(v_0)=0\)
would otherwise contradict \(C\ne0\) or these derivative units.
The latter equation forces \(v(Z(v_0)/R(v_0))=0\).
Write \(\delta=v(v_0-r)=v(R(v_0))=v(Z(v_0))>0\),
and \(c=v(Z(r))=v(C)/3>0\).

If \(\delta>c\), then \(C/R(v_0)^3\) is nonintegral
though it equals \((Z(v_0)/R(v_0))^3+K\), impossible.
If \(\delta<c\), this sum is zero modulo the maximal ideal.
Writing \(X\) for the unit residue of \(Z(v_0)/R(v_0)\),
the two equations give \(X^3=-K,\ X^2=-K/l\),
so \(X=l\) and \(l^3+K=0\) in the residue field,
also impossible. Thus \(\delta=c\).
Taylor at \(r\) now gives
\(Z(r)/R(v_0)\equiv X-l\), a unit.
Using \(Z(r)^3=C\), the two exact double-root equations reduce to
\[
                    (X-l)^3=X^3+K,\qquad X^2=-K/l .
\]
Eliminating \(X\) gives
\((l^3+K)(l^3+4K)=0\).
Since \(l^3+K\) is a unit, \(l^3=-4K=-1\).
The already computed actual residue is now
\(t^2/s^2\equiv4K=1\).
Thus \(t\equiv s\) or \(t\equiv-s\) modulo \(p\),
so one of the actual roots \((s+t)/2,(s-t)/2\)
is zero modulo \(p\). This contradicts regularity,
excluding saturation.

## 2. Unsaturated unit derivative and the counting rate

We are left with \(r=v(u)\), \(v(\sigma)=-3r\), \(3r<H\).
We have \(r\ge0\): if \(r<0\), the raw monic quartic \(Z\)
with integral coefficients has valuation \(4r\), and
\(z=\sigma Z\) would have valuation \(r<0\).
Set \(u=p^r y\), where \(y\) is a \(p\)-unit.
Then \(S(p^r y)\) is an integral cubic in \(y\)
reducing to a unit times \(y^3\), because \(v(k)>2r\)
and \(H>3r\). Its derivative is a unit at every actual \(y\).
A prescribed actual residue \(s\bmod p^2\) allows
at most three \(y\bmod p^2\) by unit Hensel lifting.

Use the fixed integer chart denominator \(D\) and the coordinate
\(r_{\mathrm{int}}=D u\) of the
[integral parameter profiles](even-degree-nine-integral-parameter-square-contact.md).
The standard profile pitch \(B\) has \(p\)-part
\(p^{r+v_p(D)}\), since the leading coefficient of
\(S(r_{\mathrm{int}}/D)\) is \(\sigma/D^3\).
Inside any profile the additional \(y\bmod p^2\) restriction
therefore adds \(p^2\) to its relative pitch.
Each profile has real diameter \(O(B M^{1/3})\)
and \(p^2\gg M^{1/2}\), so each such residue has at most one
actual parameter in that profile for large \(M\).
There are \(O_\eta(M^\eta)\) profiles, and the \(t\)-sign
can contribute only a bounded factor.
Singular plane points are handled by the bounded list of
such actual values per chart, as in the profile argument.

Thus all the described fixed \(p\) mates cost \(O_\eta(M^\eta)\).
There are only boundedly many band primes \(p\mid L\) for the
actual fixed score \(L\) of height \(O(M^3)\).
The chart lists through an actual first triple and their already
paid exceptional loci give the announced absolute bound.
