# Coupled spacing closes the full cyclic degree-nine square-contact sector

For the genuine rational cyclic \(B=\ell=0\) even-\(t\) degree-nine
branch, the **entire** shared regular native \(q^2\)-contact count is
\(O_\eta(M^\eta n^3)\) at \(M\asymp n^2,\ q\asymp Q\gg M^{1/4}\).
It includes all varying chart heights, scales, opposite parameter
profiles, and native primes dividing the shape. If \(Q/M^{1/4}\)
exceeds a fixed sufficiently large constant (in particular any
fixed positive power), distinct matches are confined to boundedly
many chart-attached primes. At the critical comparable band,
the other primes are recovered from a nonzero quadratic in \(q^2\),
not enumerated over the whole band.

This is a shared-curve assertion for the actual cyclic normal
form. In particular it closes the \(s\)-parallel alternative of the
[diagonal contact line cut](even-degree-nine-diagonal-contact-line-cut.md)
**with regular square contact**, but does not treat genuinely
noncyclic or sheared even-quotient branches, general depth-one
collisions, or cyclic matches without the genuine \(q^2\) mark.

## 1. Exact shape and two simultaneous arithmetic widths

Use the [true cyclic normal form](even-degree-nine-noncube-quotient-and-cyclic-shapes.md)
and the notation of the [high](even-degree-nine-cyclic-high-shape-spacing.md)
and [low](even-degree-nine-cyclic-low-shape-spacing.md) shape cuts.
Write \(a=m/d\) in lowest terms and put
\[
 \begin{gathered}
 d>0,\quad H_a=\max(|m|,d),\quad
 D=m^2+4md+6d^2,\quad N=m+d,\quad a\ne0,-1,-2,2,\\
 \mu=\frac{m(2d-m)}{4D},\quad
 \Lambda=-\frac{N^2D}{3m(m+2d)d^2},\quad
 b=\frac{2d^2-m^2}{m(m+2d)} .
 \end{gathered}
\]
The fixed true rational scale \(c\ne0\) and leading coefficient
\(\sigma=4\Lambda c\) give the exact equations
\[
  L/c^3=\mu,\qquad
  s=\sigma(u^3-\mu),\qquad
  z=u(s+c),\qquad
  t^2=-\frac{(s-ca)^2(s-cb)}{3\Lambda c}.                 \tag{1}
\]
The actual \(s,z,t,L\) are integral, \(|s|,|z|,|t|\ll M\),
and \(|L|\ll M^3\). These formulae concern a nonzero noncube
score, and the actual square-contact pairs have unit native
\(s,z,t\): for \(s,t\) this follows from the distinct
two flex derivatives, and for \(z\) from the unit third
derivative. At any \(s=-c\) the actual \(z=0\), not retained.
Thus the true inverse \(u=z/(s+c)\) is rational even
without an independent smooth-plane assumption. Also \(s\)
or \(u\) determines \(s,z,t^2\); the two signs of
the unit \(t\) cannot both be partners at the same native
prime and a fixed first actual \(t\).

There is a **single** progression of pitch \(B\) for all
actual \(s\), and a **single** common denominator \(E\)
clearing all rational \(u\) under consideration, such that
\[
 B\gg D^{1/3}|N|^{2/3},\qquad
 E\ll B^{2/3} D^{1/9}|N|^{2/9}.                              \tag{2}
\]
Here \(E\) may be the least common multiple of their reduced
denominators. The crucial second inequality ties \(E\) to
the *same enlarged* \(B\), not to a separate coarse lower
bound for the old pitch.

We prove (2) by exact valuations. At a prime \(l\), let
\(f=v_l(c)\), \(w_l=v_l(3\Lambda c)\).
The score and integral \(t^2\) give
\[
 \begin{aligned}
 v_l(s)&\ge\min\{v_l(ca),v_l(cb),w_l/3\},\\
 -v_l(u)&\le\tfrac13\max\{0,-v_l(\mu),
                           v_l(\sigma)-v_l(s)\}.
 \end{aligned}                                               \tag{3}
\]
If \(s\) has valuation below both centres, the three distance
factors in \(t^2\) all have that valuation, proving the first
inequality; otherwise the lower valuation of the centres
already bounds it. The second is the direct cubic relation
in (1). Zero \(u\) requires no denominator.

For \(l>3\), the following three cases give the chosen
exponent \(b_l=v_l(B)\); here \(w_l=v_l(\sigma)\).

