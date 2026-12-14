# A polynomial-density dyadic address graph from a true integer small-fold host

**Proved in this note.** A set of integers of doubling \(K\) has a
\(K^{-O_k(1)}\) subcollection whose actual values form a fixed-order
Freiman graph over a rectangular box of \(O(\log(3K))\) **literal
digit-block** coordinates, box volume at most \(K^{O(1)}\) times the
original size. The score coordinate is not claimed to be affine on
that box or a homomorphic image of a small convex lattice body. In
particular this does not prove integer polynomial Freiman--Ruzsa,
cheap missing powers on the address lattice, a fixed-power saving
for the scalar cubic moment, or the requested fifth upper.

This uses the subgroup-filtration entropy chain rule, as in
[Green--Manners--Tao](https://arxiv.org/abs/2306.13403), plus a
two-bit cyclic carry obstruction and the finite-frequency colouring
in [Raghavan, Proposition C.3](https://arxiv.org/html/2512.11217v2).
It is distinct from the small Bohr envelope in
[the separated-rank argument](../checkpoints/original-short-bohr-rank-and-single-log-eighth-saving.md).

## 1. Statement

Translate a finite nonempty \(B\subset\mathbb Z\) into \([0,2^J)\).
Let \(|B+B|\le K|B|\). For every fixed positive integer \(k\)
there are \(r\ll\log(3K)\) disjoint contiguous binary digit blocks,
a box \(T=\prod_{i=1}^r[0,2^{\ell_i})\cap\mathbb Z^r\), and
\(B_k\subset B\) such that
\[
 |B_k|\ge (3K)^{-O_k(1)}|B|,\qquad
 |T|\le (3K)^{O(1)}|B|.
\]
The readout \(b(s)\) is the list of the actual digits in these
blocks, each interpreted as an unsigned integer. It is injective
on \(B_k\), and is a true Freiman \(k\)-isomorphism onto its
image: for two \(k\)-term words, repetitions allowed, their
address sums agree as integer vectors if and only if their
true integer score sums agree.

If a probability law \(\mu\) is supported on integers in the
same range, the initial modal graph exists with
\(D=H(S-S')-H(S)\), for independent \(S,S'\) of law \(\mu\).
It has \(\mu\)-mass at least \(\exp(-O(D+1))\),
\(r=O(D+1)\), and box volume at most \(\exp(H(S)+O(D+1))\).
The subsequent finite-order pruning uses the relevant support and
maximum-atom bounds, not merely the entropy of this law.

## 2. The binary entropy increment

Let \(S_j=S\bmod 2^j,\ W_j=(S-S')\bmod 2^j\), with least
nonnegative representatives, and \(D_j=H(W_j)-H(S_j)\).
Write \(h_j=H(S_j)-H(S_{j-1})\). The difference
\(D_\ell-D_{\ell-1}\) equals
\[
 \mathbb E_{a,b}\,d_{\mathbb F_2}(P_a,P_b)
  + I(\text{difference digit}\,;\,a,b\mid W_{\ell-1})\ge0,             \tag{1}
\]
where \(a,b\) are the two prefixes \(S_{\ell-1},S'_{\ell-1}\),
\(P_a\) is the next bit law conditional on prefix \(a\), and
\(d\) is entropic Ruzsa distance. Conditional on the two prefixes,
the digit of their difference is the difference of two independent
conditional bits, shifted by a known carry. This proves (1).
The last modular distance \(D_J\) is at most \(D\), by the
same conditioning on full prefixes and using nonnegativity on
the remaining, integer-valued quotient. Thus the sum of all
\(\Delta D_\ell=D_\ell-D_{\ell-1}\) is at most \(D\).

Here is a uniform one-bit consequence:
\[
                   \min(h_\ell,\log 2-h_\ell)\ll\Delta D_\ell.        \tag{2}
\]
For a Bernoulli law of absolute bias \(u\in[0,1]\), let \(h(u)\)
be its entropy. Then
\(d(u,v)=h(uv)-(h(u)+h(v))/2\), and \(t\mapsto h(e^t)\) is
concave for \(t<0\): its second derivative is
\(-e^t\operatorname{arctanh}(e^t)-e^{2t}/(1-e^{2t})\).
It follows that \(d(u,v)\ge(d(u,u)+d(v,v))/2\).
The one-variable function \(h(u^2)-h(u)\) dominates a fixed
positive multiple of \(\min(h(u),\log2-h(u))\); this follows on
a compact interior interval by strict positivity, and at 0 and
1 by the Taylor expansion and the binary entropy asymptotic
\(h_{\rm bin}(p)\sim p\log(1/p)\), respectively. Declaring
\(u\le1/2\) the uniform side and \(u>1/2\) the deterministic
side, the minority side for the randomly sampled prefix has
probability \(O(\Delta D_\ell)\): on the compact cross rectangle
\([0,1/2]\times[1/2,1]\), \(d(u,v)\) has a positive minimum.
On the majority side the distance in entropy to its own endpoint
is bounded by the preceding one-variable estimate, with a larger
absolute constant. This proves (2).

Choose a sufficiently small absolute \(\tau>0\). A level is bad
if \(\Delta D_j>\tau\); there are \(O(D)\) such levels. Each other
level is FREE or DET according as its entropy \(h_j\) is closer
to \(\log 2\) or to \(0\), respectively. There cannot be two
successive good levels with types FREE, DET. To see this, fix
the two original prefixes before the lower of these two bits.
The two lower bits are, on average, \(O(\sqrt\tau)\)-close to
independent uniform bits, by (2) and Pinsker. The upper bits
are \(O(\tau)\)-close on average to deterministic functions
\(A_0,A_1\) and \(B_0,B_1\) of their respective lower bits and
old prefixes, by their small conditional entropy. Work first in
this idealized conditional law. Among lower pairs with equal
difference modulo 2, the comparison \(00,11\) changes the next
difference digit by
\((A_1-A_0)-(B_1-B_0)\). The comparison \(10,01\) changes it
by \((A_1-A_0)+(B_1-B_0)+1\) modulo 2, since the two signed
lower differences differ by one entire unit of the upper digit.
Exactly one of these two changes is nonzero. Conditional on the
two old prefixes and the new lower difference, the next
difference bit therefore has entropy at least \((\log2)/2\).
Restoring the true law costs \(o_{\tau\to0}(1)\) by continuity
of the conditional entropy of a **bit**, uniformly in the size
of the conditioning alphabet. For example couple the two joint
laws; conditioning on the equality indicator costs at most its
binary entropy, and the exceptional bit contributes at most
\(\log2\). Dropping the two original prefixes can only increase
conditional entropy. Subtracting \(h_{j+1}\ll\tau\) thus forces
\(\Delta D_{j+1}>\tau\), a contradiction.

## 3. Select actual modes and price the exact fixed-fold kernels

Use all FREE and bad levels as read coordinates, grouping their
consecutive runs into blocks. Between bad levels the good levels
are a run of DET followed by a run of FREE, so the number of
blocks is \(O(D+1)\). Writing \(F\) for the number of read bits,
(2) and the cost of bad levels give
\[
 F\log 2\le H(S)+O(D+1),\qquad
 H(S\mid b(S))\le\sum_{j\ {\rm DET}}h_j=O(D+1).
\]
The second inequality holds because
\(H(b(S))\ge\sum_{j\ {\rm read}} H(\text{bit }j\mid S_{j-1})\)
by the chain rule and conditioning. For each attained \(b\),
choose its heaviest actual score. Since
\(-\log\max_s\Pr(S=s\mid b)\le H(S\mid b=b)\), Jensen shows
that the modal graph carries mass \(\exp(-O(D+1))\). For uniform
\(S\) on \(B\), \(H(S)=\log|B|\) and \(D\le 2\log K\) by
Ruzsa's difference-set inequality; this yields the polynomial
density and volume statements before the final pruning.

Let \(\Gamma=\{(b(s),s):s\text{ is a selected mode}\}\).
For fixed nonnegative \(t,u\), an actual reading
\(w=\sum_{j\le t}s_j-\sum_{i\le u}s_i\) leaves only
\(O((t+u+1)^2)\) choices for each **signed address sum**.
In fact for a given digit block of width \(B_i=2^{\ell_i}\)
starting at place \(2^{m_i}\), the signed sum of the low
remainders divided by \(2^{m_i}\) has carry among
\(O(t+u+1)\) integers; that determines the address sum modulo
\(B_i\) from \(w\). Lifting from this modulus to
\([-u B_i,t B_i]\) has \(O(t+u+1)\) possibilities. There is
no requirement that carries of different blocks be independent.
Consequently
\[
 |t\Gamma-u\Gamma|
 \le (C(t+u+1)^2)^r |tB-uB|
 \le (3K)^{O_{t+u}(1)}|B|. 
\]
For the vertical set \(V_k=\{v:(0,v)\in k\Gamma-k\Gamma\}\),
its translates by the points of \(\Gamma\) are disjoint (the
lower readout is injective). The last estimate on
\((k+1)\Gamma-k\Gamma\) gives \(|V_k|\le (3K)^{O_k(1)}\).
Choose \(O(\log(2|V_k|))\) independent uniform real frequencies:
a union bound makes every nonzero integer \(v\in V_k\) have
some phase at distance \(>1/8\) from an integer. Colour each
score by the positions of all its phases in circle intervals
of length at most \(1/(16k)\), retaining a largest colour.
The number of colours is \((3K)^{O_k(1)}\). A signed
\(k+k\) word entirely in that colour has every phase within
\(1/8\) of an integer; hence its true vertical difference
vanishes when the lower address sums agree.

For the converse, make one more colouring of the integer
set. For each block \([m_i,m_i+\ell_i)\), split both its unsigned
lower-prefix value \(s\bmod 2^{m_i}\) and its block value
\(b_i(s)\) into \(O(k)\) consecutive subintervals, each of relative
width less than \(1/(4k)\) (use singleton pieces for tiny moduli).
Retain one colour, costing \((Ck)^{O(r)}\). In a balanced
\(k+k\) score equality within one colour the signed sum of lower
prefixes is a multiple of \(2^{m_i}\) of absolute value smaller
than \(2^{m_i}\), hence zero. Reducing the equality to the next
block then makes the signed block sum a multiple of
\(2^{\ell_i}\); its absolute value is smaller than that, too.
Thus each actual address sum is equal. The earlier vertical
colouring has already proved the other direction.

## 4. Boundaries for the cubic question

The host \(B\) may be an actual heavy layer of a true score
convolution. Polynomial mass retention then permits fixing the
other indices to recover many genuine roots, as in the existing
inverse argument; the graph's low readouts remain true bit blocks
of the translated cubic scores. But the address-to-score map need
not be affine in its box. In particular the convex hull of the
graph in the address-plus-score space can have very large fake
vertical volume. Covering the base box by translates of its
dense address set costs only a polynomial factor: use Ruzsa
covering and \(|T+T|\le 2^r|T|\). This does **not** align the
integer score offsets of overlapping patches or produce a cheap
missing \(p^3\) through those fake vertical directions. That
alignment, or an occupation argument using only actual modular
kernels, is the next test. The unrestricted cubic target remains
open.


A concrete example cautions against affine extension in the **given**
coordinates. Fix bounded-order \(k\), choose a badly approximable real
\(\alpha\), and let \(U\) be the \(a\in[1,N]\) for which
\(\{\alpha a\}\) lies in a fixed interval of length \(1/(10k)\).
This has positive asymptotic density by irrational equidistribution.
Set \(s(a)=a+Q\lfloor\alpha a\rfloor\), with a power of two
\(Q>4kN\). The lower digit readout \(s\bmod Q=a\) is a two-way
Freiman \(k\)-isomorphism: comparing \(k\)-term words with equal
\(a\)-sum makes the floor-sum difference an integer of absolute
value less than 1; comparing equal \(s\)-sums makes the \(a\)-sum
difference a multiple of \(Q\) of absolute value less than \(Q\).
Yet no affine line in \((a,\lfloor\alpha a\rfloor)\) contains
more than \(O_\alpha(\sqrt N)\) points. A line through two such
points has slope \(b/c\) in least terms, spacing at least \(c\)
between abscissae, and contained \(a\)'s lie in an interval of
length \(O(1/|\alpha-b/c|)=O_\alpha(c^2)\), by bad approximation
and the bounded floor error. Take the smaller of \(O(c+1)\)
and \(O(N/c+1)\). This example already has a rank-two actual
convex strip via its two integer coordinates. It shows why an
extra actual winding coordinate can be necessary; it is not an
obstruction to a rank-efficient convex model or to the conjectured
cubic bound.


## 5. Balanced genuine factors of any fixed arity

There is also a separable **score** model. Fix \(R,k\ge1\). Apply
the chart above at order at least \(\max(2,kR)\) and split its
free bits into \(R\) groups of as nearly equal total bit lengths
as possible. At most \(R-1\) existing blocks need to be split;
reapply the lower-prefix and block colours for the finer reading.
Address-sum equality in the finer reading implies it in the old
one by the ordinary linear recombination of each split block.
The converse follows from the finer no-wrap colour. Thus the
new address remains a two-way exact model. Write its box as
\(T_1\times\cdots\times T_R\), and let \(U\) denote its model
subset of density \(\alpha\ge(3K)^{-O_{k,R}(1)}\).
Here \(|T_i|\asymp |T|^{1/R}\), with absolute factors, and
\(|T|/|B|\) is bounded above and below by factors
\((3K)^{O_{k,R}(1)}\), since the total box size
is between the modal-domain size and its preceding upper bound.
Let \(\phi:U\to B\) be the actual score map.

Choose an anchor \(a\in U\) such that at least
\(\alpha^{2^R}\prod_i |T_i|\) targets \(u\) have every hybrid
between \(a\) and \(u\) in \(U\). This is iterated Jensen on the
product of the indicator of \(U\) at the \(2^R\) corners, with
the two values in each coordinate chosen independently; average
the resulting count over \(a\). The exact two-sum identities
on all hybrid rectangles give
\[
 \phi(u)=\phi(a)+\sum_{i=1}^R v_i(u_i),\qquad
 v_i(t)=\phi(a\text{ with coordinate }i\text{ replaced by }t)-\phi(a).
\]
Let \(V_i\) consist of the values from the attained \(i\)-coordinates
of the good targets. Each has size at least
\(\alpha^{2^R}|T_i|\) and at most \(|T_i|\) by injectivity.
The retained subset of the original \(B\) has density
\((3K)^{-O_{k,R}(1)}\) and lies in the true integer product-sum
\(c+\sum_i V_i\).

In fact addition is injective on \(\prod_i kV_i\). Indeed any
equality of two such sums is an equality between \(kR\) actual
anchored-child scores after cancelling the common subtractions.
Its exact reverse Freiman implication fixes the address sums in
each separate coordinate group, and the forward implication on
the \(k\) children from that group fixes its true contribution.
Thus \(\prod_i |kV_i|\le |kR B|\), and for every \(i\),
\[
 |V_i|=|B|^{1/R}(3K)^{O_{k,R}(1)}
 \quad\text{up to inverse factors},\qquad
 |kV_i|\le |B|^{1/R}(3K)^{O_{k,R}(1)} .
\]
For a near-sixth convolution with uniform-order cutoffs one can
use a slow diagonal in \(k\) for each fixed \(R\). This still
only gives separable **scores** with arbitrary one-group
functions. It gives neither a dense product of actual raw
roots nor cubes in a small true convex progression.


## 6. Causal variant at polynomial height

For \(\log K=o(J)\) there is also a causal version at cost
\(\exp(o(J))\), though not asserted at a polynomial factor in \(K\).
At each DET position predict the bit by its most likely value
conditional on its actual lower prefix. By (2) the total
expected number of prediction errors is \(O(D)\). If \(E\) is
the vector of all these error flags, padding by zeros at the
read positions,
\[
 H(E)\le J\,h_{\rm bin}\big(\mathbb E|E|/J\big)
          \ll D\log(2J/D)=o(J)
\]
when \(D=o(J)\) (with the zero case immediate). Retain one most
probable **whole error vector**, of mass at least
\(\exp(-H(E))\), instead of choosing separate modes by full
address. Then equality of all earlier read bits implies equality
of the entire earlier score prefix: proceed by induction using
the fixed error flag at every DET bit. This construction keeps
the exact finite-order splitting after the same kernel and
no-wrap colours. For the balanced product, use consecutive
groups of read bits from low to high. A single-group perturbation
of an anchor then changes its actual score by a multiple of
\(2^{m_i}\), where \(m_i\) is the lowest bit of that group. Later
factors do not change earlier prefixes. This gives an actual
ordered hierarchy of dyadic divisibility, not a bound on how far
the early factors can wind in their higher digits. In a
polynomial-height near-sixth sequence with true heavy-layer
entropy near \(2\log n\), the extra cost is \(n^{o(1)}\).
