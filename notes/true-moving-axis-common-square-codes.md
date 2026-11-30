# Common numerical squareclasses at many genuinely different marked primes

**Proved consequences within the established rich-colour inverse, not an
upper bound.** There are three quantifiers: many positions in one group with
the *same coefficients* on rooted marks, a shared *space of rational numbers*
on an entire growing graph, and many individual bounded-height actual ratios.
None gives a common superlogarithmic functional basis evaluated independently
on polynomially many colours.

Use the deterministic rich banks and notation of the [short-class pivot
lemma](truncated-squareclass-span-and-superlog-rank.md). At one exact
\(p,d\ne0\), at least \(n^\rho\) genuine colours have disjoint true
large-prime supports \((q,s)\); each has at least \(n^\rho\) different
actual horizontal values. We sample the distinct \(h\)'s, not an
unweighted guess for an originally repeated mark. Uniformity here is
within these returned banks, not uniformity of true primes in the full
dyadic interval. We have \(n\ge M^\sigma\).

## 1. Growing, but designated, receiver groups

In the transposed experiment choose
\[
 m=\lfloor\log M\,\log\log M\rfloor,\qquad
 k=\left\lfloor c\frac{\log\log M}{\log\log\log M}\right\rfloor
\]
at large \(M\), for a sufficiently small fixed \(c>0\). The earlier
fixed-arity fibre lemma is uniform here: for a word with at least two
terms, each of two chosen regular rational-image factors gives a distinct
simple integer anchor. For a product value to have a prescribed class,
the signed squarefree part of each of those linear factors lies on the
prime support of the tested class, the cleared denominators, derivatives,
and resultants with the other factors (or the direct evaluations there).
The nonzero product of these exceptional integers has height
\(M^{O(k^2)}\), counting the class only if realized (height
\(\le M^{Ck}\)). Each signed part itself has height \(\le M^{C_0}\)
for a setup constant independent of \(k\). The truncated Rankin bound in
the [anchored invariant lemma](anchored-invariant-mark-river.md) thus
gives \(M^{o(1)}\) choices, uniformly at this slowly growing \(k\).
The two factors' prescribed nonzero difference leaves only \(M^{o(1)}\)
solutions by the binary norm count. For a singleton use the separate
odd pole. These estimates do not hide a growing-degree integral point
constant.

For a group of at most \(k\) positions expose its regular, different
actual \(J\)-values, then expose anchors in order, bounding failure
together with these good exposures, not conditioning on success of
subsequent tests. A class word at each new anchor has height
\(\le M^{Ck}\); the old span has rank at most \(k(m+1)\). In the
pivot ball the weight is at most \(D=C_1 k\log M/\log\log M\) for
a fixed \(C_1\) by the factorial bound. Its logarithmic size is at
most \(O(k(\log M/\log\log M)\log\log\log M)=O(c\log M)\),
since \(r/D=O((\log\log M)^2)\) when \(r\ge2D\); for \(r<2D\)
use \(2^r\). Choose \(c\) so this is less than
\((\sigma\rho/4)\log M\). The at most \(2^k\) nonempty-word tests
per stage and \(m\) stages add only \(M^{o(1)}\). Failure per group
is therefore \(O(n^{-\rho/2})\), including old-background-only
relations by leaving one used receiver free and testing all \(2^k\)
words. Regularity failures of individual points or pairs have the
previous \(O(n^{-\rho})\) bounds.

One may test \(n^\lambda\) *predetermined groups* each of size \(k\)
in a polynomial-sized independently sampled array and union bound for
sufficiently small fixed \(\lambda\). Alternatively test **every**
size-\(k\) group in a sample of \(\lfloor n^{\lambda/k}\rfloor\)
positions, which is not a fixed positive power of \(n\). Reserve a
distinct true colour for the anchors. To ensure all receiver colours
are good for foreign denominators and anchor differences without
damaging a predetermined group, independently sample their colours
uniformly from the other available true colours, then take one
position per draw. Repetition or bad-colour probability is
\(O((N^2+m^2N)n^{-\rho})\) for \(N\) positions used; take their
exponent sufficiently small. Within each selected group of size \(k\)
all raw \(mk\) marks are jointly independent, and that group has one
common native coefficient subspace of dimension at least \(m-4k\)
by the same zero deletion and local sign count. Different groups
may use different subspaces. This does not retain the previous fixed
positive power improvement \(m=(\log M)^{1+\zeta}\) at growing arity.

## 2. A single numerical edge subspace on superlogarithmically many true colours

Fix an integer \(t\ge7\). Choose \(t\) actual hub positions and
\(m=\lfloor(\log M)^{1+\zeta}\rfloor\) actual leaf positions, each by
independently sampling a uniform real colour and a uniform distinct
position in that colour's bank. For a sufficiently small *fixed*
\(\zeta>0\), all \(tm\) edge values \(L_{ij}=J(h_i)-J(h_j)\)
of the complete hub-leaf graph have jointly independent squareclasses
with positive probability. First expose the hubs. When these are regular
with distinct images, as each leaf is exposed a first dependence
requires one of its \(2^t-1\) nonempty new edge words to belong to
the preceding rank-\(\le tm\) span. Its height is \(\le M^{C_t}\);
by the pivot bound there are \(M^{C_t\zeta+o(1)}\) possible short old
words. The bounded-arity true anchor lemma in the *one new leaf*
costs \(M^{o(1)}\) per class on a law with point mass at most
\(n^{-\rho}\). Union over the \(m\) leaves works when
\(C_t\zeta<\sigma\rho/2\). Separately count events of equal colour,
zero, or equal or irregular images by the usual bounded-degree and
point-mass estimates; do not assume independence after imposing the
class tests.

