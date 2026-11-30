# Stationary integral grid lines and the actual cross-level carry

This continues the
[forced stationary rectangles](stationary-level-rectangles-with-a-new-square-contact.md).
It gives a fixed-level lattice bound with an exact ordinary-line
completion, an absolute six-root removal of all short derivative
directions, and an exact formula for the remaining coarse-column
carry between different levels. A finite integer rectangle shows
that the carry is not forced to vanish, and neither all six
aligned gaps nor the coarse column must acquire a new modulus.

Work with \(f(X)=X^3+kX\) on an injective common-sign piece, with
polynomial-height integral \(k\) in the already normalized
coordinates. The actual root heights have size \(O(M)\).
Use \(M\asymp n^2,\ p\asymp P=n^a,\ q\asymp Q=n^{1/2+\beta}\),
\(a,\beta>0\) fixed. The genuine six-root count to compare with
is \(\mathcal H\gg M^{-\eta}T/(nP Q^2)\), where
\(T\ge n^{5+\delta}\), so \(\mathcal H\ge n^{3+\delta-a-2\beta-o(1)}\).
All proportions below refer to this six-root scale.

## 1. Integral lines at one exact score and two full square cells

Consider actual stationary triples \((z,u;v)\) at one exact
\(W=f(z)+f(u)-f(v)\), with \(z\equiv r\pmod{q^2}\),
\(u\equiv v\equiv j\pmod{q^2}\), and \(h=u-v\ne0\).
Both derivatives \(\lambda_r=f'(r)\) and \(\lambda_j=f'(j)\)
are \(q\)-units. Put \(g=q^2\) and define the integers
\(Z=(z-r)/g,\ H=h/g\). Taylor expansion at the true cells
gives, after subtracting \(f(r)\) and dividing by \(g\),
\[
          \lambda_r Z+\lambda_j H
              \equiv (W-f(r))/g\pmod{q^2}.                \tag{1}
\]
There are no second-order terms in (1): the original
congruence was modulo \(g^2=q^4\).
In particular all actual \((Z,H)\) lie in one affine coset
of the rank-two integer lattice
\[
 \Lambda_{r,j}=\{(a,b)\in\mathbb Z^2:
                       \lambda_r a+\lambda_j b=0\bmod q^2\}.
\]
Its index in \(\mathbb Z^2\) is \(q^2\), because the
coefficient map onto \(\mathbb Z/q^2\mathbb Z\) is surjective.
Let \(\lambda\) be the minimum sup norm of its nonzero
vectors, and pick a vector \((a,b)\) attaining it.
It is primitive in \(\Lambda_{r,j}\) (we do not require
it to be primitive in \(\mathbb Z^2\)) and \(\lambda\ll q\)
by Minkowski, or by pigeonholing \((q+1)^2\) points of a
\(q\)-box into \(q^2\) residue classes. Neither coordinate
can vanish for large \(q\), since an axis vector in
\(\Lambda_{r,j}\) has length at least \(q^2\).

Relative to any actual base point in the coset the determinants
\[
                      \det((a,b),(Z-Z_0,H-H_0))
\]
are multiples of \(q^2\). In the true height box their
range has length \(O((M/q^2)\lambda)\), so the actual points
lie on \(O(1+M\lambda/q^4)\) rational affine lines parallel
to \((a,b)\). If \(z,h\) instead lie in intervals of widths
\(B_z,B_h\), the sharper bound for this chosen vector is
\(O(1+(|a|B_h+|b|B_z)/q^4)\).
These are ordinary integer affine lines, not modular lifts.

One such line in original coordinates has the form
\(a h-b z=c\) with \(abc\) of polynomial height
(and \(c\) may be zero). The actual score gives \(h\mid
W-f(z)\), so reducing \(bz=-c\bmod h\) gives
\[
                       h\mid b^3 W+c^3+kcb^2.            \tag{2}
\]
If this integer is nonzero, its signed divisors fix \(h\)
and then \(z\). The two actual chord roots have fixed
nonzero opposite binary score, hence divisor-many lifts.
If it is zero, \(W=f(-c/b)\); since \(f(X)-W\) is monic
and integral, a rational root is an integer. Therefore
outside the integer cubic-image values of \(W\) one has
the genuine fixed-level bound
\[
       O_\eta\!\left(M^\eta(1+M\lambda/q^4)\right)
          \ \ll_\eta\ M^\eta(1+M/q^3).                    \tag{3}
\]
This holds before adding either \(p\)-row restriction; those
restrictions only decrease the number.

