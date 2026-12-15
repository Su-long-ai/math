# Strict multiplicative moments of the actual four-root word ratio

2026-12-15 UTC. **A whole-energy-carrier exact moment with a
strict non-diagonal power saving at every fixed order.
No growing-order bound or additive-energy closure.**

Abort no literal hypotheses: use the frozen
\(y=(\log X)^{3/2}\), a genuine extremal height \(T\)
with \(E(H;y)\le E(T;y)(H/T)^\beta\) for \(H\le T\),
\(\beta>2/3\), and a power-sized alleged target excess.
Extract a true dyadic shell preserving a subpower
fraction of \(E=E(T;y)\) by the real \(L^4\) triangle
and dilation by an actual power of 2.
Then a literal four-root stock of
\(R\ge E\,T^{-o(1)}\) words has fixed smooth
coefficients \(c_i=T^{o(1)}\) and four globally
pairwise-disjoint prime alphabets in its variable
parts:
\[
        x_i=c_i a_i\asymp T,\qquad
        x_1+x_2=x_3+x_4.
\]
All variable parts are coprime to the frozen
coefficients. The word ratio
\(\lambda(a)=a_1 a_2/(a_3 a_4)\) is **injective**:
its reduced numerator and denominator separately
reveal the four true variable roots by their
fixed palettes. The height of each variable root
is \(T^{1-o(1)}\).

For every fixed positive integer \(s\),
\[
 \#\{(a^{(1)},\ldots,a^{(2s)}):
        \textstyle\prod_{i\le s}\lambda(a^{(i)})
                 =\prod_{i>s}\lambda(a^{(i)})\}
  =D_s(R)+O_s(R^s T^{-\delta_s+o(1)}),                         \tag{1}
\]
with a fixed \(\delta_s>0\), where \(D_s(R)\) counts
equal literal word multisets. The power saving is
on the same retained positive stock of genuine
additive equalities, not a separate pair or trace.

## 1. Exact private cutoff

