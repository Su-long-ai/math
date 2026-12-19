# Actual overlap incidence and the affine cost of recursive rectangles

19 December 2026 UTC. **A stronger disjointness statement
on the actual recursive family, and a count of its genuine
linear degrees of freedom. Neither is an upper bound for
the remaining S01 energy.**

Use the frozen actual \(q,H\), squarefree old stock and
relative mass of the
[recursive rectangle construction](polylog-friable-energy-recursive-profile-rectangles.md).
In particular \(H\le V,\ L=\log V,\ \lambda=.748\), and
\(\mathcal E^+\ge\exp(c_0 L)\), while the retained strict
mass is at least \(\epsilon\mathcal E^+\) for
\(\epsilon\ge\exp(-L^\theta)\).
Take
\[
             \theta<.72,\qquad \rho=.86,\qquad \sigma=.72.
\]
The root-height and top-prefix trims there remain in
force. We keep the same two actual crossed profiles.
The earlier top-divisor menu can be avoided by a direct
inequality on actual representatives.

## 1. Count overlap against an actual previously used root

Fix one genuine cell with \(r\) representations, one slot
of those representations, and any actual previously
chosen root \(a\le V\). Let \(B_a\) be the representations
in that cell whose indicated root \(v\) has
\(\log\gcd(a,v)\ge L^\rho\). These are real profiles of the
fixed actual stock, not independent prime-label models.

For \(B_a\ne\varnothing\), let \(f_p\) be the true fraction
of its representatives divisible by \(p\), for \(p\mid a\).
Squarefreeness gives
\[
    \sum_{p\mid a} f_p\log p\ge L^\rho,\qquad
    \sum_{p\mid a}\log p\le L .
\]
Sample two actual ordered representatives of \(B_a\),
with replacement. No independence across primes is
assumed. The mean log of the shared prime product
supported on \(a\) is exactly \(\sum_{p\mid a}f_p^2\log p\).
It is at least \(L^{2\rho-1}\) by weighted Cauchy, and
the product's log is at most \(L\) for each actual pair.
Therefore at least
\(\tfrac12 L^{2\rho-2}|B_a|^2\) actual ordered
pairs of representations have gcd in that slot at least
\[
                          G_0=\exp(\tfrac12 L^{2\rho-1}).
\]
In particular, if the number of forbidden ordered
representation pairs in the cell (including the paired
diagonals) is at most \(\eta r^2\) under the full-gcd
cutoff \(G_0\), then
\[
                    |B_a|/r\le\sqrt{2\eta}\,L^{1-\rho}.       \tag{1}
\]
This holds simultaneously for **every** actual \(a\),
so it is legitimate to apply it to a root chosen at an
earlier adaptive step. It uses the full gcd, not just
its top portion.

## 2. A longer stable extension with full private factors

For \(\rho=.86\), \(2\rho-1=.72\).
Use the
[same-marked six-gcd upper](polylog-friable-energy-marked-six-pair-gcds.md)
with the actual cutoff \(G_0\) above and fixed
height perturbation \(\delta_0=.01\).
The literal Euler exponent is still .689; the high
reciprocal-height exponent is \(.689+1.5(.01)=.704\).
The low branch and all geometric ratios also obey
the stated balanced weight bounds. As in the recursive
rectangle note, the actual Cauchy square root yields
\[
       \mathcal E^+\exp(-.0025 L^{.72}+o(L^{.72}))
\]
for the nonzero forbidden mass, plus the separately
counted paired diagonals. Both types of diagonal
still cost \(O(r)\) per cell: identical rep, and in
a sum cell the possible swapped rep.
Fix \(\eta=\exp(-.001L^{.72})\), and discard
\(r<\exp(.001 L^{.72})\) additively by the actual
\(\sum_{t,c}r\le N(H)^2\).
The original macro assumption and fixed missing menu
absorb this count. The threshold
\(\eta^{-1}\) on the discarded bad cells leaves
a strict exponential margin relative to the assumed
\(\epsilon\).

The conclusions of the previous stable peeling therefore
continue to hold at these thresholds: a positive fraction
of the real family survives, and every terminal word is
rooted in more than \(\gamma^4 r^2/4\) good rectangles
in each of its two actual profiles, with
\(\gamma=\epsilon/128\). All these rectangles are in the
same terminal family, and their eight roots have full
pair gcd \(<G_0\). In fact
\(|\log\gamma|=o(L^{.72})\), so neither
\(2\eta r^4\) nor \(O(r^3)\) costs its density margin.
The earliest-edge charging proof is unchanged.
No additive main term is moved between the two profiles.

At each subsequent step use (1) to exclude a free
representation having \(\log\gcd(a,v)\ge L^{.86}\)
for **any** previously used real root \(a\), on either
of the two slots. This forbids a polynomial-in-\(L\)
multiple of \(\exp(-.0005L^{.72})r\) representations.
It is negligible in the rooted rectangle count even if
the next opposite address and new physical marks are
chosen from those actual surviving choices.
Previously used moving address values or differences
can be excluded at \(O(r)\) choices per prescribed value
as before; the deliberately fixed address and central
word are not excluded. One can alternate for
\(M\le L^{.137}\) attachments, with the same \(H,q\),
giving \(1+3M\) distinct words and \(4+4M\) distinct
actual roots, and every pair of roots has **full**
gcd \(<\exp(L^{.86})\).
Distinctness also follows directly from the actual
root-height / top-prefix lower bounds. Thus the full
squarefree private part of each physical root \(n\)
is at least \(n\exp(-(4M+3)L^{.86})\), and all these
parts are mutually coprime. In particular the private
top prefixes lose only \(O(L^{.997})=o(L^{.998})\) in
log. This is stronger than forbidding just top gcd
by a menu on each prior root. It does not force a
mixed closed cycle.

