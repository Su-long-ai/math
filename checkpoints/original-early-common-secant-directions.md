# A genuine mixed secant: common direction chosen by early source roots

**Original unrestricted eighth moment open.** Let \(X,g,T,L\)
be as in the [rectangle and cone estimates](../notes/original-mixed-chord-rectangle-cone.md).
The scalar equation here is the original integer equality
\(\sum_i g(x_i)=\sum_i g(y_i)\). All four ordered source-target
pairs use the **same** direction \(\lambda\) in
\(\mathbb P^1(F)\), \(F=\mathbb Q\) or \(F=\mathbb F_p\),
and must pass
\[
      \sum_{i=1}^4 P_\lambda(x_i,y_i)=0,\qquad
 P_\lambda=(3x_i^2+\kappa)(y_i-x_i)-\lambda(y_i-x_i)^3
\]
where the right hand expression defines the value on slot \(i\);
at infinity use just \((y_i-x_i)^3\).
Indeed the chord polynomial on the cubic, from the source at 0
to the target at 1, equals \(t(t-1)(B_{\rm tot}t-A_{\rm tot})\)
by the true balance. This enlarged test includes tangencies,
zero readings and rulings. We do not give a ruling an invented
unique return. A fixed permutation is harmless, as is taking a
union over the boundedly many orientations.

Write \(R=1+T/n^5\). For each input of polynomial height, **all**
of the following hold on the same set of all but a vanishing fraction
of primes \(p\asymp n\). No restriction on integer lifts is required,
and the choice functions may use \(p\). The rational version uses
\(M^{o(1)}\) losses without a prime.

* A constant direction, or even an arbitrary choice local to
  each individual pair based on its own source, costs
  \(\lesssim n^5\) by (1)–(2) of the note. In the latter case
  the four directions can differ, so it is a mixed polynomial
  test rather than one third point.
* A **common** direction \(\lambda=\lambda(x_1)\) used in all four
  slots captures at most
  \[
                       \boxed{ W_1\lesssim n^5 R^{1/4}. }             \tag{1}
  \]
  Thus a single such rule accounts for at most
  \(n^{-3\delta/4+o(1)}\) of a stock \(T\ge n^{5+\delta}\).
* A common direction \(\lambda=\lambda(x_1,x_2)\) captures at most
  \[
                       \boxed{ W_2\lesssim n^5 R^{1/2}. }             \tag{2}
  \]
  This applies at typical primes simultaneously to **every**
  rule. In the rational proof here use at most \(O(n)\)
  distinct values; for arbitrary rational menus on the positive
  recut see the [full-source surface argument](original-single-secant-source-weighted-surfaces.md).
  That argument also gives a bank-average transfer for a whole
  source, with an extra determinant term. We do not replace its
  whole-source hypothesis by a one-root hypothesis without proof.

## Proof

For (1) group sources according to their chosen direction, writing
\(S_\lambda\) for each class. Split the classes into logarithmically
many scales \(m/2<|S_\lambda|\le m\), with \(1\le m\le n\)
(up to an endpoint constant). Write \(K=n/m\), so there are at
most \(2K\) classes in a scale. Use the mixed pair sums of the note
and normalized Haar integrals. By (1)–(2) there and disjointness,
\[
 \sum_{\rm scale}\|G_{\lambda,S_\lambda}\|_4^4
 \lesssim n^2 m^2 n + Z(X) m^3 n
             +n^2m^2\sum_{\rm scale} Z(S_\lambda)
 \lesssim n^5/K^2.
\]
In particular the heavy raw residue cost is paid **once**.
The count is the sum of the integrals of
\(G_{\lambda,S_\lambda}G_\lambda^3\); therefore by Hölder,
using (5) of the note on the same directions, this scale costs
\[
   \lesssim (n^5/K^2)^{1/4}
       \min(K n^5,\ T+K n^4)^{3/4}
   \lesssim n^5 K^{-1/2}\min(K,R)^{3/4}
   \le n^5 R^{1/4}.
\]
The loss from summing the scales is harmless.

For (2), partition \(X^2\) into \(S_\lambda\). By Cauchy and
(5)–(6) of the note the count is at most
\[
 \Big(\sum_\lambda\|K_{\lambda,S_\lambda}\|_2^2\Big)^{1/2}
 \Big(\sum_\lambda\|G_\lambda\|_4^4\Big)^{1/2}
 \lesssim (n^3 n^2)^{1/2}(T+n^5)^{1/2}.
\]
Both arguments work for lists of length \(J\) at a cost \(J\)
by enumerating the positions. A bounded marking of the original
octets can be retained by absolute value; neither proof estimates
a marked fourth norm by cancelling signs.

## A true-height consequence

This paragraph is over \(\mathbb Q\), **not** about choosing a small
integer representative for a field element. Suppose a reduced
projective direction \([a:b]\), testing \(bA_{\rm tot}-aB_{\rm tot}=0\),
has height at least \(H\). Then there are just
\(O_f(J)\), \(J=1+M^3/H\), possible true vectors
\((A_{\rm tot},B_{\rm tot})=j(a,b)\).
For a one-source class of size \(m\), each vector costs
\(\lesssim (mn)^{1/2}n^3\) by the restricted (3) of the note and
Hölder on the two label coordinates. Summing over classes gives
\(\lesssim J n^{9/2}\). For a two-source class of size \(m\),
(7) and Cauchy give \(\lesssim n^3\sqrt m\) per vector, or
\(\lesssim J n^5\) in total with no limit on the number of directions.
This is an alternative to (1)–(2) useful when the named projective
height is large, not a bound on how often heights are large.

## Missing supply and falsifiable next test

In the [native two-reading cell](original-two-true-secant-readings-fifth-scale-decoder.md)
the first two binary scores agree additionally mod \(p\).
The available inventory may be only \(T/(p n^{o(1)})\).
Dropping the native binary mark before applying (1) or (2)
loses the factor needed to contradict such an inventory. Nor is
a rule seeing the whole source automatically a short list at
one early coordinate.

A concrete sharper test is to keep that mark. For each direction
form \(G_\lambda(\theta,v)\) as in the note and
\[
 M_\lambda(\theta,v)=p^{-1}\sum_{b\bmod p}
       |G_\lambda(\theta+b/p,v)|^2.
\]
The marked all-plus count is bounded by
\(\int M_\lambda^2\), by Cauchy after averaging the two binary
blocks. Does the off-diagonal part stay at most \(n^{4+o(1)}\)
for every direction at typical \(p\), at least on a proper
raw-capped roster? Expanding gives equal exact differences of
two chord scores, each difference divisible by \(p\), and one
mixed-label equation mod \(p\). The existing rectangle estimate
alone gives \(n^{5+o(1)}\); a second independent divisor saving
cannot be presumed. Even a positive result needs an early-direction
supply theorem. The [finite ledger](../experiments/original_mixed_chord_rectangle_cone.py)
checks the identities and costs, not this conjectural strengthening.
