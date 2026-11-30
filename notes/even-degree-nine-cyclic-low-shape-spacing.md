# Cyclic degree-nine low shapes: a small native parameter lattice

This is a second full \(O(M^\eta n^3)\) shared cut for the
genuine rational cyclic \(B=\ell=0\) even-\(t\) sector. Unlike
the [small primitive-coefficient height result](even-degree-nine-low-height-cross-profile-cut.md),
it allows substantially larger rational shape height and an
unrestricted polynomial-height true common scale. It keeps
all opposite profiles. The cut is empty of distinct matches
when
\[
       H_a \ll \min\{Q,\ (Q^2/M^{2/9})^{27/38}\}
\]
with a fixed margin. At \(Q\asymp M^{1/4}\), this is
\(H_a < M^{15/76}\) with fixed slack. The remaining
intermediate shape range is not covered by this or the
[high-shape bound](even-degree-nine-cyclic-high-shape-spacing.md).

Use the latter note's exact notation \(a=m/d\), \(d>0\),
\(D=m^2+4md+6d^2\), \(N=m+d\), \(\mu,\Lambda,b,c\).
Write \(c=C/C_0\) in lowest terms, \(C_0>0\), and
\(H_a=\max(|m|,d)\). All actual \(s,z,t,L\) are integral,
\(|s|,|z|,|t|\ll M\), \(|L|\ll M^3\).
The actual exact relations are
\[
 s=4\Lambda c(u^3-\mu),\qquad z=u(s+c),\qquad
 t^2=-\frac{(s-ca)^2(s-cb)}{3\Lambda c},\quad L/c^3=\mu.
 \tag{1}
\]
In this cyclic branch the inverse \(u\) at an actual rational
point is rational: if \(s+c\ne0\), it is \(z/(s+c)\).
The case \(s=-c\) has at most two actual points on a selected
chart, since \(s\) fixes \(u^3\) and \(z,t^2\).
It may be discarded before using the rational inverse;
in particular a regular native \(z\)-unit cannot be at
that point. Charts with only boundedly many actual points
are also counted directly using the usual finite chart list.

## 1. A fixed denominator controlled by the true shape and scale

Set \(f=v_l(c)\). From (1) one always has
\[
 \begin{split}
 v_l(s)&\ \ge\ \min\!\left\{v_l(ca),v_l(cb),
                                     \frac13 v_l(3\Lambda c)\right\},\\
 -v_l(u)&\ \le\ \frac13\max\{0,-v_l(\mu),
                              v_l(4\Lambda c)-v_l(s)\}.
 \end{split} \tag{2}
\]
For the first inequality, if \(s\) has valuation less than
both centres, the three distances in (1) each have that
valuation; otherwise the corresponding centre bounds it.
The second inequality follows from the exact expression
for \(u^3\), with the zero-\(u\) case requiring no denominator.

Here is a useful complete set of local valuations. Away
from \(2,3\) at most one of
\[
             m,\ d,\ N,\ m+2d,\ 2d-m,\ D
\]
has positive valuation. This follows from primitivity,
the pairwise determinants of the linear forms, and
evaluation of \(D\) at their zeros. If that valuation is
\(e>0\), the following entries are exact, or lower bounds
in the last column (which suffices):
\[
\begin{array}{c|r|r|c}
\text{factor} & v_l(\Lambda)&v_l(\mu)&
             \min(v_l(ca),v_l(cb))\\ \hline
D     & e   & -e & f\\
N     & 2e  & 0  & f\\
m     & -e  & e  & f-e\\
m+2d  & -e  & 0  & f-e\\
d     & -2e & 0  & f-e\\
2d-m  & 0   & e  & f\\
\text{none}&0&0&\ge f .
\end{array}
\]
For example \(2d^2-m^2=4d(m+2d)-D\) controls the numerator
of \(b\) on the \(D\)-row. On each other exceptional row
it is a unit away from the fixed small primes.
At \(2,3\) all entries remain valid up to an absolute
additive error, in the following sense. For each of
these primes take the unique factor among the displayed
six of large valuation, if there is one; pairwise gcds
of distinct factors are bounded by absolute constants
because \((m,d)=1\). Substitution at its zero gives the
entries up to \(O(1)\). If all six valuations are bounded,
the first two columns are bounded and the last has lower
bound \(f-O(1)\), regardless of a positive valuation in
the numerator of \(b\). There are only the two such primes,
so these additive errors cost a bounded factor.

In (2), on the \(D\) row one has
\(v_l(\sigma)-v_l(s)\le\max(e,2(e+f)/3)\), since
\(\sigma=4\Lambda c\). Therefore the denominator exponent
of \(u\) is bounded by \(e/3+2f_+/9\), where
\(f_+=\max(f,0)\). On the \(N\) row the same calculation
gives \(2e/3+2f_+/9\). On all other rows it is at most
\(2f_+/9\): use the negative first-column shifts on the
\(m,m+2d,d\) rows and the nonnegative \(v_l(\mu)\).
At \(2,3\) add only the absolute error just described.
It follows that a **common** denominator \(E\) for all
actual \(u\)'s satisfies
\[
                         E\ll D^{1/3}|N|^{2/3}|C|^{2/9}.
 \tag{3}
\]
Here \(E\) can be the least common multiple of their reduced
denominators; the valuation bounds apply to the maximum over
points and introduce no extra per-prime rounding factor.
The exponents of \(D,N,C\) in (3) need not be integers
because (3) is a real upper bound on this integer \(E\).

