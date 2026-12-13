# Critical-height copies can fake CRT rectangle energy through depth three per prime

These are obstructions to **modular-only** receivers, not
counterexamples to any claimed upper on **equal integer lags**.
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
The second construction below gives excess modular energy even at
\(p^3q^3\), after excluding true zero carry and both zero-norm cases.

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

## Depth \(p^3 q^3\), with true nonzero carry and no zero norm

Now fix \(0<\epsilon<1/24\) and distinct primes
\(p,q\asymp n^{1/2+\epsilon}\), away from 2 and 3. There is a
different example at the same actual height \(M=n^2\), with
the same single-root cell rule and the same
\(O(n/\min(p,q))\) caps, for which
\[
 \#\{\text{fully proper rectangle pairs of true nonzero lags
    equal mod }p^3q^3\}\gg n^{3-18\epsilon}.
 \tag{1}
\]
Both real first-moment carries are nonzero in every counted
pair. Both signed raw-gap norm tests are nonzero on each shore.
Since \(3-18\epsilon>5/2-6\epsilon\), (1) still exceeds the
proposed exact-lag target scale. In particular this also
obstructs \(p^3q^2\) and \(p^2q^3\) in this fixed-pair setting.

Take small fixed constant multiples
\(R\asymp M/q^3,\ C\asymp M/p^3\), and start with the true
integer grid
\[
  X_{r,s}=x_0+q^3 r+p^3s,\qquad 1\le r\le R,\quad 1\le s\le C.
\]
Here \(R,C\asymp n^{1/2-3\epsilon}\) are smaller than both
primes. The base grid therefore occupies distinct raw CRT cells
and it fits in \([1,M]\) with room to spare when \(x_0\le p^2\).
Within the upper half of the rows choose an interval \(U\) of
length comparable to \(R\), with endpoints summing to \(r_0\).
Its two halves are interchanged by \(r\mapsto r_0-r\);
discard the midpoint if needed. Reserve two disjoint lower row
intervals of length comparable to \(R\). Use an upper and a
lower column interval, both of length comparable to \(C\).

Add \(D=pq\) to exactly the cells in \(U\) times the upper
column interval; write \(x_{r,s}\) for the actual modified roots.
This does not alter any raw cell. Choose \(x_0\in[1,p^2]\) with
\[
 2x_0+q^3r_0+D\equiv0\pmod{p^2}.
\]
The root heights remain \(\le M\) because \(M\gg p^2+D\) and
the base widths were chosen with fixed slack.

Pair the actual upper-right anchors \((r,s)\) and
\((r_0-r,s)\), one in each upper row half, with the same upper
column \(s\). For the first rectangle choose any row in the first
reserved lower interval; for the second choose any in the other.
Choose each lower column independently from the lower column
interval. The upper-right corner is the only changed cell in
each rectangle. All eight roots are distinct: the two
rectangles use disjoint sets of row labels.

Each base lag is divisible by \(p^3q^3\). Indeed for a genuine
additive rectangle of gaps \(h,k\) the pure-cubic lag is
\(3hk(2X+h+k)\), and here one gap is divisible by \(p^3\) and
the other by \(q^3\). The modification of a largest corner
\(X\) adds the strictly positive score
\(J(X)=(X+D)^3-X^3\). For the paired largest old corners
\(X=X_{r,s},Y=X_{r_0-r,s}\), the exact difference is
\[
 \frac{J(X)-J(Y)}D=3(X-Y)(X+Y+D).
\]
The first factor \(X-Y\) is divisible by \(q^3\), the second
\(X+Y+D\) by \(p^2\). Consequently the **actual modified**
lags match modulo \(p^3q^3\), independent of the chosen lower
neighbours. The actual lags are positive (both the oriented
base lag and the added score are positive). The actual first
moment carry is exactly \(D\).

For the horizontal signed chords, the negative gap has
magnitude \(h\), and the positive gap is \(h+D\). The latter
also has larger positive centre sum. Thus
\(h_1 t_1^2+h_2 t_2^2>0\), which rules out the zero-Pell-norm
test; the vertical calculation is identical. Counting
\(\gg R C\) anchor pairs and \(\gg R C\) independent lower
choices on each shore proves (1).

The displayed grid has \(RC\asymp n^{1-6\epsilon}\) roots.
Fill to \(n\) using unused raw unit cells and their least
positive CRT representatives. This is possible with the
required caps: take a cap of order \(2n/\min(p,q)\); until
\(n\) roots have been inserted, a fixed proportion of rows
and of columns are below cap, with \(\gg pq>n\) corresponding
cells. The occupied base grid was already below cap.
The fill cannot change the counted actual roots or their lags.

In fact the showcased upper-right perturbation family has at most
\(L\) rectangles per **exact** lag. If two members have the same
true \(v\), their old perturbed-corner scores obey
\(J(X)\equiv J(Y)\pmod{p^3q^3}\). By the displayed product
identity, \(Y\equiv X\) or \(-X\) separately modulo each of \(p,q\).
There are thus at most four old anchor cells, and a unique old
root in each. For each fixed actual \(X\), \(v-J(X)\) is one fixed
nonzero base lag; the three-factor cube identity gives at most
\(L\) base rectangles by ordinary integer divisors. With both
actual adjacent gaps and the diagonal sum specified the lower
corner is uniquely determined. The exact squared inventory on
this family is therefore at most \(L(RC)^2\), in contrast to
(1). This is a quantitative integer-lift separation.

At arbitrary polynomial height the same regular nonzero-carry
construction extends to every fixed depth \(p^kq^\ell\).
Use \(X_{r,s}=x_0+q^\ell r+p^k s\) with
\(R,C\asymp n/\max(p,q)\), partition the upper/lower indices
as above, and solve the same reflection equation modulo
\(p^{k-1}\) instead of \(p^2\). The two old anchors now give
\(q^\ell\mid X-Y\), \(p^{k-1}\mid X+Y+D\), and their base
lag is divisible by \(p^kq^\ell\). This gives
\(\gg n^{3-6\epsilon}\) proper modular pairs at
polynomial height \(n^{O_{k,\ell}(1)}\), but does not upgrade
the stated depth-six example at height \(M=n^2\).

The example depends on the prescribed pair \(p,q\); it does
not rule out an averaged lemma for many typical prime pairs
chosen after one fixed set \(A\). And it does not establish
any excess of *equal integer* lags. One needs more than a
three-digit-per-axis modular obstruction in the fixed-pair
formulation. No code or numerical regression is used.