## 3. A wide, fixed-profile fan from the same bad-pair bound

This separate count does not alternate profiles.
In a terminal cell with \(m\ge\delta r^2\), the actual
left/right representation graph contains a complete
\(T\)-by-\(2\) graph of true words, for any integer
\(T\le L^{.277}\), whose \(T+2\) representations are
mutually good. Thin terminal cells carry at most
\(\delta\mathcal E^+\), so they cannot contain the
whole retained relative mass.

Indeed delete all representations of forbidden degree
larger than \(\sqrt\eta r\), in both copies of the cell.
At most \(O(\sqrt\eta r^2)\) actual edges are lost.
In the remaining graph, the sum over ordered right
pairs of their numbers of common left neighbors is
the sum of squared left degrees, at least
\(\delta^2 r^3/4\). Forbidden right pairs cost at most
\(\eta r^3\), including identical pairs. There is therefore
a genuine good right pair with \(\gg\delta^2 r\) common
left reps. Greedily pick \(T\) left reps from it, avoiding
forbidden pairs among those already picked. The
maximum remaining forbidden degree is \(\sqrt\eta r\),
so \(T\sqrt\eta r\) is negligible. One can likewise
avoid previously used \(h\)'s or complementary
addresses of the new words at \(O(T)\) exclusions
per new choice, since each unwanted value fixes
the first root of the new representative.

This gives \(2T\) true marked words and \(2T+4\)
different roots, all of whose full pair gcds are
\(<G_0\). For same-side reps this is the actual
forbidden-pair test, and for opposite sides it
uses the original edges (the within-rep pairs
also occur there). The squarefree private parts now
lose only \(O(T L^{.72})=O(L^{.997})\) in their log,
at the **same** true address and \(q,H\).
This does not close a mixed cycle or bound the
weight of such fans.

## 4. The true affine and counting budgets for the tree

Fix the order of the wings, their signs, and the
central child chosen at each step. The first word
has four roots and its one true equation has rank
one, leaving three free integer coordinates. In each
wing the parent specifies one actual sum or
difference address. There are four new roots, in
two new representations at this same address.
Each representation supplies one equation with a
fresh coefficient \(+1\) or \(-1\) on its second
root. The three new words therefore add just
**two**, not three, independent equations.
The full tree has rank \(1+2M\) in \(4+4M\) root
coordinates and \(3+2M\) free integer coordinates.
One may use the first root of each new rep as its
free coordinate; each root then gives a primitive
linear form in the free coordinates.

The actual original \(q\) constraint is a primitive
congruence in the first word. Each new rep's first
root is in its genuine parent class modulo \(q\);
these are two new triangular congruences per step.
For fixed disjoint true private marks \(d_i\) dividing
their actual root slots, each additional congruence
is one primitive root form modulo \(d_i\).
Because the \(d_i\) are mutually coprime and units
at \(q\), CRT gives the exact lattice index
\[
                               q^{1+2M}\prod_i d_i
\]
for these congruences on the free coordinates.
It does not give independent uniformly sampled
smooth points in that lattice. On even just one
new pair with the parent and both marks fixed, the
free first root sits in one class modulo \(q d_i d_j\).
If that exceeds its physical height, there is at
most one candidate, not a fractional power saving;
the actual marker menu still has to be summed.

For a comparison at one real polynomial height,
suppose at a fixed \(q\) the retained mass is
\(H^{\beta-o(1)}\) and is within a subpower of that
profile's actual energy, with \(\beta>2/3\).
Then cells with \(r<H^{\beta-2/3-o(1)}\) (with
enough slack in that cutoff) can be discarded before
the recursive peel by
\(\sum r\le N(H)^2=H^{2/3+o(1)}\).
If the other bad-cell budgets and rooted core
continue to hold at this slice, this gives a
lower branching estimate \(H^{2\beta-4/3-o(1)}\)
per attached wing. It is a conditional fixed-height
comparison, not a consequence of an integrated
lower at every height. The known
[uniform smooth nonzero gap / positive sum cap](polylog-friable-energy-smooth-gap-pairs.md)
gives at best the direct upper
\(H^{2/3-2\epsilon_{\rm gap}+o(1)}\) per wing
by treating its two true representations separately.
A contradiction on this ledger would need
\(\epsilon_{\rm gap}>1-\beta\), about \(1/4\) near
the desired exponent, not the available small saving.
The lattice rank and genuinely large full private
parts do not supply the missing joint count.

For a further menu-only diagnostic, take an ideal narrow
top bank \(p=L^{1.5+o(1)}\) of cardinality
\(L^{1.5+o(1)}/\log L\), a fixed polynomial-scale
height \(H\), and \(M=L^m\), \(0<m<1/2\).
Even granting the ownership and every quotient for free,
a union of disjoint near-full root factors uses
\((8/3+o(1))M\log H/\log L\) primes; the generic
unordered subset menu has logarithm
\((4/3-8m/3+o(1))M\log H\) by the binomial bound.
For \(m=.137\) that menu exponent is about \(.968M\)
in \(H\), versus the ideal lower branching
\(.1667M\) near \(\beta=3/4\).
Only \(m>7/16\) would even put that cardinality-only
menu on the required side of this comparison.
This is not a lower bound on the number of realizable
supports; it pinpoints why blindly paying the union
menu is not an improvement.
