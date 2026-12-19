# High powers in the actual nonzero difference

19 December 2026 UTC. **Two positive subregion bounds, not an
estimate for the unrestricted S01 energy.** The first counts
actual high-power divisors of the common physical difference;
it does not require a large gcd of either root pair. The second
uses repeated missing prime powers in the actual old stock
and does not pay its thickest rows.

## 1. Power-full blocks of the common difference

Freeze \(V\), \(L=\log V\), \(y\le C L^{3/2}\), and work at
\(V^{c_0}\le H\le V\) for fixed \(c_0>0\). Let \(A(H)\)
be any subset of the positive smooth stock through \(H\), and
let \(r_H(h)\) be its ordered difference multiplicity.
The two pairs always have the **same nonzero integer** \(h\).
The positive upper bounds also cover any strict cross-coprime
subcollection. No assignment of roots to independent residue
distributions is used.

An integer is \(a\)-full here if all its nonzero prime
valuations are at least the fixed integer \(a\ge1\).
Consider a fixed finite collection of disjoint prime banks
and genuine \(a_i\)-full divisors \(D_i\mid |h|\) in those
banks, with \(D_i=H^{\nu_i+o(1)}\). Put
\(D=\prod_iD_i\) and \(\nu=\sum_i\nu_i\); a nonempty sector
necessarily has \(\nu\le1\) to within the indicated subpower
scale errors. For a bank of primes \(\le L^{b_i}\), put
\(\alpha_i=(1-1/b_i)_+\). For an unrestricted prime bank
(which may, for example, contain only rough primes), use
\(\alpha_i=1\). The menu of actual products \(D\) is
\[
        \ll H^{\mu+o(1)},\qquad
        \mu=\sum_i \frac{\alpha_i\nu_i}{a_i}.                 \tag{1}
\]
Menus may be taken at literal dyadic sizes; a polylogarithmic
range around \(H^{\nu_i}\) has the same exponent. To prove
(1) in a small-prime bank, use the \(a_i\)-full Euler factors
\(1+\sum_{e\ge a_i}p^{-te}\) in Rankin's bound. Their product
is \(H^{o(1)}\) at each fixed \(a_it>\alpha_i\), and one can
take arbitrarily small fixed slack in \(t\). In the unrestricted
case this Euler product converges at every \(a_it>1\).
Multiplying the true menus counts each possibility up to a
positive overcount. No \(\tau(0)\) or fictitious zero-gap
divisor has been charged.

For a smooth bank, if the entire part
\(\prod_{p\in B_i,\ v_p(h)\ge a_i}p^{v_p(h)}\) is at least
\(H^{\nu_i}\), a literal prefix gives the needed block:
introduce each prime by \(p^{a_i}\), then allow individual
additional \(p\)'s up to the true valuation. Stop at the
first crossing of \(H^{\nu_i}\). This costs an overshoot
at most \(y^{a_i}\) and preserves the power-full property.
For an unrestricted rough bank no such overshoot bound
is asserted: dyadize its **actual whole block** (or a
specified true divisor), rather than clipping a rough prime
to a prescribed scale.

