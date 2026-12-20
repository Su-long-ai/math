# Fixed-shift collisions of two raw smooth products

20 December 2026 UTC. **An absolute middle-clock bound for the
nonpermutation part of a fixed-order product receiver. This is not a
bound for the original strict four-root count or a proof of S01.**

Freeze \(L=\log V\), \(y\le C L^{3/2}\), and a fixed eligible prime
bank in \([2,y]\). Let \(B\) be its actual Bernoulli subpalette with
\(t=L^{-b}\). Fix \(a_0>0\), \(V^{a_0}\le H\le V\), and a fixed
integer \(m\ge3\). All roots are genuine positive squarefree integers
at most \(H\).

Count ordered pairs of lower-root tuples \(X=(x_i)_{i\le m}\) and
\(Y=(z_i)_{i\le m}\) at the **same actual** positive integer shift \(h\):
\[
 P=\prod_i x_i=\prod_i z_i,\qquad
 Q=\prod_i(x_i+h)=\prod_i(z_i+h).
\]
All the lower and shifted roots must be supported on \(B\).
Require that \(X\) and \(Y\) are not permutations of one another, and
that the actual shared radical
\(\operatorname{rad}(\gcd(P,Q))\le H^\gamma\). Denote this count by
\(T^{\mathrm{off}}_{m,\gamma}(H;B)\). The case \(\gamma=0\) has
coprime raw products. The definition requires two raw product
equalities, not just equality of the reduced product ratios.

**Claim.** Uniformly for \(b\in[.0669,.0671]\) on the same frozen
macro range,
\[
 \mathbb E_t T^{\mathrm{off}}_{m,\gamma}(H;B)
 \ll H^{\,m(1-4b)/3+(2b/3)\gamma+o(1)} .
\]
Here \(m,a_0,C,\gamma\) are fixed. This allows repeated roots inside
each tuple and repeated prime factors inside either raw product.

## Recovering the physical shift from either raw product

Given raw \(P\), choose the two ordered factorizations of \(P\) into
\(m\) actual lower roots. Their number is at most
\(\tau_m(P)^2=H^{o(1)}\). For these two tuples the polynomial
\[
 \prod_i(U+x_i)-\prod_i(U+z_i)
\]
is nonzero precisely because they are not permutations. Its degree is
at most \(m-1\), since the leading coefficients agree, and it already
has a root at \(U=0\). Hence it has at most \(m-2\) nonzero roots,
in particular at most \(m-2\) eligible positive integer shifts \(h\).
For a fixed raw \(Q\) instead, take the two ordered factorizations
into the shifted roots and run the same argument at \(U=-h\).
Actual positivity and the endpoints through \(H\) only remove choices.
In particular, for \(m=3\) either raw product fixes a divisor-many
list of the whole configurations, with at most one shift per ordered
pair of factorizations.

Write \(r_P=\log\operatorname{rad}(P)/\log H\) and similarly \(r_Q\).
Dyadize the two radicals jointly. Given a radical the exponents of the
raw product are each at most \(m\), because the roots are squarefree;
the factor \(m^{\omega(\operatorname{rad} P)}\) is \(H^{o(1)}\).
Rankin at \(1/3\) on the **frozen** cutoff bounds the two individual
menus by \(H^{r_P/3+o(1)}\) and \(H^{r_Q/3+o(1)}\): the Euler
logarithm is \(o(L)\), uniformly for radicals through \(H^m\).
The two independent recoveries bound the same joint box by the
smaller menu, \(H^{\min(r_P,r_Q)/3+o(1)}\). Dyadic endpoints, the
radical \(1\), and the \(O_m((\log H)^2)\) boxes cost only a
subpower.

## One literal palette expectation

For each actual deterministic collision, the union of the prime
supports of all its genuine roots is exactly
\(\operatorname{rad}(PQ)\). The literal selection probability is
\(t^{\omega(\operatorname{rad}(PQ))}\), with no second average or
independence between different books. For a squarefree \(y\)-smooth
integer \(D\), \(\omega(D)\ge\log D/\log y\). Applying this inequality
directly to the union radical and using the shared-radical cap gives
the upper probability
\[
 H^{-(2b/3)(r_P+r_Q-\gamma)+o(1)} .
\]
In particular one does not separately estimate an inverse probability
on the common primes. The box exponent after selection is at most
\[
 \frac{\min(r_P,r_Q)}{3}
   -\frac{2b}{3}(r_P+r_Q-\gamma)
 \ \le\ m(1-4b)/3+(2b/3)\gamma ,
\]
because \(0\le r_P,r_Q\le m\) and \(1-4b>0\).

For \(m=3\), the coprime case has exponent at most \(.7324\) on the
indicated clock interval (exactly \(.732\) at \(b=.067\)).
Even \(\gamma=.30\) gives at most \(.74578\). In particular, in the
original finite norm with \(\lambda=.748\) and actual
\(X_B=D_*+\int_1^V Q_B(H)H^{-\lambda}\,dH/H\ge1\), its own macro
contribution satisfies
\[
 \mathbb E_t\!\left[
 \frac{1}{X_B}\int_{V^{a_0}}^V
     T^{\mathrm{off}}_{3,.30}(H;B)\,H^{-\lambda}\frac{dH}{H}
 \right]\ll V^{-c(a_0)}
\]
for large \(V\). This uses the deterministic floor and the actual
positive finite weight, not a ratio of separate expectations.
It pays this nonpermutation count only; its diagonal is not
subtracted from another receiver.

As a finite arithmetic example at \(h=436\), the lower triples
\((187,1843,5609)\) and \((209,1207,7663)\) have \(P=1933091369\)
and the shifted triples have \(Q=8582793765\). The products are
coprime, all twelve roots are distinct and squarefree, and all prime
factors are at most \(97\). These cutoffs are compatible with
\(L=21.3,\ H=8099\). This is only nonemptiness.

The fixed-gap ratio moment bound counts reduced-ratio fibres at a
specified physical gap. The recovery here instead uses both raw
products and a nonpermutation polynomial to account for the gap
when summing over all actual gaps. Neither result forces an original
four-root collision into this receiver, and the current divisor and
exponent-assignment costs are not uniform at growing order.

## Allowing genuinely different raw products

For fixed \(m\) there is also a bound for equal **reduced** product
ratios. Keep the same true roots and common \(h\), and write the
two raw pairs as
\[
 (P,Q)=g(A,B_0),\quad (P',Q')=g'(A,B_0),\qquad (A,B_0)=1 .
\]
The name \(B_0\) here is an integer, not the random palette \(B\).
Anchor the first tuple and set \(d=g'/\gcd(g,g')\). Assume
\(\operatorname{rad}(g)\le H^\gamma\). Among the primes of \(d\),
let the product of those in exactly one of \(P,Q\) be at most \(H^u\),
and the product of those in neither be at most \(H^v\). Primes of \(d\)
already in both are unrestricted. Exclude permutations as before.
Either ordering of the anchor may be used at a factor of at most two.

