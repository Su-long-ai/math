# A uniform \(2/3\)-power cut for cubic differences divisible by a large modulus

For every fixed integral cubic \(P\), every positive integer \(d\), every
\(\eta>0\), and \(M\ge2\),
\[
 \#\{1\le x,y\le M:\ 0\ne P(x)-P(y)\equiv0\bmod d\}
   \ll_{P,\eta} M^\eta(1+M^3/d)^{2/3}.
\tag{1}
\]
For \(d\gg_P M^3\) there are no hits. The target here is the
**zero** residue difference and the count of actual roots, not the
number of candidates passing local tests. No analogue for an arbitrary
nonzero residue is claimed.

Write \(P(T)=aT^3+bT^2+cT+e\) and
\[
 P(x)-P(y)=hK,\quad h=x-y,\quad
 K=a(x^2+xy+y^2)+b(x+y)+c.
\]
Both \(h,K\) are nonzero in (1). For any hit, split \(d=d_1d_2\)
with \(d_1\mid h,\ d_2\mid K\), for example by \(d_1=\gcd(d,h)\).
The possible splits are divisor-many, since a nonzero difference
implies \(d\ll_P M^3\).
For a fixed split there are \(O(U)\) possible signed nonzero \(h\)
and \(O(V)\) possible signed nonzero \(K\), where
\(U=M/d_1,\ V=C_P M^2/d_2\).
If either is below one there are no hits for that split.

**Count by the quadratic factor.** For a fixed \(K\),
\[
 (3ax+b)^2+(3ax+b)(3ay+b)+(3ay+b)^2
                           =9aK+3b^2-9ac.
\]
This is an Eisenstein norm on two integral coordinates after a
fixed injective change. The right side is nonzero in any
non-diagonal solution: the positive definite norm vanishes
only at the origin, which would force \(x=y\). A fixed
nonzero value of polynomial height has \(O_{P,\eta}(M^\eta)\)
norm representations by factorization up to units in
\(\mathbb Z[\zeta_3]\). Thus this bound for the split is
\(O_{P,\eta}(M^\eta V)\).

**Count by the ordinary gap.** Fix \(h\) and put \(z=x+y\).
Then the exact identity is
\[
    (3az+2b)^2=12aK-3a^2h^2-12ac+4b^2.
\]
As \(K\) ranges over \(d_2\)-multiples in its actual bounded
range, the squares lie in an integer progression of
length \(O(V)\) and step \(12ad_2\).
Such a progression contains \(O_{P,\eta}(M^\eta \sqrt V)\)
distinct square values in this height range. To see this,
at each prime power in the step, two-step Lagrange
interpolation restricts roots of the square congruence
to at most two classes modulo the prime power whose
exponent is half the original exponent rounded up.
CRT gives divisor-many progressions of root pitch at
least the square root of the step. The square values
lie in an interval of length \(O(|12ad_2|V)\), so their
nonnegative roots span \(O(\sqrt{|12ad_2|V})\); split
the signs of \(3az+2b\). There are then
\(O_{P,\eta}(M^\eta\sqrt V)\) roots as claimed.
Fixed \(z,h\) recover \(x,y\) uniquely if integral.
The resulting bound for the split is \(O_{P,\eta}(M^\eta U\sqrt V)\).

The minimum of the two bounds has factor
\(\min(V,U\sqrt V)\le (UV)^{2/3}\): use the first when
\(V\le U^2\), otherwise the second. Since \(UV=C_P M^3/d\),
summing over splits proves (1) with the usual absorption
of divisor exponents. All congruence factors in this proof
come from the same two actual roots.

## A genuine use and the higher-rank obstruction

Suppose \(K_0\) distinct actual cubic values have been assigned
coefficient positions in a generalized progression of volume
\(W_0=\prod L_i\). In a fixed axis of length \(L_i\) and
step \(d_i\ne0\), freezing the other indices gives at most
\(W_0/L_i\) fibers. By Cauchy, the number of ordered
**off-diagonal** value pairs in the same fiber is at least
\[
                  K_0^2L_i/W_0-K_0.
\]
Every such pair has nonzero difference divisible by \(|d_i|\),
so (1) applies directly to real root pairs. At critical
\(M\asymp n^2\), \(K_0=n^{1-o(1)}\), \(W_0=n^{2+o(1)}\),
this sharply cuts a physically large axis, for example
if \(L_i\ge n^{1+\rho}\) and
\(|d_i|L_i\ge n^{6-o(1)}\).
The lower is then \(L_i n^{-o(1)}\) whereas (1) costs
\(M^\eta L_i^{2/3+o(1)}\).

When every axis is short, the diagonal subtraction is
essential. A balanced rank-three box can have fewer
occupied values than coordinate fibers in every direction.
One cannot derive many actual pairs along a coordinate axis
by omitting the \(-K_0\) here. Freezing fewer coordinates
can instead create a dense rank-two *difference* set, but
the argument above does not control arbitrary translated
modulus fibers or turn those differences back into the
needed one-axis pairs. This is a separate obstacle from the
[critical two-generator score containment theorem](rank-two-integer-cubic-score-progression.md).