The large true pair gcd payment follows from the
[extremal Fourier bound](polylog-friable-energy-fixed-gap-ratio-moments.md#5-strictly-small-non-diagonal-moments-on-nearly-all).
For a fixed \(\sigma\in(1/3,\beta/2)\), choose
\((3/2)(1-\sigma)<\tau<1\), and \(G=\exp((\log X)^\tau)\).
Then
\[
 \sum_{\substack{d\ge G\\d\ \rm smooth}}d^{-\beta/2}
 \le G^{\sigma-\beta/2}\prod_{p\le y}(1-p^{-\sigma})^{-1}
 =o(1),
\]
in fact exponentially small in \((\log X)^\tau\).
The same bound also pays roots with a true square
divisor \(d^2\), \(d\ge G\), by the \(L^4\) triangle:
a divisible stock has norm at most
\(E^{1/4}d^{-\beta/2}\). Thus delete all six large
pair gcds and four large square parts at negligible
cost relative to the retained dyadic energy.

Remove every prime power of exponent at least two,
and every prime shared between two slots, into the
true coefficients \(c_i\le G^{O(1)}\). The repeated
prime powers are bounded by the cube of the large
square-root part and the shared singleton product
by the three tested gcds. A remaining prime in a
variable root is absent from all coefficients, since
otherwise it was a repeated or shared prime of that
same actual word. Freeze the four coefficients at
subpower cost. A random assignment of each prime
to one of the four slot palettes preserves a given
surviving word with probability \(4^{-\omega(\prod a_i)}
=T^{-o(1)}\); the distinct-prime divisor bound gives
\(\omega(\prod a_i)=O(\log T/\log\log T)\).
Fix one coloring that retains a subpower fraction
of the same actual words.

## 2. The literal tensor network and its row/column estimates

Expand a multiplicative relation of the word ratios
and cancel as many identical opposite-role words
as possible. This costs a bounded combinatorial
factor and \(R\) per canceled pair. Match each
prime-power occurrence in the remaining numerator
products to its occurrence on the denominator
side. Because the four palettes are globally
disjoint, a matched factor connects the **same
physical slot** at two opposite multiplicative-role
vertices. Bundle all these factors between any
two vertices into a single edge label. There is no
self edge; one edge label may have four smooth
components and may carry repeated prime powers.
The product of incident label components at each
slot is exactly its variable root. For fixed
order the dyadic label types cost \(T^{o(1)}\).

This is a genuine tensor network: each edge label
is summed as an independent positive variable
with two endpoints, each vertex enforces its
actual additive word condition and chosen stock.
A single literal vertex word has only \(T^{o(1)}\)
incident factor allocations by the fixed-order
divisor bound, so its indicator tensor has
Frobenius norm \(\ll T^{o(1)}\sqrt R\).
Counting via sequential contraction proves the
ordinary product-of-Frobenius upper. In detail,
process vertices in any order. The current partial
sum is a vector indexed by all edge labels crossing
the processed/unprocessed partition. Applying the
next node is its flattening from the incoming to
outgoing labels, tensored with identity on all
other live labels. Thus its actual operator norm
can be used instead of its Frobenius norm, even
if the original graph has cycles.

For an incoming fixed-factor total mass \(w\log T\)
in one vertex, the number of consistent actual
words is at most
\[
             T^{o(1)} E\,T^{-\beta w/4}.                      \tag{2}
\]
Indeed all four corresponding physical roots are
divisible by the four specified incident divisors;
Hölder in the true linear equality and the height
envelope give (2). Extending a word to any of
its factor allocations costs only \(T^{o(1)}\).

There is also a direct completion cap independent
of \(E\). Write the four assigned divisors \(d_i\)
with log weights \(w_i\), \(\sum w_i=w\), and
\(x_i=c_id_i b_i\). Fix the first two cofactors.
The additive equality modulo \(d_l\) prescribes a
single unit class of the third \(b_k\), because
the palettes are disjoint and all variable primes
avoid the coefficients. The last cofactor is then
determined literally. Choose the two smallest
\(w_i\)'s as the final slots \(k,l\). The true AP cap
and literal smooth count give an upper exponent
\[
 f(w)\le
 \begin{cases}
  1-w/3,&w\le 2,\\
  2/3-w/6,&w\ge 2,
 \end{cases}                                                  \tag{3}
\]
up to \(o(1)\). Before simplifying the exponent is
\((2-w+w_k+w_l+[1-w_k-w_l]_+)/3\);
this keeps saturated cells rather than multiplying
unjustified negative-length factors.

If one edge has weight \(w\in[\epsilon,2]\), process
one endpoint first and its partner second. The
second tensor's row norm count (fixed that single
incoming edge) uses (2); its column norm count
(fixing the complement of mass \(4-w+o(1)\))
uses (3). Schur gives an actual operator norm
\[
       \ll T^{o(1)}\sqrt R\,
                 T^{-\frac{w}{2}(\beta/4-1/6)} ,
\]
because \(R=ET^{-o(1)}\). The coefficient is positive
for \(\beta>2/3\). Then use Frobenius at every other
node. No independence of actual four-root counts
has been assumed.

## 3. Pay the genuinely near-total pair, not an alias

If no such moderate edge exists, every vertex
has exactly one edge of weight \(>2\), because there
are only finitely many slots and all other edge
weights are \(<\epsilon\). It joins mutual dominant
neighbors, and its weight is \(4-O_s(\epsilon)-o(1)\).
Two linked words share four actual slot divisors
\(d_i\), one at each slot. Their remainders
\(u_i,v_i\) are \(T^{O_s(\epsilon)+o(1)}\).
The two literal original additive equalities are
\[
 \sum_{i=1}^4 \epsilon_i c_i d_i u_i=0,\qquad
 \sum_{i=1}^4 \epsilon_i c_i d_i v_i=0,\quad
           \epsilon=(+,+,-,-).
\]
If \(u,v\) are proportional, the two variable
four-root words are proportional; each is globally
primitive by the disjoint palettes, so they are
the identical opposite-role word already canceled.
Otherwise, enumerate the short real \(u,v\) and
leave two actual \(d_i\)'s free, using a nonzero
\(2\times2\) minor to recover the other two
literally. There are at most \(T^{2/3+O_s(\epsilon)+o(1)}\)
such pairs including their fixed-order divisor
allocations for the remaining light edges.
Collapse this pair to one tensor, summing the
actual shared edge. Its Frobenius norm is at most
its positive total mass, and hence gains a power
relative to the pair budget \(R\) if \(\epsilon\)
is sufficiently small. The remaining tensor
contraction uses the earlier Frobenius comparison.
At least one of these two gains applies to every
uncanceled graph. This proves (1).

This proof gives no useful error uniform for
a growing number of slots; the prime allocation
and graph types must not be treated as subpower
in that regime. In particular (1) controls
generic multiplicative characters of the true
additive-word ratio, but cannot be applied to
the special character that is identically one
or to a native source of measure at its
conductor floor. The upper bound on the
unrestricted positive original energy is
still unresolved.