On the part with \(r_H(h)\le H^{\theta+o(1)}\), the number of
words admitting this collection of blocks is at most
\[
 H^{\,2/3+\theta-\nu/3+\mu+o(1)} .                          \tag{2}
\]
There is also the independent integer-index bound
\[
 H^{\,1-\nu+2\theta+\mu+o(1)} .                            \tag{3}
\]
Indeed for fixed actual \(D\) the first pair mass at
\(0<|h|,\ D\mid h\) is at most
\(N(H)\sup_\xi|A(H)\cap(\xi+D\mathbb Z)|\). The [true smooth
progression cap](polylog-friable-energy-primitive-envelope.md#1-two-basic-controls-proved)
bounds this by \(H^{2/3-\nu/3+o(1)}\), using the literal
nonempty range \(D\le H\). Each first pair has a fixed true
\(h\), and at most \(H^{\theta+o(1)}\) second pairs on that
same row. This proves (2) with one payment of (1). For (3)
there are at most \(2H/D\) possible nonzero integer \(h\)'s
for each \(D\); use the two actual multiplicity bounds on
that row. The two savings in (2) and (3) are not multiplied.

One may optionally subtract \(\rho_0\nu/3\) from the exponent
in (2) when \(H^\eta\le D\le H^{1-\eta}\) for a fixed
\(\eta>0\), with some uniform \(\rho_0>0\). For roots
above \(H^{1-\eta/2}\), use [mixed cells, Theorem
1](polylog-friable-energy-mixed-cell-ap.md#1-ordinary-mixed-cells-on-both-shores-up-to-linear-resolution)
on each actual height dyad with modulus \(D\) and \(W=1\).
The dyads have fixed power margins for that theorem. Sum the
vectors of actual cell occupations in \(\ell^2\) by the
triangle inequality before squaring. Pairs with at least one
root below \(H^{1-\eta/2}\) cost at most
\(H^{1/3-\eta/6+o(1)}(1+H/D)^{1/3}\) by choosing that root and
using the true progression on its partner. Shrink
\(\rho_0\le\eta/2\). A zero term may be included positively
in the occupation-square estimate, but is never multiplied
by a nonzero-difference multiplicity bound in the actual
word count. This fixed-margin improvement is not needed
when \(D\) is near the full height.

For the worst row, use [the uniform nonzero-gap bound, §4](polylog-friable-energy-smooth-gap-pairs.md#4-uniform-nonzero-difference-and-positive-sum-counts),
\(\theta=1/3-\epsilon_0\) for some fixed \(\epsilon_0>0\).
Its use here is uniform: \(H\ge V^{c_0}\) ensures the frozen
\(y\) is at most a fixed multiple of \((\log H)^{3/2}\),
and taking a subset cannot increase \(r_H(h)\). In particular
a genuinely smooth four-full block, or an arbitrary
twelve-full block, has \(\mu\le\nu/12\) since \(b_i\le3/2\)
in the former case. Then (2) has exponent at most
\(1-\epsilon_0-\nu/4\); if \(\nu\ge1-2\epsilon_0\) this is at
most \(3/4-\epsilon_0/2+o(1)\), hence \(3/4-\epsilon_0/4\)
for sufficiently large \(H\). The trivial \(\theta=1/3\) would
not give strict slack at \(\nu=1\). With lower-prime banks
(1) permits smaller power requirements; for example a
square-full bank in \(p\le L^{6/5}\) has \(\mu\le\nu/12\)
as well. At \(\theta=1/12\) all these menus already give a
strict saving in (2) for every fixed \(\nu>0\).

A finite arithmetic check uses \(H=8192,y=54\) and the
actual roots \((6235,2139,8177,4081)\), with prime
factorizations \(5\cdot29\cdot43,\ 3\cdot23\cdot31,\
13\cdot17\cdot37,\ 7\cdot11\cdot53\). They are squarefree
and pairwise coprime. The common difference is \(4096=2^{12}\)
and has no odd prime component. This only illustrates
non-emptiness, including when the endpoint gcds and the odd
square content are absent; it does not show that high-power
blocks are forced.

## 2. A subpower version for repeated missing prime powers

Fix the same actual old squarefree stock as in [the singleton
clock, §4](polylog-friable-energy-strict-singleton-band-feedback.md#4-a-relative-squarefree-progression-bound-pays-the-thin-part-of-5).
At this fixed actual palette let \(J'\subset[P,2P]\) be a bank
of genuinely **missing** primes, \(P=L^{b+o(1)}\) with \(b>0\)
bounded away from zero. Suppose \(|J'|\le L^{\tau_++o(1)}\)
and at least \(L^{\tau_--o(1)}\) actual old primes are in the
same interval, with fixed \(\tau_->1\). Use \(j=\lfloor
L^\rho\rfloor,\ 0<\rho<1\), and define
\[
       d_a(h)=\#\{p\in J':p^a\mid h\},\qquad a\ge2
\]
for a fixed integer \(a\). If
\[
       a(\tau_--\rho)-(\tau_+-\rho)_+>0                    \tag{4}
\]
with fixed slack, there is \(c>0\) such that at every real
\(H\le V\),
\[
       \sum_{h\ne0,\ d_a(h)\ge j} r_H(h)
                  \ll |A(H)|^2 e^{-c j\log L}.               \tag{5}
\]
Here \(A(H)\) is the actual old squarefree stock itself.
There is no averaging over fictitious old libraries.

Expand \(\binom{d_a(h)}j\) using true, distinct missing primes.
Each selected set supplies \(q=\prod_{p\in I}p^a\), a genuine
modulus coprime to the whole old palette. If \(q>H\), no
literal nonzero \(h\) meets it. Otherwise the relative
progression lemma (6) of the singleton-clock note applies:
its modulus need not be squarefree. Its numerator is the same
actual \(N(H)=|A(H)|\). In its denominator, every allowed
old descendant loses at most \(O(L/\log P)\) old primes
from \([P,2P]\) by the true deletion-product constraint.
There remain \(M\ge L^{\tau_--o(1)}\) such primes. The count
through \(q\) in every descendant is at least
\(\binom{M}{k_q}\), using the actual products of distinct
remaining primes, where
\[
        k_q=\left\lfloor\frac{\log q}{\log(2P)}\right\rfloor
             =aj+O_a(j/\log L+1).
\]
The binomial menu for \(q\) costs at most
\(\exp(((\tau_+-\rho)_++o(1))j\log L)\); if not enough
missing primes, the count is zero. The denominator is at
least \(\exp((a(\tau_--\rho)-o(1))j\log L)\). The progression
prefactor is polynomial in \(L\), hence absorbed by (4).
Since the factorial weight is already at least one on
\(d_a(h)\ge j\), this proves (5) without assuming an
independent missing-prime law on the actual differences.

Write \(Q(H)=\sum_{h\ne0}r_H(h)(r_H(h)-1)\) for the genuine
strict word count and \(e_H(h)=(r_H(h)-1)_+\). On the same
rows as in (5), if also
\[
 r_H(h)\ \le\ \left(1+\frac{Q(H)}{N(H)^2}\right)
                          e^{c j\log L/3},
\]
then the weighted strict contribution satisfies
\[
 \sum_{\text{these }h} d_1(h)e_H(h)^2
                    \ll (Q(H)+N(H)^2)e^{-c' j\log L} .
\]
This follows from (5), the actual row cap just stated, and
\(d_1(h)\le L/\log P\) on literal nonzero \(h\). It does not
add a second missing label menu or use a new zero mode.

For \(\tau_+=\tau,\ \tau_-=\tau-\xi\), condition (4) reads
\((a-1)(\tau-\rho)>a\xi\), in the nonempty menu range.
With the previous clock's good-palette parameters
\(\xi=.11,\ \tau-\xi>1.19\), it holds for \(a=2\) and any
fixed \(\rho<1\). For example the new repeated-power trigger
\(d_2(h)\ge\lfloor L^{.60}\rfloor\) gives \(j\) at scale
\(L^{.60}\) even without reducing the factorial order by
\(\xi\). The earlier single-power thin-row estimate used
a smaller factorial order than its row trigger. On these
good states the same finite height integral and same
normalizing clock potential may be used; early times and
rare bad palettes are handled by the prior bounds, not
declared to satisfy the good-bank hypothesis. High counts
of distinct missing primes need not be repeated, and the
repeat sector can still have rows thicker than this
cutoff. Neither remaining part is controlled here.
