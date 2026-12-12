# Long complementary fibres must use real neighbours: a fifth-scale bound at low raw energy

**PROVED on the indicated family, for the whole scalar eighth moment.**
The unrestricted scalar conjecture is **OPEN**. Let
\(f(x)=ax^3+bx^2+cx+e\in\mathbb Z[x]\), \(a\ne0\),
\(B(x)=3ax+b,\ L(x)=f'(x)\). Suppose \(X\subset[-M,M]\cap\mathbb Z\)
is covered by at most \(K\) progressions
\[
       r_i+D_i[0,K-1],\qquad D_i\ge1,\qquad
       \gcd(D_i,B(r_i)L(r_i))\le M^{o(1)}.
\]
Pitches need not be prime, distinct, separated, or common.
The roots may have holes, and we assume no regularity against
other rows. Put
\[
       m_h=\#\{(x,y)\in X^2:x-y=h\},\qquad
       E=E_+(X)=\sum_h m_h^2.
\]
For \(M,K\ge2,\ |w_x|\le1,\ F(\theta)=\sum_{x\in X}w_x e(\theta f(x))\),
we have
\[
       \boxed{\qquad \int_{\mathbb T}|F|^8
                \ \le\ M^{o(1)}(K^{10}+K^6 E).\qquad}                  \tag{1}
\]
As in the [strip proof](original-regular-offset-tilted-moment-strip.md),
the quantifiers in (1) are: for every desired \(M^\epsilon\) loss,
allow \(M^\delta\) in the gcd condition with some sufficiently
small \(\delta>0\), and an implicit constant depending on \(f,\epsilon\).

Thus at \(K\asymp\sqrt n,\ n=|X|\), **raw energy \(E\le M^{o(1)}n^2\)
suffices for the fifth scale** in this family. In particular there is
no lower bound on absolute height or pitch. The conclusion concerns
all octets, not just those with two roots in a prescribed row.
Without a raw-energy hypothesis the
[short-slope bound](original-short-slope-common-pitch-amplitude.md)
can be better. This does not prove that an excess supplies a cover
or near-minimal raw energy.

The starting observation (parallel sparse-lifting investigation) is
that a long tilted fibre consists of **actual other roots**, not just
permitted lattice positions. We count these companions at the original
pitch, including after angle-dependent terminal descent. Dyadic grouping
by pitch reuse cancels its cost **before** any angular choice.

## 1. Low heights do not need tilt

Use \(\mathcal L\) for an arbitrarily small height power as above.
If \(K>M\), the elementary fourth-moment bound followed by the trivial
maximum suffices. Assign each root once to a covering row. On
\(X_0=X\cap[-K^3,K^3]\) put \(n_0=|X_0|\). By Cauchy on actual raw
differences, \(n_0^4\le(4K^3+1) E\). The
[single common-pitch row bound](original-common-pitch-raw-rows-square-root-eighth.md)
with step one then gives
\[
                \int |F_{X_0}|^8 \le \mathcal L n_0^4 K^3
                              \le\mathcal L K^6 E.                      \tag{2}
\]
For the remaining roots take dyadic same-sign shells
\(N\le |x|<2N,\ N\ge K^3\) (an \(f\)-bounded initial piece is
harmless). Work on one shell throughout, but retain the **same**
\(m_h,E\) of \(X\). We can pay the logarithmic cost by Minkowski.

## 2. A budget at the original pitches

Delete from consideration in this shell all rows assigned just one point,
handling their union of size at most \(K\) separately by the trivial
maximum and the binary fourth-moment bound. For each remaining pitch
\(d\) count the assigned nonsingleton rows at that pitch. Group the rows
dyadically by this count, and consider one group in which it is in
\([s,2s)\). Write \(R\le K\) for the number of rows in the group,
\(P\) for their distinct pitches, \(m_0\) for the number of assigned
roots. Assume \(m_0>2R\), since the complementary case costs
\(\mathcal L(2R)^6\). Define
\[
       \mathcal H=\{jd:d\in P,\ 0<|j|\le C_f K\},\qquad
       A_i=\sum_{0<|j|\le C_f K}m_{jD_i}.                               \tag{3}
\]
Here \(C_f\ge1\) is a sufficiently large fixed constant as below;
\(|\mathcal H|\ll_f KR/s\). The disjoint assignment gives
\[
      \frac{m_0^2}{2R}\le\frac{m_0^2}R-m_0
            \le \sum_{h\in\mathcal H} m_h
            \le \sqrt{|\mathcal H| E}.                                  \tag{4}
\]
Indeed count distinct ordered nonself pairs assigned within the same
row. Since a nonzero \(h\) contributing to \(m_h\) has only \(\mathcal L\)
positive divisors, it is used in at most \(2s\mathcal L\) sums \(A_i\).
Consequently
\[
  \sum_{i=1}^R A_i\le\mathcal L s\sqrt{E K R/s},\qquad
             m_0^2 \sum_{i=1}^R A_i\le\mathcal L E K R^2.                \tag{5}
\]
Counting all pairs in \(X\), not merely those assigned to a given row,
is essential in the definition of \(A_i\). The cancellation of the
factor \(s\) in (5) is why repeated pitches need no cap.

## 3. Charge long fibres to (3)

Use the [regular terminal descent and tilted strip, §§1–3](original-regular-offset-tilted-moment-strip.md)
on this group's assigned roots, before testing its rows. We detail
the dependencies needed in reusing it. A terminal class
\(x=s_0+mt\) with \(m_*\) roots has sum \(F_*\); on its angular piece
it dominates the group's amplitude up to \(\mathcal L\).
Over all possible terminal classes,
\[
                       \sum_* m_*^k\le\mathcal L m_0^k
                             \quad(k\ge1\text{ fixed}).                 \tag{6}
\]
The regularity of each row is unchanged by passing to the group.
For the test of row \(i\), use the complementary sum \(F_i^\circ\)
from that proof: its amplitude on the terminal piece is at least
\(|F_*|/2\). These sums need not be the same across the tests.
Singleton terminal classes satisfy the required bound directly.

For each nonsingleton inherited row, its physical pitch is
\(mD=\operatorname{lcm}(m,D_i)\), \(D=D_i/\gcd(m,D_i)\).
Take **one** chunk, with \(H_i\) its actual index span plus one.
Then
\[
 (H_i-1)mD\le (K-1)D_i,\quad H_i mD\le 2K D_i,\quad
 H_i^3\le\mathcal L N/m .                                                \tag{7}
\]
The first assertion is physical, the second uses \(H_i\ge2\), and the
third follows since \(\gcd(m,D_i)\le\mathcal L\) by (6) of the strip
proof, so \(H_i\le\mathcal L K/m\), and \(N\ge K^3\).
Thus the lattice and moment tests there apply on this chunk.

Write \(F_i\) for the inherited row sum. Majorize
\(\int |F_i|^4 |F_i^\circ|^4\) by its full-circle unit-weight count \(Z_i\).
For a proper row word (no crossed repeat), fix three complementary roots
and single out the fourth, \(y=s_0+mt_y\). The strip proof leaves
\(\mathcal L\) possible classes of \(t_y\bmod D\). Within one such class
consider the **distinct attainable** pairs \((y,h)\), where \(h\) is
the signed first row-index moment. Given \(y,h\) the remaining two
moments and the proper word have multiplicity at most \(\mathcal L\)
by (4), (11) there. The attainable pairs have:
* \(|y-y'|\ll_f mD H_i\) between any two of them, by the true score
  width and monotonicity on the shell;
* affine rank two only at cardinality \(\le\mathcal L\), by (12) there;
* a vertical line (constant \(y\)) only at cardinality
  \(\le\mathcal L\), by (13) there and (7).

Consequently, if the cardinality is \(\ge U\) above these subpower
exceptions, every pair has at least \(U-1\) **distinct other** roots
\(y'\) on the same nonvertical line. Each of them has
\[
                 0<|y-y'|\le C_f KD_i,\qquad D_i\mid y-y' ,              \tag{8}
\]
by (7) and the residue class. All the roots are in \(X\).
Thus at most \(2 A_i/U\) distinct roots of \(X\) can serve as such \(y\),
even allowing all choices of the other three slots and of the terminal
class. We use this bound separately per class, not by asserting that
the companion lists for different classes are disjoint.

For each eligible complementary quadruple and first moment, single out
a slot with the **least** cardinality of its own such attainable fibre,
in a dyadic range \([U,2U)\). If \(U\) is large, each of the other
three roots has its own companions (8), using the same inherited row
and its own fibre. For a fixed choice of singled-out position the
cost is therefore at most
\[
              \mathcal L U\min(m_*,2A_i/U)^3
                          \le\mathcal L A_i m_*^2.                      \tag{9}
\]
For small \(U\) simply pay \(\mathcal L m_*^3\).
Summing over slots and dyadic \(U\), and absorbing crossed repeats
by \(\mathcal L K m_*\sqrt{Z_i}\) as in §5 of the strip proof, gives
\[
               Z_i\le\mathcal L\big(K^2m_*^2+m_*^3+A_i m_*^2\big).       \tag{10}
\]
An inherited singleton also satisfies (10) by the complementary
fourth moment. An empty row contributes nothing.

## 4. Reassemble

On the terminal piece Jensen gives
\(|F_*|^4\le R^3\sum_i |F_i|^4\).
Test against \(|F_*|^4\), use the individual \(F_i^\circ\) and then
the nonnegative full-circle tests. Equations (6), (10) bound the
group's eighth moment by
\[
     \mathcal L \left[
          R^4(K^2m_0^2+m_0^3)+R^3m_0^2\sum_i A_i\right]
                \ \le\ \mathcal L(K^{10}+K R^5 E)                       \tag{11}
\]
by \(m_0\le K^2\) and (5). The preassigned class-independent budgets
in (3) are what allow (6) at exponent two here. Summing the eighth
norms of the logarithmically many groups and shells, using (2) and
\(R\le K\), proves (1).

**Boundary and next test.** On a dense interval of length \(K^2\),
\(E\asymp K^6\). Even where a common-pitch argument proves the fifth
bound, (1) alone need not. Thus one cannot replace actual root counts
by mere ranges and assert that the extra term is harmless. It suffices
in (11), without any global raw-energy condition, to show
\(m_0^2\sum_i A_i\le\mathcal L K^{10}/R^3\) on high groups, or find a
separate payment for their long fibres. No such general assertion
is made here.

[Regression](../experiments/original_raw_companion_fifth.py):
actual proper fibres, physical step inheritance, pitch reuse,
and the low-height Cauchy inequality. These checks are not the
asymptotic proof.