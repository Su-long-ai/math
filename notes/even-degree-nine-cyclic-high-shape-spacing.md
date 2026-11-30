# Cyclic degree-nine high shapes: full native prime-square spacing

In the genuine rational cyclic \(B=\ell=0\) even-\(t\)
degree-nine branch, there is a full shared \(O(M^\eta n^3)\)
cut for sufficiently high rational shapes. It uses an exact
global pitch in the actual \(s=x+y\), not separate
real/local profiles in the parameter. It also handles
the native prime factors of that pitch.

Use the [cyclic normal form](even-degree-nine-noncube-quotient-and-cyclic-shapes.md)
and write \(a=m/d\) in lowest terms, \(d>0\), \(a\ne0,-1,-2,2\).
Let
\[
 \begin{gathered}
 H_a=\max(|m|,d),\qquad
 D=m^2+4md+6d^2,\qquad N=m+d,\\
 \mu=\frac{m(2d-m)}{4D},\qquad
 \Lambda=-\frac{N^2D}{3m(m+2d)d^2},\qquad
 b=\frac{2d^2-m^2}{m(m+2d)} .
 \end{gathered}
\]
Here \(\Lambda\) is just a normalized chart coefficient,
not the geometric contact notation. With the true rational
scale \(c=1/A\), one has \(L/c^3=\mu\),
\(\sigma=4\Lambda c\), and the actual identities
\[
 s=\sigma(u^3-\mu),\quad z=u(s+c),\quad
 t^2=-\frac{(s-ca)^2(s-cb)}{3\Lambda c}.
 \tag{1}
\]
The real actual coordinates \(s,z,t\) are integers of
size \(O(M)\), and \(L\ne0\) is an integer of size \(O(M^3)\).
For the regular native prime-square sector \(q\gg M^{1/4}\),
the three actual \(s,z,t\) are \(q\)-units and are preserved
modulo \(q^2\) between the two true triples.

We prove the desired cut on
\[
                    H_a\gg (M/Q^2)^{3/4},\qquad q\asymp Q ,
 \tag{2}
\]
with a sufficiently large constant, or with any fixed power
margin in (2). In particular at \(Q\asymp M^{1/4}\)
this is a shape-height cutoff of order \(M^{3/8}\).
There is no restriction to small native elliptic discriminant,
a fixed \(j\)-squareclass, or bounded contact label.

## 1. One actual progression for all s, with an exact size

There is a fixed congruence class of pitch \(B\) containing
all actual \(s\) on the chart, with
\[
                         B\gg (D |N|^2)^{1/3}.
 \tag{3}
\]
It suffices to prove the following local conditions, since
\(D\equiv 3d^2\pmod N\), so \(\gcd(D,N)\mid3\).

For an odd prime \(l>3\) with \(e=v_l(D)>0\),
all \(m,d,m+d,m+2d,2d-m,2d^2-m^2\) are units.
Indeed evaluation at \(m=0,-d,-2d,2d\) gives
\(6d^2,3d^2,2d^2,18d^2\), and
\(2d^2-m^2=4d(m+2d)-D\).
Writing \(e_L=v_l(L)\ge0\), the true coefficients give
\[
 v_l(c)=(e+e_L)/3,\qquad v_l(3\Lambda c)=e+v_l(c).
\]
Both \(ca,cb\) have valuation \(v_l(c)\).
If \(s\) has smaller valuation, then (1) and integrality
of \(t^2\) give \(3v_l(s)\ge e+v_l(c)\).
Otherwise \(v_l(s)\ge v_l(c)\).
Either way \(v_l(s)\ge e/3\). In particular
regular native \(q>3\) cannot divide \(D\).

For \(l>3\) with \(e=v_l(N)>0\), the values of \(\mu,a,b\)
are units, \(v_l(c)=e_L/3\ge0\),
\(v_l(3\Lambda c)=2e+v_l(c)\), and
\(v_l(ca-cb)=e+v_l(c)\), using
\[
            a-b=\frac{(a+1)(a^2+2a-2)}{a(a+2)} .
\]
If \(v_l(s-ca)\) is less than the centre separation
then it also equals \(v_l(s-cb)\), and integrality in
(1) gives \(3v_l(s-ca)\ge 2e+v_l(c)\).
Otherwise it is already at least \(e+v_l(c)\).
Thus every actual \(s\) lies in the single \(l\)-adic
class of \(ca\) at pitch \(l^{\lceil2e/3\rceil}\).
This is a congruence on actual integers, even though
the representative \(ca\) is a rational \(l\)-adic integer.

