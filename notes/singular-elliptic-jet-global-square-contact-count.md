# A global jet count closes the pure shared quadratic elliptic chart

The full shared pure-cube \(b=0\) singular one-place degree-six
stratum with genuine regular prime-square contact is
\(O_\eta(M^\eta n^3)\) for \(M\asymp n^2\) and
\(q\asymp Q=n^{1/2+\beta}\), at **every** \(\beta\ge0\).
In fact the result holds uniformly for \(Q\gg M^{1/5}\).
For the nonexceptional contact primes, there is an ambient bound
\(O_\eta(M^{7/5+\eta})\) at \(Q\gg M^{1/4}\), without using the arbitrary
set \(A\) at all. This includes pairs with opposite local integrality
branches. It is a global count of possible jets and their point pairs,
not a stronger spacing claim for a single jet.

We use the [singular jet classification](singular-one-place-elliptic-degree-six.md),
the [exact good-prime pitch and exceptional native lifts](singular-elliptic-jet-square-contact-pitch.md),
and the [all-prime pitch, full real diameter and local branches](singular-elliptic-jet-curvature-and-denominator-branches.md).
A true ordered chart is
\[
 z^3+\frac{s(3t(s)^2+s^2)}{4}=L,\quad
 s=x+y,\quad t=x-y,\quad
 t(s)=t_0+b_1(s-\sigma)+a(s-\sigma)^2 .
\]
The two true ordered triples on the same chart have all their
corresponding roots congruent modulo the actual \(q^2\); all six
roots are \(q\)-units. Use the genuine height bounds
\(|s|,|t|,|z|\ll M,\ |L|\ll M^3\), and the exact jet notation
\[
 \sigma=gH/d,\quad t_0=gJ/d,\quad
 (H,J)=(g,d)=1,\quad g,d>0,\quad
 4Ld^3=g^3H(H^2+3J^2).
\]
Here \(H,J\) are nonzero and \(|H|\ne |J|\), and
\(A_0=(J^2-H^2)(3J^2+H^2)\), \(C=(g,|A_0|)\),
\(d_H=(|H|,d)\), \(d_R=d/d_H\).
These are all polynomial-height integers. Curves with only boundedly
many actual rational points, and the exceptional first triples for
the geometric finite curve list, are paid separately by the existing
absolute sixth-scale argument; on other curves the polynomial height
follows from bounded-degree interpolation of the actual points.
A curve having only boundedly many such points may be charged by the
same first-triple finite list, so no global bounded-height
enumeration is presumed for those curves.

## 1. Keep the exact good-prime pitch

Write \(g=g_{\rm bad}g_*\) by putting all prime factors of \(g\) over
\(6HJA_0\) in \(g_{\rm bad}\). Write uniquely
\[
                         g_*=R^6 V
\]
where \(V\) is sixth-power-free and \(R,V\ge1\) need not be coprime.
The earlier good-prime formula
\(p^{e-3\lfloor e/6\rfloor}\) at \(p^e\Vert g_*\) gives pitch
**exactly \(R^3V\)** as a guaranteed local congruence modulus.
In particular it gives a factor \(\sqrt V\) beyond the
\(\sqrt{g_*}\) lower bound used before. At the other primes retain
the existing all-prime pitch, and call the combined integer pitch
\(B\). All actual \(s\) lie in one integer class modulo \(B\), with
\[
           B\gg \frac{|H|\,|J|^{3/2}}{d_H}
                          \sqrt{g/C}\sqrt V .                \tag{1}
\]
The actual integrality branch choices at primes of \(d_H\) split
this class into \(O_\eta(M^\eta)\) classes of pitch at least
\(Bd_H/5\). This is the full collection of local profiles; no
agreement of profiles is assumed of the two points. If \(W\)
is the full real \(s\)-diameter, multiplication of the earlier
real diameter estimates by the extra pitch factor gives
\[
 \frac W B\ll
 \min\left\{
 \frac{\sqrt{M d_H}}{\sqrt{d_RV}}\sqrt{\frac C{|A_0|}},
 \frac{M d_H}{|H|\,|J|^{3/2}\sqrt{(g/C)V}}
 \right\}.                                                   \tag{2}
\]
The first estimate uses \(W\ll\sqrt{M/|a|}\) with the exact
quadratic jet coefficient; the second only uses \(W\ll M\).
As \(C d_R^3\mid |A_0|\), the first estimate is also
\[
                      W/B\ll \sqrt{M d_H/V}/d_R^2 .           \tag{3}
\]

