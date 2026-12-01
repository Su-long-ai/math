# Independent actual conductors for native fourth books

The actual \(r^2\)-native books in
[the theta and fourth extraction](polynomial-native-theta-and-fourth-books.md)
have a second-prime overlap cut which is different from
[the same-native derivative cut](same-native-book-derivative-coupled-overlap.md).
All counts below are nonnegative counts of genuine leaf pairs.
Nothing requires a pointwise sign inequality.

As there, \(f(X)=X^3+kX\) is fixed, \(M\asymp n^2\),
\(r\asymp Q=n^{1/2+\beta}\) and native usable cells
have cap \(\mu\ll M^\eta n/Q\).
In a book with actual endpoints \(y,y'\) and
\(\Lambda=f(y)-f(y')\ne0\), its leaf score is
\[
        W=\Lambda-f(c_+)+f(c_-),\qquad r^2\mid W .
\]
Both distinct \(c\)-endpoints belong to one actual \(r^2\)
cell. The graph has one completion per actual mate.
Book indices are actual \((p,r;x,u;y,y')\), without
repeating choices of stars for one index.

## Supplied independent conductor and true different-native overlap

Let \(W\) additionally be constrained to a fixed actual class
modulo \(d\), \((d,r)=1\), with \(r^2d\gg M\) so that the
combined pitch exceeds the ambient root interval.
If \(d\) is squarefree, any fixed \(c_+\) requires
\(f(c_-)\) to equal a prescribed residue modulo \(d\).
Each prime offers at most three roots because \(f\) is monic.
CRT with the actual \(r^2\) cell then gives at most
\(3^{\omega(d)}\) actual choices of \(c_-\).
The same proof works for arbitrary \(d\) of polynomial
height if the endpoint being solved for stays a simple root
at all its primes, by unique Hensel lifting.
With both endpoints eligible the leaf-pair count is at most
\(M^\eta\min(|C_+|,|C_-|)\). If some, but not all,
endpoints are eligible, one can split into the two orientations
and bound the terms having at least one eligible endpoint
by \(M^\eta\max(|C_+|,|C_-|)\) in the single-prime-power
case. No eligibility condition at the exposed endpoint is
needed in either orientation.

Thus for an \(r\)-book and an \(s\)-book, at distinct native
primes \(r,s\asymp Q\), the real overlap \(W\) itself supplies
the independent conductor \(d=s^2\) for the \(r\)-book.
Here \(r^2s^2\gg M\). Provided the competing \(r\)-book
leaf pair does not have both \(c\)-roots critical modulo \(s\),
it has at most \(M^\eta t_r\) possibilities, where \(t_r\)
is the larger \(c\)-pool size of that book. For each such
pair the exact \(W\) fixes the other book's binary \(c\)
score; it is nonzero on any actual solution and has
divisor-many completions. Interchanging \(r,s\) gives
\(M^\eta\min(t_r,t_s)\) when the noncritical condition
has been imposed in both directions. This is an absolute
bound on the actual overlap, including exact \(\Lambda\)
repetitions.

## Absolute deletion of the opposite-critical entries at good primes

Let \(A_s=\{a\in A:s\mid f'(a)\}\), ignoring any
integer zeros of \(f'\) (none occur on the fixed high
sign piece). Each actual derivative has fixed polynomial
height and is nonzero, so
\(\sum_{s\asymp Q}|A_s|\ll n\).
Take the independent-prime band subset
\(\mathcal S=\{s:|A_s|\le M^\eta n/Q\}\).
The following deletion is simultaneous in all these
primes. It does not require that the original native
source be supported only on \(\mathcal S\).

For \(r\ne s\) set
\[
 P_{r,s}=\#\{(a,b)\in A_s^2:a\ne b,\ r^2\mid a-b\}.
\]
Every nonzero actual gap attaches only a bounded number
of primes in the native band. Thus
\[
  \sum_{r,\ s\in\mathcal S:\ r\ne s}P_{r,s}
       \ll\sum_{s\in\mathcal S}|A_s|^2
       \ll M^\eta n^2/Q,\qquad
  P_{r,s}\le |A_s|^2\ll M^\eta n^2/Q^2.
\]
To count an \(r\)-book entry having \(s^2\mid W\) and both
of its \(c\)-roots critical modulo \(s\), first choose its
ordered actual \(c\)-pair, at most \(P_{r,s}\) choices.
This specifies the necessary residue of \(\Lambda\)
modulo \(s^2\). If at least one of \(y,y'\) is noncritical
modulo \(s\), expose the other actual root in \(n\) ways.
The simple-root argument, with the actual \(r^2\) cell
of the exposed root, supplies \(O(1)\) possibilities for
the solved-for endpoint. If both endpoints are critical,
there are at most \(P_{r,s}\) choices. Thus there are at
most \(O(P_{r,s}(n+P_{r,s}))\) choices of the four roots
in the two short roles.

Choose the two actual owners in their square cells, at
most \(\mu^2\) possibilities. Their nonzero actual gap
attaches the own prime \(p\) at divisor cost. The simple
completions are fixed, or in a genuine multiplicity
count the nonzero long scores give at most divisor-many
completions. Since \(Q^2\gg n\), the absolute number of
entries deleted over all different \(r,s\in\mathcal S\)
(also allowing \(r\) anywhere in its native band) is
\[
     \ll M^\eta\mu^2\sum_{r,s}P_{r,s}(n+P_{r,s})
     \ll M^\eta n^5/Q^3 .
\]
At source \(H\gg M^{-\eta}n^{3+\varepsilon}\) and split
exponent \(\Gamma\), this is smaller than the constructed
fourth lower \(M^{-\eta}H^2/(n^2Q n^\Gamma)\) by a fixed
power when \(\Gamma<2\beta+2\varepsilon\) with strict
margin (in particular at the book extraction's
\(\Gamma<\varepsilon\)). The deletion is of individual
leaf pairs; it is not a claim that every retained book
still contains its entire rectangular product.

This gives simultaneous cross-native overlap thinning
when both native labels are good in the stated sense.
It supplies no forced independent conductor for the
dominant same-native sector. The condition on the full
critical-root population at \(s\) is not inferred merely
from the lightness of the usable \(s^2\)-rows.
