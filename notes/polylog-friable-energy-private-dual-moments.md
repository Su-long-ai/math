# Dual moments of dispersed true auxiliary factors and path ratios

17 December 2026 UTC. **Unconditional weighted upper bounds on
specified genuine sectors, not a proof of S01.** We use the
[true witness-menu transposition](polylog-friable-energy-witness-averages.md)
without imposing a small menu, a shared factor, or a sparse
two-label relation. The new gain is against actual algebraic
relations or low-order dual collisions of separately sampled
factor blocks. We also delimit precisely why these gains do not
bound a wholly nondegenerate, dispersive theta interior.

Keep the same genuine marked receiver, high background witnesses,
and the near-critical label bin of the previous notes.
Write \(b_*=\beta-2/3\), use \(\mathcal E=E_T\), and
\(E_H\le\mathcal E(H/T)^\beta\). Here \(v=v_C+v_D\),
\(t\le v-2\rho+o(1)\), \(v_i\le3\rho/2+o(1)\) and
\(\rho,\beta\) approach \(1/12,3/4\) from below.
The real retained background row \(r_0(b)\) consists of the
actual high roots of small gcd, unit at the native labels.
Its size is at least \(K=T^{b_*-\varepsilon}\), with
arbitrarily small fixed marking slack. All added conditions
on colors below are removed in the original positive
word \(n_b r_0(b)\), before making the receiver Cauchy step.

## 1. Spread of actual individual factors, not just pairs

For one true auxiliary factor \(d\asymp T^a\) on one end
of the background witness, let
\(R_{d,1}(b)=r_{dS(T/d),S(T)}(b)\).
The same exact nonzero transposition, now with no marked
factor at all on the other end, gives
\[
 \sum_{d}\sum_b(R_{d,1}(b))_2
    \ll \mathcal E T^{-a(\beta-1/3)/2+o(1)} .
\]
Indeed it is
\(\sum_{d,h\ne0:d\mid h}r_{S(T/d)}(h/d)r_{S(T)}(h)\);
use true divisors of \(h\) and then the height envelope.
It also holds with the witness endpoints exchanged.
As in the previous note, Cauchy in the original word
therefore removes the colors on which this single-side
debit exceeds \(r_0(b)^2 T^{-\gamma_a}\), whenever
\[
          \gamma_a<a(\beta-1/3)/2+\beta v/2-2t .             \tag{1}
\]
A finite or dyadic family of prescribed scales is
permissible. In the limiting worst bin the threshold is
\(5a/24-7/96\), positive for \(a>7/20\).
For example \(a=.62\) permits any
\(\gamma_a<9/160=.05625\) with fixed slack.
At the balanced \(a=.4\) scale the threshold is \(1/96\).
No condition was put on which true factor was used
on the other end.

For the remaining colors, any actual assignment of a
single divisor to each witness, at that scale, gives
a distribution \(P_b(d)\) with
\(\sum_d P_b(d)^2\ll T^{-b_*+\varepsilon}+T^{-\gamma_a}\).
Even for the incidence weights giving every eligible
divisor at the prescribed scale (without selecting
one assignment), the same bound holds up to a subpower:
the linear term is at most \(r_0(b)T^{o(1)}\) by
actual divisor counting, and the nonlinear term is the
same weighted collision debit. As a result, two independently
sampled witnesses from any two true retained colors
share an actual divisor at that scale on prescribed ends
with power-small probability, by Cauchy on these **full
incidence vectors**. A larger actual gcd supplies such
a divisor by a true prime prefix, with only a
polylogarithmic change in its scale. This does not say
anything against typical small overlaps.

There are two useful scalar statistics of a witness.
First one can take a single factor at, say, \(a=.62\).
From the [fresh product bound](polylog-friable-energy-private-path-factors.md)
with exponent slightly below \(5/4\), at least one
witness root has enough fresh part for this scale, for
all but power-small row mass. Choose its orientation
adaptively if necessary. The sum of squares of the
combined orientation distribution is bounded by twice
the sum of the two individual budgets. No conditional
division by the mass of one orientation is needed.
Second one can use the actual product \(Q=de\) of a pair
of moderate labels with \(Q\asymp T^p\), e.g. \(p=.8\).
Since a genuine \(Q\) has only divisor-many factorizations,
the \(\ell^2\) pair bound of the previous note gives
\(\sum_Q P_b(Q)^2\ll T^{-b_*+\varepsilon+o(1)}\) at this
scale. For actual true fresh choices, greedily truncate
the two root parts outside the already exposed pool:
their total mass exceeds the desired product scale.
The subpower dyadic multiplicative overshoot is harmless.