The integer cubic-image exception at the actual six-root
scale is cheap. Fix the two true \(u,v\) with nonzero
opposite score. The relation \(f(z_*)-f(z)=f(u)-f(v)\ne0\)
has divisor-many integer \(z,z_*\). Thus all actual marked
stationary triples at such levels number \(O(M^\eta n^2)\)
across \(p,q\), since both labels attach by their specified
nonzero true gaps. The partner stationary triple at that
same label and exact \(W\) costs at most \(M^\eta n/Q\)
by choosing its \(z\) in its actual light \(q\)-row and
completing the nonzero exact binary difference. The total
six-root exception is \(O(M^\eta n^3/Q)\).

For comparison, two independent differences from three
\((Z,H)\) points have determinant divisible by \(q^2\).
If \(B_zB_h=o(q^6)\), their determinant is too small
unless zero, giving a **single** true affine line and
divisor-size frequency slices. This holds throughout the
ambient box if \(q>M^{1/3+\xi}\), but not throughout the
critical near-\(\sqrt n\) range of the inverse. The
lattice-line argument (3) still applies there: at
\(Q=n^{1/2+\beta}\) it improves the crude \(n/Q\) single
full-cell frequency cap by \(n^{2\beta}\), up to losses,
whenever that crude cap is larger.

## 2. True short derivative directions can be deleted globally