The primes \(2,3\) affect (3) only by a fixed factor.
For \(e=v_l(D)\) larger than a fixed constant, \(d\) is
a unit and the exact gcds above bound the valuations
of \(m,m+d,m+2d,2d-m\) by constants. The identity for
\(2d^2-m^2\) then bounds its valuation as well.
Consequently \(v_l(c)\ge e/3-O(1)\),
\(v_l(3\Lambda c)\ge 4e/3-O(1)\), and both centre
valuations \(v_l(ca),v_l(cb)\ge e/3-O(1)\).
If \(s\) is below both centres, apply (1) as before;
otherwise it is already at least \(e/3-O(1)\).
For \(e=v_l(N)\) large, \(v_l(D)=v_l(3)\) and
\(v_l(2d-m)=v_l(3)\), by
\(D=N^2+2Nd+3d^2\), \(2d-m=3d-N\).
Then \(v_l(\mu)=-2v_l(2)\),
\(v_l(c)\ge0\),
\(v_l(3\Lambda c)=2e+v_l(3)+v_l(c)\), and
\(v_l(ca-cb)=e+v_l(3)+v_l(c)\), since
\(a^2+2a-2=(a+1)^2-3\).
The same centre argument applies. Small exponents
can be dropped at a constant cost, and any overlap
of \(D,N\) here costs a bounded factor because
\(\gcd(D,N)\mid3\). CRT now proves (3), with
\(v_l(B)=\lceil2v_l(N)/3\rceil\) at \(l>3\) dividing \(N\).

## 2. The global real diameter cancels the small-centre N

Let \(W\) denote the full real diameter of all actual
\(s\)'s on the chart. If \(|N|\ge H_a/10\), (3) and the
original \(|s|\ll M\) give \(W/B\ll M/H_a^{4/3}\)
because \(D\asymp H_a^2\). Otherwise \(d\asymp H_a\)
and \(a\) is in a fixed sufficiently small neighborhood
of \(-1\). There \(\mu\) is bounded away from zero,
so \(|c|\ll M\), while
\[
 |\Lambda|\ll |a+1|^2,\qquad
 |ca-cb|\ll M |a+1|.
\]
By the singular cubic in (1), every actual \(s\) is
within \(O(M|a+1|^{2/3})\) of one of the two real
centres \(ca,cb\). Indeed the product of the three
distance factors is \(O(M^3|a+1|^2)\).
The centres themselves are within this same diameter
scale, so \(W\ll M|a+1|^{2/3}\), without assuming that
the two points use the same real branch. Multiplying
by (3) and using \(|a+1|=|N|/d\) gives the same result:
\[
                           W/B\ll M/H_a^{4/3}.
 \tag{4}
\]

## 3. The native primes dividing the shape