For any graph vertex \(v\), expose all *other* positions. Its still
unseen true colour has probability \(O(n^{-\rho})\) to use a prime
dividing any one supplied nonzero polynomial-height integer, because
colour prime supports are disjoint and each such integer has \(O(1)\)
prime divisors in the bands. On good other exposures mask all foreign
\(J\)-denominators, all nonincident edge numerators, and nonzero
numerators of differences of images of distinct neighbours of \(v\).
Bound failure jointly with regularity, union bounding over all masks
and vertices (only a power of \(m\)). Its own denominator is a unit
on the actual axes. Whichever true \(h_v\) is subsequently chosen
there, at either axis of \(v\) **at most one incident** edge is
zero, since the neighbour residues are distinct. No nonincident
edge has a zero or pole there. This holds simultaneously with the
previous class independence and choice of distinct actual primes.

Remove at most \(2(m+t)\) bad edges in total. Every remaining edge
is a unit at **every** one of the \(2(m+t)\) true axes. In the binary
space on those edges impose one sign equation per prime on the value
of the **whole edge word**. Its kernel has dimension at least
\[
                         tm-4(m+t).
\]
Its evaluated edge products represent a single rational squareclass
subspace of that dimension, all locally unit squares at every one of
the \(2(m+t)\) marked primes. Distinct words give distinct global
classes by full edge-rank. Optionally additionally require, at each
vertex, that the product of just its selected incident edges also be
a unit square at its two native primes. The extra cost is at most
\(2(m+t)\), leaving \(tm-6(m+t)>0\) at large \(m\). A basis
word need not have bounded length; its literal rational height may
be \(M^{O(m)}\). These are common **numerical** words on one genuine
rectangular graph, not the claim that evaluating one rooted function
separately at every moving receiver produces unit squares there.

## 3. Bounded-height generators on a common logarithmic list of real axes

Use the actual combined tag \(B(h)=N(h)W(h)\) on the [retained
absolute-square banks](combined-mark-quadratic-class-bound.md).
This is a nonzero polynomial-height integer and a unit square at
both home primes. Take \(u=\lfloor c_1\log n\rfloor\) different
*true colours* uniformly without replacement, \(c_1>0\) small.
For a particular nonzero \(B(h)\) from any source bank, only \(O(1)\)
eligible foreign colours have a prime dividing it. Thus the expected
average fraction of unusable positions over equally weighted source
banks is \(O(u/n^\rho)\); excluding the \(u\) selected banks
themselves costs \(O(u/n^\rho)\) of the bank count. Some choice leaves
a fixed positive proportion of the other genuine colours each with at
least half its original positions unit at all \(2u\) foreign marks.

Within each such bank retain a largest bucket of the \(2u\) Legendre
signs, of size \(\gg n^\rho/4^u\ge n^{\rho/2}\) if
\(c_1\log4<\rho/2\) with slack. Choose a true reference \(h_0\)
from that bucket, separately in each bank. Every literal ratio
\(B(h)/B(h_0)\) there has bounded-polynomial height and is a unit
square at all \(2u\) common foreign primes, **as well as at both
home marks**. A fixed ratio class still allows only \(M^{o(1)}\)
horizontal values by the combined fixed-class bound. The pivot lemma
therefore gives superlogarithmic rank among these low-height actual
ratios in *each* retained colour (the height exponent can double).
This time the individual generating numbers already satisfy all the
square tests at bounded height. Only a logarithmic number of common
foreign colours was used.

## 4. An absolute bound for constraints in one truly marked score bin

At an actual fixed \(p,d,q,s\), prescribe a common rank-\(r\) system
of parity constraints on the \(m\) regular distinct-residue rooted
\(J\)-shifts, testing at \(q\) and omitting all punctures. The
[complete orthogonality estimate](truncated-squareclass-span-and-superlog-rank.md)
gives \(\le q2^{-r}+m\sqrt q+m\) acceptable residues of \(J(h)\).
For one such residue the true bottom signed scores \(f(v),-f(y)\)
have fixed sum \(d\) and product \(J(h)\bmod q\). They give at most
two orders and three inverse residues per slot. Choose \(y\) in its
actual light \(q\)-row (\(M^{o(1)}n/Q\) ways); the prescribed
\(q\)-residue of \(v\), and \(v\equiv y\bmod s\), leave at most
one actual \(v\) on the retained \(qs\)-injective set. The top two
roots have fixed nonzero true difference and hence divisor multiplicity.
Thus the constraints hit at most
\[
                  M^{o(1)} n(2^{-r}+m/\sqrt q+m/q)
\]
actual labelled blocks at that fixed level and colour. Interchanging
the axes gives the symmetric bound. This is weighted but absolute: at
the near-\(\sqrt n\) axes its \(n^{3/4+o(1)}\) remainder is larger
than a forced \(n^{\delta-o(1)}\) rich-colour bank at small excess.
Nor are constraints selected after one sees a particular block fixed
tests. If actual anchors and true level constraints are discarded,
character bias on two arbitrary small residue sets is already a
Paley biclique problem; [Hanson--Petridis](https://arxiv.org/abs/1905.09134)
give a square-root-scale clique bound for the prime case. This is
not a reduction of the original cubic problem to the Paley conjecture.
