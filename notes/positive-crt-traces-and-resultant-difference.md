# Positive CRT traces and a resultant off-diagonal at the actual fifth-power threshold

For small moduli there is a direct **unweighted** argument behind the
[mixed short traces](anchored-crt-squares-at-fifth-threshold.md). Finite
Schatten positivity supplies new orderings, including two actual
same-level resultants with independently controllable congruences.
It does not remove repeated residue vertices or give the remaining arithmetic upper.

Let \(F(\alpha)=\sum_{x\in A}e(\alpha P(x))\), \(n=|A|\), \(M\le n^C\), and suppose
\(T=\int |F|^8\ge n^{5+\delta}\). The results hold uniformly for an integral
cubic of polynomial coefficient height. All moduli below are prescribed
positive integers; on a fixed group of axes they may be chosen independently
of the input. Taking small products makes the previously proved \(M^\eta n^5\)
discarded exact branches negligible.

## 1. Two arbitrary partitions and the actual shorter trace

Partition the actual roots by **any** two maps \(\phi,\psi\) with respectively
at most \(p,q\) labels. Form \(U_{ij}=\sum_{\phi(x)=i,\psi(x)=j}e(\alpha P(x))\).
The constant left and right unit vectors give
\[
             \|U\|_{\rm op}\ge |F(\alpha)|/\sqrt{pq}.
\]
Consequently for \(k=1,2,3,4\),
\[
       \int |F|^{8-2k}\operatorname{tr}((UU^*)^k)\ge T/(pq)^k.       \tag{1}
\]
By exact integration the left side is a count of actual eight-root
tuples with an alternating \(2k\)-walk in the two partitions and
\(8-2k\) unconstrained roots, not just a bound on residue tuples.
Each expanded summand has coefficient one. Parallel actual edges
are kept inside \(U_{ij}\), not replaced by one root.

If \((pq)^k\le n^{\delta-\rho}\) for fixed \(\rho>0\), the
\(O(M^\eta n^5)\) tuples with repeated scalar scores may be discarded,
uniformly in both partitions. For \(k=1,2,3\) the zero signed subtotal
also costs \(O(M^\eta n^5)\) or less: for \(k=1,3\) its two-slot
complement has equal scores, and for \(k=2\) both four-slot subtotals
vanish, at an \(O(M^\eta n^4)\) cost. This removes the subpower
typical-modulus loss and the hypotheses on degree normalization in the
small-modulus statement; it does **not** supply the nonbacktracking or
simple-vertex improvements at large moduli where the absolute repeat
budget is larger than the lower bound.

Products of such even traces are pointwise nonnegative and may be used
with any split of a total of four positive/negative pairs. For example
use the \(k=2\) trace twice, once for \((p,q)\), once for \((r,s)\). This
gives \(T/(pqrs)^2\) exact paired squares, including when some of the
different traces' maps coincide. Each square's subtotal is the
opposite of the other's in the original equation. In particular pure
cubic squares for the same two coprime moduli have both resultants
divisible by \((pq)^2\), and common exact subtotal divisible by \(pq\).

## 2. A small-modulus partial transpose gives a genuine fixed-level off-diagonal

Use three arbitrary maps with \(p,q,r\) labels, write
\(V_{abc}\) for the sum of the phases of the actual roots in that cell,
and set
\[
    H_{(b,c),(b',c')}=\sum_a\overline{V_{a,b',c}}V_{a,b,c'}.
\]
This is Hermitian. Its constant unit vector gives
\[
   \|H\|_{\rm op}\ge\langle {\bf1}/\sqrt{qr},H{\bf1}/\sqrt{qr}\rangle
       =(qr)^{-1}\sum_a\left|\sum_{b,c}V_{abc}\right|^2
       \ge |F|^2/(pqr).
\]
Thus \(\int\operatorname{tr}(H^4)\ge T/(pqr)^4\).
The direct expansion, with indices \(i\) cyclic mod 4, labels the
actual roots as
\[
       x_i:(a_i,b_i,c_{i+1}),\qquad
       y_i:(a_i,b_{i+1},c_i).
\]
This is the [partial-transpose pattern](crt-partial-transpose-octagons.md),
now at the \(n^{5+\delta}\) threshold, with repeated residue vertices
allowed. If \((pqr)^4\le n^{\delta-\rho}\), the repeat budget removes
all repeated actual scalar scores without loss of order.

Take the maps now as residues modulo pairwise coprime \(p,q,r\).
Orient the two blocks as \(B=(x_0,x_2;y_1,y_3)\) and
\(B'=(y_0,y_2;x_1,x_3)\). Their exact levels agree, their ordinary
and square defects and common score are multiples of \(qr\), and their
two cross-resultants are multiples of \((qr)^2\). The two blocks also
have corresponding equal residues modulo \(p\), even if a \(p\)-row
is repeated. Therefore
\[
             p(qr)^2\ \mid\ R(B)-R(B').
\]
We may remove \(R(B)=R(B')\) at the known absolute \(M^\eta n^5\)
cost, and their common level zero at \(M^\eta n^4\).
This gives an actual unequal pair, not two separate local lifts.
There is no claim that either resultant is a \(p\)-unit in the
unpinched proof.

## 3. The link to adaptive arithmetic curves is an exclusion, not a covering

For primes in fixed power-sized ranges \(p\asymp n^a,q\asymp n^b,r\asymp n^c\),
put \(s_0=a+b+c\) with \(4s_0<\delta\). Summing the lower over the
\(\gg n^{s_0}/(\log n)^3\) available prime triples yields
\(\gg T n^{-3s_0}/(\log n)^3\) labelled surviving tuples.
Expose \(x_1,y_1,x_2,y_2,x_3\), hiding \(x_0,y_0,y_3\).
All three moduli are divisor-many given these five actual roots:
\(p\mid x_1-y_1,\ q\mid x_2-y_1,\ r\mid x_1-y_2\),
and all these actual differences are nonzero. This fact is independent
of the unexposed resultants.

The [adaptive curve bound](two-resultant-curves-from-five-anchors.md)
therefore gives \(O(M^\eta (1+J)n^5)\) over all prime labels for
any \(J\)-curve list of its prescribed types supplied **after**
these five actual roots and the prime triple. The irreducible
anchor correction keeps its same order because the same divisor
budget applies to the exposed roots. It follows that such lists
of size \(J\le n^{\delta-3s_0-\rho'}\), with fixed \(\rho'>0\),
can be avoided altogether. A special case is an adaptive interval
of resultant differences, of width \(Jp(qr)^2\): the congruence
means it contains \(O(1+J)\) exact possible resultant differences.
An exclusion of readily supplied short lists is not a way to produce
a small list covering the unrestricted off-diagonal. No such covering,
or upper on the diffuse matched remainder, has been proved here.
