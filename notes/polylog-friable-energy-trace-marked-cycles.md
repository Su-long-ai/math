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

Take a bipartite cut retaining a fixed fraction of the
original edges. Choose a left true degree dyad carrying
a logarithmic fraction of the edges, then a right degree
dyad in that subgraph. If these scales are \(D_L,D_R\),
the left vertex count is at most the first retained edge
count divided by \(D_L\), and the right count is at most
the second edge count divided by \(D_R\). Peel both
sides below \(D_L/(C\log T)\) and \(D_R/C\),
respectively. Each deletion costs its threshold times
the initial number of vertices on the same side, so
for large fixed \(C\) this keeps an edge count
\(E'\gg E/(\log T)^2\). The maximum degrees on the
two shores obey
\[
          \Delta_L\ll(\log T)E'/n_L,\qquad
          \Delta_R\ll(\log T)E'/n_R
\]
for their actual sizes \(n_L,n_R\).
Let \(\pi=E'/\sqrt{n_Ln_R}\). The top singular value
of the bipartite adjacency matrix is at least \(\pi\),
by testing against the two constant unit vectors.
No near-equality of \(n_L,n_R\) is needed and no
polynomial loss in the count of original edges is
being hidden by the regularization.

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

For vertex conflicts use Janzer's corresponding bipartite
Lemma 2.4 with the same incident menu \(M\).
Spectral Hölder gives
\(W_{\ell-1}\le (n_L+n_R)^{1/\ell}W_\ell^{1-1/\ell}\),
and \(W_\ell\ge \pi^{2\ell}\). The bad fraction is at most
\[
  O_\ell\!\left(
 \frac{\sqrt{M\max(\Delta_L,\Delta_R)}(n_L+n_R)^{1/(2\ell)}}
      {W_\ell^{1/(2\ell)}}\right)
 \ll_\ell (\log T)^{O(1)}
           \left(M N^{1+1/\ell}/E\right)^{1/2},
\]
using \(E'\gg E/(\log T)^2\).
By (1) and (2) this is a fixed power smaller than one.
In particular there are at least
\(X^{-o(1)}(E/N)^{2\ell}\) genuine closed cycles in
the surviving subgraph, with the original \(E,N\)
and no loss from replacing \(N\) by a smaller unknown
regularized vertex count.

The same menu may use the lcm of **both** labels and
absolute vertices on the fixed half-path. For a disputed
edge repeat the true divisor/AP argument (2) with this
larger but still polynomial-height ledger. For a
disputed vertex the true smooth multiples of one of
that ledger's divisors \(\ge T^\xi\) give the identical
bound. Forbid also absolute-root separations smaller
than \(T^{1-\xi}\), since a genuine interval of that
length has the same smooth count. This imposes one
joint half-path ledger rather than just separate
label-label and vertex-vertex conditions. On the
edge incident to a root the unit assertion follows
from true primitivity independently of the ledger.
At least half the vertices on a marked path are of
size \(\gg T^\nu\) because each adjacent true gap is
at least its own label. Every such high vertex and
every label introduces its own fixed log-mass increment
in a forward joint half-path run. For non-squarefree
roots this is true growth of the lcm, not necessarily
addition of an entirely new prime.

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

## Quantitative upper on the low-union cycles

For a fixed \(\Lambda\), restrict to cycles whose
**whole literal** label lcm is at most \(T^\Lambda\).
It is an actual smooth integer, with at most
\(T^{\Lambda/3+o(1)}\) possibilities, and each ordered
label tuple is specified by divisor-many options
from it. Given the tuple select the starting root
and then each of the first \(23\) next roots by its
own true progression. The last edge is a closure
test, not an additional independently chosen root.
This gives at most
\[
                     T^{8-(23/3)\nu+\Lambda/3+o(1)}
\]
cycles. Comparing with the original-graph lower
above, under the stated trace excess this sector is
negligible for every fixed margin inside
\[
                     \Lambda<5.9712-1.048\nu .
\]
This estimate uses no squarefree assumption. If the
labels are squarefree and \(\nu\) is in a fixed part
of the lower band where this threshold exceeds \(8\nu\),
then the whole surviving cycle has a fixed polynomial
prime product of primes occurring in **at most two**
edge labels: if \(m(p)\) counts occurrences, then
\(\sum_p m(p)\log p\le(24\nu+o(1))\log T\). The
inequality \(3\log\operatorname{lcm}d_i-\sum_i\log d_i
\le2\sum_{m(p)\le2}\log p\) proves the assertion.
This does not assert globally private primes.

Independently, if the lcm of **all** vertices and
labels is at most \(T^\Lambda\), all entries are
divisor-many choices once this true smooth lcm is
fixed. This entire sector has count at most
\(T^{\Lambda/3+o(1)}\), so surviving joint ledgers
must exceed, with a fixed margin,
\(29.9712-24.048\nu\) in exponent up to small slack.
These conditions are lower bounds on overlap-free
mass generated by a putative excess. They are not
upper bounds on arbitrary cycles with large prime
support.

## Actual short-quotient graph upper, without cycle regularization

Take the genuine graph substock whose quotients
have the form \(k=rj\) for one fixed actual
\(r\ge1\) and \(0<|j|\le T^\delta\), with no
smoothness assumption on \(r\). In particular
\(r=1\) is the ordinary short-quotient sector.
All root moves stay in the same residue modulo \(r\)
and have actual length \(O(r D T^\delta)\).
Split by the real residue, then cover these edges
using boundedly many shifted partitions into
disjoint real blocks on the progression-index
scale \(H\asymp D T^\delta\). No translated index
is presumed smooth. In an actual block \(I\) let
\(n_I\) be its true root count. For fixed endpoints,
a four-step path is determined by its four literal
labels and chosen nonzero \(j_i\)'s, by the affine
sum \(\sum_i j_i d_i=(x-z)/r\).
Hölder on the real integer Fourier integral bounds
the fixed-\(j_i\) solutions by the true ordinary
fourth moment of the \(D\)-stock,
\(X^{o(1)}K_\gamma D^\beta\) with \(\beta=.7498\).
The strict envelope controls the proper part of
the bare moment by taking label 1; restore common
smooth gcd and the \(O(N^2)\) degeneracies. The
same holds for the signed roots in a block.

If \(e_I\) is the edge count in the block, the
elementary even path inequality gives four-walk
count at least \((2e_I)^4/n_I^3\), since the
even fourth power is convex in the signed
adjacency spectrum. Comparing with \(n_I^2\)
choices of endpoints and the four-step bound
gives \(e_I\ll X^{o(1)} n_I^{5/4}
K_\gamma^{1/4}D^{\beta/4}T^\delta\).
On blocks of actual size \(R_0=T^z\), sum this
using \(\sum_I n_I\le N\).

There is a different upper on the *same* block
dyad. With fixed \(j\), the true equation
\(b-a=rj d\) can be bounded by applying Fourier
Hölder with one root sum in \(L^2\) and the other
root sum and the label sum in \(L^4\).
It costs \(n_I^{1/2} E^+(A_I)^{1/4}
E^+(\mathcal S(D;y))^{1/4}\).
Because these are disjoint real stocks within each
partition, their actual fourth powers satisfy
\(\sum_I E^+(A_I)\le E^+(\mathcal S(T;y))\)
with signed stocks if needed.
Hölder over blocks gives
\[
   \sum_I n_I^{1/2} E^+(A_I)^{1/4}
       \le \left(\sum_I E^+(A_I)\right)^{1/4}
            \left(\sum_I n_I^{2/3}\right)^{3/4}
       \le \left(\sum_I E^+(A_I)\right)^{1/4}N^{3/4}R_0^{-1/4}
\]
up to dyadic constants. Dilation by actual \(rj\)
does not change the \(L^4\) norm (no fake smoothness
of the dilated roots is used).
Including the \(T^\delta\) quotient choices and the
actual label weight yields exponent at most
\[
 \min(1/3+z/4,\ 1/4+\beta/4-z/4)
       +(\gamma+\beta/4)\nu+\delta
 \ \le\ 7/24+\beta/8+(\gamma+\beta/4)\nu+\delta .
\]
The factor in front can be bounded by \(X^{o(1)}K_\gamma\).
For \(\gamma=.334,\ \beta'= .7496\), the resulting
short sector is paid throughout
\(\nu<.69845\ldots-1.918\ldots\delta\), with a fixed
margin. The real interval or unit AP capacity can
also cap the size of each genuine block; the
[layered Mellin result](polylog-friable-energy-layered-mellin-short-ap.md)
improves that local bound only under its actual
square-root-index and height hypotheses.

There is no known subpower menu of common \(r\)'s
covering the long-quotient excess. Summing over all
rough divisors \(r\) without a real menu would
lose the saving. The remaining large-union,
long-quotient regime is still open.

## On the low rows: a uniform genuinely rough ordinary carrier

For a relative failure of the higher pair trace, first
discard true native rows of degree \(>T^{\kappa_1}\)
with \(\kappa_1=.001\). Their weighted linear count is
at most \(X^{o(1)}K_\gamma T^{\beta-\kappa_1}\)
by the proper weighted square and bounded shared-root
degeneracies, which is below exponent \(\beta'=.7496\).
There is a sharper short-quotient count for this sole
low-row stock, even when \(\nu\) is near the upper
medium end. In a genuine block \(I\), with \(n_I\)
true roots and \(|j|\le T^\delta\) for a fixed common
\(r\) as above, the number of possible literal scores is
\(\le X^{o(1)}D^{1/3}T^\delta\).
By the native row cap the edge count obeys
\[
 \min(n_I^2,\;X^{o(1)}T^{\kappa_1}D^{1/3}T^\delta)
          \le X^{o(1)}n_I
                       (T^{\kappa_1}D^{1/3}T^\delta)^{1/2}.
\]
This also works for the \(r=1\) substock in any fixed
true score window of length \(O(DT^\delta)\), with
no requirement that the window be near zero.
Indeed for each actual \(d\) the quotient in that
window has \(O(1+T^\delta)\) possibilities. Cover by
pairs of blocks shifted by the prescribed window
position; apply \(\min(n_I n_J,B)\le\sqrt{n_I n_J B}\)
and Cauchy over the matched block pairs.
The partition has bounded overlap in each coordinate.
Thus the weighted exponent for such a window or for
the genuinely short quotient sector is
\[
                      1/3+(\gamma+1/6)\nu
                                +(\delta+\kappa_1)/2 .        \tag{3}
\]
At \(\delta=.06\), (3) is below \(\beta'\) on
the **whole** \(.62\le\nu\le.76\) band.

There is a stronger actual score-menu argument that
should be used for the ordinary-part size. For a fixed
dyad \(D\), permit at most \(K\) actual signed quotient
values per true label. Let \(B\) be the unweighted
book count of the selected tagged stock, with a single
chosen tag per book. There are at most
\(X^{o(1)} D^{1/3}K\) actual \((d,h)\) scores.
Its own true squared score ledger is
\[
     \sum_{d,h} r_d(h)^2
         \ll X^{o(1)}K_\gamma T^\beta D^{-\gamma}+O(B).
\]
The first term counts proper comparisons of genuine
primitive books at one actual nonzero score, retaining
their same strict label \(d\). Allocation multiplicities
are divisor-many. The second is only the stock's own
diagonal and shared-absolute-root pairs, since each
book has \(O(1)\) such partners at a fixed signed score.
Cauchy over the actual scores and absorption of the
linear \(B\) give the weighted upper
\[
 D^\gamma B\ll X^{o(1)}
 \left(K_\gamma^{1/2}T^{\beta/2}D^{(\gamma+1/3)/2}K^{1/2}
                 +D^{\gamma+1/3}K\right).                    \tag{4}
\]
In particular the full real interval \(K\asymp T/D\)
is already paid with a fixed margin when
\(\nu\ge .754\) at the stated \(\beta,\beta'\).
An additive large sieve over small divisors of the
actual quotients gives the same real support length
\(T/D\) in this upper sliver, not an extra power.

Write
\[
 \lambda_*=2\beta'-\beta-(\gamma+1/3)\nu,\qquad
 g_\nu=[\,1-\nu-\lambda_*\,]_+.
\]
Equation (4) pays any true menu
\(K\le T^{\lambda_*-\epsilon}\) for fixed
\(\epsilon>0\), in particular the ordinary short
quotient window \(|k|\le T^{\lambda_*-\epsilon}\).

The two previous bad-factor conditions can be
combined into just **one actual bad part**:
\[
 B(k)=\prod_{p\le(\log X)^2}p^{v_p(k)}
       \prod_{\substack{p>(\log X)^2\\v_p(k)\ge2}}
                                          p^{v_p(k)} .
\]
For the admissible bad-part numbers \(b\) up to a
polynomial bound the sum of \(b^{-1/2}\) is \(X^{o(1)}\).
The whole small-prime Euler part has logarithm
\(O((\log X)/\log\log X)\) at \(1/2\).
For larger primes the Euler logarithm is at most
\(O(\sum_{p\le X^{O(1)}}1/p)=O(\log\log X)\), because
only powers with exponent at least 2 are allowed.
Thus the actual quotient menu with
\(B(k)\ge T^{2g_\nu+2\epsilon}\) has size at most
\[
      \sum_b O((T/D)/b)
                     \ll X^{o(1)}T^{1-\nu-g_\nu-\epsilon}
                     \le X^{o(1)}T^{\lambda_*-\epsilon}.
\]
This is a single reciprocal tail estimate; adding
the log sizes of two separately bounded bad parts
would lose half the ordinary mass. Apply (4) to it.

For every retained excess word \(h=d k\), the
quotient now has the genuine physical form
\[
 k=\pm q j,\qquad
 q=\prod_{\substack{p>(\log X)^2\\v_p(k)=1}}p,\qquad
 j=B(k),\qquad(q,j)=1.
\]
After the paid upper sliver and with
\(\epsilon=.001\), the actual \(q\) satisfies
\[
 q\ge T^{\lambda_*-2g_\nu-3\epsilon}>T^{.24},
       \qquad 1\le j\le T^{2g_\nu+.002}<T^{.091}.
\]
On the part with \(g_\nu>0\) the first exponent
before the fixed slack is exactly \( .2482-.002\nu\);
the remaining tiny range with \(g_\nu=0\) also
has the stated strict margin. All primes of \(q\)
are units on both full genuine roots and it is
coprime to the genuine smooth label \(d\).
This both strengthens the earlier low-row carrier
and succeeds without an independent imposed
ordinary modulus.

For this **same** \(d,q,j\) one has \(dq^2>T^{1.10-o(1)}\)
and \(|h|\le2T\). Hence the actual \(h\) is
uniquely read by its residue at \(dq^2\);
already \(k\bmod q^2\) has no wrap on its real height
range. At a prime \(p\mid q\), the literal depth-one
coefficient is nonzero: in the unit group modulo
\(p^2\), \(x/y=1+p(h/p)y^{-1}\) with \(p\nmid(h/p)\).
This produces genuine jointly native and ordinary
readings, but their nonzero signed average still
depends on the same smooth endpoints. Trimming
powerful quotients is not a license to drop deeper
aliases of an unmasked complete kernel. No
cancellation is obtained merely by noting the
ordinary parts' sizes.
In the cycle conflict test one may now also put
the **whole literal absolute gaps** into the
fixed half-path ledger, and demand that the
disputed gap itself have small gcd with that
ledger. For any fixed large divisor \(g\) of the
ledger, a gap divisible by it puts the disputed
vertex in one real progression modulo \(g\).
The ordinary progression cap, which allows a
nonsmooth step, gives the same \(M\) bound.
Thus a surviving run adds genuinely fresh mass
from each whole gap, not only from its smooth
label, at least \(.21-o(1)\) in exponent after the
uniform \(|k|>T^{.06}\) trim. This still does not
imply independence of the **ordinary portions**
of two gaps: the admitted shared-gcd threshold
can be larger than an entire ordinary portion.
No bound on the remaining same-stock modular
correlations has been supplied.

The restricted-label trace also tolerates removal
of smooth labels whose *entire powerful part*
occupies at least .26 of their logarithmic size;
see the sharper family count in that note.
Thus on the complementary trace sector both the
native smooth label and the ordinary rough
quotient have genuine valuation-one marks on
disjoint prime alphabets. After both .26 native
cuts, the native valuation-one product above
\((\log X)^{6/5}\) has size at least \(D^{.48}\).
For a full smooth score label \(D=|h|_B\) these
marks are invertible at the remaining cofactors
of their respective local readings. No assumed
common ordinary prime or common shallow residue
has been introduced.