Each of these conclusions holds uniformly for assignments
adapted to an already exposed path and earlier witnesses.
When a current witness is selected uniformly from a
verified retained fraction of its actual row, its
square-mass bound is divided by at most the **square**
of that fraction. Thus the conclusions are valid with
prescribed extra exposure restrictions of fixed positive
fraction (or subpower loss), including true fresh-factor
selection from the previous note. They do not allow
conditioning a priori on a rare terminal event.
One uses one scalar from each witness; two parts of the
*same* witness are not declared independent.

## 2. High-order dual bounds without a sparse graph assumption

Let \(Q_i\) be actual scalar choices as just described,
from finitely many genuine witnesses on a real path.
Conditionally on the earlier genuine exposure, suppose
\[
             \sum_q{\mathbb P}(Q_i=q\mid{\rm prefix})^2
                         \le T^{-\gamma_i+o(1)}.              \tag{2}
\]
The state includes the actual exposed witnesses, not
only the labels. Consequently any atom has mass at most
\(T^{-\gamma_i/2+o(1)}\). The assignments may depend
on that prefix, provided the witness selection itself
has the verified conditional row bound. The path and
its rich intercepts are fixed here.

* For a prescribed nonzero bounded-degree polynomial
  \(F(Q_1,\ldots,Q_s)\) over the integers, the weight of
  \(F=0\) is power-small, bounded by a constant (depending
  on the degree and number of coordinates) times
  \(T^{-\min_i\gamma_i/2+o(1)}\).
  Expand in the last variable that occurs. If its
  leading coefficient is nonzero on the already
  exposed prefix, the equation allows only
  degree-many roots. The exceptional zero of that
  coefficient is bounded inductively on the prefix.
  No restriction on the number of integer solutions
  on a full Cartesian product is needed.
  The polynomial and its coefficients may depend on
  the real path, but not be selected after seeing the
  labels whose relation is being counted. If a
  divisibility condition instead asks an independent
  last scalar to divide a nonzero polynomial-height
  integer determined by earlier values, ordinary
  divisor counting supplies the same powered atom bound.
  One cannot multiply such conditional gains around an
  unrestricted cycle of mutually dependent tests.

* Here is a genuine joint **dual moment**. Let
  \(P_i(Q_1,\ldots,Q_i)\) be triangular integer outputs,
  each polynomial of bounded degree and nonconstant in
  its last variable on the retained prefix. All coefficients
  and outputs have polynomial height. At every such prefix
  the output map is degree-many-to-one, hence its
  conditional square mass is at most
  \(O(1)T^{-\gamma_i+o(1)}\).
  For two independent copies of the **whole sampling
  operation**, reveal the two prefixes together. Their
  next outputs agree with probability at most the
  geometric mean of those two square-mass bounds.
  Iterating only the genuine equality event gives
  \[
   {\mathbb P}\big((P_1,\ldots,P_s)=(P'_1,\ldots,P'_s)\big)
              \ll T^{-\sum_i\gamma_i+o(1)} .                 \tag{3}
  \]
  One may keep the event that all required prefix maps
  are nonconstant as a subprobability; the discarded
  normalization is not free if one conditions on it.
  Formula (3) is the Parseval bound for the full
  \(s\)-dimensional real dual torus of these actual outputs.
  It does not require the image set or any two-label
  adjacency to be specified as sparse beforehand.

For independent ordinary prime moduli \(p\asymp T^\omega\)
with fixed \(\omega>0\), the same averaged full modular
dual moment satisfies
\[
 {\mathbb E}_{p}\frac{1}{p^s}\sum_{\xi\bmod p}
       \left|\mathbb E e\!\left(\frac{\xi\cdot(P_1,\ldots,P_s)}p
                         \right)\right|^2
 \ll T^{-\sum_i\gamma_i+o(1)}+T^{-\omega+o(1)} .             \tag{4}
\]
Indeed any distinct outputs have a literal nonzero
polynomial-height coordinate difference, divisible by only
\(O_\omega(1)\) primes in the bank. The same conclusion
holds when averaging over any genuine path weights
fixed independently of the bank. A fixed finite set
of polynomial tests from the first bullet has a
similar averaged modular zero bound, using the real
integer values before reduction. This avoids the
false assertion that labels are equidistributed in
each fixed small residue ring.

