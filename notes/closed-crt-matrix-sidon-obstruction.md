# A light CRT-matrix obstruction to a score-lift-only square estimate

This is deliberately **not a cubic construction**. It separates
pure residue-grid geometry and single-score Sidon multiplicity
from the actual polynomial input needed to bound the
[closed-square branch](closed-crt-square-actual-length-diversity.md).
Its scores have the same residues as cubes of actual root
representatives on the two axes, but are not those cubes as
integers.

Fix \(0<\sigma<1/14\), take a large parameter \(N\),
put \(M=N^2\), and choose an auxiliary prime
\(L\asymp N^{1/2+\sigma}\) and distinct primes \(p,q>L\)
with \(p,q\asymp L\). Inert primes \(2\bmod3\) can be taken
for \(p,q\). In the grid of indices \(0\le r,s<L\) there
is a subset \(B\) of \(\asymp N\) cells, with row and
column populations \(O(N/L)\), and positive artificial
integer scores \(W_{rs}\ll M^3\), such that:

* \(W_{rs}\equiv r^3\bmod p\) and \(W_{rs}\equiv s^3\bmod q\);
* every nonzero directed difference of two scores determines
  its ordered cell pair uniquely;
* the exact ordered closed-rectangle score energy, even at
  levels of magnitude \(\asymp M^3\), is
  \(\gg N^{7/2-9\sigma}\).

Thus bounding only the light counts of a simple CRT grid
and assuming even a perfect nonzero binary score-lift cap
does not give the proposed square-scale upper. This is for
a designated pair of primes, not a common \(A\) obstruction
to a many-prime mean of genuine cube scores.

## 1. A light grid with many proper rectangles

Retain cells independently with probability
\(\theta=N/L^2\). The retained count is \(\asymp N\)
and every row and column has \(O(N/L)\) points with
probability tending to one, by standard binomial
tail estimates and the polynomial growth of \(N/L\).

