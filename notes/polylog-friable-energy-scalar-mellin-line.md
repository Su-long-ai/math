# One natural scalar with optimal off-equality RMS

2026-12-16 UTC. This strengthens the direct paired residual
in [different-score carriers](polylog-friable-energy-inverse-score-cyclic-rank.md).
It is still a receiver, **not** the global bound.

Set \(S=a+b,T=c+d,H=S-T\) for actual \(y\)-smooth roots in
the dyadic interval, write \(S=g u,T=g v,(u,v)=1\), and
\(t=u-v\). For every fixed \(m\ge1\), either pure scalar
\[
                 \Delta_m^\pm=H\{(bS)^{-m}\pm(dT)^{-m}\}
\]
has exact off-equality integer-rate squared mean
\(X^{4/3+o(1)}\) as an upper bound (the minus sign's exact nonzero-\(H\)
degeneration is separately paid). The true coefficient \(H=0\)
is unchanged. All tags are \(O_m(X^{1-2m})\), so an equality
modulo one is a true rational equality for sufficiently large \(X\).

## 1. The scalar with \(m=1\)

Write \(x=b u,\ y_1=d v\). The plus scalar is
\(\Delta^+_1=t(x^{-1}+y_1^{-1})\).
Let \(B\) be its reduced denominator. Because no prime of \(u v\)
divides \(t\), a prime divisor \(p^e\Vert u\) with \(v_p(d)<e\)
cannot cancel any of the \(p^e\) needed to read \(u\): the
summands \(b u,d v\) in the numerator have unequal valuations
and the smaller one is \(v_p(d)\). Thus the missing part
\(u/(u,B)\) divides \(h_u=(u,d)\). Likewise \(v/(v,B)\)
divides \(h_v=(v,b)\).
In dyads \(g\asymp G,h_u\asymp U,h_v\asymp V\),
the frequency fixes \(u,v\) up to
\(X^{o(1)}(UV)^{1/3}\) candidates, by the divisor bound on
\(B\) and Rankin on the two genuinely smooth missing labels.
For each, if \(\Delta_1^+/t=A/B_1\), then
\((A b u-B_1)(A d v-B_1)=B_1^2\) fixes \(b,d\) up to
divisor-many choices. Next \(a=g u-b\) belongs to a true AP of
length \(O(G)\), giving depth fibre
\(X^{o(1)}(GUV)^{1/3}\).
Fixing \(b,d\), choosing \(h_u\mid d,h_v\mid b\), choosing
\(a=-b\bmod h_u\), then \(g\mid S/h_u\), and finally
\(c=-d\bmod g h_v\), gives depth stock at most
\(X^{4/3+o(1)}(GUV)^{-1/3}\) with the usual AP \(+1\) absorbed:
every nonempty cell has \(g h_v\mid T\ll X\).
The \(\ell^2\) fibre bound follows after summing logarithmic bins.

For \(\Delta_1^-\ne0\) the unequal-valuation argument and the
same depth stock apply. The divisor identity uses
\((B_1-A b u)(B_1+A d v)=B_1^2\) for the signed
\(A/B_1=1/(bu)-1/(dv)\).
For either \(m\), the minus sign's off-equality zero is exactly
\(b u=d v\), i.e. \(b=v n,d=u n\), with all \(u,v,n\) smooth.
At depth \(G\), choose actual \(u,v\asymp X/G,n\asymp G\)
and smooth \(a=g u-b\) in a progression of length \(O(G)\).
This costs \(X^{2/3+o(1)}\) total, with its squared coefficient
within the same noise budget. The plus sign has no such zero.

## 2. Powers \(m\ge2\)

The key is
\[
 \Delta_m^\pm=t\,g^{1-m}\{x^{-m}\pm y_1^{-m}\},
 \qquad x=bu,\quad y_1=dv.
\]
Use extra smooth labels \(h_b=(b,t),h_d=(b,d)\).
Fix the reduced denominator \(B\) of a nonzero frequency.
Each known part of \(b,u,v\) dividing \(B\) has divisor
multiplicity. For the missing parts, at a prime write
\(b_p,d_p,u_p,v_p\) for the four valuations, and use that
at most one of \(u_p,v_p\) is positive.

- If \(x,y_1\) have different valuations, the sum of the
  two powers has valuation \(-m\max(v_p(x),v_p(y_1))\).
  If \(u_p+v_p>0\), then \(p\nmid t\) and all needed parts of
  \(b,u,v\) are read. Otherwise a loss of \(b\) is bounded
  by \(\min(b_p,v_p(t))\), charged to \(h_b\).
- If they agree and \(u_p>0\), then \(d_p=b_p+u_p\);
  charge missing \(u\) to \(h_u\) and missing \(b\) to \(h_d\).
- If they agree and \(v_p>0\), then \(b_p=d_p+v_p\);
  one copy of the missing part of \(v\) is also a missing
  part of \(b\), and shares the **same** \(h_v\) label.
  Any additional missing \(b\) has exponent at most \(d_p\),
  charged to \(h_d\).
