# Overlapping score divisors are also negligible at an affine record

This extends the [record common-divisor cut](extremal-affine-long-primitive-reduction.md#3-all-shared-vertical-divisors-including-critical-primes)
to two score differences sharing a root. In fact, for **any three
specified distinct root slots**, irrespective of their signs in the
eight-term equality, requiring their primitive integer scores to be
equal modulo some integer \(g\ge M^\rho\) costs a fixed power of the
record count. Thus no such modulus can put three roots of a retained
collision in the same score-residue row.

This does not prove the original scalar eighth-moment bound, and
does not treat two disjoint same-sign chord marks. Use the setup and
height normalization of the cited record note. In particular
\(T=\int |F_A|^8\ge n^{5+\delta}\), \(n=|A|\ge M^\sigma\) for some
fixed \(\sigma,\delta>0\), and all realized score differences have
polynomial height. Write \(F_A(\alpha)=\sum_{x\in A}e(\alpha f(x))\)
for the actual primitive score polynomial \(f\). Work on a single
injective piece as in the record reduction. When a same-sign
binary score is used below, one may also require the depressed
score (after subtracting its fixed constant) to have one nonzero
sign. This is a bounded further partition; eighth-norm Minkowski
selects a piece whose count is still \(\gg T\). For pure cubes on
positive roots no extra partition is needed.

For each \(g\ge G=M^\rho\), put
\(A_{g,\gamma}=\{x\in A:f(x)\equiv\gamma\bmod g\}\).
Only active rows containing at least two distinct roots are needed.
Since scores are distinct on the working piece, all their ordered
off-diagonal pairs have nonzero true score difference. Divisor
counting therefore gives
\[
 \sum_{g\ge G}\sum_{\gamma:\,|A_{g,\gamma}|\ge2}
        |A_{g,\gamma}|^2\ll_\eta M^\eta n^2.                    \tag{1}
\]
Divide the active rows into dyadic classes \(K\le |A_{g,\gamma}|<2K\).
There are \(O(\log M)\) classes; all sums below are over one such
class. This is a decomposition of the actual rows, not an
assumption that a newly retained set is light.

## 1. Light rows

Let \(V_*(\alpha)\) be the phase of the genuinely three-distinct
marked triples, displayed with their assigned signs, summed over
the witness divisors \(g\). This sum can overcount a marked tuple,
which is harmless for the upper. The total number of these triples
is \(\ll M^\eta K n^2\), by (1).

Choose as anchor \(a\) a position such that the other two
marked signs coincide, and write their exact signed subtotal as
\(t=\varepsilon_a f(a)+\varepsilon_b(f(b)+f(c))\). Put
\(r=\varepsilon_a+2\varepsilon_b\ne0\).
The common score residue gives
\[
                           g\mid t-r f(a).
\]
For any fixed \(t\), and \(a\) with \(t\ne r f(a)\), this
allows divisor-many moduli \(g\), while the known same-sign
binary sum of \(f(b),f(c)\) has divisor-many lifts. For the
exceptional equation \(t=r f(a)\), there is at most one actual
\(a\) by score injectivity; complete its same-sign binary
sum first and use \(g\mid f(b)-f(a)\ne0\) on the actual
distinct marked roots. This again costs only a divisor factor.
The same-sign binary sum bound follows from integral depression:
subtract its fixed constant, factor the sum of two odd depressed
cubics by the sum of their two coordinates, and solve the residual
quadratic. Our one-sign depressed-score choice makes the shifted
sum nonzero. The pure-cube positive-root case is the ordinary sum
of cubes factorization. Thus every exact Fourier coefficient of
\(V_*\) is \(O_\eta(M^\eta n)\).

By Parseval and the trivial bound by its total mass,
\[
   \|V_*\|_2^2\ll_\eta M^\eta K n^3,\qquad
   \|V_*\|_\infty\ll_\eta M^\eta K n^2 .
\]
Interpolation at \(8/3\) and Hölder against the remaining five
unrestricted one-root phases give
\[
 \#\{\text{marked actual collisions in this class}\}
       \ll_\eta M^\eta T^{5/8}K^{5/8}n^{13/8}.                 \tag{2}
\]
In particular \(K\le n^{3/10}\) makes the ratio to \(T\)
a fixed power smaller, since \(T\ge n^{5+\delta}\).
The exact light-row condition here is on the residue row
used for the particular witness \(g\).

## 2. Heavy rows and two even moments

For the \(K\)-class write \(F_{g,\gamma}=F_{A_{g,\gamma}}\) and
\[
 Z(\alpha)=\sum_{g,\gamma}|F_{g,\gamma}|^2,\qquad
 W(\alpha)=\sum_{g,\gamma}|F_{g,\gamma}|^4,\qquad
 V(\alpha)=\sum_{g,\gamma}
           F_{g,\gamma}^{\,j}\overline{F_{g,\gamma}}^{\,3-j},
\]
where \(j\) is the number of positive signs in the selected triple.
Here \(V\) enlarges the marked phase to all triples of a row,
including repetitions, which is allowed: its exact coefficient
against the appropriate remaining five-root phase is a nonnegative
integer count and contains every desired actual tuple. Pointwise
Cauchy gives
\[
                  |V|^2\le ZW,\qquad
 \|V\|_{8/3}\le\|Z\|_4^{1/2}\|W\|_2^{1/2}.                    \tag{3}
\]

The constant coefficient of \(Z\) is
\(\sum |A_{g,\gamma}|\ll M^\eta n^2/K\) by (1).
Every nonzero coefficient is at most a divisor factor times
the corresponding coefficient of \(|F_A|^2\), since it is built
from actual root pairs and a true nonzero score difference.
The fourth moment of the nonconstant part is therefore bounded
coefficientwise by the fourth moment of \(|F_A|^2\); at even
powers its nonnegative Fourier coefficients permit this comparison.
It follows that
\[
                       \|Z\|_4\ll M^\eta(n^2/K+T^{1/4}).       \tag{4}
\]

For \(W\), its constant coefficient is
\(\sum_{g,\gamma}\int|F_{g,\gamma}|^4\ll M^\eta n^2\)
by the uniform binary divisor fourth moment and (1).
Let \(W_g=\sum_\gamma |F_{g,\gamma}|^4\) on the \(K\)-class.
For nonzero \(t\), \(\widehat W_g(t)\) is supported on \(g\mid t\):
the two positive and two negative scores have the same residue.
Hence the nonzero squared norm of the sum is bounded by a
divisor factor times \(\sum_g\|W_g\|_2^2\).

The coarse cubic root lemma from the record note puts each
row \(A_{g,\gamma}\) in subpower-many arithmetic progressions
of pitch at least \(g^{1/3}\). Applying the affine record
bound to their index sets and Minkowski over the progressions
gives, with \(\epsilon_0>0\) the record height exponent,
\[
 \|F_{g,\gamma}\|_8^8
     \ll_{\epsilon_0,\eta}
         M^\eta (T/n^5)G^{-\epsilon_0/3}|A_{g,\gamma}|^5 .
\]
Here \(G=M^\rho\le M^3\), so the minimum with \(M\) in the
coarse pitch comparison still gives the displayed gain.
The record factor relative to the chosen piece's \(T/n^5\)
is valid because the piece retains a fixed fraction of the
original record norm. Taking fourth powers of the local norms,
then Minkowski for \(W_g\), gives
\[
 \|W_g\|_2^2\ll M^\eta (T/n^5)G^{-\epsilon_0/3}
       \left(\sum_\gamma |A_{g,\gamma}|^{5/2}\right)^2
  \ll M^\eta (T/n^4)G^{-\epsilon_0/3} K^2
       \sum_\gamma |A_{g,\gamma}|^2 .
\]
The last step uses \(\sum m_\gamma^{5/2}\ll
K^{1/2}\sum m_\gamma^2\) and \(\sum m_\gamma^2\ll nK\)
at each fixed \(g\). Summing and restoring the constant
coefficient yields
\[
                  \|W\|_2\ll M^\eta
                   \left(n^2+\sqrt T\,(K/n)G^{-\epsilon_0/6}\right).
                                                                  \tag{5}
\]

The exact marked count is at most \(\|V\|_{8/3}T^{5/8}\).
After dividing its squared bound from (3)–(5) by \(T^2\),
the four terms are bounded, up to \(M^\eta\), by
\[
 \frac{n^{1/4-3\delta/4}}{K},\qquad
 nT^{-1/4}G^{-\epsilon_0/6},\qquad
 n^2T^{-1/2},\qquad
 (K/n)G^{-\epsilon_0/6}.
\]
All give fixed power savings for \(K\ge n^{3/10}\);
for the last one use \(K\le n\).
Choose the divisor losses small against the fixed margins,
use \(n\ge M^\sigma\), and sum the dyadic classes. Together
with (2) this proves the marked upper \(O(T M^{-c})\) for
some fixed \(c=c(\rho,\epsilon_0,\sigma,\delta)>0\).

## Consequences and limit

The cut may be applied to all triples of the eight
actual roots, at only a fixed union cost. Combining it
with the original disjoint opposite-sign gcd cut gives
the \(<M^\rho\) gcd bound for **any two distinct
opposite-sign chords** in the original equality, even
if they share an endpoint. Each two nominally disjoint
or overlapping occurrences of a large prime divisor are
therefore excluded. In particular, in the
[four-exclusive-prime family](paired-both-open-four-exclusive-primes.md)
each large crossed prime is exclusive to its single
designated opposite-sign chord among **all** actual
opposite-sign pairs of the eight roots. The two may no
longer share a root or be re-paired across the two blocks
to retain that prime. All six pairwise gcds of the four
actual resultant factors within either block are small.

The same argument does not bound common large divisors
on two disjoint artificial pairs where at least one pair
has equal signs in the original equality. Such a mark
sees two potentially different score-residue rows, with no
three-root collision; the even-frequency argument above
applies to one common row, not to that disjoint signed
completion.