For a **single** fixed prime \(p\), a different
sufficient condition is available: if \(Q_i\) ranges
over true smooth integers at height \(T^{a_i}\), the
probability of any residue class is at most
\(T^{-\gamma_i/2+o(1)} (1+T^{a_i}/p)^{1/6}\)
by the actual AP capacity and Cauchy in (2).
Thus a fixed-prime polynomial induction is justified
when \(p>T^{a_i-3\gamma_i+\epsilon}\) for all pivots
and its reduction really has the required nonzero
coefficient. It need not apply to the small moduli
already supplied by the physical time shift.
Equations (3)–(4) concern the full independent dual
average of specified actual polynomial outputs;
they are not pointwise bounds on frequencies chosen
by a theta configuration.

## 3. True private denominators, without assuming a sparse menu

There is a separate arithmetic form of higher-order
orthogonality on actual background **ratios**. Fix a
finite collection of prescribed real rich colors, possibly
repeated, and choose independent high background witnesses
\((w_i,v_i)\) in their real rows \(w_i-v_i=b_i\).
Include in a known pool the prime support of the whole
path, the genuine colors, and the labels and shift.
For any one witness, expose **all other** witnesses first.
The expanded pool still has \(O(\log T/\log\log T)\)
primes. If the part of \(v_i\) outside it is at most
\(T^\sigma\), there are at most \(T^{\sigma/3+o(1)}\)
true possible \(v_i\)'s by the real smooth divisor count
and the subpower supported pool. The other root is
then uniquely determined by the actual \(b_i\).
Since its row has at least \(K\) witnesses, the union
of the bad events over all indices has weight
\[
                       T^{\sigma/3-b_*+\varepsilon+o(1)}.  \tag{5}
\]
Thus with power-high probability every denominator
has a true private squarefree factor \(d_i>T^\sigma\)
missing from **every other** time root and from the
known path pool. It misses its own numerator because
the pool includes primes of \(b_i\).
The argument uses independent actual rich-row draws;
a subprobability restriction to additional tests
does not increase the weight of the bad event.
It is not an assertion about a conditioning on the
whole tuple with a power-small acceptance rate.

Put \(R_i=w_i/v_i\). For any fixed positive integer
\(k\) and integers \(c_i\), the reduced denominator of
\(\sum_i c_i R_i^k\) is divisible by
\[
                    \prod_i \frac{d_i^k}{(d_i^k,c_i)} .      \tag{6}
\]
At any prime of \(d_i\) the other rational summands
have no negative valuation; the one \(i\)-summand
retains its negative valuation exactly unless its
own coefficient pays for it. This proves (6) without
a polynomial-label menu. In particular all real
relations to a rational with denominator supported on
the known path pool are excluded **simultaneously**
for nonzero coefficient tuples with
\(|c_i|<T^{k\sigma}\), on the complement of (5).
For integer coefficients even chosen adaptively,
a relation to such a rational must have
\(d_i^k\mid c_i\) for every active \(i\).
The analogous Laurent statement uses a separate
private numerator part for the negative powers.

For fixed bounded-degree and polynomial-height coefficient
choices, the same external-prime averaging applies to
their high-order rational sums: genuine smooth
denominators are units at \(p>y\), and a nonzero real
numerator has polynomial height. In particular there
is no unproved inference from distinct private prime
supports to arbitrary congruences modulo the actual
time difference. At a true time row \(n,n-H\), if
\(q\mid H\) and the denominator is a unit, the first
nontrivial coordinate is in fact
\((n/(n-H)-1)/H\equiv n^{-1}\pmod q\).
A higher moment of this is a **reciprocal congruence**,
not an exact relation with the denominator protection
in (6).
The forced path relation also lies outside (6)'s
short-coefficient saving: writing an edge color as
\(b_i=v_i(R_i-1)\) uses exactly its *own* denominator
as coefficient. The actual telescope may cancel all
the new prime factors. This explains why private
denominators alone do not close the original receiver.

## 4. A genuinely shared-endpoint moment on physical bridge roots

