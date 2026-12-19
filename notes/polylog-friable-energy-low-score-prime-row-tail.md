# A true-row tail for low-prime factors of the gap and sum

**A stretched-exponential relative bound on a specified set of rows,
not a fixed-power bound on S01.** The entire remainder where the true
mean below is smaller is left open.

Freeze \(2\le y\le C(\log H)^{3/2}\) and a genuine \(y\)-smooth stock
\(A\subseteq[1,H]\). Put \(L=\log H\),
\[
 P_h=\{x:x,x-h\in A\},\qquad r(h)=|P_h|,\qquad
 Q=\sum_{h\ne0}r(h)(r(h)-1),\quad R=H^{.22}.
\]
Use the true signed \(h\)-layer \(R\le r(h)<2R,\ h\ne0\).
For \(z\in P_h\), let \(N_{h,z}\) be the **whole** set of \(x\in P_h\)
with \(x\ne z\) and \(\gcd(x(x-h),z(z-h))=1\); let \(d=|N_{h,z}|\).
The two integer scores of such a word are \(k=x-z\ne0\) and
\(S=x+z-h>0\). With the full low bank
\(\mathcal P=\{p\text{ prime}:p\le\min(y,L^{1.2})\}\), write
\[
 w_p=\frac{\#\{x\in N_{h,z}:p\mid (x-z)(x+z-h)\}}d,\qquad
 M(h,z)=\sum_{p\in\mathcal P}w_p\log p .
\]
Take \(M=0\) if \(d=0\). This is the mean bank-radical logarithm of
the product of the two **actual scores** on one actual receiver row,
not the bank-part size of a physical smooth root.

For every fixed \(0<\delta<.66\), the true number of words on rows
with \(M(h,z)\ge(.34+\delta)L\) is
\[
 \ll Q\exp(-c_\delta L^{.9})                                \tag{1}
\]
for all sufficiently large \(H\), with \(c_\delta>0\). Constants
may depend on the frozen cutoff constant and on \(\delta\).

## A root count from repeated classes at fixed actual anchors

Fix distinct actual anchors \(x_1,\ldots,x_s\in P_h\), and write
\(F_h(X)=X(X-h)\).
For each \(p\in\mathcal P\), let \(b_p\) be the number of residues
\(z\bmod p\) for which \(F_h(z)\bmod p\) is a value attained by at
least two of the \(x_i\). Each repeated value gives at most two
roots modulo \(p\), including at \(p=2\). In particular,
\[
 b_p\le2\sum_{i<j}1_{p\mid D_{ij}},\qquad
 D_{ij}=(x_i-x_j)(x_i+x_j-h)\ne0 .
\]
Both factors are literal, and the second is positive on the stock.
A repeated value is charged to a colliding pair of actual anchors;
there is no extra choice of an owner for each prime.

If an actual compatible \(z\) has repeated-prime radical at least
\(H^\gamma\), for a fixed \(0<\gamma<1\), take the first product
of its distinct repeated bank primes reaching \(H^\gamma\). This is
a genuine squarefree \(q\in[H^\gamma,L^{1.2}H^\gamma]\).
At every \(p\mid q\), actual compatibility implies \(p\nmid z\):
otherwise a matching \(F_h(x_i)\) is zero and \(p\mid x_i(x_i-h)\),
contrary to the cross-shore coprimality. CRT gives at most
\(b(q)=\prod_{p\mid q}b_p\) relevant classes, retaining only the
unit classes. Each contains \(H^{1/3+o(1)}q^{-1/3}\)
possible smooth \(z\)'s. This is the elementary true-length
progression bound in the
[gap–sum note](polylog-friable-energy-gap-sum-rough-mismatch.md):
use a genuine divisor around \(H/q\) and the frozen Rankin count.
Here \(q<H\) for sufficiently large \(H\), and its progression bound
is uniform in the actual anchors and residue.

For any \(0\le \sigma\le1/3\), the resulting upper bound per anchor
tuple is
\[
 H^{\,1/3-\gamma(1/3-\sigma)+o(1)}
 \prod_{p\in\mathcal P}(1+b_p p^{-\sigma}).                 \tag{2}
\]
Indeed, weigh each possible \(q\) by \(q^{-1/3}\), use
\(q\ge H^\gamma\) for the factor \(q^{-(1/3-\sigma)}\), and
sum the remaining positive squarefree menu.

For \(s=O_\delta(L^{.1})\) use \(\sigma=.21\).
For each real \(D_{ij}\) of size at most \(2H^2\), splitting its
prime factors at \(L\) gives
\(\sum_{p\mid D_{ij}}p^{-\sigma}\ll L^{1-\sigma}\):
below \(L\) one can sum over all integers, and above \(L\) there
are \(O(L/\log L)\) factors. Thus the logarithm of the product
in (2) is \(O_\delta(L^{.99})=o(L)\), with no lower bound on the
primes in the bank. At \(\gamma=.98\) the exponent per anchor
tuple is \(.2124666\ldots<.22\).
For fixed \(s\) one may instead take \(\sigma=0\):
each \(D_{ij}\) has \(O(L/\log L)\) distinct prime factors,
so the exponent in (2) is \((1-\gamma)/3+o(1)\).

## Producing the repeated primes on the same row

Discard rows with \(d<L^2\) at once. There are \(O(Q/R)\) receiver
rows in the layer, so their total cost is \(O(QL^2/R)\).
For each remaining row the sampling below is uniform with replacement
**inside its actual** \(N_{h,z}\). Coincident samples cost
\(O(s^2/d)=o(1/s)\) for the growing sample sizes used here.

Set \(\eta=\delta/4,\ \omega=\delta/16\), and
\(t=\lceil C_\eta L^{.1}\rceil\) with a fixed sufficiently large
constant. Split the mean into the three classes of \(w_p\):
\[
 w_p\le 1/t,\qquad 1/t<w_p<\omega,\qquad w_p\ge\omega ,
\]
which are disjoint once \(H\) is sufficiently large.

* If the first class contributes at least \(\eta L\), use \(t\) samples.
  A prime with \(w_p\le1/t\) appears at least twice with probability
  \(\gg t^2w_p^2\), by the exactly-two term. Weighted Cauchy,
  \(\sum_{p\in\mathcal P}\log p\ll L^{1.2}\), and the choice of
  \(C_\eta\) give expected repeated-radical logarithm at least
  \(2L\).
* If the second class contributes at least \(\eta L\), its support has
  logarithmic size at least \(\eta L/\omega=4L\).
  With a fixed sufficiently large multiple \(s\) of \(t\), every
  such prime appears at least twice with probability at least \(.8\),
  so the expected repeated-radical logarithm is at least \(3.2L\).
* Otherwise the third class contributes at least \((.34+\delta/2)L\),
  so its support is at least that large. Use a fixed number
  \(s_0(\delta)\) of samples; for \(w_p\ge\omega\) the repeat
  probability can be made uniformly close enough to \(1\) that
  the expected logarithm exceeds \(\gamma' L\) by a fixed multiple
  of \(L\), where \(\gamma'=.34+\delta/4<1\).

In each case the repeated radical is that of actual compatibilities
\(p\mid F_h(x_i)-F_h(z)\); its logarithm is at most \(O(sL)\)
from the product of the \(s\) true nonzero differences.
An expected logarithm exceeding the target by a fixed multiple of
\(L\) therefore gives an \(\gg_\delta1/s\) fraction at or above
the target; removing coincident samples preserves that fraction.
Use target \(.98L\) in the first two classes, and \(\gamma'L\)
in the third. These stars are all on the same real row; no
independence is assumed between the primes in any sampled word.

## Returning to the original row mass

Within each class write \(U=\sum d\) for the word mass of the retained
rows. Hölder and the \(O(Q/R)\) **true** row menu give at least
\[
 \frac{c_\delta}{s}\,\frac{U^s}{(O(Q/R))^{s-1}}
\]
qualifying ordered stars with distinct anchors. Conversely the
menu of anchors, keeping the same real \(h\), has size at most
\(\sum_h r(h)^s\ll (2R)^{s-2}Q\). The count in (2) pays for
the common actual \(z\) at each such tuple.

If its exponent is \(\nu<.22\), these two estimates imply
\[
 U/Q\ \ll_\delta\bigl(s H^{\nu-.22+o(1)}\bigr)^{1/s}.
\]
The \(o(1)\) is uniform over the tuple, before taking the root.
Here \(\nu=.2124666\ldots\) and \(s=O_\delta(L^{.1})\)
in the first two classes, giving the saving in (1).
In the third \(\nu=(1-\gamma')/3=.22-\delta/12\) and \(s=s_0\)
is fixed, giving a fixed power. The cold-row cost is smaller.
This proves (1); the growing \(s\)-th root is why (1) itself is
not a fixed-power statement.

For finite nonemptiness of the row condition, let \(H=8192,\ y=23\),
\(h=510\), and take the union of the eight genuine pairs with
larger roots
\[
 4624,4641,4675,4760,4830,6318,6647,7800
\]
and smaller roots obtained by subtracting \(510\). This stock has
\(r(h)=8\). At \(z=6647\), the actual compatible larger roots are
\(6318,7800\), with low-bank radicals \(35,77\) respectively,
so \(M/L=\log(35\cdot77)/(2\log8192)=.43831\ldots\).
This only illustrates the row predicate, not the large-star count.

This is not the older [bank tail on a physical root](polylog-friable-energy-stretched-prime-bank-tails.md)
or the [fixed marked CRT orbit](polylog-friable-energy-marked-crt-multiple-anchors.md).
Here the prime factors in the hypothesis are from the two integer
scores, the labels used in the upper bound are recovered from
repeated values of one exact quadratic on distinct actual anchors,
and neither a prescribed mismatch window nor a global common prime
label is required. No lower bound on \(M\) for the rest of S01 is
proved.
