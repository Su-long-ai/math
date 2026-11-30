# Regular light prime strides at every polynomial density

This is a refinement of the
[target-scale exact stride inverse](target-scale-prime-stride-inverse.md).
It lowers the sufficient upper to **regular, light, actual**
strides; the reduction is uniform also at densities other than
\(n\asymp\sqrt M\). The required scalar energy upper itself is
still open. An interval example below gives its sharp lower
scale.

## 1. A reduction using only regular light classes

Fix \(\sigma>0\), take \(M^\sigma\le n=|A|\le M\), and
let \(P\in\mathbb Z[X]\) be cubic with coefficients of
polynomial height \(M^C\) for a fixed \(C\). The leading
coefficient is nonzero. The upper constants below can be
taken uniform for all these polynomials. Remove an actual
root of \(P'\) if it belongs to \(A\). At most two such roots
occur. The collisions involving an explicitly prescribed root
cost \(O_\eta(M^\eta n^5)\): cancel any repeated scalar values
across signs first, at this same cost by the sixth-moment
bound, then choose five other roots leaving two opposite-sign
slots with a prescribed **nonzero** score difference. Each
value has at most three roots; a nonzero difference has
divisor-many true chord representations. The latter follows
by fixing its actual signed gap, a divisor, and then solving
a genuine quadratic. The sixth-moment input \(\int|F|^6
\ll M^\eta n^4\) follows from \(|F|\le n\) and the divisor
fourth moment. Consequently it suffices to bound the new
set, and \(P'(x)\ne0\) for every retained \(x\). Injectivity
of \(P\) itself is not needed.

Let \(P_0\asymp\sqrt n\) and take primes
\(p\in[P_0,2P_0]\); for pure cubes one may restrict to
\(p\equiv2\bmod3\). For any fixed \(\nu>0\) set
\(B_0=\lceil M^\nu n/P_0\rceil\). Discard from \(A_p\):
all root residue classes modulo \(p\) larger than \(B_0\),
and all roots \(x\) with \(p\mid P'(x)\). One may also
discard any given fixed number of additional *nonzero
polynomial* root labels in the same way, provided their
values on the retained roots are nonzero and of polynomial
height. Write \(B_p=A\setminus A_p\).
If \(F=\sum_{x\in A}e(\alpha P(x))\), \(T=\int|F|^8\), then
\[
 \sum_p\int |F_{B_p}|^8
       \ll_{\sigma,C}(1+n/B_0)\,T .
 \tag{1}
\]
Indeed for a fixed \(x\), the total of the number of other
roots congruent to \(x\) over all \(p\) is \(O_\sigma(n)\)
by divisors of \(x-y\); critical primes contribute
\(O_{\sigma,C}(1)\) per \(x\). The positive eighth count
for \(B_p\) is counted by this multiplicity for any one of
its roots. This controls a full-order set of good primes:
all but \(o(P_0/\log n)\) satisfy
\(\int|F_{B_p}|^8<2^{-20}T\). One can also restrict to
\(W_p\le M^\nu n^2/P_0\), where \(W_p\) is the number of
ordered distinct ordinary strides before deletion, by
\(\sum W_p\ll_\sigma n^2\).

Use only true nonzero scores of ordered pairs in \(A_p\)
with \(p\mid x-y\), and denote their real phase sum by
\(U_p\). Then
\[
 U_p+z_p=\sum_{r\bmod p}|F_{A_p\cap(r+p\mathbb Z)}|^2
          \ge |F_{A_p}|^2/p,\qquad 0\le z_p\le3n .
 \tag{2}
\]
The coefficient \(z_p\) consists of all same-row pairs
of equal actual cubic value, including equal roots. This
is why no injective-tail assumption is required.

Put \(B=\int|F|^4\ll M^\eta n^2\) for all \(\eta>0\).
On \(|F_{B_p}|\le |F|/2\) we have \(|F_{A_p}|\ge |F|/2\);
the exceptional set has \(|F|^8\)-mass \(<2^{-12}T\).
The \(L^2\) norm with weight \(|F|^4\) in (2), followed by
Minkowski, therefore gives
\[
 (c\sqrt T/P_0-3n\sqrt B)_+^2
             \le \int |F|^4 U_p^2
\]
for an absolute \(c>0\) and every good prime. Let
\(E_p=\int|U_p|^4\) and let \(m\) be the number in any
subfamily of good primes. By Parseval the mixed integral
uses only exact scores \(d\) with \(p\mid d\). If \(R(d)\)
is the coefficient of \(|F|^4\), nonzero \(R(d)\) occurs
only at polynomial height in \(M\), hence \(d\ne0\) has
\(O_{\sigma,C}(1)\) such primes. The zero label is
\(R(0)=B\). Cauchy across \(d\) and then across the group of
primes gives, just as in the earlier norm reduction,
\[
 T\ll_{\sigma,C}
 P_0^2 n^2 B + mB^2 +\frac{P_0^4}{m^2}\sum_p E_p .       \tag{3}
\]
Thus \(\sum_p E_p\ll M^\eta n^4\), with all small losses
allowed and \(m\gg P_0/\log n\), suffices for the main fifth
scale even though **none of the deleted heavy or critical
rows appears in the energy upper**. This holds uniformly
in every fixed polynomial density range \(n\ge M^\sigma\).
To address any desired final exponent \(\eta_0>0\), the
complement \(n<M^{\eta_0/2}\) is already covered by
\(T\ll M^{\eta_0/2}n^6\), so the sufficient estimate with
the stated fixed-density dependence would cover all sets.
This is a conditional transfer, not an estimate for \(E_p\).

The inverse in §1 of the prior note also carries over to
\(n\ge M^\sigma\) and polynomial coefficient height:
its calculations depend on \(D\le n^\epsilon\), which
the divisor bound gives by shrinking its exponent using
\(\sigma\), and on bounded prime counts per nonzero
polynomial-height integer. In its positive root bank
replace \(n\) by at most \(3n\) as in (2). Remove zero-score
chords from the stride coefficients, but retain the uniform
fourth-moment bound for \(F\) already used there. All
actual nonzero-level and pair-incidence prunes then have
the same exponent. The one-sided vertical privacy
conclusion is still restricted to pure cubes and primes
at which cubing is a permutation.

## 2. The \(n^4\) averaged scale really is sharp

Let \(A=\{1,\ldots,N\}\cup\{N^2\}\), \(M=N^2\) and
\(P(X)=X^3\). Take \(p\asymp\sqrt N\), \(p>3\).
All root residue classes are light for the cutoff above;
the nonzero classes of \(\{1,\ldots,N\}\) are regular.
They supply \(W\asymp N^2/p\) actual ordered nonzero
ordinary \(p\)-strides. Form \(r_p(v)\) restricted just to
these regular interval chords. The exact signed two-chord
count \(R_p=r_p*r_p\) has \(\sum R_p=W^2\) and support in
the multiples of \(p\) in \([-2N^3,2N^3]\). Therefore
\[
 \sum_dR_p(d)^2\ \gg\frac{W^4p}{N^3}
       \asymp\frac{N^5}{p^3}.
\]
At \(p\asymp\sqrt N\), the lower bound equals \(W^{7/3}\)
up to constants, and its sum over the dyadic prime range
(or over just \(p\equiv2\bmod3\)) is
\(\gg N^4/\log N\). This does not depend on a zero-score
main term: \(R_p(0)\ll M^\eta W\), so its square is smaller
by a fixed power at a sufficiently small \(\eta\). The
lower bound only uses the dense short interval, not the
outlier, and does not assert that all collisions are
long or primitive. In particular, replacing the sufficient
\(W^{7/3}\) bound by a generic Sidon-scale estimate even
on regular light primes is false.

If one drops regularity and only enforces \(W_p\) of the
typical size, a single-prime obstruction is stronger:
put \(s=\lfloor N/\sqrt p\rfloor\) actual roots
\(p,2p,\ldots,sp\) in one class and distribute the other
\(N-s\) roots approximately evenly over the nonzero classes
within \([1,N^2]\). This has total \(W_p\asymp N^2/p\).
The zero class contains \(s(s-1)\) chords whose scores
after division by \(p^3\) span only \(O(s^3)\).
Cauchy gives \(E_p\gg s^5\), greater than \(W_p^{7/3}\)
by a factor \(\gg s^{1/3}\). This class is specifically
excluded by (1) and (2), and the construction depends on a
single prime. It is not an obstruction to the averaged
regular light estimate.

The unsolved question is whether exact integer four-chord
collisions on every one actual \(A\) can exceed the sharp
scale on a full-order family of regular light primes.
A residue-only upper with a large zero baseline, or any
upper on the two-coordinate curved lift instead of its
scalar projection, does not settle this.
