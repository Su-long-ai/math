# Actual long depth-two hexagons with the fixed own prime 5

This is a pointwise example for the
[large-\(q\) prime-power depth cut](large-q-hexagon-prime-power-depth.md).
All six actual roots are positive and separated on their full height scale,
and all three \(q\)-gaps and their true cubic scores have **exact** depth
two. The own prime is **fixed at 5**, with one repeated own row. Thus this
does not obstruct a classification that requires growing \(p\) or three
distinct own rows, and gives no bulk lower at the scale of the forced
six-root alternative.

## Construction

For a growing prime \(q\) outside a finite exceptional set, let
\(w=q^2R>0\) with \((R,5q)=1\). Take an integer
\(T\in[2000w,2100w]\) with \(T\equiv4w\bmod 5\) and \(q\nmid T\).
The three directed \(q\)-edges \((x_i,y_i)\) are
\[
 (4T-654w,\,4T-680w),\qquad(29T+75w,\,29T-29w),\qquad
 (13T-260w,\,13T+260w).
\]
Every pair of the six integers has gap between \(26w\) and \(62000w\):
within a displayed edge this is explicit; between edges their slope
differences in \(T\) dominate their offsets in \(w\). The six roots lie
between \(7000w\) and \(62000w\).

To prove their exact score equality, put
\(\ell=(1,4,-20)\), \(B=(4,29,13)\), \(A=(-667/13,23/13,0)\),
and \(Q_\ell(Z)=\sum_i\ell_i Z_i^2\).
The gaps and centers are \(h_i=x_i-y_i=26w\ell_i\) and
\((x_i+y_i)_i=26w A+2T B\). Directly,
\[
 Q_\ell(B)=0,\qquad
 \sum_i\ell_i A_iB_i=0,\qquad
 Q_\ell(A)=2645=-\tfrac13\sum_i\ell_i^3.
\]
Substitute in \(4(x_i^3-y_i^3)=h_i^3+3h_i(x_i+y_i)^2\)
to get \(\sum_i(x_i^3-y_i^3)=0\) as an integer identity.

Modulo \(5\), the \(x\)-row list is \(w(2,1,2)\) and the
\(y\)-row list is \(w(1,2,2)\). Thus the own matching
\((x_1,y_3),(x_2,y_1),(x_3,y_2)\), combined with the three
displayed \(q\)-edges, gives one six-edge cycle on distinct
actual roots. Both own residue labels are units. It is possible
to reassign the matching within the repeated own row; no
three-distinct-own-row claim is made.

Each \(q\)-row is \(B_i T\bmod q\). For \(q\) not dividing
\(6\prod_i \ell_i B_i\prod_{i<j}(B_i^2-B_j^2)\), these
rows are noncritical and their three derivatives \(3B_i^2 T^2\)
are pairwise distinct. Their nonzero gaps and scores then each
have exact \(q\)-adic valuation two. The actual ordinary and
signed square totals are
\[
 \sum_i h_i=-390w,\qquad
 \sum_i(x_i^2-y_i^2)=-29900w^2-7280wT.
\]
They are nonzero in the displayed real range, and also of exact
\(q\)-depth two outside the fixed primes dividing \(390\cdot7280\).
Thus the simultaneous depth-two contacts do not force the next
ordinary or square digit to vanish.

## Scale and scope

Fix \(0<\beta<1/2\), take \(q\asymp N^{1/2+\beta}\), and choose
\(R\asymp N^2/q^2\) coprime to \(5q\); this interval grows, and
one can use an integer in it avoiding divisibility by each of
the two forbidden primes. Then \(w\asymp N^2\) and a permitted \(T\)
exists in the indicated interval. Set \(M=62000w\). This is
at the same critical height \(M\asymp N^2\) as the original
large-\(q\) problem. If a set of size \(\asymp N\) is desired,
one can pad the six roots in \([1,M]\) while respecting the
individual light caps for this fixed pair of primes: distribute
added roots evenly across the \(5q\) residue classes, each with
\(\gg M/(5q)\) available integers and at most six previously
chosen roots. The caps are \(O(1+N/g)\) for \(g=5,q,5q\);
this does not assert simultaneous lightness at unrelated primes.

This particular fixed-coefficient construction cannot be used
unchanged to force large own primes with unit rows. If a prime
\(p\nmid390\) admits any own matching then \(p\mid w\), by the
ordinary total. If it admits the indicated cyclic matching then
\(p\mid T\) for \(p\nmid29-4\), by one of its cyclic gaps.
All roots would then be \(p\)-nonunits. This is a limit of the
construction only, not an impossibility result for other
families. The
[exact integer regression](../experiments/actual_depth_two_hexagon_checks.py)
checks the score identity, both matchings, real heights and
gaps, and the true \(q\)-valuations at two different primes.