There is also a stronger restriction on the denominator
of \(c\) itself. Since \(3f=v_l(L)-v_l(\mu)\),
a negative \(f\) can occur away from \(2,3\) only at a
prime of \(m\) or \(2d-m\). At a prime of \(2d-m\)
the two centres both have valuation \(f\), and if
\(f<0\), the integer \(s\) gives \(v_l(t^2)=2f<0\)
by (1), impossible. At a prime of \(m\), the negative
exponent has magnitude at most \(v_l(m)/3\) by the
same exact \(3f\) equation. The small prime arguments
with the preceding table lose only constants: on the
\(2d-m\) row a sufficiently negative \(f\) would again
give \(v_l(t^2)=2f+O(1)<0\).
Thus
\[
                              C_0\ll |m|^{1/3}.
 \tag{4}
\]

## 2. Real cancellation of the scale numerator and centre denominator

Uniformly on an actual chart,
\[
                         |C|\ll M H_a^{1/3}.                 \tag{5}
\]
Near \(a=0\), the identity \(c^3=L/\mu\) and
\(\mu\asymp a\) in absolute value give
\(|c|\ll M(d/|m|)^{1/3}\), and (4) cancels \(|m|\).
Near \(a=2\), both \(a,b\) are bounded away from zero and
\(\Lambda\) is bounded. If \(|c|\) were large compared
with \(M\), the two real distances in the cubic of (1)
would be \(\gg |c|\), forcing \(|t|\gg |c|\);
hence \(|c|\ll M\). Outside fixed neighborhoods of
\(0,2\), \(|\mu|\) is bounded away from zero (including
at infinity), and again \(|c|\ll M\). These two cases
give (5) after (4).

Put \(\delta=\min(1,|a+1|)\).
Writing \(r=s/c=4\Lambda(u^3-\mu)\), the cubic
in (1) gives
\[
 |u|\ll |\mu|^{1/3}
      +\left(\frac{1+|a|+|b|}{|\Lambda|}\right)^{1/3}
      +|\Lambda|^{-2/9}(M/|c|)^{2/9}.
\]
Indeed if \(|r|\) is large compared with the two normalized
centres, \(|r|^3\ll|\Lambda|(M/|c|)^2\); otherwise use the
centre bound itself. The rational functions of \(a\) give
the simpler uniform bound
\[
                 |u|\ll \delta^{-2/3}
                       +\delta^{-4/9}(M/|c|)^{2/9}.
\]
Here \(\Lambda\) vanishes only as \((a+1)^2\);
near \(0,-2\), the apparent pole of \(b\) is canceled
in the ratio by the pole of \(\Lambda\), and at real
infinity \(\Lambda\) grows quadratically. Thus no other
real pole is omitted.

Multiply by \(E\) from (3). Both
\(D^{1/3}|N|^{2/3}\delta^{-2/3}\) and
\(D^{1/3}|N|^{2/3}\delta^{-4/9}\) are \(O(H_a^{4/3})\),
using \(D\asymp H_a^2\) and \(|N|/\delta=d\) when
\(\delta<1\). Since \(|C|/|c|=C_0\), equations
(4)–(5) give the full real range bound
\[
             E\,|u'-u| \ll M^{2/9} H_a^{38/27}.
 \tag{6}
\]
There is no requirement that the two points use the
same real or local profile.

## 3. True square matching

In the low-threshold window \(H_a\ll Q\) with a fixed
margin, a native \(q\asymp Q\) cannot divide any of
\(m,d,N,m+2d,2d-m\) by their sizes. It cannot divide
\(D\), because in that case every actual \(s\) is
divisible by \(q\) by the high-shape pitch argument,
contrary to regularity. Then \(\mu,\Lambda\) are \(q\)-units.
The equality \(c^3=L/\mu\) gives \(v_q(c)\ge0\).
A positive valuation is ruled out by the [outside-support
scale pitch](even-degree-nine-cyclic-high-shape-spacing.md#4-an-optional-extra-pitch-from-the-common-scale),
since it also forces \(q\mid s\). Thus \(c\) is a unit,
and the first equation of (1) makes every relevant
\(u\) integral at \(q\), so \(q\nmid E\).
In \(z=u(s+c)\) both factors are integral at \(q\)
and their product is a true unit, so \(s+c\) is a unit.
The actual \(q^2\) matches of \(s,z\) now give
\(u'\equiv u\pmod{q^2}\) directly from \(u=z/(s+c)\).
At distinct matches \(u'\ne u\), since equality gives
the same \(s,z\) and the opposite sign of the unit
\(t\) is inadmissible. Thus the nonzero integer
\(E(u'-u)\) is divisible by \(q^2\), contrary to (6)
under the threshold with a fixed margin.

The exceptional bounded points on a selected chart
and the proper first-source exceptional locus have
the same absolute charge as in the high-shape note.
This yields the asserted shared sixth-scale cut,
without assuming the shape lies in a fixed rational
or score cubeclass list.

The [cyclic spacing regression](../experiments/even_degree_nine_cyclic_high_shape_checks.py)
checks the common-denominator exponents on exact evaluated integral-coordinate
toy data, in addition to the high-shape prime-lifting identities.