Consider only proper rectangles \(r\ne r',s\ne s'\)
whose nonzero residue \((r-r')(s-s')\bmod L\) has a
representative in \([L/4,3L/4]\). There are \(\asymp L^4\)
such ordered rectangles, since for each nonzero fixed
\(r-r'\) the product ranges bijectively over nonzero
residues as the column difference varies. The retained
count has expectation \(\asymp L^4\theta^4\).
Among distinct rectangles the shared-cell terms in its
variance use at most \(O(L^6)\) pairs with one shared
cell and \(O(L^5)\) pairs with two shared cells.
Two different rectangles sharing a diagonal pair of
cells already coincide geometrically; three shared cells
also force geometric identity. Count geometric copies
once, or absorb their finitely many orientations.
Thus
\[
 \operatorname{Var}\ll L^4\theta^4+L^6\theta^7+L^5\theta^6
                         =o((L^4\theta^4)^2).
\]
It follows that \(B\) can be chosen to retain
\(\gg N^{2-4\sigma}\) of these rectangles.

## 2. Exact artificial scores and Sidon differences

Use
\[
                  W_{rs}=B_r+C_s+\Lambda[rs]_L ,
\]
where \([u]_L\) is the least nonnegative residue, and
\(\Lambda\asymp M^3/L\) is a positive multiple of \(pq\).
Independently choose integer \(B_r,C_s\) in fixed
positive intervals of length \(\asymp M^3\), from the
classes
\[
 B_r\equiv r^3\pmod p,\quad B_r\equiv0\pmod q,\qquad
 C_s\equiv0\pmod p,\quad C_s\equiv s^3\pmod q .
\]
There are \(\asymp M^3/(pq)\) choices per offset,
so the residue and height conditions hold.

Compare the directed score differences of two distinct
ordered cell pairs. If the coefficients on some independent
row or column offset differ between the two differences,
the equality determines at most one value of that offset
after conditioning on the rest. The probability is
\(O(pq/M^3)\); with \(O(N^4)\) comparisons the union bound is
\(O(N^{-1+2\sigma})=o(1)\). The same argument also ensures
no two distinct entries have identical scores.

If the row and column offset coefficient vectors
both agree, a nonzero row vector determines the two
ordered rows, and a nonzero column vector determines
the two ordered columns. When both are nonzero this
already determines the ordered cells. If just the row
vector is zero, both differences use the same ordered
column pair \(s,s'\) with \(s\ne s'\); they may use
different single rows \(r\). Modulo \(L\) the difference
of the \([rs]_L\) labels is \(r(s-s')\), distinguishing
the rows. The column-zero case is symmetric. Both vectors
zero could only come from a single cell paired with
itself, which is not under consideration. Thus all
nonzero directed differences really are Sidon without
needing an assumption on score spacings.

## 3. Many macroscopic exact square collisions

For each retained proper rectangle the row and column
offsets cancel. Its exact signed level is \(\Lambda J\)
where
\[
 J=[rs]_L+[r's']_L-[rs']_L-[r's]_L,\qquad
 |J|\le2L,\quad J\equiv(r-r')(s-s')\pmod L.
\]
The rectangles counted in §1 therefore all have exact
\(|J|\ge L/4\) and levels of magnitude \(\asymp M^3\).
They occupy only \(O(L)\) different integer levels.
Cauchy gives squared multiplicity
\[
    \gg (N^{2-4\sigma})^2/L
        \asymp N^{7/2-9\sigma}.
\]
For comparison, the per-pair average square mean needed
to upper-bound the unrestricted-outer closed branch near
the fifth scale is \(N^5/P_0^4\) at \(P_0\asymp L\),
before small losses, and this artificial construction
exceeds even the weaker \(N^{3-2\sigma}\) scale.

Finally actual roots \(x_{rs}\) with coordinates \(r,s\)
do exist (choose the distinct CRT representatives modulo
\(pq\), or positive lifts of them inside \([1,M]\)).
They match \(W_{rs}\) modulo both axes after cubing.
The exact equality \(W_{rs}=x_{rs}^3\) is **not** supplied.
In particular the artificial score differences need not
factor by an actual root gap, or satisfy the true quadratic
center norm of that gap. Those are substantive inputs
outside the capabilities of this residue-matrix example.

[Finite exact checks](../experiments/closed_crt_chart_checks.py) verify the formulas on actual integer CRT cells and on the separate artificial score model.

## 4. A true cubic variant for two digits in each axis, not for exact equality

At the balanced scale there is a related genuine-root
**modular** construction. Take \(L\asymp p\asymp q\),
with \(p,q>L\) and both \(2\bmod3\). Use the complete
unit subgrid \(1\le r,s\le L\), so \(n=L^2\), and put
\(M=p^2q^2\asymp n^2\). Use the same score formula as
in §2 with \(\Lambda=pq\) and any offsets satisfying
the required residues modulo \(p,q\). Every \(W_{rs}\)
is a unit modulo \(M\). Cubing is a bijection on
\((\mathbb Z/M\mathbb Z)^\times\), since its exponent
is coprime to \(p(p-1)q(q-1)\). Take the unique actual
root \(x_{rs}\in[1,M]\) with \(x_{rs}^3\equiv
W_{rs}\bmod M\). It has the prescribed actual residues
\(r,s\) modulo \(p,q\), so the root set is simple and
all rows and columns are light.

For each proper square its true signed cubic score
\(d\) is divisible by \(pq\) and satisfies
\[
                     d/(pq)\equiv J\pmod{pq},
        \qquad |J|\le2L,\quad J\not\equiv0\pmod L .
\]
For the macroscopic-\(J\) subset, \(J\ne0\) and
\(|J|\le2L<pq\) eventually, so this is even a nonzero
modular coincidence. There are \(\asymp L^4\) such
true squares but only \(O(L)\) normalized residues.
Their true score energy **with congruence modulo
\(p^2q^2\) instead of equality** is therefore
\(\gg L^7\asymp n^{7/2}\). The exact integers \(d\)
can still occupy many different lifts over every
residue. No lower bound of this size for the
integer energy has been obtained by this argument.