* **\(l\mid D\), \(e=v_l(D)\).** As in the high-shape note,
  \(v_l(a)=v_l(b)=0\), \(v_l(\mu)=-e\), \(w_l=e+f\),
  and \(f\ge e/3\). Choose
  \(b_l=\lceil\min(f,(e+f)/3)\rceil\), a true zero-residue
  pitch by (3). If \(f\ge e/2\), then the denominator
  exponent of \(u\) is at most
  \(\max(e/3,\,2(e+f)/9)=2(e+f)/9\le2b_l/3\).
  If \(f<e/2\), then \(b_l=f\) and that exponent is at
  most \(e/3\le2b_l/3+e/9\).
  In both cases \(b_l\ge e/3\).

* **\(l\mid N\), \(e=v_l(N)\).** One has
  \(v_l(\mu)=0,\ f\ge0,\ w_l=2e+f\) and
  \(v_l(ca-cb)=e+f\). Applying the three-distance
  argument to \(s-ca\) instead of \(s\) shows
  \(v_l(s-ca)\ge(2e+f)/3\). Choose
  \(b_l=\lceil(2e+f)/3\rceil\), a true fixed-centre
  rather than zero-residue pitch. Then
  \(v_l(s)\ge\min(f,b_l)\). If \(f\ge e\), (3)
  gives a denominator exponent at most \(2b_l/3\).
  If \(f<e\), it is at most \(2e/3\le2b_l/3+2e/9\).