Two distinct genuine matched triples have \(s'\ne s\):
the real rational \(u\) is determined by \(s\) via the
first equation of (1), and then \(z,t^2\) are fixed.
Opposite signs of \(t\) cannot be regular matches at
odd \(q\), and equal signs would repeat the triple.
For \(q\nmid D N\), \(B\) and \(q\) are coprime and
\(B q^2\mid s'-s\), contradicting (2)–(4).
This argument does not require that \(q\) be good
for other chart coefficients.

It remains to handle \(q>3\) dividing \(D N\).
The \(D\)-part is excluded by regularity, so suppose
\(q\mid N\), let \(e=v_q(N)\), and use the same
notations as in §1. The genuine regular \(s\)-unit
and \(s\equiv ca\pmod q\) imply \(c\) is a unit.
Then \(\mu\) is a unit, \(v_q(\sigma)=2e\), and
\(u^3=s/\sigma+\mu\) forces \(3\mid e\),
\(v_q(u)=-2e/3\). Write \(j=2e/3\).
The genuine \(z\)-unit in \(z=u(s+c)\) implies exactly
\(v_q(s+c)=j\).
Put \(U=(s+c)/q^j\), a \(q\)-unit.
Equation (1) becomes
\[
   t^2=K_0(U-A_0)^2(U-B_0),\qquad
 K_0=-q^{3j}/(3\Lambda c),\
 A_0=c(a+1)/q^j,\quad B_0=c(b+1)/q^j .
\]
Here \(K_0\) is a unit, \(A_0,B_0\) are divisible by \(q\)
(use \(b+1=2(a+1)/(a(a+2))\)), and the cubic derivative
is a unit at every actual \(U\). For a fixed first
actual \(t\), true matching of \(t^2\bmod q^2\) gives
at most three possible \(U'\bmod q^2\) by simple
Hensel lifting, even when cube roots of unity are
present. Consequently the partner must lie in at most
three \(s'\)-classes of pitch \(q^{j+2}\).
Since \(v_q(B)=j\), these combine independently with
the fixed pitches at all other primes to give at most
three classes of pitch \(Bq^2\). By (2)–(4) they yield
only boundedly many partners per first source and \(q\).

For a chart of polynomial height, \(N\) has polynomial
height: the true \(c\) is the linear coefficient of
\(Z-uS\), and the double root \(ca\) is obtained
from the genuine \(s\)-cubic. Thus only boundedly
many such native band primes \(q\mid N\) attach to
the actual chart. In charts with too few actual
points to recover polynomial-height coefficients,
count their bounded points directly. The established
finite chart list off its proper first-source
exceptional locus now gives \(O(M^\eta n^3)\) for
this high-shape branch, including both types of
native primes and all opposite profiles.

## 4. An optional extra pitch from the common scale

At a prime \(l>3\) outside the support of
\(m d (m+d)(m+2d)(2d-m)D\), suppose \(v_l(c)=f>0\).
The normalized \(s/c\) is a degree-three polynomial
in \(u\) with integral coefficients and unit leading
term. Similarly \(t^2/c^2\) is degree nine in \(u\),
with integral coefficients and unit leading term,
by (1) and the unit shape coefficients.
If \(v_l(u)<0\), this gives \(9v_l(u)+2f=v_l(t^2)\ge0\),
and then \(v_l(s)=f+3v_l(u)\ge f/3\).
If \(v_l(u)\ge0\), the bound is immediate.
Thus the pitch \(B\) in (3) can be multiplied by
\[
     B_c=\prod_{\substack{l>3\ {\rm outside\ that\ support}\\v_l(c)>0}}
                   l^{\lceil v_l(c)/3\rceil}.
\]
Any regular native \(q\) is automatically coprime to this
extra pitch, since \(s\) is a \(q\)-unit. The same proof
works with the improved criterion \(H_a^{4/3}B_c\gg
M/Q^2\). There is no derived lower bound for \(B_c\)
in a general intermediate shape chart.

The [exact spacing algebra regression](../experiments/even_degree_nine_cyclic_high_shape_checks.py)
checks identities and the valuation and lifting mechanisms.
It does not assert that the high-shape condition is forced.

## 5. Complete low/high overlap when the quadratic shape is squarefree enough

The proof at \(l>3\mid D\) actually gives the exact integer
exponent \(\lceil v_l(D)/3\rceil\) in the pitch.
Define
\[
 R_D=\prod_{l>3,\;l\mid D}l^{\lceil v_l(D)/3\rceil-v_l(D)/3},
 \qquad D_1=\prod_{l>3,\;l\parallel D} l .
\]
Then \(R_D\ge D_1^{2/3}\), and a prime of exponent
\(2\bmod3\) still supplies its corresponding extra
\(l^{1/3}\); only exact multiples of three give no
rounding gain. All previous arguments, including the
native \(q\mid N\) simple lift and exclusion of \(q\mid D\),
therefore hold under the stronger cutoff
\[
                     H_a^{4/3}R_D\gg M/Q^2
\]
(or with the extra \(B_c\) from §4 as well).
The actual \(q\)-exponent at its \(N\)-row is unchanged.

At \(Q\asymp M^{1/4}\), the
[low-shape cutoff](even-degree-nine-cyclic-low-shape-spacing.md)
goes up to \(H_a<M^{15/76}\) with fixed slack.
If \(D_1\gg H_a^{9/5+\xi}\) for a fixed \(\xi>0\), the
improved high cutoff strictly overlaps it, since
\(\left(\tfrac43+\tfrac23\cdot\tfrac95\right)
  \tfrac{15}{76}=\tfrac12\).
This proves the full \(O(M^\eta n^3)\) shared cyclic
sector on that shape subclass. In particular if \(D\)
is squarefree away from the fixed small factors,
the high endpoint is \(H_a>M^{3/16}\) and overlaps
the low endpoint. It is not asserted that general
represented \(D=(m+2d)^2+2d^2\) has this squarefree
portion; a substantial high-power part is a true
remaining case for the pitch argument.
