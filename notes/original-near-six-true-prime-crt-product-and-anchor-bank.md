# Two genuine prime-chord factors and a common-anchor moving-prime bank

**Conditional on the strong near-six low-fold core; the unrestricted
moment remains open.** Let \(f\) be a fixed integral cubic, let \(X\)
be an actual integer set of size \(n\) and height \(n^{O(1)}\),
write \(S=f(X)\), and assume \(|kS|\le n^{2+o(1)}\) for each fixed
\(k\). Write \(Y=S+S\); the scalar fourth moment gives
\(|Y|=n^{2+o(1)}\). The following uses the
[typical prime powers theorem](https://github.com/Su-long-ai/math/blob/61206379/checkpoints/original-typical-prime-powers-by-physical-extrapolation.md),
including its true integer, rather than formal-address, projection.

There exist distinct ordinary primes \(p,q\in[n/8,n/4]\) and
two sets \(A_p,A_q\) of genuine normalized one-chord readings,
with exact coprime residue injectivity on the respective cross
primes, such that
\[
              B=p A_p+q A_q,\qquad |B|=n^{2-o(1)}
\]
is a direct product and \(S\) is covered by \(n^{o(1)}\) translates
of \(B-B\). One such chart contains \(n^{1-o(1)}\) actual roots,
on which fixing either address coordinate leaves only polylogarithmically
many roots. Moreover one prime \(p\) and one actual root \(y_0\)
can be fixed for a bank of \(n^{1-o(1)}\) moving ordinary primes
on the same raw alphabet. For \(n^{1-o(1)}\) actual \(x\), there are
\(n^{1-o(1)}\) of these \(q\)'s with
\[
  f(x)-f(y_0)=p e+q e_q,\qquad
         e\in D_p-D_p,\quad e_q\in D_q-D_q,                         \tag{1}
\]
and the chosen \(e\)'s take \(n^{1-o(1)}\) distinct values for
each such \(x\). Here
\[
 D_r=\{(f(u)-f(v))/r:\ u,v\in X,\ u\equiv v\bmod r,\ f(u)\ne f(v)\}.
\]
There is no replacement of actual roots by arbitrary residues.

## 1. One-prime and cross-prime supply

At any \(r\in[n/8,n/4]\), pigeonhole and Cauchy yield
\(\sum_b |X_b|^2\ge n^2/r\) for the genuine raw residue groups.
The nonzero score qualification removes at most \(3n\) ordered pairs
because an exact value of the cubic has at most three raw preimages.
A fixed nonzero score difference has at most \(n^{o(1)}\)
representations: its signed raw difference divides it, and a fixed
nonzero raw difference leaves a nonconstant quadratic polynomial in
the other root. Therefore \(|D_r|\ge n^{1-o(1)}\).

For almost all such primes \(r\) the true inventory
\(|(lY-lY)\cap r^2\mathbb Z|\le n^{o(1)}\) for each fixed \(l\).
It follows that \(|kD_r-kD_r|\le n^{1+o(1)}\) uniformly on a good bank.
Indeed \(r(kD_r-kD_r)\subset kY-kY\). Within a prescribed residue
class modulo \(r\) of the normalized sumset, subtract one true
representative: after multiplication by \(r\) all differences
are true multiples of \(r^2\) in a doubled fixed fold. There are
\(r\) classes. Thus \(D_r\) itself has subpower doubling, with genuine
polynomial height.

For every such \(r\), apply typical prime powers with exponent
\(h=1,\ \beta=1\) to the genuine \(D_r\). The assertion that
\(|D_r\bmod t|\ge n^{1-o(1)}\) for almost every prime \(t\) in the
same dyad holds uniformly in the admissible \(r\)'s: otherwise for
a fixed positive tolerance choose a violating \(r=r(n)\) along a
subsequence, contradicting the theorem on that moving sequence
of genuine sets. A diagonal tolerance gives \(o(1)\) in the power.
Count the ordered bad pairs \((r,t)\), and then their reversals.
We can fix one \(p\) for which both directions are good for almost
every \(q\). For each such \(q\), take actual representatives
\(A_p\subset D_p\) modulo \(q\) and \(A_q\subset D_q\) modulo \(p\).
The CRT proof of directness is literal: reduce a proposed sum
equality modulo \(q\) to identify the \(A_p\) term, and modulo \(p\)
for \(A_q\).

We may also choose \(p\) and this bank of \(q\)'s typical for raw
residue occupancy. Across all \(r\) in the dyad, the count of
distinct-root raw congruence pairs is \(O(n^2)\) by divisors
of the actual nonzero difference of height \(n^{O(1)}\).
The number of primes is \(\asymp n/\log n\). Thus almost all
\(r\)'s have \(\sum_b |X_b|^2\le O(n\log^3 n)\). Discarding the
raw classes of occupancy above \(\log^4 n\) discards \(O(n/\log n)\)
roots at such an \(r\). The actual \(D_r\)'s need not themselves
be recomputed on the purged raw sets.

## 2. True product cover and single-axis fibre bound

Every \(B+s\), \(s\in S\), lies in a fixed fold of the original
score set, so \(|B+S|\le n^{2+o(1)}\). A maximal disjoint family
\(\{B+s_i:s_i\in S\}\) has \(n^{o(1)}\) members. Every remaining
\(s\) intersects a member after translation, equivalently
\(s\in s_i+B-B\). Delete the large-occupancy raw classes at both
chosen primes before choosing the chart with a large true
subalphabet; \(n-o(n)\) roots remain.

Inside one such chart with translation \(s_i\), write
\(f(x)=s_i+p a+q b\) with
\(a\in A_p-A_p,\ b\in A_q-A_q\); choose an actual address for each
root, without needing \(B-B\) to be proper. A fixed \(a\) prescribes
the actual residue \(f(x)\bmod q\), hence at most three raw
residue classes mod \(q\) for all large \(q\). Each such class has
polylogarithmic occupancy after the purge. The other axis is
symmetric. In fact the same argument works when fixing \(a\bmod q\)
or \(b\bmod p\), respectively. This does not upper-bound the total
occupancy by a power: a diagonal graph has tiny axis fibres.

## 3. A common anchor and distinct first-prime quotients

Fix the prime \(p\) with a density-one bank of good \(q\)'s from
§1. For each \(q\) choose its own true product \(B_q\) as above.
Cauchy on the actual **positive overlap counts** gives
\[
 \begin{split}
 |B_q|\,\#\{(x,y)\in X^2:f(x)-f(y)\in B_q-B_q\}
 &\ge \sum_{x,y}|(B_q+f(x))\cap(B_q+f(y))|\\
 &\ge (n|B_q|)^2/|B_q+S|.
 \end{split}
\]
Hence each such \(q\) has \(n^{2-o(1)}\) actual pairs. Purge large
raw residue classes at the fixed \(p\) first, retaining the same
estimate with \(n-o(n)\) instead of \(n\). After this, pairs with
\(p\mid f(x)-f(y)\) cost \(O(n\log^4 n)\) per \(q\), since each \(y\)
allows at most three small raw residue classes. Summing the remaining
pairs over the bank and averaging over \(y\) gives one actual \(y_0\)
with \(n^{2-o(1)}\) incidences \((x,q)\), hence \(n^{1-o(1)}\) actual
\(x\)'s having \(n^{1-o(1)}\) such \(q\)'s each.

For fixed \(x\), choose one true representation (1) per available
\(q\). If \(e\) is fixed, then
\(f(x)-f(y_0)-pe\) is a nonzero polynomial-height integer (its
residue mod \(p\) is nonzero), and every associated \(q\) divides
that same integer. There are at most \(O(1)\) divisors in the
prime dyad. This proves the distinctness claim. By selecting
one \(x\) per score class mod \(p\), still \(n^{1-o(1)}\) roots,
the sets of pure integer values \(f(x)-f(y_0)-pe\) for different
\(x\)'s are disjoint. Thus even their total physical quotient
support contains \(n^{2-o(1)}\) distinct nonzero integers, each
genuinely realized by a moving-prime pair-of-chords displacement.

**Boundary.** The normalized \(D_p,D_q\) are low-fold integer
sets, not known convex progressions or short intervals. Product
properness and low axis occupancy do not exclude a diagonal
subalphabet. Nor is a difference of two true normalized chords
a single normalized true chord, so the prior first-power
one-chord Gram estimate cannot be substituted in the last
physical quotient count. These are concrete mixed-fibre and
cross-prime gaps, not fixed-order PTE supply.

The [finite receipt](../experiments/original-prime-crt-product-receipts.py)
checks literal normalized chord origins, CRT directness, overlap Cauchy,
and true represented pairs under a planted common anchor. It is not a
numerical inference of the asymptotic prime or low-fold supply.