* **\(l\nmid DN\).** The [explicit valuation table](even-degree-nine-cyclic-low-shape-spacing.md#1-a-fixed-denominator-controlled-by-the-true-shape-and-scale)
  gives \(v_l(\mu)\ge0\) and
  \(\min(v_l(ca),v_l(cb))\ge w_l\).
  In particular the cases of \(m,m+2d,d\) give
  \(w_l=f-e,f-e,f-2e\), respectively, while
  the lower centre valuations are \(f-e,f-e,f-e\).
  In the other cases \(w_l=f\) and both centres have
  valuation at least \(f\). Choose
  \(b_l=\max(0,\lceil w_l/3\rceil)\).
  This is a zero-residue pitch and (3) bounds the
  denominator exponent by \(2b_l/3\).

At \(2,3\) one may use the same lower bounds up to
absolute additive errors. More explicitly, among
\(m,d,N,m+2d,2d-m,D\) at most one can have arbitrarily
large valuation at either fixed prime, by the bounded
pairwise gcds in the low-shape table. If \(D\), respectively
\(N\), is that factor of exponent \(e\), all corresponding
entries above are valid with \(O(1)\) errors, including
\(f\ge e/3-O(1)\), respectively \(f\ge-O(1)\)
and the centre separation \(e+f+O(1)\).
Thus reduce the chosen pitch exponent by an absolute
constant, floor it if necessary, and truncate at zero.
The same denominator inequality then loses only an
absolute additive constant. In the remaining rows
\(w_l-v_l(\sigma)=O(1)\), \(v_l(\mu)\ge-O(1)\),
and both centre valuations are at least \(w_l-O(1)\);
use the last case with constant slack. These errors
matter only at the two fixed primes. There is no factor
from rounding at a growing set of primes: for \(l>3\)
ceilings strengthen each chosen actual integer pitch,
and the denominator upper bounds need no rounding up.
Also \(\gcd(D,N)\mid3\).
CRT combines the true zero-residue and fixed-centre
classes, and multiplying the denominator estimates
gives exactly (2).

## 2. The full real weighted diameter, in every shape range

Let \(W_s,W_u\) be the full real diameters of the actual
\(s,u\) on the chart. The high-shape argument gives
\[
                     W_s/B\ll M/H_a^{4/3}.                 \tag{4}
\]
It still applies because the new \(B\) is at least a
constant times the old \(D^{1/3}|N|^{2/3}\) bound.
The additional width identity needed here is
\[
              W_s^{2/3} W_u\,D^{1/9}|N|^{2/9}
                           \ll M^{2/3}H_a^{4/9}.           \tag{5}
\]
These are full diameters, not within one chosen real
branch.

Away from a small fixed neighborhood of \(a=-1\), put
\(K=\max(1,|a|^{-1},|a+2|^{-1},a^2)\).
The explicit rational functions give
\(|\Lambda|\asymp K,\quad 1+|a|+|b|\ll K,\quad
|\mu|\ll1\).
This covers the real poles at \(0,-2\) as well as
unbounded \(|a|\). If \(|c|K\ge M\), then
\(u^3=\mu+s/(4\Lambda c)\) gives \(W_u\ll1\),
and \(W_s\ll M\).
If \(|c|K<M\), the cubic in (1) places every actual
\(s\) within \(O(M^{2/3}(|c|K)^{1/3})\) of one of the
two real centres. Their separation is itself \(O(|c|K)\),
no larger than that scale. Thus
\(W_s\ll M^{2/3}(|c|K)^{1/3}\).
Then
\[
 |u|^3\ll1+|s|/(|c|K)\ll (M/(|c|K))^{2/3},
\]
where in the last bound use the centre bound and the
same distance estimate. Multiplying shows
\(W_s^{2/3}W_u\ll M^{2/3}\) in this regime too.
Since \(D^{1/9}|N|^{2/9}\ll H_a^{4/9}\), this proves (5)
away from \(a=-1\).

Near \(a=-1\), put \(\delta=|a+1|>0\).
Then \(|\mu|\asymp1,\ |c|\ll M,\ |\Lambda|\asymp\delta^2\),
and \(|ca-cb|\ll|c|\delta\). The real cubic distances give
\[
 W_s\ll M^{2/3}|c|^{1/3}\delta^{2/3},\qquad
 W_u\ll \delta^{-2/3}
            +\delta^{-4/9}(M/|c|)^{2/9}.
\]
The first absorbs the centre separation because \(|c|\ll M\);
the second is the real cubic bound established in the
low-shape note, or follows by substituting the same
centre and distance estimates into \(u^3=\mu+s/\sigma\).
Their product is \(O(M^{2/3}
+M^{4/9}|c|^{2/9}\delta^{-2/9})\).
Since \(|N|/\delta=d\), multiplying by the shape factor
\(D^{1/9}|N|^{2/9}\) cancels the remaining negative
\(\delta\)-power. This proves (5) uniformly.

## 3. All regular native primes

Fix the first actual triple, its true chart, and consider
a regular true matched partner at a native prime \(q>3\).
If \(q\mid D\), (2) and its local proof force \(q\mid s\),
impossible. If \(q\nmid DN\), its local exponent in \(B\)
would make \(s\) divisible by \(q\) when \(w_q>0\);
therefore \(v_q(\sigma)=w_q\le0\), \(q\nmid B\).
Here \(\mu\) is \(q\)-integral by the valuation table,
so **all** actual parameters are \(q\)-integral,
\(q\nmid E\), even if \(q\) divides the shape factors
\(m,d,m+2d,2d-m\).
If \(c\) is \(q\)-integral, the true unit \(z=u(s+c)\)
forces \(s+c\) to be a unit, so matching of \(s,z\bmod q^2\)
also matches \(u=z/(s+c)\).
If \(v_q(c)=f<0\), both denominators \(s+c,s'+c\) have
valuation \(f\). In the difference of the two ratios
the numerator has valuation at least \(2+f\) and
the denominator valuation \(2f\), so
\(u'\equiv u\bmod q^2\) still holds. No chart-good
coefficient assumption is needed in either case.

Thus for any **distinct** pair at \(q\nmid N\),
\[
            Bq^2\mid s'-s\ne0,\qquad
            q^2\mid E(u'-u)\ne0.                         \tag{6}
\]
The differences cannot be zero since the chart equations
fix the rest up to the opposite \(t\)-sign that true
regular matching excludes. Equations (2) and (5),
using \(Bq^2\le W_s\), give
\[
 E W_u\ll M^{2/3}q^{-4/3}H_a^{4/9}.
\]
Since \(q^2\le E W_u\) and \(q^2\le W_s/B\), equation
(4) implies the two necessary inequalities
\[
                q^{10}/M^2 \ll H_a^{4/3}\ll M/q^2 .
 \tag{7}
\]
In particular \(q^{12}\ll M^3\).
For \(Q/M^{1/4}\) exceeding a sufficiently large
constant this is impossible. In the comparable
critical band, (7) still gives
\(W_s/B\ll q^2\) and \(E W_u\ll q^2\).
Put \(j=E(u'-u)/q^2\), \(k=(s'-s)/(Bq^2)\).
Both are nonzero bounded integers by (6). With
the first actual \(u\) fixed, the exact cubic from (1)
becomes
\[
       kB=\frac{\sigma j}{E}
       \left(3u^2+\frac{3u j}{E}q^2+\frac{j^2}{E^2}q^4\right).
\]
For each \((j,k)\) this is a nonzero quadratic in \(q^2\),
with leading coefficient \(\sigma j^3/E^3\ne0\).
Consequently it yields \(O(1)\) actual primes and partners
altogether, not a separate \(O(1)\) bound multiplied
by the band length.

Now suppose \(q\mid N\), \(e=v_q(N)>0\).
At a true regular source, \(s\equiv ca\bmod q\) implies
\(v_q(c)=0\). Then \(v_q(\sigma)=2e\), \(\mu\) is a unit,
and \(u^3=s/\sigma+\mu\) gives
\(3\mid e,\ j_0=2e/3,\ v_q(u)=-j_0\).
Every actual rational inverse \(u\) on the chart
has denominator exponent at most \(j_0\) at \(q\),
since \(s\) is integral and \(\mu\) is a unit.
Hence \(v_q(E)=j_0\), and also \(v_q(B)=j_0\)
by the exact \(N\)-row pitch of §1.
At a regular partner \(z\) is a unit, so
\(v_q(s+c)=j_0\). Define \(U=(s+c)/q^{j_0}\).
As in the high-shape note, equation (1) makes
\(t^2\) a unit-leading cubic in \(U\), with reduction
a nonzero constant times \(U^3\) and simple derivative
at each unit \(U\). Therefore the matched actual
\(t^2\bmod q^2\) restricts partners to at most three
values \(U'\bmod q^2\).

Compare **any two partners in the same** such class.
Their \(s\)-gap is divisible by \(q^{j_0+2}\), and the
other prime pitches in \(B\) are unchanged, so
\(Bq^2\) divides the gap. Furthermore \(q^{j_0}u=z/U\),
whose denominator \(U\) is a unit. The two partners
have the same actual \(z\bmod q^2\) as the first triple
and the same \(U\bmod q^2\) in the selected class,
so the difference of their integer values \(E u\) is
divisible by \(q^2\) as well. Thus (6)–(7) apply to
those two partners. At large \(Q/M^{1/4}\) they cannot
be distinct; in the comparable critical band, if a
class has two distinct points then \(W_s/B\ll q^2\)
from (7), so its pitch \(Bq^2\) gives \(O(1)\) points.
This establishes the uniform \(O(1)\) partner bound
at each \(q\mid N\); these primes really attach to
the chart by divisors of the nonzero \(N\).

## 4. Actual shared-chart budget

If a selected chart has only boundedly many actual
points, their genuine primes attach to nonzero actual
gaps directly. Otherwise the polynomial-height
canonical coefficients follow from the earlier
interpolation argument, and so does the height of
the rational \(a\): the true \(c\) is the linear
coefficient of \(Z-uS\) and \(ca\) is its true double
root in \(t^2\) as a cubic in \(s\). The nonzero \(N\)
therefore has polynomial height and has only boundedly
many prime divisors in this fixed-power band.
This justifies the native \(q\mid N\) budget, with
no \(Q\)-factor. The [finite geometric chart list](one-place-elliptic-triple-incidence.md)
through each first actual triple, off the already paid
proper exceptional locus, now gives \(O(M^\eta n^3)\)
for the whole genuine cyclic branch. No chart menu
or uniform smallness of \(\lambda\) is assumed.

## 5. Quantitative continuation below the critical band

For any fixed-power band \(Q\gg M^\gamma\), with \(\gamma>0\)
fixed, the same argument gives
\[
 O_{\gamma,\eta}\!\left(M^\eta n^3(1+M/Q^4)^{3/2}\right).
\]
Indeed keep the nonzero integer \(k=(s'-s)/(Bq^2)\)
inside the inequality \(Bq^2|k|\le W_s\). The proof of
(7) then gives, for \(j=E(u'-u)/q^2\),
\[
 |j|\ll \frac{M}{q^4}|k|^{-2/3}.
\]
Put \(R_0=\max(1,M/Q^4)\). Thus \(|k|\ll R_0^{3/2}\)
and the total number of signed nonzero integer pairs
\((j,k)\) is \(O(R_0^{3/2})\), by summing
\(O(R_0 |k|^{-2/3})\) over those \(k\). The same
nonzero quadratic recovers at most two primes
per pair. If \(q\mid N\), within each of the at most
three partner classes choose one actual representative
and compare every other partner to it. The difference
label \(j\) is \(O(R_0)\) and determines the parameter,
so the budget for these divisor-attached primes is
even smaller. The fixed-power band is used when
charging the polynomial-height prime divisors of \(N\).

The [exact coupled-spacing regression](../experiments/even_degree_nine_cyclic_coupled_spacing_checks.py)
checks the arithmetic tradeoff exponents, the unit
and negatively valued ratio congruences, and the
critical quadratic recovery. The asymptotic
diameter estimates are the explicit inequalities above.