For two distinct true points one has \(s'-s\ne0\), since \(s\)
determines both \(t\) and the real \(z\). If \(q\nmid B\),
then \(Bq^2\mid s'-s\), hence \(W/B\ge q^2\). On every chart
which admits such a contact with \(q\asymp Q\gg M^{1/5}\) we have
\(B\ll M/Q^2\) and \(B\gg d_H^2\), the latter by
\(d_H^3\mid 3|H|\) and (1). Therefore
\(d_H\ll \sqrt M/Q\ll Q^2\) by a fixed power of \(M\).
In particular \(W/(Bd_H)\gg1\).
The total number of ordered integer point pairs on this chart,
including every cross-profile pair, is therefore at most
\[
                         M^\eta\left(\frac{W}{Bd_H}\right)^2 . \tag{4}
\]
Only the chart-selection test \(W/B\gg Q^2\) uses the actual contact;
the per-chart count (4) is an upper for *all* integer point pairs.
Once both ordered points are known, there are \(O(1)\) possible
band primes \(q\) by the nonzero true \(s'-s\); any native own prime
dividing a prescribed nonzero genuine root gap attaches at divisor
cost, and does not multiply the answer by its full band size.

## 2. Global count of the charts that can pass this test

All dyadic partitions below cost only powers of \(\log M\).
For a positive height \(Z\), write \(\log_M Z\) for its continuous
size exponent, allowing \(O(1/\log M)\) in dyadic estimates.
Set
\[
 h=\log_M|H|,\quad j=\log_M|J|,\quad \tau=\log_M d_H,\quad
 \rho=\log_M d_R,\quad A=\log_M|A_0|,\quad c=\log_M C,\quad
 e=\log_M(g/C),\quad u=\log_M R,\quad v=\log_M V.
\]
There are \(O(M^{h+j})\) choices for \(H,J\) in dyadic ranges.
In the comparable case \(|H|/2\le |J|\le2|H|\), one can improve
this to \(O(M^{A-2h})\): the exact positive integer
\(||J|-|H||\) has size \(M^{A-3h}\) and \(|H|\) has
size \(M^h\). This includes either sign for each primitive jet
coordinate (up to a constant). Here \(j=h+O(1/\log M)\),
\(A\le 4h+O(1/\log M)\); when \(|H|>2|J|\),
\(A=4h+O(1/\log M)\).

For each fixed \(H,J\), the factors \(d_H,d_R\) have divisor-size
menus since \(d_H^3\mid3|H|\) and \(d_R^3\mid H^2+3J^2\).
The same holds for \(C\mid |A_0|\). The number of possibilities
for \(g_{\rm bad}\) also costs \(M^\eta\) for every \(\eta>0\),
although \(g_{\rm bad}\) need not divide \(6HJA_0\). Indeed for
any fixed \(\epsilon>0\), integers of height \(\ll M\) supported
on the primes of a fixed nonzero polynomial-height integer \(K\)
number at most
\[
 O_\epsilon\left(M^\epsilon
             \prod_{\ell\mid K}(1-\ell^{-\epsilon})^{-1}\right)
                           =O_\epsilon(M^{\epsilon+o(1)}).
\]
The product estimate is uniform in \(K\) of polynomial height:
split the finitely many primes below a large fixed cutoff and
bound the remaining logarithms by
\(O_\epsilon(\omega(K)\text{cutoff}^{-\epsilon})\).
Here \(g\ll M\) follows from \(g^3\mid4L\).
For the good part there are at most \(M^{u+v}\) possibilities
(up to a fixed dyadic constant) for \(R,V\) in their ranges.
Since \((C,g_*)=1\), \(e\ge6u+v\).

Let \(F=\log_M (W/(Bd_H))^2\), or equivalently use the upper
exponents for this expression, and put \(G=F+v\).
Equations (2)–(3), with nonnegative \(\rho\), give
\[
                   G\le1-\tau,\qquad
                   G\le2-2h-3j-6u .                          \tag{5}
\]
In the count \(M^{u+v}(W/(Bd_H))^2\) the exponent \(v\)
of the number of sixth-power-free remainders cancels against
the \(\sqrt V\) gain in the **square** of the per-chart bound.
This is why simply replacing the old effective pitch by a universal
\(\sqrt{g_*}\) loses the needed saving.

Write \(Q\gg M^{1/4-\gamma}\) with \(0\le\gamma\le1/20\).
The true contact plus the first bound of (2) imply
\(A-c\le\tau-\rho-v+4\gamma\).
Also, putting \(\lambda=(h+2\max(h,j))/3\),
the fixed real score bound and the exact jet equation imply
\(c+e\le1+\tau+\rho-\lambda\).
Adding these, and discarding the nonnegative \(v\), yields
\[
                           A+\lambda+6u\le1+2\tau+4\gamma .   \tag{6}
\]
Equations (5)–(6) ignore only \(O(1/\log M)\) terms from bounded
constants.

The three elementary exponent certificates are as follows.

* If \(|J|>2|H|\), the desired exponent is \(h+j+u+G\).
  Weight the two bounds of (5) by \(3/5\) and \(2/5\):
  \[
       h+j+u+G\le 7/5+(h-j)/5-7u/5-3\tau/5\le7/5 .
  \]
* If \(|H|>2|J|\), then \(A=4h,\ \lambda=h\) at the
  dyadic accuracy. Weight (5) by \(2/3,1/3\) and use (6):
  \[
       h+j+u+G\le4/3+h/3-u-2\tau/3
                           \le 7/5+4\gamma/15 .
  \]
* In the comparable case the exponent is \(A-2h+u+G\).
  Use \(A-2h\le (2/5)(A+h)\), since \(A\le4h\),
  and use \(\lambda=h\) and (6) with the first bound of (5):
  \[
       A-2h+u+G\le7/5+8\gamma/5-\tau/5-7u/5 .
  \]

Absorb all divisor and dyadic losses into \(M^\eta\).
This proves the ambient upper
\(O_\eta(M^{7/5+8\gamma/5+\eta})\) for \(q\nmid B\).
It is \(O_\eta(M^{37/25+\eta})\) already at
\(Q\gg M^{1/5}\), strictly below the critical \(\sim M^{3/2}\)
sixth threshold. In particular there is no need to estimate
how often two actual points choose opposite branches on a fixed jet.

## 3. The finitely many exceptional native primes

At \(q\mid B\), \(q>5\), there are \(O(1)\) such primes per
polynomial-height jet in the band. If \(q\mid g\), then the
genuine joint pitch gives \(q\mid s\), and the score identity
and \(g^3\mid4L\) give \(q\mid z\), impossible by regularity.
Otherwise \(q\mid HJ\).

If \(q\mid H\), the earlier regularity calculation gives
\(v_q(H)=3v_q(d)>0\), so \(d_H\ge q\). The all-prime real diameter
bound \(W/B\ll M/d_H^{13/2}\) is already \(\ll1\) in this band.
If \(q\mid J\), the native valuation calculation gives even
\(v_q(J)\ge2\) and hence \(B\gg q^3\) by (1). In either case
the exact \(t(s')\equiv t(s)\pmod{q^2}\) matching yields
\(O(1+W/(Bq^2))=O(1)\) completions per source point and actual
\(q\) by the existing simple-root lift. In the \(J\)-case use
\(W\ll M\) and \(q^5\gg M\); the modulus truly gains the extra
\(q^2\) beyond the existing jet pitch, not merely a congruence
already included there. Enlarging the jet pitch at the good
primes of \(g\) does not affect this local argument at \(q\).

Choose the first actual triple in \(O(n^3)\) ways and use
the bounded geometric curve list through it outside the
existing exceptional locus. The exceptional triples were
already paid at \(O(M^\eta n^3)\), independently of the charts.
This closes the regular prime-square-contact **shared
pure \(b=0\) singular degree-six branch**. It makes no claim
that a generic six-root collision lies on a common elliptic
curve, that a general singular chart has \(b=0\), or that
any genuine depth-one contact can be promoted to depth two.

[Exact exponent regression](../experiments/singular_elliptic_global_square_contact_checks.py)
checks the three nonnegative linear certificates with rational
coefficients, the exact good-prime pitch gain, and the lower band
edge. It does not test the abundance of any elliptic stratum.
