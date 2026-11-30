# Popular exact levels of genuine mixed CRT paths

The [mixed CRT-path extraction](target-scale-mixed-crt-path.md)
forces one actual path against an unrestricted four-root partner.
A Cauchy transfer then forces **two genuine paths** at precisely
the same integer level, without paying two additional row-bank
diagonal costs. This gives a new necessary fixed-level structure
above the fifth-power threshold; it is not an upper bound.

Use a fixed integral cubic, \(n\asymp\sqrt M\),
\(T\ge n^{5+\delta}\), \(0<\delta<1/4\), and
\(P_0=n^{1/2+\delta/8}\) as in the path extraction.
Take the light threshold \(B_0=\lceil n^{1+\epsilon}/P_0\rceil\)
with \(\epsilon\le \delta/100\) and a still smaller divisor
exponent so the nonzero score multiplicity \(D\ll n^\epsilon\).
All paths are the actual internally distinct marked blocks
\((x,y';y,x')\) of that extraction, with nonzero score
\(d=P(x)-P(y)-P(x')+P(y')\), two ordinary \(p\)-strides
and the \(q\)-contact \(x\equiv x'\bmod q\). Keep the common
\(pq\)-injectivity, the true endpoint restrictions and the
original good-prime bounds \(W_p\le n^{2+\epsilon}/P_0\).
For pure cubes choose \(p,q\equiv2\bmod3\).

Let \(C(d)\) count these actual paths, retaining their prime
labels, and let \(R_4(d)\) be the unrestricted four-root
score count (including repeated roots). Then
\[
 \sum_d C(d)R_4(d)\gg T/(P_0(\log n)^2),\qquad
 \sum_d R_4(d)^2=T .
\]
The first bound already holds with only the internal path
prunes, by the prior extraction even with its further
classical exclusions. The second is exact, by orthogonality
with the original \(A\). Therefore
\[
                  \sum_d C(d)^2\gg T/(P_0^2(\log n)^4).
 \tag{1}
\]
This is an actual common-score comparison of two paths;
there is no replacement of equality by a congruence.
In contrast to a direct extra positive \(q\)-bank, there is no
new zero-subtotal main term: both \(C\)'s already omit \(d=0\).

For a fixed nonzero \(d\), any \(p\) labelling a path divides
\(d\), so there are boundedly many \(p\)'s. For a fixed actual
path the possible \(q\)'s divide its true nonzero top gap,
again with bounded multiplicity. For a specified \(p\),
one actual \(p\)-chord can be fixed in \(W_p\) ways and its
partner has nonzero score and at most \(D\) lifts, giving
\[
              C(d)\ll D\max_p W_p .
 \tag{2}
\]
A specified actual root at a specified nonzero level occurs
in \(O(DB_0)\) paths: choose its slot, choose its \(p\) from
divisors of \(d\), choose its actual \(p\)-row mate in at
most \(B_0\) ways, use the divisor cap for the other
nonzero chord and enumerate the bounded \(q\)'s afterward.
The raw path count satisfies
\[
                  \sum_d C(d)\ll n^{4+2\epsilon}/P_0
 \tag{3}
\]
by the two true light mates of a \(q\)-contact.

Thus all comparisons in (1) that share any one actual
root between blocks cost
\(O(DB_0\sum_d C(d))\ll n^{5+4\epsilon}/P_0^2\),
which is lower order. Also the nonzero equal-resultant
diagonal costs \(O(M^\eta n^4)\) including prime labels:
a true raw resultant \(R\ne0\) and exact score \(d\)
have only divisor-many actual lifts by
[fixed-resultant shapes](fixed-resultant-shapes.md),
and each actual path has only \(O(1)\) prime labels.
This is lower order in (1) since \(P_0^2=n^{1+\delta/4}\).
Consequently (1) is still a lower bound for genuine
all-eight-distinct, unequal-resultant comparisons up to
its constant. These comparisons need not satisfy all the
additional public exclusions at this stronger marking
scale, or have two independent own-stride primes.

There is also a fixed-level formulation. At \(|d|\le X\),
\(d\ne0\), square using the bounded number of \(p\)'s
and the support \(p\mid d\):
\[
 \sum_{0<|d|\le X} C(d)^2
 \ll D^2(1+X/P_0)\sum_p W_p^2
 \ll n^{4+3\epsilon}P_0^{-1}(1+X/P_0).
\]
This loses lower-order mass for \(X=n^{1+\delta/2}\).
Fibres of size \(C(d)<L_0=n^{1+3\delta/4}/P_0\)
contribute at most \(L_0\sum C(d)\), again lower order.
Using (2) on the rest proves that at least
\(n^{1+\delta/2}\) distinct exact, nonzero levels with
\(|d|>n^{1+\delta/2}\) each carry such a rich path fibre.
A greedy choice at one rich level loses \(O(DB_0+D')\)
paths per chosen block, where \(D'\ll M^\eta\) is the
fixed-resultant lift cap including labels. The two terms
remove repeated endpoints and repeated raw \(R\),
respectively. For each level there are therefore at
least \(\lfloor n^{\delta/2}\rfloor\) pairwise
endpoint-disjoint actual paths with pairwise distinct
raw resultants.

For the pure cube and inert \(q\), at a fixed rich \(d\)
one can first pigeonhole open three-edge paths versus
closed CRT squares, retaining at least half. One can
also make the own-stride prime \(p\) common to the
chosen paths since it divides \(d\). In the closed case
\(q\mid d\) too, so the chosen paths can be genuine
four-vertex squares **on the same two prime axes**;
only \(O(1)\) prime pairs divide this \(d\).
In the open case \(q\) is attached to an actual top
gap and need not be common, but it does not divide \(d\)
and divides exactly one crossed raw-resultant factor.
The extraction does not decide which branch carries
the rich levels. Neither branch is bounded at the scale
needed to rule out (1).

As a sufficient estimate in the other direction, an
upper \(\sum_d C(d)^2\ll M^\eta n^4\) on these exact,
labelled paths would contradict (1) for sufficiently
small \(\eta\) and yield the fifth scale at critical
density. It is not obtained by bounding a rectangle in
the residue grid, counting the number of primes dividing
a score, or by a bound on the scalar-to-curved lift.
