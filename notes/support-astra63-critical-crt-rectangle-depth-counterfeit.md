# A critical-height CRT rectangle can fake two extra modulus digits

This is an obstruction to a **modular-only** receiver at depth four,
not a counterexample to any claimed upper on **equal integer lags**.
All roots and rectangles below are actual positive integers, with
the same raw row/column marks as the fixed-prime rectangle route.

Fix \(0<\epsilon<1/30\), large \(n\), and distinct primes
\(p,q\asymp n^{1/2+\epsilon}\), away from 3. Put \(D=pq\) and
\(M=n^2\). For \(A\subset[1,M]\), a rectangle is four actual distinct
roots \(x_{r,s},x_{r,t},x_{u,s},x_{u,t}\) whose raw residues have
the indicated row modulo \(p\) and column modulo \(q\), with
\(r\ne u,\ s\ne t\). Its lag is the actual integer
\[
 v=x_{r,s}^3+x_{u,t}^3-x_{r,t}^3-x_{u,s}^3 .
\]
There is an \(A\) of size \(n\), with at most one root per CRT cell
and with every row and column holding \(O(n/\min(p,q))\) roots,
for which at least \(n^{4-40\epsilon-o(1)}\) ordered pairs of
rectangles have **eight distinct roots**, both actual lags
nonzero, and the same lag modulo \(p^2q^2\). The same is possible
modulo \(p^3q\) (or \(p q^3\)), in a separately chosen set.

In comparison the proposed exact-lag target scale
\(n^{11/2}/(pq)^3=n^{5/2-6\epsilon+o(1)}\) is strictly smaller.
None of this asserts that many of the lags are equal in
\(\mathbb Z\), or that the full scalar eighth moment is super-fifth.

## Construction at actual height \(n^2\)

Choose \(n\) unit-residue cells in the \(p\times q\) grid with
maximum row/column degree \(K=O(n/\min(p,q))\): for example use
the first \(R=\min(p-1,q-1)\) local row and column labels and
\(\lceil n/R\rceil\) cyclic diagonals, taking any \(n\) entries.
Draw an independent uniform \(\phi_s\in\mathbb F_p\) for every
column and independent uniform \(\psi_r\in\mathbb F_q\) for every
row. On cell \((r,s)\), solve the **literal** congruences
\[
 x_{r,s}^3=r^3+p\phi_s\pmod {p^2},\qquad
 x_{r,s}^3=s^3+q\psi_r\pmod {q^2},\qquad
 x_{r,s}=r\pmod p,\quad x_{r,s}=s\pmod q .
\]
There is exactly one root modulo \(D^2\) in this prescribed raw
cell, by the unit derivative at \(r,s\) and CRT. For any one
cell the least positive representative is uniform over its
\(D\) lifts in \([1,D^2]\). Retain it if \(\le M\).
Its probability is \(\asymp M/D^2=n^{-4\epsilon+o(1)}\),
uniformly. Linearity of expectation alone gives a realization
with \(m\gg n^{1-4\epsilon}\) retained cells; do not presume they
are independent. Trim to \(m\asymp n^{1-4\epsilon}\). This
preserves the row/column cap, the true height, and the cube
congruences. Every rectangle in the retained subgrid has
\(v\equiv0\bmod D^2\), since each imposed score table is the sum
of a row and a column value. Fill unused original selected cells
with their least positive roots modulo \(D\) until \(|A|=n\).
The fill leaves all previously selected actual roots and their
rectangles intact.

For the version modulo \(p^3 q\), take \(\phi_s\) uniform mod
\(p^2\) and impose \(r^3+p\phi_s\bmod p^3\), keeping just the
raw \(s\bmod q\). Unit Hensel lifting and CRT give one root
uniformly among \(p^2\) lifts of the cell up to \(p^3q\).
There are again \(\asymp n^{-4\epsilon}\) retained per original
cell in expectation, and the two mixed-difference congruences
give \(v\equiv0\bmod p^3q\). The count below is unchanged.

## Proper nonzero true lags

By two applications of Cauchy on the \(0/1\) grid, the number of
ordered rectangles **including** repeated row/column is at least
\(m^4/(p^2q^2)\gg n^{2-20\epsilon}\). Repeated rows or columns
cost \(O(mK)\). The case of actual \(v=0\) also costs
\(L mK\), with \(L=n^{o(1)}\): choose a nonzero actual
horizontal chord in at most \(mK\) ways, then use the cubic
divisor bound for its specified nonzero opposite chord score.
The integer gap divides that score; after a gap is fixed a
quadratic equation determines its possible endpoints. Both error
exponents are at most \(3/2-5\epsilon+o(1)<2-20\epsilon\).
A prescribed occupied cell belongs to at most \(4K^2\) genuine
rectangles (choose the two adjacent cells, and the fourth is
unique). Thus discarding pairs with any coincident actual root
costs \(O(K^2)\) opposite rectangles per first rectangle, which
is power-small beside \(n^{2-20\epsilon}\). All the advertised
fully proper modular pairs remain.

The construction explains why one needs either higher depth
(such as \(p^3q^2\)), actual lift/carry information, or a new
true integer argument for the target. It makes no claim at
that higher depth. No code or numerical regression is used.
