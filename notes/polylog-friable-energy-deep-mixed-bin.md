# True mixed deep normalized ratio-bin lemma

2026-12-15 UTC · **Proved per-bin geometric count. No early bin supply.**

## A short two-coordinate actual integer box

Let \(p\) be odd, \(j\ge1\), and
\[
 G(a,b)=n ab+\ell a+m b+c,\qquad
 \Delta=\ell m-nc,\qquad (\Delta,p)=1,\quad \nu=v_p(n)<j.
\]
The coefficients and all physical heights are polynomially bounded in
the ambient \(X\). For two integer intervals with respective side lengths
\(A,B\), suppose \(6 A^2 B^2<p^j\),
\(A\le p^{\lceil (j-\nu)/2\rceil}\), and \(B<p^j\).
Then the number of actual solutions \(G(a,b)\equiv0\bmod p^j\)
in this box is \(X^{o(1)}\), with absolute implicit polynomial-height
parameters fixed.

Translate the two intervals before taking \((a,b,ab)\) coordinates.
The determinant \(\Delta\) is invariant under translating the variables.
At least one coefficient of the linear form on the three
coordinates is a unit, so the congruence lattice has index \(p^j\).
The determinant of three difference vectors is bounded by
\(6 A^2B^2\) and divisible by \(p^j\), so it vanishes.
The actual box points therefore satisfy a nonzero primitive integer
plane \(H(a,b)=h_3 ab+h_1 a+h_2 b+h_0=0\).
Construct an integer normal by bounded minors of at most three
selected actual rows and divide its coefficient gcd. This retains
polynomial height after translating back.

Write \(G=A_G(a)b+B_G(a)\), \(H=A_H(a)b+B_H(a)\).
The two coefficients of \(G\), viewed as degree-at-most-one
polynomials in \(a\), are coprime over \(\mathbb F_p\) by
\(\Delta\ne0\bmod p\); at least one has degree one. If \(H\)
is not proportional to \(G\) mod \(p\), then the degree-at-most-two
resultant
\[
 R(a)=A_G(a) B_H(a)-B_G(a) A_H(a)
\]
is not identically zero mod \(p\) (otherwise coprimality and degrees
would give a constant proportionality). Every solution has
\(R(a)=0\bmod p^j\); no division by a possibly nonunit
coefficient was made. Such a primitive polynomial has roots in
at most two classes mod \(p^{\lceil j/2\rceil}\).
For unit quadratic leading term complete the square: zero
discriminant mod \(p^j\) forces that radius, and positive even
valuation \(2k<j\) allows at most two Hensel lifts mod \(p^{j-k}\);
odd valuation gives no roots. With nonunit leading term, a
unit linear coefficient gives one Hensel lift, or a unit constant
makes the polynomial nonzero on residues.

If \(H\) is proportional to \(G\) mod \(p\) and \(h_3\ne0\)
as an integer, its coefficient determinant is a nonzero
integer (indeed a unit mod \(p\)). Use directly
\[
 (h_3a+h_2)(h_3b+h_1)=h_1h_2-h_3h_0
\]
and the divisor bound. If \(H\) is exactly linear and proportional,
the native mod-\(p\) form is a line with two unit slopes. Then
\(h_1\) is a unit, and the literal leading coefficient of the
resultant is \(\pm n h_1\), of valuation \(\nu<j\).
Divide the resultant by its common coefficient power of \(p\),
at most \(p^\nu\), and apply the same primitive quadratic argument.
Thus in either resultant branch the box width gives \(O(1)\)
values of \(a\). The coefficient \(A_G(a)\) is a unit at every
solution (otherwise \(B_G(a)\) is a unit), so \(b\) is unique
mod \(p^j\) and hence in the given interval.

For \(D^2\) with \(D\) squarefree and odd and \((D,\Delta)=1\),
the common determinant argument works if \(6A^2B^2<D^2\).
If the proportional nonlinear branch occurs at even one prime
then the integer divisor argument closes. Otherwise each
prime \(p\mid D\) with \(p^2\nmid n\) supplies at most two
classes modulo \(p\), and \(b\) is unique mod \(D^2\)
when \(B<D^2\). Thus \(D_{\rm good}=\prod_{p\mid D,\ p^2\nmid n}p\)
gives at most \(X^{o(1)}(1+A/D_{\rm good})\) ordinary \(a\)'s,
or \(X^{o(1)}(1+A/D_{\rm good})^{1/3}\) if \(a\) is smooth,
by genuine AP occupancy. In particular good-prime product \(D\)
pays the short box, without silently counting a bad prime.

## Applied to the literal signed normalized reading

Keep the [same real cofactor chords](polylog-friable-energy-raised-gcd.md)
\((u,u+rt)\), \((v,v+qt)\), with \(q,r=X^{1/10+o(1)}\),
\(u\le U,v\le V\) of heights \(X^{9/10+o(1)}\), and an
ordinary rough prime \(p>X^{1/2+\epsilon}\) actually dividing \(t\).
For one given actual bin anchor set
\[
 A_0=(u_0+rt)v_0,\quad B_0=u_0(v_0+qt),\quad
 C=(A_0-B_0)/t=rv_0-qu_0 .
\]
Equal normalized log readings mod \(p^j\) are exactly the
literal congruence
\[
 B_0r v-A_0q u-Cuv\equiv0\bmod p^j.
\]
The determinant of this bilinear form is a unit mod \(p\) because
both linear coefficients are units; \(C=0\) is the swapped
actual roots case. Otherwise \(|C|\ll X\) implies \(v_p(C)\le1\)
for \(p>X^{1/2+\epsilon}\).

Select true smooth factors of sizes at most
\(A=B_1\asymp c_0 p^{5/4}\) with small fixed \(c_0>0\)
(and at least \(A/y,B_1/y\)), and fix their complementary
cofactors in \(u,v\). This is allowed on the dyadic cofactor
sector with \(u,v\ge X^{9/10-o(1)}\) and primes \(p\)
at scales where \(A,B_1\) are smaller than that sector.
The determinant remains a unit and the valuation of the mixed
coefficient is unchanged because the complements are true
smooth units at the rough prime. Apply the box lemma with \(j=5\)
to the two new real factor variables.
The whole bin therefore costs
\[
 X^{o(1)} (UV/p^{5/2})^{1/3},
\]
in the stated dyadic regime. For \(p\ge X^{1/2+\epsilon}\)
near the half-height scale this is at most \(X^{11/60+o(1)}\),
instead of the one-axis \(X^{3/10+o(1)}\). Dropping additional
smoothness at the two translated endpoints only increases this
upper count.

This is a **deep literal bin**, not the earlier missing early
two-digit menu. The bins of an energy-bearing stock can still be
spread among many actual values. The proof neither supplies a
small early menu nor claims that a shallow reading determines
a deep one.
