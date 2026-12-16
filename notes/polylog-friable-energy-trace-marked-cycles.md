# Nonzero pair-trace excess supplies true low-overlap marked cycles

2026-12-16 UTC. **A genuine conditional supplier on the
remaining weighted pair trace, not an upper on it.**

Use the same frozen cutoff \(y\le(\log X)^{3/2}\) and a
macroscopic physical height \(T\). Work on the graph of
actual nonzero signed \(y\)-smooth roots of absolute
value at most \(T\). A true edge comprises a primitive
pair \(x,x'\) of different vertices and one selected
literal smooth label \(d\mid(x-x')\), \(d\asymp T^\nu\).
Use any genuine substock of such edges, for example the
top-squarefree full labels left by the
[restricted trace](polylog-friable-energy-restricted-label-trace.md).
Do not insert a residue proxy, any zero gap, or a
nonprimitive dilation. A fixed pair can have only
\(X^{o(1)}\) possible selected labels, so counts of
labelled edges and a chosen underlying simple graph
agree at exponent scale. Fix one valid label per
retained edge. Let \(E\) be its edge count.

Let \(\ell\ge2\) be fixed and choose \(\xi<\nu\). If
\[
                   E\ge T^{(2-\xi+1/\ell)/3+\epsilon}         \tag{1}
\]
with fixed positive margin, a genuine simple cycle of
length \(2\ell\) exists, with distinct absolute roots.
Moreover, for every edge \(e_i\) of the cycle its label
\(d_i\) has gcd \(<T^\xi\) with the **lcm of all**
the next \(\ell\) labels around the cycle, and also
with the lcm of all the previous \(\ell\) labels.
One can simultaneously demand
\((|x_i|,|x_j|)<T^\xi\) for all distinct vertices.
Here all conditions have literal integer meaning.
At the squarefree labels, the quotient of a label
by its shared gcd with a whole half-path is an
actual new smooth factor prime-disjoint from that
half-path's labels, of size \(\gg T^{\nu-\xi}\).

## A genuine local conflict bound

For any **fixed** sequence of \(\ell\) edge labels,
let \(L_0\) be their actual lcm, at most \(T^{O_\ell(1)}\).
To enumerate a conflicting incident edge at a true
root \(x\), enumerate a true divisor \(g\mid L_0\)
with \(g\ge T^\xi\); its new label \(d\) is a
smooth multiple of \(g\) at height \(T^\nu\).
The other endpoint is forced into one actual
progression modulo \(d\). The smooth count of
possible labels, and the true progression cap for
each such label, give a uniform incident menu
\[
 M\ll X^{o(1)}
       (T^\nu/g)^{1/3}(T/T^\nu)^{1/3}
      \ll X^{o(1)}T^{(1-\xi)/3},                             \tag{2}
\]
including the subpower sum over the real divisors
of \(L_0\). The vertex conflict for a fixed root
uses its similar genuine large-divisor menu, and
a repeated absolute value has at most two choices.
Importantly, (2) controls collision with the
**union** of the half-path, not just with one label.
It does not replace actual supports by independent
random labels.

## Path counting with the fixed whole half-path

Apply the Jiang–Seiver regularization lemma in
[Janzer, arXiv:2006.01062, Lemma 3.3](https://arxiv.org/abs/2006.01062)
with exponent \(1/\ell\) to the simple graph.
With \(N\le T^{1/3+o(1)}\) original vertices this
gives a comparable-degree graph on \(n\) vertices,
average degree \(d\gg (E/N^{1+1/\ell})n^{1/\ell}\)
and \(\Delta\ll_\ell d\). All local conflict upper
bounds persist under restriction.

For clarity, the whole-half variant follows from
the proof of Janzer's Lemma 2.5 rather than from
a rainbow theorem by naming compound colors.
Write \(W_j=\operatorname{hom}(C_{2j},G)\) in
the regularized graph. Split a closed walk on
\(2\ell\) edges into a disputed edge, the following
fixed \(\ell\)-edge path, and the remaining
\((\ell-1)\)-edge path. Use dyadic endpoint path-count
classes \(a,b\) with respective path inventories
\(A_a,B_b\), so the sums of \(2^a A_a\) and
\(2^b B_b\) are bounded up to constants by
\(W_{\ell-1}\) and \(W_\ell\).
Counting the bad closed walks in each cell first
by the shorter path gives at most
\(\Delta\,2^b A_a\). Counting instead by the whole
longer path gives at most \(M\,2^a B_b\):
its \(\ell\) actual labels are now fixed, and (2)
counts the disputed next root. A split at
a fixed displacement \(b-a\) balances the two
geometric sums, giving
\(O_\ell((\Delta M W_{\ell-1}W_\ell)^{1/2})\).
Rotation and reversal cover the stipulated directions.

For the vertex conflicts use Lemma 2.2 there, with
the same incident menu \(M\); that also excludes
repeated absolute vertices. Spectral Hölder gives
\(W_{\ell-1}\le n^{1/\ell}W_\ell^{1-1/\ell}\),
and Sidorenko's cycle lower bound \(W_\ell\ge d^{2\ell}\)
(or just the spectral radius at least \(d\))
gives the bad fraction
\[
                   O_\ell\big((M n^{1/\ell}/d)^{1/2}\big).
\]
By (1) and (2) this is a fixed power smaller than one.
So a positive fraction of true closed walks on the
regularized graph give the stated genuine cycles,
not only one possible arithmetic color pattern.

## Application and the missing upper

If the medium \(D\)-part of the \(\gamma=.334\)
primitive weighted pair trace has mass at least
\(T^{.7496-o(1)}\), there are
\(T^{.7496-.334\nu-o(1)}\) distinct actual edges
in its selected dyad. For \(.62\le\nu\le.76\)
we may set \(\ell=12,\ \xi=\nu-.15\).
The power margin in (1) is greater than .004.
Every forward run of thirteen actual labels then
has lcm \(\gg T^{\nu+12(.15)-o(1)}\); the genuine
increment at each later step is at least \(T^{.15}\),
since it is compared to the lcm of a whole earlier
half-path. In the top-squarefree case these
increments use actual disjoint prime supports in
that run. In addition the literal gaps
\(h_i=x_i-x_{i+1}=d_i k_i\) satisfy
\(\sum_i h_i=0\), with \(|k_i|\ll T^{1-\nu}\).

The lcm statement is not a single congruence on
a common coordinate: each divisibility belongs to
its own physical edge. No deduction of global
cancellation or of coprimality across the whole
cycle is justified. The precise next problem is to
use these exact two-half cycles to bound the true
marked graph, or to show an independent obstruction
on genuine fully smooth roots. Merely showing low
overlap of two arbitrary labels or applying CRT to
one vertex does not furnish that upper.