The expectation of this count is at most
\[
 H^{\,m(1-4b)/3+(2b/3)\gamma+u/6+(1-2b)v/3+o(1)} .
\]
In fact, on one joint dyadic box, fix \(P\) and recover \(g\mid P\)
and \(\gcd(g,g')\mid g\) with divisor-many choices. The part of \(d\)
supported on \(P\) has at most \(H^{o(1)}\) choices, because all
exponents are at most \(m\). Its remaining radical is counted by
Rankin; let \(u_Q\) denote the log-height of the part of
\(\operatorname{rad}(d)\) supported only on \(Q\), in units of
\(\log H\). Thus the menu costs \(H^{(r_P+u_Q+v)/3+o(1)}\),
using actual dyadic values in the exponent. Now \(g'\) and
\(P'=g'P/g\) are fixed. Factor the two actual lower products and use
\[
 P'\prod_i(T+x_i)-P\prod_i(T+z_i).
\]
It vanishes at \(T=0\) and at the true \(T=h\). It is nonzero:
if \(P\ne P'\) its leading coefficient is nonzero; otherwise
identical polynomials would imply a permutation. There are at most
\(m-1\) possible positive shifts. For the upper-product menu, fix
\(Q\), recover \(Q'\), factor the two actual upper products, and use
the cross-multiplied polynomial at the true reverse shift \(T=-h\).
This menu costs \(H^{(r_Q+u_P+v)/3+o(1)}\), where \(u_P+u_Q=u\)
on the box. The smaller exponent is at most the average.

The radical of the full union is exactly the anchor union plus the
primes of \(d\) absent from both anchor products. Its log-height is
\(r_P+r_Q-\log(\operatorname{rad} g)/\log H+v\), with the actual
value of \(v\) in its dyadic box. Pay its Bernoulli weight once and
use \(r_P+r_Q\le2m\) and \(1/6-2b/3>0\). This gives the stated
bound. In particular \(g'\mid g\) has \(u=v=0\) even if the raw
products actually differ. At \(m=3\), the caps
\((\gamma,u,v)=(.12,.025,.018)\) give an exponent below \(.7472\);
the former \(.74578\) bound also holds for \(g'\mid g\) and
\(\gamma=.30\). Both use the same finite macro integral and
the same \(X_B\), and do not say arbitrary cancellations are small.

For a finite example with different raw products, take \(h=5\) and
lower triples \((46,273,402)\), \((69,134,182)\). The two raw
pairs are \((5048316,5770446)\) and \((1682772,1923482)\);
the cancellations are \(6\) and \(2\). The twelve roots are distinct
and squarefree, each lower/upper book is primitive, and every
prime factor is at most \(139\). This fits \(L=27,\ H=407\)
and the first triple is an anchor with \(\gamma=.30,\ u=v=0\).
It shows nonemptiness, not typicality.

## What bounded matching components can and cannot supply

The following is a **conditional exclusion in the growing moment**,
not its general upper bound. It uses the raw coprime assertion
proved above, not the claim that small cancellation holds generally.

At the same fixed middle-clock time, take a good actual palette on
which the ordinary strict energy is at most \(H^{.823}\), and on which
\[
 \sum_h C_s(h)\le H^{s(1-4b)/3+.002},\qquad 3\le s\le6 .
\]
Here \(C_s(h)\) is the full nonpermutation raw-product count at
physical \(h\) with coprime raw products, before choosing any
coloring. The ordinary cap follows from the frozen
[initial-clock annealed bound](polylog-friable-energy-annealed-initial-clock.md)
with exponent \(1-8b/3\le.8216\), as used in
[the actual sparse row estimate](polylog-friable-energy-smooth-gap-pairs.md).
The fixed-order caps follow from the first assertion of this note.
Markov, macro upper height dyads and slack give these simultaneous
caps outside probability \(\exp(-\Omega_{a_0}(L))\). Also require
\(\log\zeta_B(.0098)\le L^{1.419}\), where \(\zeta_B\) is the
Euler product on the same actual palette. Its mean Euler log is
\(O(L^{1.4184})\); exponential Markov with bounded individual prime
weights gives a still smaller exceptional probability.

Assume, separately, a **true lower bound** \(H^{.7478}\) for
original positively counted macro strict cross-coprime words
in a source dyad \(r_B(h)\asymp H^{.22}\), with all roots at least
\(H^{.999}\). The books are in the literal direction of \(h\):
\((x,x+h),(x+k_0,x+h+k_0)\), with \(k_0>0\) and
\[
 \gcd\bigl(x(x+k_0),(x+h)(x+h+k_0)\bigr)=1.
\]
Thus one can color the *lower roots of both books* red and
the *upper roots of both books* blue. The axis is not transposed.
The number of source gap addresses is at most \(H^{.383+o(1)}\)
by the ordinary cap. A fair global coloring of the actual palette
admits each such word with probability \(H^{-o(1)}\), since it
prescribes only \(O(L/\log L)\) prime colors and does not prescribe
conflicting colors. Hence some single actual coloring retains
\(H^{.7478-o(1)}\) of the source.

Let \(R_h\) be the size of the full macro red-lower/blue-upper
row in this coloring. Rows with \(R_h<H^{.1818}\) carry at
most \(H^{.7466+o(1)}\) of the retained source. The others have
\(R_h\ll H^{.22}\); a real dyadic thickness
\(R_h\asymp H^\rho\), \(\rho\in[.1817,.2201]\), thus retains
at least \(H^{.7475}\) for large \(H\). Throw out its addresses
with \(C_s(h)>H^{s\rho-.005}\) for any \(3\le s\le6\).
The thrown out source is at most
\[
 H^{\,\max_{3\le s\le6}[s(1-4b)/3-(s-2)\rho]+.007+o(1)}
 \le H^{.7450+o(1)} .
\]
This bound uses the real row partners as a positive upper bound
on the discarded words. The fixed-order envelopes were chosen
before the actual color and apply to it automatically.

On any remaining row, let \(j=\lfloor L^{.42}\rfloor\). Count
ordered \(j\)-ratio lists on either side of a product collision,
allowing repeats. In the fixed color, reduced ratio equality
gives both raw product equalities. Match the occurrences of each
prime on its own product shore between the two lists, and form the
bipartite graph on books for any such matching. Every connected
component preserves both raw products. A component with at most
six books on each side is balanced: equality of lower products
and the \(H^{.999}\) to \(H\) root range exclude unequal such sizes.
The two large-component pools therefore have the same aggregate
size \(\ell\), even if their individual components are unbalanced.

For a fixed grouping, a balanced small component of size \(s\)
per side is either a permutation, with at most \(s!R_h^s\)
choices, or one of the \(C_s(h)\) nonpermutations. The latter
is impossible for \(s=1,2\) and bounded by \(H^{s\rho-.005}\)
otherwise. Put no restrictions on the large pools beyond their
actual row membership. Thus the subset that **admits any matching**
with \(\ell\le .88j\) has count at most
\(R_h^{1.88j}H^{o(j)}\): the grouping menu
\(\exp(O(j\log j))\) counts groupings, not individual prime
matchings. The full moment is at least
\(R_h^{2j}H^{-(.0196+o(1))j}\), by Cauchy and the actual
ratio-label menu \(\Psi_B(H^j)^2\le H^{(.0196+o(1))j}\).
The subset's fraction is therefore at most \(H^{-.002j}\)
for large \(H\), since \(.12\cdot.1817-.0196=.002204\).

Equivalently, outside this controlled fraction, **every** matching
has more than \(.88j\) books per side in aggregate outside the
small components. This is not a bound for those large components.
The hypothesis \(H^{.7478}\) was a lower bound on actual source
mass, not a near-critical upper bound or a claimed forced regime.
There is no assumption that the coloring is common across times
or heights. Any dismissal of exceptional palettes in the
original clock must be on the original bounded positive
normalized source; it is not a bound for extracted moment
ratios on bad palettes.

## Two paid matching sectors inside the growing moment

Keep a real polarized row from the preceding section, with
\(R_h\asymp H^\rho\), \(\rho\in[.1817,.2201]\), all endpoints
in \([H^{.999},H]\), and \(k=\lfloor L^{.42}\rfloor\) ratios on each
side. Also keep the simultaneous sparse progression count at
\(\alpha=(1-2b)/3\) from
[the fixed-shape estimate](polylog-friable-energy-sparse-fixed-shape-stars.md):
an actual progression of \(J\) indices contains at most
\(H^{o(1)}J^\alpha\) roots of this same old stock, including a
nonunit progression. Do not replace the stock, \(h\), or either
complete endpoint in using this cap.

For one actual prime-occurrence matching of a collision, use the
simple bipartite adjacency graph of the **indexed** books. Aggregate
all primes matched between the same two vertices (from either
shore) into one edge mass \(w_e=\log(\prod_{p\text{ on }e}p)/\log H\).
At a vertex \(v\), write \(d_v\) for its degree,
\(w_v=\sum_{e\ni v}w_e=\log(x_v(x_v+h))/\log H\), and
\(\Omega_v=\omega(x_v)+\omega(x_v+h)\). Thus
\(1.998\le w_v\le2\); a given prime occurs at most once at a vertex
by squarefreeness and the two colors, even if different indexed
vertices are the same book. Define
\[
 D=\frac{\sum_v\Omega_v\log\max(1,d_v)}{2k\log H},
 \qquad S=\frac{1}{2k}\sum_v\left(\sum_{e\ni v}w_e^2\right)^{1/2}.
\]
The subset admitting a matching with \(D\le .200,\ S\le .030\)
has at most \(H^{-.008k}\) of the actual full ratio moment.
For example this covers maximum degree at most \(L^{.10}\)
and maximum aggregate edge mass at most \(.0004\), whether or
not the components themselves are large. It does not assert that
such a matching exists for a general large component.

### A single ordering for recovery and factor assignment

Process vertices in some order. Incoming lower and upper prime
products from already processed vertices impose one genuine CRT
class for \(x_v\): the residues are \(0\) and \(-h\) on the two
coprime products. Both products are squarefree and disjoint and
the modulus is their product. Any incoming duplicate prime at
one vertex is invalid. If their combined log mass is \(g_v\),
the number of books at this step is at most
\(H^{\phi(g_v)+o(1)}\), where
\(\phi(g)=\min(\rho,\alpha(1-g)_+)\); for a modulus larger than
\(H\) there is at most one start. After choosing the actual book,
its remaining primes are known. Each is assigned to a genuine
future neighbor at cost at most \(d_v\). There is no further
selection of an outgoing prime subset, since the incoming labels
have already been specified.

For the particular true matching give vertices independent
uniform ranks in \([0,1]\). Conditional on rank \(u\) at \(v\),
incoming log mass has mean \(u w_v\) and variance
\(u(1-u)\sum_{e\ni v}w_e^2\), using whole edges, not independent
primes within one edge. Since \(\phi\) is \(\alpha\)-Lipschitz and
\(\int_0^1\phi(2u)\,du=\rho/2-\rho^2/(4\alpha)\), the sum of the
expected book-choice exponents is at most
\((\rho-\rho^2/(2\alpha)+\alpha S+.004\alpha)k\).
Each actual prime incidence is outgoing at its endpoint with
probability \(1/2\), so the expected outgoing log cost, divided
by \(\log H\), is exactly \(kD\). Choose one order for the
**combined** cost, not separate minimizing orders.

For an upper count record the adjacency graph, this order,
the incoming mass bins of width \(.001\) and the outgoing
prime counts at each vertex. The graph menu \(2^{k^2}\),
the order menu \((2k)!\), and the bin and count menus
\(\exp(O(k\log L))\) are all \(H^{o(k)}\).
The bins are rounded down and add at most \(.002\alpha k\).
At each address use the resulting bounds on every legal
decoding path and discard invalid assignments. This does not
pay for unspecified edge weights, or count a prime twice:
its address is charged at the earlier vertex and its actual
factor is used at the receiving vertex. It follows that the
sector with caps \(D_0,S_0\) has exponent at most
\[
 \bigl(\rho-\rho^2/(2\alpha)+D_0+\alpha(S_0+.006)+o(1)\bigr)k .
\]
Compare with the full true moment lower exponent
\((2\rho-.0196-o(1))k\) already proved above. At the worst
\(\rho=.1817,\alpha\le .288734\) and the displayed caps the
relative exponent is below \(-.00887k+o(k)\).

### The opposite, concentrated-edge sector

The subset admitting a matching with \(S\ge .600\) also has
at most \(H^{-.005k}\) of the full ratio moment, **without** a
degree hypothesis. Choose a target side with average
\(s_v=(\sum_{e\ni v} w_e^2)^{1/2}\) at least \(S\), and fix
the entire opposite ordered side. For each target retain its
\(r=\lfloor\sqrt{\log L}\rfloor\) heaviest actual edges or all
of them if fewer. If their total weight is \(T_v\), each
remaining edge has weight at most \(T_v/r\) when the
complement is nonempty. Hence \(s_v^2\le T_v^2+2T_v/r\) and
\(T_v\ge s_v-1/r\).

The source indices and actual two-shore divisors needed per
target have at most
\(\exp(O(r\log k+r\log H/\log L))=H^{o(1)}\) choices.
Their products give one true CRT class and cost
\(H^{\phi(T_v)+o(1)}\) book choices. The recorded products
fix \(T_v\) at each address; keep only addresses with
the claimed sum bound. With \(\theta=1-\rho/\alpha\),
\[
 \rho-\phi(s)\ \ge\ \frac{\rho}{2-\theta}(s-\theta)_+
 \qquad(0\le s\le2).
\]
By Jensen and the \(1/r\) error, the gain over \(R_h^{2k}\)
is at least \((\rho/(2-\theta))(S-\theta)_+\,k-o(k)\) in
the exponent. At \(S=.600\) this is more than \(.02556k\)
uniformly on the stated row range, compared with the real
product-menu cost \(.0196k\).

Both bounds apply to the subset that **admits any** matching
in the specified sector. In particular the remaining majority
after these and the fragmented-matching bound must avoid all
three sectors for every matching. The intermediate dispersion
and expensive owner addresses are not controlled by this
argument, and no original strict count is bounded by this
sector decomposition alone.

## Repeated prime owners: a matching-free menu and a hybrid recovery

Keep the actual polarized row and \(k=\lfloor L^{.42}\rfloor\)
from the preceding section. At prime \(p\) write \(d_p\) for its
actual exponent in the common raw \(PQ\). Squarefreeness and
polarization mean there are exactly \(d_p\) distinct owners of
\(p\), all on its specified prime shore, on each ordered side.
An owner **set** is the address; recording an occurrence pairing
as well would count information not needed for this step.

For a selected prime set \(T\) put
\[
 C_T=\frac{1}{k\log H}\sum_{p\in T}\log {k\choose d_p}.
\]
Fix one entire ordered side, so that its actual \(P,Q,d_p\) are
known. A mask selecting \(T\) costs \(H^{o(k)}\) since the true
union has \(O(k\log H/\log L)\) distinct primes. Record the
owner subset on the other side only. If the selected factors
give target vertex \(j\) log modulus \(g_j\), the upper count is
\[
 R_h^k\, H^{\, k C_T+\sum_j\phi(g_j)+o(k)} .
\]
Indeed the assigned lower and upper factors specify one true
CRT class for the start, and the other endpoint must still be
complete and present at shift \(h\). One can also record only
\(\ell_p\le d_p\) actual target occurrences of \(p\), paying
\(\binom{k}{\ell_p}\). The counts \(\ell_p\) themselves cost
\(H^{o(k)}\), using \(\prod_p(1+d_p)\le 2^{\sum_p d_p}\) and
the bound on distinct prime incidences of the actual roots.
For variable addresses only retain those satisfying the stated
combined cost.

For instance \(T\) consisting of primes \(p\ge L^{1.49}\) and
\(d_p\ge L^{.31}\), with \(g_j\ge1\) at every target, costs at
most \((2\cdot .11/1.49+o(1))k\) beyond \(R_h^k\), since
\(\log\binom{k}{d_p}\le d_p(\log(k/d_p)+1)\) and the total log
mass of the selected factors is at most \(2k\log H\).
The relative exponent against the true full moment is below
\(-.014k\). This condition involves no choice of prime matching.

### Use known repeated factors before the residual ordering

If all \(p\in T\) have \(d_p\ge L^s\) for some fixed \(s>0\),
their list and exact multiplicities can instead be recorded
**without first recording either raw product**. Indeed
\(\lvert T\rvert \ll k\log H/L^s\), and both the eligible
prime range and \(k\) are polynomial in \(L\); the list menu
therefore costs \(H^{o(k)}\). Now record actual owner subsets
on **both** ordered sides, at cost \(H^{2k C_T}\). Remove
all occurrences of these primes from the true matching.
Their log masses \(g_v\) are known at the vertices. For the
remaining graph let \(D_0,S_0\) be as in the preceding section,
using only residual incidences, degrees, and edge weights.

The same single-order argument gives the upper exponent
\[
 2 C_T+\mathcal A_T+D_0+\alpha(S_0+.002),
 \qquad
 \mathcal A_T=\frac1k\sum_v\int_0^1
      \phi\bigl(g_v+u(w_v-g_v)\bigr)\,du.
\]
All these costs are in units of \(k\log H\).
At each vertex the known factors and the residual arriving factors
give one genuine CRT class. The conditional rank mean is now
\(g_v+u(w_v-g_v)\), and only the residual masses enter the
variance and the outgoing cost. The \(.002\alpha\) is the same
incoming-mass bin cost. Enumerate the residual adjacency,
one combined-cost order, bins and residual outgoing counts
as before. The preassigned occurrences are never assigned
again. No \(.0196\) raw-product menu is charged in this upper
decoder; it stays in the full-moment lower bound.

Here is a conditional parameter range that separates this decoder
from the single-step numerical criteria. Require \(T\) primes
\(p\ge L^{1.49},\ d_p\ge L^{.33}\) and \(g_v\in[.40,.41]\)
at every vertex. Require every residual prime to occur only
once per side and to be at least \(L^{1.49}\). Its forced
residual graph should have minimum degree at least \(L^{.19-o(1)}\),
maximum degree at most \(L^{.19}\), and \(S_0\in[.032,.035]\).
Use \(\rho\in[.1817,.184]\). Then
\[
 C_T\le .41\cdot .09/1.49+o(1),\qquad
 D_0\le1.60\cdot .19/1.49,\qquad
 \mathcal A_T\le .225\alpha+.004\alpha .
\]
For the last bound compare \(w_v\) to \(2\) by Lipschitz and
integrate starting at \(g_v=.40\), beyond the flat part of
\(\phi\). The absolute upper exponent is at most
\(.330361+o(1)\), versus the full-moment lower exponent at least
\(.3438-o(1)\), so the relative contribution is at most
\(H^{-.013k}\).

The residual edges here are mandatory in **every** full matching;
they imply large components and \(D\ge .25308-o(1)\).
Nonnegative domination and the triangle inequality give
\(.032\le S\le .035+.41\). Neither of the preceding matching
bounds pays at these numerical constraints, even with their
continuous exponent formulas. Nor does the standalone owner
menu certify this range: even if all \(T\) addresses were free,
every recorded residual owner costs \(\log k\ge(.28-o(1))\log p\).
For each target the best such numerical cost is at least
\(\min_{z\ge0}(.28z+\phi(.41+z))-o(1)=.1652-o(1)\),
above \(\rho-.0196\le .1644\). This is a conditional separation
of the sufficient criteria, not a claim that an actual smooth
stock realizes the entire parameter range.

For comparison, high multiplicity can sometimes be used by
**rematching** instead. On the actual known owner sets, use one
random bipartite scaffold of edge probability \(L^{\epsilon-s}\),
with \(0<\epsilon<s\). Its maximum degree is
\(L^{.42-s+\epsilon+o(1)}\). For every selected prime, the
induced \(d_p\)-by-\(d_p\) graph simultaneously contains
\(\gg d_p L^{\epsilon-s}\) edge-disjoint perfect matchings:
the bipartite factor cut condition follows by Chernoff, since
\(|U||W|\ge d_p(|U|+|W|-d_p)\); for small
\(j=\min(|U|,|W|)\) with \(|U|+|W|>d_p\), the other side
has size at least \(d_p/2\) and there are \(d_p^{O(j)}\)
possible cuts, beaten by \(d_pL^{\epsilon-s}\gg\log L\).
For larger cuts the tail beats the full subset menu.
Choose one of the disjoint matchings independently for each
prime. At a vertex the cross terms in the sum of squared
edge masses have collision probability \(O(L^{-\epsilon})\);
individual prime masses are \(O(\log L/\log H)\). Thus the
selected part can be routed with \(S_T=o(1)\). This can bring
less expensive residual profiles back into the preceding
\(D/S\) bound, but it cannot erase any of the forced
single-occurrence edges above. The general intermediate
matching regime remains open.

## Joint recovery from one true product per block

Stay on the same actual polarized row and keep all its physical
endpoint requirements. This decoder can be used when every prime
occurs only once per side; it uses no repeated-prime leverage.
It also works with indexed prime occurrences if some repeat.

Fix the entire ordered left side, at cost \(R_h^k\), and consider
an actual prime-occurrence matching of a collision. Partition its
indexed left and right books into paired blocks, with right block
sizes \(m_B\le L^\beta\), \(0<\beta<.42\). For each nonempty
right block request **one** product shore, lower or upper. This
is a choice of reconstruction coordinate for the same \(h\),
not an exchange of the two physical difference axes. A crossing
is routed if its destination block requests its prime color.
Write \(N_\times\) for the actual number of routed occurrences.

There is a compact address for the requested raw product of
each block. The whole left side is known, including every
indexed occurrence and its color. Record two boolean flags for
each left occurrence: whether it exits a source block
requesting its color, and whether it crosses into a destination
block requesting its color. Only occurrences of the second kind
receive a destination **block** address, not a destination book
address. Subtract the flagged outbound chosen-color factors
from the source product of the block, and multiply by its routed
incoming factors. This is the actual requested target product.
In particular an incoming factor from a source block requesting
the other color is still routed; an outgoing factor to an
unrequesting block only needs the subtraction flag. An empty
left block has source product \(1\); an empty right block needs
no product.

All partitions, shore choices and boolean flags cost \(H^{o(k)}\):
partitions of \(2k\) indexed books cost
\(\exp(O(k\log k))\), and there are
\(O(k\log H/\log L)\) actual prime occurrences on the left.
One may merge whole paired blocks within each requested color
until each nonlast right size is between \(L^\beta\) and
\(2L^\beta\). Absorb zero-right blocks. This keeps old internal
occurrences inside, leaves the target shore choices unchanged,
and cannot increase \(N_\times\). There are now
\(O(k/L^\beta+1)\) blocks; encode the merged partition directly,
not a merge history. The destination charge is thus at most
\[
 N_\times \log\bigl(O(k/L^\beta+1)\bigr)
\]
in natural logs.

For the reconstructed requested product \(M_B\), choose its
ordered factorization into \(m_B\) actual endpoints. The menu
is at most \(m_B^{\Omega(M_B)}\) by distinguishing prime
occurrences, where \(\Omega\) counts with multiplicity.
Translate each chosen endpoint by the true \(+h\) or \(-h\)
as appropriate, and check the actual stock, the polarization
and the two global raw product equalities. There is no
factorization charge on the other shore. This step recovers
multiple complete books at once from a single raw product
per block. There are exactly \(k\) requested endpoints.
If their primes are all at least \(L^{1.49}\), their total
prime occurrence count is at most
\(k\log H/(1.49\log L)\).

For \(\beta=.20\) and actual
\(N_\times\le .100\,k\log H/\log L\), the count of collisions
admitting this address is therefore at most
\[
 R_h^k\,H^{(.20/1.49+.22\cdot .100+o(1))k}
   = R_h^k\,H^{(.1562282+o(1))k}.
\]
Against the actual full-moment lower bound
\(R_h^{2k}H^{-(.0196+o(1))k}\) from above, this is a relative
saving of at least \(H^{-.005k}\) for \(\rho\ge.1817\).
The bound uses the selected-color inbound cut only; a cut
in the unrequested shore need not be small.

There is also a different sufficient condition when the cut
itself is not small. For each known left vertex and each
color, record the set of requesting destination blocks
reached by its routed factors. This costs \(2^{O(k^2)}=H^{o(k)}\).
Each routed occurrence then pays only for its own destination
menu. The routing cost is the sum, over routed occurrences,
of the logs of these menu sizes; the factorization cost is
\(\sum_B\Omega(M_B)\log m_B\). One can restrict to addresses
with a bound on that combined cost: after masks and menus
the route budget is known, and after routing the actual
factorization budget can be checked. In particular with
\(m_B\le L^{.20}\) and every local destination menu at most
\(L^{.03}\), the total charge is at most
\((.20+.03)/1.49=.1543625\) per \(k\log H\), for the same
requested-end top-prime condition. The relative saving is
then at least \(H^{-.007k}\), without a total cut assumption.

These criteria are different from low degree or fragmented
matching. For example consider the conditional parameter range
where all primes are singletons, the forced full graph has
minimum degree \(L^{.18-o(1)}\), \(.032\le S\le .445\) and
\(.1817\le\rho\le .184\). It has no small components,
\(D\ge.23976-o(1)\), and neither preceding continuous
\(D/S\) bound pays at these constraints. There is no repeated
prime menu advantage, but one of the block criteria still
pays if its actual requested-shore hypotheses hold. Even
one full connected component can have a small cut in the
shore requested by each block. This comparison is not an
arithmetic nonemptiness assertion, nor a reason such a
partition must exist for a general true collision. The
uncontrolled regime still includes graph patterns without
these small block addresses; there is no S01 closure.

## A one-sided decoder sending only enough true factors for uniqueness

Keep the same actual polarized row, occurrence matching, physical \(h\),
and macro height. Here one need not recover any whole block product.
Fix an ordered source side in the true row and record the actual
bipartite adjacency graph. A prime incidence in a source book specifies
its prime, its source index and its original shore. Even if that prime
has other occurrences at other source books, this incidence is distinct.
To send an incidence, record its target only among the actual neighbors
of its source. A mask records which incidences are sent.

At each target, select only enough of the arriving true incidences so
that their product is at least \(H\). The two original prime shores
impose \(0\) and \(-h\), respectively, on the actual lower endpoint.
The prime factors at this target are distinct, and their two products
are coprime. The resulting CRT residue class has at most one start
\(x\) in \(1\le x\le H\). Check both \(x\) and \(x+h\) in the same
stock, their original shores, and the exact original two raw products.
Spurious duplicate or inconsistent assignments can be discarded. This
does not assume the decoder knows the unsent matching.

Write \(w_j\ge1.998\) for the total available log mass at a target.
Order its incoming incidences by
\(\log\max(1,d_s)/\log p\), where \(s\) is their true source. A
fractional prefix of total mass \(\log H\) costs at most \(1/w_j\)
times the cost of all incoming incidences, by comparison of their
weighted average prices. Including the last prime costs at most
\(\log k=o(\log H)\) more. Choose the source direction with total
\(\sum_{s}\Omega_s\log\max(1,d_s)\le kD\log H\); one of the two
directions always has this property. Consequently the sector
admitting a matching of degree cost \(D\le D_0\) has at most
\[
 R_h^k\,H^{(D_0/1.998+o(1))k}
\]
collisions. For \(D_0=.315\) this is at most \(H^{-.004k}\) of the
actual full moment throughout the stated row range, with **no**
dispersion condition on \(S\). The graph and the one direction cost
\(H^{o(k)}\). For each choice of source books there are only
\(O(k\log H/\log L)\) true indexed prime incidences, so the entire
send mask also costs \(H^{o(k)}\). Once the mask and graph are fixed,
the product of the destination menu sizes is determined; keep the
masks satisfying the proved total budget before enumeration. No peak
over independently chosen target words is used.

There is a different use of the same decoder when the total degree is
high. Mark a true perfect matching in the recorded graph (not a new
prime-occurrence matching). Suppose each marked edge carries true
combined mass at least \(.395\), the number of other neighbors at each
vertex is at most \(L^{.37}\), and all primes are at least \(L^{1.49}\).
Send every incidence on the marked edge to its unique marked target;
the relevant extra bit per source incidence is subpower as before.
Send enough other actual incidences to reach modulus \(H\) if it has not
already been reached. The extra log mass sent on other edges is at most
\((.605+o(1))\log H\) per target, since one prime overshoots by only
\(O(\log L)\). Their total address cost gives the bound
\[
 R_h^k\,H^{(.605\cdot .37/1.49+o(1))k}
    =R_h^k\,H^{(.150235+o(1))k}.
\]
This is at most \(H^{-.011k}\) of the actual full moment. The marked
neighbor is given by the graph and consumes no owner address for the
factors routed there. Unmarked transmissions do not repeat those
factors.

### Comparison with the preceding budgets

The marked-edge criterion need not have small \(D\), large \(S\),
repeated owners, or a cheap block address in the preceding
one-product-per-block formula. The following comparison is only
of numerical criteria on an abstract weighted singleton graph,
not an arithmetic construction of smooth books.

For each of the two shores use \(d=\lfloor .4L^{.37}\rfloor\)
independent uniform permutations from source indices to target indices.
Give each of their indexed edges mass \(.7995/d\) in its own shore,
and add an identity matching of mass \(.20\) in each shore. For the
cost comparison, a bundle of log mass \(w\log H\) represents at least
\(w\log H/((1.5+o(1))\log L)\) incidences at the favorable top-prime
price. No actual integer realization is used. The maximum total
permutation multiplicity at any pair of vertices is bounded with
probability tending to one: for a fixed pair, a binomial union bound
for at least \(m\) hits is at most \({2d\choose m}k^{-m}\), and a
fixed \(m>20\) suffices after the \(k^2\) pairs. Thus the marked mass
is \(.4+o(1)\), the residual \(\ell^2\) mass is \(o(1)\) at every
vertex, the overall \(S=.4+o(1)\), and the minimum degree is
\(L^{.37-o(1)}\). Each original shore has log mass \(.9995\)
at each vertex. Then \(D\ge1.999\cdot .37/1.5-o(1)\), so the
continuous degree/dispersion bound does not pay. The heavy-tail
selection above receives only \(.4+o(1)\) log mass per target and
also falls short of the real moment budget.
Even giving the marked factors for free, the unrestricted singleton
owner menu pays at least \((.28-o(1))z\) to transmit light mass \(z\)
to a target. With marked mass \(.4+o(1)\), its best partial-prefix
budget is at least
\(\min_{z\ge0}\big(.28z+\phi(.4+z)\big)-o(1)=.168-o(1)\),
above \(\rho-.0196\) for \(\rho\in[.1817,.184]\).

For the prior actual block-address formula, put \(\eta=.345\), and
write \(m_B\) for a target block size and \(r\) for the actual
destination-block menu at one source and shore. A routed incidence
has low price if \(m_Br<L^\eta\); an internal incidence has low
price if \(m_B<L^\eta\). For any fixed proposed partition and
menus, the low-price destinations at a source and shore lie in
at most \(2L^\eta\) target indices: the eligible routed blocks
have size at most \(L^\eta/r\), and one internal block is allowed.
Menus with \(r>L^\eta\) provide no low-price routed destinations.
There are \(\exp(O(kL^\eta\log k))\) descriptions of all relevant
small menus and of the paired partitions. For a specified set of
\(j\) positions in a uniform permutation the chance of hitting the
respective low-price sets is at most
\((2L^\eta)^j/(k)_j\le(2e L^\eta/k)^j\).
Independence across the permutations and a union over choices of
positions show that with probability tending to one all these
addresses have \(o(kd)\) low-price light incidence positions. The same
holds simultaneously in the reverse direction, using inverse permutations.
For example use the threshold \(kdL^{-.005}\); the logarithmic
upper-tail exponent dominates the menu because
\(.37-.005>\eta\), and the loss for choosing the positions is smaller
than the exponent from \(k/L^\eta\).

In every requested-shore assignment exactly \(kd\) light positions
on the target side are selected. Their total log mass is \(.7995k\),
and all but \(o(k)\) of that mass therefore cost at least
\(\eta\log L\) per incidence in the old combined routing and ordered
factorization budget. In units of \(k\log H\) that budget is at least
\(.7995\eta/1.5-o(1)=.183885-o(1)>.1644\).
This applies to arbitrary block sizes and local menu sizes in that
formula, not just the displayed uniform examples. It does not
rule out a different decoder for actual smooth collisions. In
particular the marked condition has not been forced, and high
degree with too little cheaply routable mass, hence the general
growing moment and S01, remain open.

### A forced two-wave seed for diffuse matching mass

There is a further decoder when \(S=o(1)\), without a marked
edge, a chosen product block, or a small cut. Assume all actual
primes are at least \(L^{1.49}\) and the true graph has maximum
degree at most \(L^\xi\). Fix \(f\in(1/1.998,1)\). The number of collisions admitting such a matching is at most
\[
 H^{[\,f\rho+(2-f)\xi/1.49+o(1)\,]k}.
\]

For a fixed true collision select each indexed book on the
first side independently with probability \(f\). At an
opposite vertex the available mass from selected neighbors is
\(G_v=\sum_{u\ {\rm selected}}w_{uv}\), with
\(\mathbb E G_v=f w_v\ge 1.998 f>1\) and
\(\operatorname{Var}G_v\le s_v^2/4\), where
\(s_v=(\sum_{u}w_{uv}^2)^{1/2}\). The mean of \(s_v^2\) on either
side is \(o(1)\), because \(s_v\le2\) and \(S=o(1)\).
Chebyshev, summed over the opposite vertices, gives an
expected \(o(k)\) with \(G_v<1\). The seed size is
\(fk+o(k)\) with probability tending to one. Markov therefore
gives a single actual seed set with both properties. This
sampling is over indexed books in an already fixed true word
collision, not independent sampling of the original palette
or its prime factors.

Record the graph, seed set and exceptional opposite indices.
Fix the \(fk+o(k)\) first-side seeds and the \(o(k)\) exceptional
opposite books. Route enough of the seeds' true prime
incidences to each other opposite book to reach modulus \(H\).
Its same-\(h\) CRT then uniquely determines it. Now the complete
opposite side is known. Reverse the route on the same actual
matching to send enough true incidences to each **unseeded**
first-side book, and recover those books by the same CRT.
The two stages use disjoint matched occurrence pairs: the
first is incident to seeded first-side books and the second
to unseeded first-side books. The stage-two masks are recorded
and interpreted using the already decoded opposite books.
Verify both original products and both original complete
endpoints at every recovered book.

There are \((2-f+o(1))k\) CRT completions, each receiving log
mass at most \(\log H+O(\log L)\) by stopping at the last
necessary prime. Thus the total number of sent incidences is
at most \((2-f+o(1))k\log H/(1.49\log L)\). Each chooses among
at most \(L^\xi\) destinations. Masks and integer count menus
are \(H^{o(k)}\): one can record the total number sent in each
stage before enumeration, and then retain only counts
satisfying this combined budget. In the second stage the
number of mask choices is bounded uniformly for every decoded
first-stage path. This establishes the claimed address bound
without fixing one whole side in advance.

For \(f=.502,\xi=.249\), the upper exponent is \(.341550313\)
at the worst \(\rho=.1817\), below the actual full-moment lower
exponent \(.3438\). The relative exponent decreases with
\(\rho\), so this pays \(H^{-.002k}\) throughout the row range.

This scope is not a reformulation of the preceding budgets.
For numerical comparison only, use the permutation model of
the preceding subsection with **no** heavy matching, with
\(d=\lfloor .4L^{.249}\rfloor\) permutations per shore, and
\(.9995/d\) log mass on each indexed edge. Both actual-degree
exponents of this abstract model tend to \(.249\), and
\(S=o(1)\), by the same bounded-multiplicity estimate.
Its full degree cost is at least \(.332-o(1)\), and the
one-sided partial-address price is at least
\(.249/1.5-o(1)=.166-o(1)>.1644\) to reach unit mass.
Even a fractional submission followed by a remaining
\(\phi\)-charge cannot undercut this price, since
\(\min(\rho,.166)=.166\) on the sample row range.
A bounded marked neighborhood cannot supply macroscopic
mass on these diffuse edges. For the actual prior block
formula repeat the small-destination argument with
\(\eta=.248\) and the threshold \(kdL^{-.0004}\);
\(.249-.0004>\eta\) makes the probability beat the union menu.
It gives block cost at least
\(.9995\cdot .248/1.5-o(1)=.165250666\ldots-o(1)>.1644\).
This separates the named prior numerical criteria, even with
variable block sizes and local fanout, but does not claim
that integer smooth books realize the abstract graph. Neither
diffuseness nor the \(.249\) degree threshold has been forced
for the general arithmetic remainder.

## Average across physical gaps and remove a large high-gcd forest

The starting transpose is the one in the
[balanced coprime tail](polylog-friable-energy-prime-balanced-coprime-envelope.md)
and the [double-cofactor budget](polylog-friable-energy-double-cofactor.md).
The new use is an absolute sum on the sparse old stock, followed by
two real row trimmings and a bound for the growing ratio moment.
There is no unconditional high-energy source assumption.

At the same good actual palette and height as above, use
\(\alpha\le .288734\) and \(\beta=.823\), with the ordinary
energy bound \(E_B(Z)\le Z^\beta\) at the true polynomially
shortened heights. The macro-height good event can be taken
on a fixed lower macro range that includes all the heights
below; it is chosen before any row or coloring. Let \(T_h\)
count actual ordered distinct books at physical \(h>0\),
with the original cross-shore coprimality, for which
\[
  \gcd(x,z)\gcd(x+h,z+h)\ge H^{.38}.
\]
The two gcds here are on the two original shores, each of constant color,
not the gcd of all four roots or the gcd within a single book.
For the absolute upper count one can use the actual uncolored
stock; every later colored row is a subset.

Choose true divisors \(A\mid\gcd(x,z)\) and
\(B\mid\gcd(x+h,z+h)\) with \(AB\in[H^{.38},yH^{.38}]\)
by stopping a prime-factor prefix of the combined product.
Coprimality across shores makes \((A,B)=1\). Each shortened
height \(H/A,H/B\) is at least \(H^{.62-o(1)}\).
The true transverse difference \(k_0=z-x\ne0\) equals
\(AB\ell\) for an integer \(\ell\ne0\). The pairs after division
by \(A\) and \(B\) have literal differences \(B\ell\) and
\(A\ell\), respectively. Given both divided pairs and their
marks, the four original roots, including the original \(h\),
are recovered; not requiring that this recovered \(h\) be
positive only enlarges the upper count.

Dyadize the two real marks separately. For \(A\asymp H^a\),
\(B\asymp H^b\) with \(a+b=.38+o(1)\), bound the count by
\[
 \sum_{A,B,\ell\ne0}
       r_{B_{\rm old},H/A}(B\ell)\,r_{B_{\rm old},H/B}(A\ell).
\]
Here \(r_{B_{\rm old},Z}\) is the directed difference count on
the same frozen palette at height \(Z\); the subscript
distinguishes the palette from the integer mark \(B\).
Cauchy on these joint addresses gives two squared sums.
For the first, fix \(A\) and the actual nonzero difference
\(d=B\ell\). The other mark is among the divisors of \(|d|\)
and determines \(\ell\), so the squared sum is at most
\(H^{o(1)}\sum_{A\asymp H^a}E_B(H/A)\).
The second is symmetric. Counting actual smooth marks in just
one length dyad for each squared sum gives
\[
 \sum_{h>0}T_h
 \ \ll\ H^{\,\beta-(\beta-\alpha)\cdot .38/2+o(1)}
 \ \le H^{.72148946+o(1)}.
\]
The product balance \(a+b=.38+o(1)\) is used before summing the
dyads. There is no independent second mark menu, and the case
\(d=0\) was excluded by the real distinctness of the witnesses.

Use the single actual coloring and source dyad chosen above.
Discarding rows with \(T_h>H^{-.024}R_h^2\) loses at most
\(H^{.74548946+o(1)}\) of row-square mass, which is smaller
than the assumed source exponent \(.7475\). On each remaining
row make the graph on **physical books** in which distinct books
are adjacent when their displayed gcd product is at least
\(H^{.38}\). The sum of its degrees is at most \(T_h\).
Delete books of degree \(>H^{-.023}R_h\). This removes at most
\(H^{-.001}R_h\) books per row. Write \(R'_h\) for the surviving
row size and allow each surviving book itself as one neighbor;
all neighbor counts are then at most \(H^{-.023+o(1)}R'_h\).

These replacements retain the needed aggregate positive
row-square lower mass in the same \(h\) dyad. Each pair of
distinct books in the same colored subrow is a genuine strict
cross-coprime word (order the two starts for \(k_0>0\)).
This does not assert retention of an additional \(k_0\)-mask
or witness shape. Recompute the genuine full ratio-moment
lower bound on the surviving rows with \(R'_h\), using the
same product-label menu \(H^{(.0196+o(1))k}\); the old full
moment was not estimated on the deleted books.

For any two indexed \(k\)-tuples on a surviving row, form
the bipartite graph joining equal books or actual high-gcd
pairs just defined. If it contains a forest of at least
\(.95k\) edges, its contribution to the actual full ratio
moment is at most \(H^{-.002k}\) of that moment. To prove
this, retain exactly \(\lceil .95k\rceil\) forest edges and
record the indexed forest at \(\exp(O(k\log k))=H^{o(k)}\)
cost. Choose one true book per component, including
isolated vertices, and extend along each tree. Each edge
costs at most \(H^{-.023+o(1)}R'_h\) choices for its child.
Even if a book occurs at many different indices, equality
adds only one physical choice at a child. Dropping both
raw-product conditions only enlarges this address count:
\[
  (R'_h)^{2k}H^{-(.95\cdot .023-o(1))k}.
\]
The relative exponent against the true lower bound is
\(-.95\cdot .023+.0196=-.00225\). This tests a forest of
arbitrary degrees, not necessarily a matching or a forest
chosen from one prescribed prime-occurrence matching.

The two-shore Cauchy estimate itself is not new. The row
trimming and growing-moment use also cover graphs not paid
by the previous numerical criteria. For instance in the
abstract singleton permutation model above, take one
marked heavy edge of mass \(.385\) at every vertex,
equally split between shores, and remaining diffuse degree
\(L^{.42-o(1)}\) at both ends. This gives a forest of \(k\)
high-overlap edges, but \(S=.385+o(1)\) and large \(D\).
Even giving the heavy incidences free, the one-sided
partial route price is at least \(.615\cdot .28-o(1)>.1644\),
and the diffuse two-wave criterion does not apply. One may
use a fixed positive fraction of \(k\) permutations per
shore of diffuse mass \(.807\); the older block-price proof
with \(\eta=.345\) gives cost at least
\(.807\cdot .345/1.5-o(1)>.1644\). Here the maximum parallel
edge multiplicity is \(O(\log L)\) with probability tending
to one, by the same binomial union bound, sufficient for
diffuseness and the stated degree. This is a comparison
of sufficient criteria only and does not realize this
graph with actual smooth books. No such forest has been
forced in the general high-address remainder, and the
original S01 bound remains open.

### Two leaves sharing one true divisor template

A different sector can have **no** edge at the preceding \(.38\)
threshold. Keep the same frozen palette and the upper end of the
source thickness range, \(.2199\le\rho\le .2200\). A fork is a
center and two distinct leaves, three distinct physical books at
the same actual \(h\), with one shared divisor \(A\) of all three
lower roots and one shared divisor \(B\) of all three upper roots,
and \(AB\ge H^{.379}\). Across shores the roots are coprime.
Thus \((A,B)=1\), and one may trim the actual two gcds to
\(H^{.379}\le AB\le yH^{.379}\), by stopping a true prefix of
their product. A fork in two indexed tuples joins a center on one
side to two leaves on the other. Disjoint forks here means
disjoint **indices**. The shared divisor template is not an
occurrence matching and need not assign a prime to a unique leaf.

**Cross-height three-book budget, with no top-prime condition.**
Let \(U_h\) count ordered actual forks at that \(h\), allowing
the whole uncolored stock in the upper count but keeping the
cross-shore coprimality. The
[ordinary sparse six-root bound](polylog-friable-energy-sparse-fixed-shape-stars.md#1-the-full-six-root-annealed-bound)
and Markov on macro height dyads give, on the same palette
outside probability \(\exp(-\Omega(L))\), a simultaneous
\(T_3(Z)=\sum_t r_{B,Z}(t)^3\le Z^{1.066}\) on the required
shortened macro range. Indeed \(4/3-4\cdot .0669<1.066\),
with fixed slack, and the clipped marks give \(H/A,H/B\ge
H^{.621-o(1)}\). Use one common good event for these heights
and the earlier ones, before selecting rows or colors.

The two true transverse differences from the center are
\(AB\ell_1,AB\ell_2\), both nonzero. The upper and lower triples
divided by their own labels have offsets
\((A\ell_1,A\ell_2)\) and \((B\ell_1,B\ell_2)\), respectively.
Their two centers recover the original \(h\) in the count
summed over \(h\). For a fixed dyad in \(A,B\), apply Cauchy
over the literal \((A,B,\ell_1,\ell_2)\). In the lower square,
fix \(A\) and the two true nonzero offsets \(d_i=B\ell_i\);
then only divisor-many \(B\) are possible and each fixes
\(\ell_1,\ell_2\). The upper square works in reverse.
For the lower square the remaining offset sum is at most
\[
 \sum_{d_1,d_2}\left(\sum_x f(x)f(x+d_1)f(x+d_2)\right)^2
    =\sum_t r_{f,f}(t)^3,\qquad f=1_{A_{B_{\rm old}}(H/A)}.
\]
The unrestricted sum includes its **actual** \(t=0\) term,
already in \(T_3(H/A)\). This is not an application of a
divisor bound at zero: recovery of the opposite mark used
the two original nonzero \(d_i\) before the enlargement.
The equality follows by comparing the three starts in one
copy with the three starts in the other at their common gap
\(t\). Charging only the actual \(A\)-menu in the first
square and only the \(B\)-menu in the second gives
\[
          \sum_{h>0}U_h
      \ll H^{1.066-(1.066-\alpha)\cdot .379/2+o(1)}
      \le H^{.918708093+o(1)} .
\]

On the actual colored thickness dyad having the earlier
positive row-square mass, remove \(h\) with
\(U_h>H^{-.0484}R_h^3\). The removed row-square mass is at most
\(H^{.918708093+.0484-.2199+o(1)}<H^{.747209}\)
for sufficiently large \(H\), so the \(.7475\) source exponent
is retained. The same argument uses the actual surviving
\(R'_h\) in place of \(R_h\) if the previous degree trimming
was made. Do not infer retention of any extra witness mask.
If a collision on a remaining row admits at least \(.4175k\)
disjoint indexed forks, encode the indices and their roles
at \(H^{o(k)}\) cost. Each fork gives at most
\(R_h^3 H^{-.0484}\) choices, and the unused positions are
unrestricted true books. Against the actual full product
moment this gives the exponent
\(-.4175\cdot .0484+.0196=-.000607\), safely paying
\(H^{-.0005k}\).

**Direct reuse of a known template, with top primes.**
There is a different payment for fewer forks which does
not need the across-row \(T_3\) truncation. If there are
\(fk\) disjoint indexed forks, fix the entire ordered side
for which at least \(1.5fk\) fork vertices are targets on
the other side. For each fork a true book is now known,
either the center or one of the leaves. Record the actual
\(A,B\) as divisors of its two known endpoints at
\(H^{o(1)}\) cost per fork. This one template supplies both
congruences at each involved target, including **both**
leaves when the center is known. These are inferred target
divisibilities, not a routing of one prime occurrence to
two destinations.

For each such target, send further actual matched
occurrences not in its known divisors, stopping at modulus
\(H\). Their combined extra log mass is at most
\((.621+o(1))\log H\) per target. This routing still uses a
genuine one-to-one occurrence matching, with a send mask
and at most \(k\) destinations per sent occurrence; only
the inferred divisibilities are free of per-prime routing.
If the sent primes are all at least \(L^{1.49}\), the extra
address cost per marked target is at most
\((.621\cdot .42/1.49+o(1))\log H\).
The CRT recovers its same-\(h\) book uniquely. Enumerate
unmarked targets from the actual row and verify both
original product equalities. With \(f=.30\) and
\(\rho\ge.2199\), the relative saving in the exponent is
\[
 .45\big(.2199-.621\cdot .42/1.49\big)-.0196
     =.000583859\ldots ,
\]
again giving \(H^{-.0005k}\). The whole source side and the
remaining target menus here are counted explicitly.

For comparison with the previous **occurrence-routing**
budgets only, an abstract degree-two repeated-prime pattern
can place equal numbers of fork centers on each side and
give both leaves the same mass-\(.379\) shared template.
Each template prime has its second occurrence on the center
side spread among other vertices. In any occurrence
matching, the center can send its occurrence of that prime
to only one leaf. The extra shared mass with these other
source vertices can be diffuse; the remaining singleton
mass can be modeled by a dense matrix with the residual
row and column sums. The earlier free-heavy-occurrence
budget then saves at most
\(.4175(.22-.28\cdot .621)=.0192551\)
in this model, short of \(.0196\), and there is no edge at
the \(.38\) cutoff. Reusing an inferred book template as
above is not subject to that old restriction. This only
compares the stated numerical methods, not all possible
decoders or the existence of actual smooth realizations.
Neither fork density nor the upper thickness dyad has
been forced for the remaining arithmetic collisions.
