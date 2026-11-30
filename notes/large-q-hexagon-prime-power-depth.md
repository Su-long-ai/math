# Actual q-power depth in the forced large-q six-root cycle

Work in the [locked six-root alternative](locked-q-row-octagons-or-large-q-hexagons.md),
with all three \(q\)-contacts **ordinary**, on six distinct
actual roots. Here \(M\asymp n^2\), \(p\asymp P=n^a\),
\(q\asymp Q=n^b\) with \(b=1/2+\beta\), and \(a,\beta>0\)
small. The required labelled lower is
\(T/(nP Q^2)\), up to subpower and log factors, where
\(T\ge n^{5+\delta}\). Use the original light root sets
for \(p,q,pq\), whose caps are \(n/P,n/Q,n/(PQ)\) up
to subpower losses. This note removes real deep-prime
subfamilies and identifies a forced horizontal-energy
condition on a possible remaining deep sector. It does
not bound the general all-depth-one cycle.

Write \(h_i=x_i-y_i\) for the three directed nonzero
true \(q\)-gaps, and \(v_i=f(x_i)-f(y_i)\) for their exact
real integer scores, with \(v_1+v_2+v_3=0\). Assume the
[critical-derivative cut](large-q-hexagon-actual-cap-banks.md#1-the-three-true-q-derivatives-can-be-distinct-units)
has made \(f'(r_i)\) a unit on each actual \(q\)-row \(r_i\).
The exact difference quotient is congruent to \(f'(r_i)\)
modulo \(q\), so
\[
                           v_q(h_i)=v_q(v_i).             \tag{1}
\]
Consequently the minimum of the three valuations is
attained at least twice: otherwise the single term of
smallest valuation could not cancel in the exact sum.
In particular any two depth-\(j\) contacts force all three
at depth at least \(j\). Also \(q^4>M\) eventually, so
no nonzero ordinary gap has depth four. The assertions
below count actual labelled cycles, not modular tuples.

## 1. Unconditional removal of three simultaneous q³ contacts

Fix \(p,q\) and the three cyclically ordered \(p\)-rows.
If every \(h_i\) is divisible by \(q^3\), each possible
length lies in one prescribed integer residue class modulo
\(p q^3\). Put \(L=1+M/(P Q^3)\), so each length has
\(O(L)\) candidates in its full range. The first actual
chord has \(O(M^\eta (n/P)L)\) choices: choose one root in
its light \(p\)-row and then its actual mate from the specified
\(p q^3\)-cell, using physical integer spacing for the latter.
Expose this whole first edge and keep its exact nonzero
score \(v_1\).

In normalized depressed coordinates \(f(x)=x^3+kx\), choose
the remaining true lengths \(h_2,h_3\) from the actual
congruences and use the exact binary center norm
\[
3 h_2 S_2^2+3 h_3 S_3^2
  =-4v_1-(h_2^3+4kh_2)-(h_3^3+4kh_3),\qquad S_i=x_i+y_i.
\]
If its right side is nonzero, the uniform binary norm
bound gives divisor-many actual lifts per pair of lengths.
When it is zero, the lengths satisfy
\((h_2+h_3)(h_2^2-h_2h_3+h_3^2+4k)=-4v_1\ne0\),
so they themselves admit only divisor-many choices. For
each, choose one actual marked root in its light \(p\)-row
and solve for the other center in the nonzero homogeneous
binary norm. This costs at most \(M^\eta n/P\) per first
edge. The same treatment applies to a fixed general cubic
by the integral affine depression, omitting fixed affine
rescale primes as usual. All root heights in these coordinates
remain polynomial and the actual integer pitch bound costs
only a fixed factor.

Thus, summing \(O(P^3)\) cyclic row choices and \(O(PQ)\)
actual labels, the full all-depth-three contribution is at most
\[
       O_\eta\bigl(M^\eta[nP^3 Q L^3+n^2P^2 Q L]\bigr).     \tag{2}
\]
In the small \(a,\beta\) critical window \(M/(P Q^3)\)
is a positive fixed power of \(n\), and (2) is
\(O(M^\eta[n^7/Q^8+n^4P/Q^2])\). Its two ratios to the
forced lower are at most \(M^\eta n^{a-\delta-6\beta}\)
and \(M^\eta n^{2a-\delta}\), up to logarithms.
In particular we can remove **any two** depth-three edges
before using the lower, since two imply the third by (1).
No ordinary length window has been supplied: the length
candidate budget here comes entirely from genuine prime
power divisibility and the integer height range.

## 2. Common q² depth forces actual ordinary energy and popular gaps

Let \(r(h)=\#\{(x,y)\in A^2:x-y=h\}\) for genuine
nonzero ordinary differences, and
\(E_{\rm ord}^*=\sum_{h\ne0}r(h)^2\). For each actual
\(q\) write \(W_{q^2}=\sum_{0\ne h:\ q^2\mid h}r(h)\).
If all three true gaps have depth at least two, expose any
two actual \(q^2\)-edges. The third score is determined
and nonzero, so it has divisor-many actual binary lifts.
Recover \(p\) from any true nonzero own gap of the resulting
cycle; one does **not** freely sum that prime. Hence this
sector has upper \(O(M^\eta\sum_q W_{q^2}^2)\). Cauchy
on the true ordinary lengths gives
\[
\sum_q W_{q^2}^2
  \ll M^\eta (1+M/Q^2) E_{\rm ord}^* .                    \tag{3}
\]
In fact the energy on the right need only include actual
\(h\)'s with a square divisor \(q^2\) from the band: each
such nonzero \(h\) has boundedly many eligible primes
(and at the strict supercritical scale at most one).

Thus if common depth two carries a positive proportion
of the forced lower, it forces genuine ordinary energy
\[ E_{\rm ord}^*\gg M^{-\eta}\frac{T}{nMP} \]
with logs absorbed and in the critical range \(M/Q^2\gg1\).
In particular ordinary near-Sidon energy
\(E_{\rm ord}^*\le n^{2+\delta-a-\xi}\) prunes this branch
with a fixed margin, without assuming low \(T_6\).
This is a necessary ordinary-energy condition if the deep
branch survives, not a universal bound for ordinary energy.

There is also a direct stronger conclusion on the **actual
lengths present**. If the count is restricted to two
prescribed slots whose true lengths have \(r(h)\le n^\lambda\),
then each such bank has at most \(O((M/Q^2)n^\lambda)\)
actual edges per \(q\). Exposing these two edges and
completing the third gives \(O(M^\eta M^2 n^{2\lambda}/Q^3)\)
for this mark. Relative to the forced lower this is
power-small if \(2\lambda+a<b+\delta\). Thus a surviving
common-depth-two cycle can be required to have **at least
two** gaps of ordinary popularity exceeding
\(n^{(b+\delta-a)/2-\xi}\). Similarly one low-popularity
bank paired with the true unrestricted ordinary \(q\)-bank
size \(O(M^\eta n^2/Q)\) bounds the one-low mark by
\(O(M^\eta n^2 M n^\lambda/Q^2)\). This is negligible
if \(\lambda+a<\delta\), so all three can be required to
have ordinary popularity exceeding \(n^{\delta-a-\xi}\).
These are ordinary multiplicities on the same actual input,
not representation counts in an auxiliary model.

## 3. One q³ contact under a milder ordinary-energy bound

For a single possible depth-three edge, put
\(W_{q^3}=\sum_{0\ne h:\ q^3\mid h}r(h)\). Across all
band primes there are \(O(M/Q^2)\) candidate true lengths
counted with labels, since for each \(q\) there are
\(O(M/Q^3)\) signed nonzero multiples. Each actual length
carries at most boundedly many labels. Hence
\[ \sum_q W_{q^3}\ll M^\eta\sqrt{(M/Q^2)E_{\rm ord}^*}. \]
Choose the actual deep edge, one unrestricted actual
\(q\)-edge (size \(O(M^\eta n^2/Q)\) per \(q\)), and
complete the third exact nonzero score by divisors. Append
\(p\) from genuine ordinary gaps. This gives the upper
\[
                     O(M^\eta n^2\sqrt{M E_{\rm ord}^*}/Q^2).
                                                               \tag{4}
\]
It is negligible at critical height if
\(E_{\rm ord}^*\le n^{2+2\delta-2a-\xi}\). Combining
(3) and (4), an ordinary near-Sidon input in the smaller
threshold of §2 can have at most one depth-two contact
and no depth-three contact in the remaining family. The
same approach for one depth-two edge uses candidate
length support \(M/Q\) instead, leading at near-Sidon
scale to \(n^4/Q^{3/2}\), a loss of about \(n^{1/4}\)
over the needed size. No such one-depth-two prune
follows from (3) or (4).

## 4. A genuine depth-one barrier to added ordinary Hensel digits

The [existing primitive integer hexagon](genuine-primitive-crt-hexagon-family.md)
already witnesses failure of deterministic second-digit
ordinary alignment at the actual large-
\(q\) scales. In its homogeneous quadratic parametrization
choose \(t=pT_0\asymp n\), \(s=qS_0\asymp t/100\), with
\(T_0,S_0\) primes distinct from the band primes as there;
this permits \(p\asymp n^a,q\asymp n^{1/2+\beta}\) and
root height \(M\asymp n^2\). Take the three \(q\)-edges
\((X_1,Y_3),(X_2,Y_1),(X_3,Y_2)\) in that order. Their
actual lengths are
\[
          -2380 st-402s^2,\quad 546st+804s^2,\quad
                             -230st-402s^2.
\]
Thus all three are of **exact depth one** at \(q\) outside
a fixed set of primes. Their common row residues modulo
\(q\) are \((674,3370,4718)t^2\); their squares are pairwise
distinct and nonzero outside another fixed set of primes.
So these are genuine noncritical, derivative-separated
contacts. Nevertheless the ordinary signed total is
\(-2064st\), of depth exactly one too. The signed square
defect has first \(s\)-term \(-72\cdot23590 st^3\), also
of depth one after omitting its fixed exceptional primes.
The true scalar total is exactly zero by the original
identity. The [finite regression](../experiments/large_q_hexagon_prime_power_checks.py)
checks the two ordinary valuations in addition to the exact
cubic identity, at both a split and an inert prime.

This example is pointwise, not a large sixth moment. It
shows that distinct unit first derivatives, the cyclic
integer row matchings and exact zero cubic score cannot
force either a zero ordinary or a zero square second-place
Hensel digit. An average argument that uses more than
those deterministic congruences is still needed in the
unmarked large-\(q\) branch.