We can also exclude a **pairwise** algebraic degeneracy
on the real glued bridge itself, without conditioning an
open random walk on its endpoint.
In the fixed-\(h\), almost-regular actual cell of the
[closed-path ledger](polylog-friable-energy-theta-paths.md#4-a-strict-bound-on-factor-conflicts-in-the-same-endpoint-moment),
let the matrix be \(A\), number of vertices \(N\),
maximum degree \(\Delta\ll d\), average degree \(d\),
and \(W=\operatorname{tr}(A^{14})\). Thus \(W\) counts
ordered endpoint-tied seven-walk pairs. Assume the
positive density margin \(d\gg T^\zeta N^{1/7}\)
in that ledger.

Attach to each actual starting cofactor \(n\) its
time ratio \(\mathcal R(n)=n/(n-h_{\rm cof})\), where
\(h_{\rm cof}\ne0\) is the actual step on its shore.
This map is one-to-one on each true shore. For any
specified two positions in the real 14-walk, and
nonzero bounded-degree bivariate integer \(F\), the
relation
\(F(\mathcal R(n_1),\mathcal R(n_2))=0\)
has bounded row degree after excluding finitely many
exceptional vertices. Indeed viewing \(F\) as a
polynomial in either coordinate, only degree-many
values of the other can make its whole section zero.
Each section at other vertices has at most degree-many
actual roots on each shore. Symmetrize the relation
if needed. Coefficients can be specified from the
fixed label, time, and cell, but not from the other
yet unexposed internal positions of the very walk.

An exceptional vertex at a specified position costs
at most \(\Delta^{13}\) closed walks, and \(W\ge d^{14}\),
so the finite exceptions are power-small in this same
endpoint-tied measure. The bounded row degree
substitutes directly in the trace/Hölder conflict
estimate: for cyclic separation \(2,\ldots,12\) the
ratio is \(O((N^{1/7}/d)^{7/6})\), and for adjacent
positions it is \(O(N^{1/14}/d)\).
This gives a strict power upper for the selected
algebraic degeneracies **on the actual bridge**.
The corresponding modular test averaged over an
independent ordinary prime bank has the exact same
real contribution plus a power-small divisor term:
nonzero polynomial-height numerators after clearing
the real smooth denominators have only divisor-many
bank primes. Taking \(F(X,Y)=X-Y\) also bounds the
endpoint-weighted collision of the real ratio
marginals on corresponding internal positions.
No inference of independent ratio distributions
within the bridge is made, and tests involving
several free positions at once do not have this
bounded-row argument.

## 5. Where simple de-diagonalization stops

There is a true diagonal obstruction in the opposite
direction from the shared-factor saving.
Use separate actual labels \(d_1\mid w_1,d_2\mid w_2\)
on a combined row \(s=w_1\pm w_2\), with first residue
\(\xi=w_1\bmod C\). On these \(C\)-unit labels the
same squared transpose shows that all nonzero
off-diagonal terms require a true nonzero displacement
\(\ell\) divisible by \(C[d_1,d_2]\).
If \([d_1,d_2]>T/C\), each \((s,\xi)\) in this
**fixed** label pair indeed has at most one candidate.
But different label pairs can occupy that same
\((s,\xi)\). Controlling their real cross-menu
coherence, not merely eliminating the within-menu
diagonal, is necessary for an upper on unconditional
low-overlap paths.

Subtracting an ordinary residue mean also cannot
account for the remaining genuine rich intercepts.
On the actual physical interval \([-T,T]\), write
\(P_C r_B\) for the conditional expectation of an
unmarked autocorrelation on its literal residue
classes modulo \(C\). A true AP bound gives each
class mass \(\ll |B|(T/C)^{1/3}T^{o(1)}\).
Hence \((P_Cr_B)(b)\ll T^{-1/3+2v_C/3+o(1)}\);
this is power-small compared with the retained rich
\(b\) weights, irrespective of an offset of the
class. The rich weights are therefore not explained
away by that main term.

The present results give powered **dual tests** and
genuine conditions on actual low-overlap witnesses;
they do not make the full residual receiver equal
to an average or to a sum of terms carrying one of
these algebraic degeneracies. In particular the
usual path telescopes are identities with matching
denominator weights, not forbidden short relations.
A bound on the total nondenerate low-overlap path
mass is still required.

[Finite replay](../experiments/polylog_friable_private_dual_moments.mjs)
checks the true one-end collision transpose,
triangular/output-residue moments, private denominator
valuations and real bridge tests. It is not a finite
test of the asymptotic S01 estimate.