Suppose \(1\le L<q\) and \(\lambda\le L\). Then
some nonzero vector of sup norm at most \(L\) solves
the defining congruence. Its two entries must both
be \(q\)-units: if one is divisible by \(q\), so is
the other, and both would be zero. For a fixed \(r\)
and vector, the congruence fixes \(f'(j)\bmod q^2\).
If \(j\not\equiv0\bmod q\), the quadratic
\(f'(j)=3j^2+k\) has at most two such classes modulo
\(q^2\), by simple-root lifting. There are thus
\(O(L^2)\) possible full square cells \(j\) per \(r\).

The \(q\)-row \(j=0\bmod q\) may be removed even if
\(f'(0)\) is a unit for nonzero \(k\). At fixed \(q\)
choose its true endpoint pair in \(M^\eta(n/Q)^2\)
ways, choose one other \(q\)-edge in \(M^\eta n^2/Q\)
ways, and complete the remaining nonzero score by
divisors. Attach \(p\) from a real nonzero own gap.
The total after summing \(q\) is \(O(M^\eta n^4/Q^2)\)
and negligible when \(a<\delta\). For pure cubes
this row was already critical.

For the actual short-direction upper, expose the two
real roots in cell \(r\) and both real roots of the
\(j\)-edge, in at most \(m_r^2 m_j^2\) ways. The
other edge's exact nonzero cubic score is then fixed
and divisor-thin. The \(p\) label attaches from any
one of the now-exposed genuine nonzero own gaps;
there is no extra \(P\) factor. Using the \(q\)-light
cap \(m_j\ll M^\eta n/Q\) and the preceding bounded
list, the total is
\[
 \ll M^\eta L^2 (n/Q)^2\sum_{q,r}m_r^2
 \ll M^\eta L^2 n^4/Q^2.                                 \tag{4}
\]
Here \(\sum_{q,r}m_r^2\ll nQ+n^2\), since the diagonal
has \(n\) roots per \(q\) and a true nonzero ordinary
gap of size \(O(M)\) is divisible by at most one band
prime square (or boundedly many with relaxed constants).
This proof retains all other original marks for the
lower and only drops them for the upper. Applying (4)
to the finitely many derivative pairs, one may keep
the genuine near-threshold mass and demand
\[
                \lambda_{r,j}>n^{(\delta-a)/2-\xi}
\]
for every pair of actual derivative cells, with fixed
small \(\xi>0\) and \(a<\delta\), as long as this cutoff
is below \(Q\). The short-vector upper has margin
\(n^{-2\xi+o(1)}\) against \(\mathcal H\).
Thus (3) is a restartable exact local bound and (4)
is a forced short-direction exclusion; they do not
imply a bounded universal number of lines in the
remaining range.

## 3. Difference of two exact levels and the coarse carry

For a real stationary rectangle write
\(A_i=(z_{Ai},u_{Ai};v_{Ai})\), \(B_i=(z_{Bi},u_{Bi};v_{Bi})\)
at exact levels \(W_i\), \(i=1,2\), with \(A\) the full
\(q^2\)-column and \(B\) the coarse column. Let
\[
 Z_X=(z_{X1}-z_{X2})/g,\qquad
 H_{Xi}=(u_{Xi}-v_{Xi})/g,\qquad \Delta H_X=H_{X1}-H_{X2}.
\]
Both \(z\)-pairs use the full row \(r\); the full
\(u,v\) column uses \(j\bmod q^2\). On the coarse
side choose the common root row \(b\bmod q\), and let
\(b+q d_i\bmod q^2\) be the genuine \(u_{Bi},v_{Bi}\)
square row in level \(i\). Taylor expansion of the
two exact differences \(G_X=F(X_1)-F(X_2)\) gives
\[
 \begin{split}
 G_A/g&\equiv \lambda_r Z_A+\lambda_j\Delta H_A \pmod{q^2},\\
 G_B/g&\equiv \lambda_r Z_B+\lambda_b\Delta H_B
              +q f''(b)(d_1H_{B1}-d_2H_{B2})\pmod{q^2}.
 \end{split}                                             \tag{5}
\]
Indeed
\(f'(b+qd_i)=f'(b)+q d_i f''(b)\bmod q^2\).
The exact equality \(G_A=G_B\) only equates the two
displayed expressions. In particular subtracting the
known first-order terms does **not** give
\(\Delta d=d_1-d_2=0\) without another constraint.
It even permits a genuinely nonzero residual carry.

There is a useful exact separate equal-length cut:
if the two **coarse** internal ordinary gaps are equal
\(u_{B1}-v_{B1}=u_{B2}-v_{B2}=h\ne0\), then after
knowing the exact increment \(G_A\) and both genuine
coarse \(z\)'s, put
\(C=G_A-f(z_{B1})+f(z_{B2})\). Its exact equation is
\[
               C=3h(v_{B1}-v_{B2})(v_{B1}+v_{B2}+h).      \tag{6}
\]
The linear term \(kX\) cancels. Because the two ordered
complete chords are distinct, the second factor is nonzero.
The third factor equals \(u_{B1}+v_{B2}\) and is nonzero
on one nonzero sign piece of the normalized roots.
Hence \(C\ne0\) and its factors determine \(h\) and all
four coarse chord roots up to divisor-many choices,
without supplying the value of \(h\).
This is a genuine exact conditional completion, not a
pigeonhole forcing a repeated coarse length within the
\(n^\xi\) levels of a colour.

## 4. Finite real obstruction to deterministic full promotion

The [exact integer regression](../experiments/stationary_rectangle_coarse_carry_checks.py)
uses \(p=19,\ q=101\) and twelve distinct positive roots.
Starting from an exact stationary pair, it changes
the coarse triple by a rational tangent third intersection
on its **same exact score surface**, preserving all
required first residues while changing its square row.
It then applies a common dilation coprime to \(pq\)
to clear denominators and a further dilation
\(1+p q^2\) to the second row only, changing its true
score without changing its full-column residue.

The six genuine across-level differences, ordered as
the three full-column and three coarse-column
coordinates, have \(q\)-valuations \((2,2,2,2,1,1)\).
Their integer gcd is exactly \(pq\), so no modulus prime
to \(pq\) aligns all six. The true first-order
difference in (5) is a nonzero multiple of \(q\bmod q^2\).
Each row is six-distinct, uses three different regular
\(q\)-derivatives and three different own \(p\)-rows,
and its three original contacts have exact \(q\)-depth two.
This rules out deterministic coarse square promotion
or an independent common root modulus from these
conditions alone. The finite example has large height
after denominator clearing; it is not an asymptotic
example in \(q\asymp M^{1/4+\beta/2}\), nor a lower bound
on the actual mixed moment.