- With \(u_p=v_p=0\) and equal valuations, \(b_p=d_p\),
  so any missing \(b\) is covered by \(h_d\).

Thus the number of \(b,u,v\) choices is at most
\(X^{o(1)}(h_u h_v h_b h_d)^{1/3}\) in corresponding dyads.
After fixing \(x,t\), write \(\Delta_m^\pm/t=A/B_1\).
The equation
\[
        (A g^{m-1}x^m-B_1)y_1^m=\pm B_1 x^m
\]
has divisor-many choices for \(g,y_1\) since \(m\ge2\).
This determines the other roots.

For the true depth stock choose \(h_d\) and then \(b,d\)
divisible by it, at cost \(X^{2/3+o(1)}h_d^{-1/3}\).
Choose \(h_u\mid d\), \(h_v,h_b\mid b\), and again choose
\(a=-b\bmod h_u\), and \(g\mid S/h_u\). Finally
\(c+d=0\bmod g h_v\) and \(c+d=S\bmod g h_b\).
Here \(h_v,h_b\) are coprime since \((v,u-v)=1\).
The genuine last AP costs
\(X^{o(1)}(1+X/(G h_v h_b))^{1/3}\), including the unwrapped
one-choice case. After multiplying the fibre and depth stock
the two terms are at most
\(X^{1+o(1)}(h_vh_b)^{1/3}+X^{4/3+o(1)}G^{-1/3}\).
Since \(h_vh_b\mid b\), both fit the target for the noise.
Sum the fixed logarithmic bins. No smoothness of \(S,T,H\)
or assumption that a CRT progression always has length at
least one was used.

## 3. Same scalar on the continuous Mellin line

After removing legitimate one-shore chirps, the \(m=1\)
plus phase is a translated sinh convolution in
\(\log S-\log T\), with one actual smooth product \(bd\).
It does not have a useful complete-norm bound for the
actual sparse weights by itself.

For \(m>1\), put \(z=\log(S/T)\), \(Y=\frac12\log(ST)\)
and \(\eta=\log(d/b)\). The minus phase is exactly
\[
 -4(bd)^{-m/2}e^{(1-m)Y}
                \sinh(z/2)\sinh(m(z-\eta)/2).
\]
Writing \(f(z)=\sinh(z/2)\sinh(m(z-\eta)/2)\), the Hessian
determinant in \(Y,z\) is a positive scalar times
\[
 ff''-(f')^2=-\tfrac14\{\sinh^2(m(z-\eta)/2)+m^2\sinh^2(z/2)\}.
\]
On compact normalized dyadic patches away from the double
diagonal \(S=T,b=d\), a smooth **completed integral**
with an arbitrary linear Mellin twist admits the standard
two-dimensional stationary-phase size
\(O((|w|/X^{2m-1})^{-1})\) for large parameter.
This is not a bound for the actual smooth atomic pair
stocks. In particular the full interval completion's
cost cannot be removed by claiming that a discrete
smooth stock has continuous density. The useful open
test is signed suppression on the same scalar line
with true \(b,d\) factor weights retained.


## 4. Bounded-degree tunable scalar phases

The same squared fibre bound holds for the nonzero rational
carrier \(H[P((bS)^{-1})\pm P((dT)^{-1})]\), for a fixed-degree
integer polynomial \(P(z)=\sum_{j=0}^m c_j z^j\), \(m\ge2\),
\(c_m\ne0\), with coefficients of polynomial height.
Let \(R_g(z)=\sum_j c_j g^{m-j}z^{m-j}\).
At \(p\nmid c_m\) and \(p\mid z\), \(R_g(z)\) is a unit.
The valuation decisions in §2 therefore apply unchanged
off the primes dividing \(c_m\). The \(c_m\)-supported
parts have subpower cardinality at polynomial height:
\(\omega(c_m)\ll\log X/\log\log X\), and for any fixed
positive Rankin exponent the Euler product for that many
primes is bounded by the Euler product on the first such
primes and has logarithm \(o(\log X)\).
After fixing \(b,u,v\), put \(x=b u,y_1=d v\) and set
\(\Delta/t=A/B_1\). Then
\[
 (A g^{m-1}x^m-B_1R_g(x))y_1^m
                      =\pm B_1x^mR_g(y_1).
\]
The part of \(y_1^m\) away from primes of \(c_m\) divides
\(B_1x^m\), so \(y_1\) has subpower choices. Given it,
\(g\) solves a bounded-degree nonzero polynomial (its
constant term sees \(c_m(x^{-m}\pm y_1^{-m})\);
the minus case \(x=y_1\) was already paid).
Thus the same total budget applies to nonzero tags.
To use integer-time without wrap, sufficient conditions
include \(c_0=0, |c_j|\ll X^{2j-2}\).
A positive \(P\) on the actual reciprocal interval (plus sign)
or strictly monotone \(P\) there (minus sign) ensures no new
off-equality zero. Generic tunable coefficients do not
supply a signed sparse bound; the decoder permits testing
them on the same physical source.
