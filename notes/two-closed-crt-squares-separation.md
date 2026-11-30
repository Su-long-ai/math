# Exact two closed squares: adaptive vertex and carry pruning

This is an unconditional upper on overlapping sectors of the
**square mean** of true closed CRT paths. Applied to the
[coherent third-stride inverse](coherent-third-modulus-crt-path.md),
it is conditional only on its closed-\(q\) branch carrying
the asserted mixed mass. It removes actual residue-vertex
overlap and small lists of actual ordinary carries without
discarding exact score. It does not bound pairs of fully
separated squares.

Use the notation of that inverse, and write
\(P_1=n^a,\ P_2=n^b,\ R_0=n^\kappa\) for the bands of
\(p,q,m\). Take the pure cube and \(m\) a squarefree product
of inert primes, so that the two crossed \(m\)-matches are
actual ordinary congruences. We work with a common set
\(Z=A_{p,q,m}\) injective modulo \(pq\), and with the
\(p\)- and \(q\)-light row caps
\[
        \Delta_p\ll n^{1+\epsilon}/P_1,\qquad
        \Delta_q\ll n^{1+\epsilon}/P_2 .
\]
Here \(\epsilon>0\) and every divisor loss can be as small as
needed in terms of fixed strict margins. The argument also
works for the \(q\)-closed actual shape without \(m\), for
any fixed cubic on the injective one-sign tail.

## 1. Retain light actual \(qm\)-columns simultaneously

A closed coherent square has two \(p\)-rows and two
**coarse \(q\)-columns**; each of its \(q\)-column chords is
also in one fine \(qm\)-class. We may require a further actual
cap
\[
                  \Delta_{qm}\ll n^{1+\epsilon}/(P_2R_0)
\]
on every fine class in \(Z\). This follows by the same positive
eighth deletion as in the [pair-injective proof](prime-pair-injective-stride-inverse.md):
for each pair of labels \(q,m\), let \(B_{q,m}\) be the actual
roots in the heavy \(qm\)-classes. If a given \(x\) belongs
to \(B_{q,m}\), it has \(\gg\Delta_{qm}\) distinct actual
mates \(y\) with \(qm\mid x-y\ne0\). Each true gap has
boundedly many \(q\)-labels and divisor-many \(m\)-labels.
Thus a fixed actual root belongs to
\(O_\eta(M^\eta n/\Delta_{qm})\) such deletions. Counting
eighth-moment tuples with any one actual slot gives
\[
            \sum_{q,m}\|F_{B_{q,m}}\|_8^8
                 \ll M^\eta(n/\Delta_{qm})T.
\]
The number of labels is
\(\gg P_2R_0/(\log n)^{O(1)}\); choose
\(M^\eta n^{-\epsilon}=o((\log n)^{-O(1)})\).
For all but a vanishing label fraction the omitted eighth
norm is an arbitrarily small fixed fraction of \(T\).
Intersect with all earlier retained sets, partition the
union of omissions and use \(L^8\) Minkowski. This preserves
the common high sector and the lower from the coherent
inverse. No control of the deleted *pointwise* Fourier
amplitude by a superset is used.

## 2. What the binary Cauchy step gives

Let \(S_{\mathbf j}(d)\) be the count of the selected closed
inner squares for \(\mathbf j=(p,q,m)\), including any
independent actual per-block trims, with exact \(d\ne0\).
The actual outer profile \(R_{\mathbf j}(d)\) is bounded by the
unrestricted \(R_{\mathrm{out}}(d)\), whose square sum is \(T\).
At any nonzero closed level every \(p,q,m\) divides \(d\), so
there are only \(O_\eta(M^\eta)\) possible label triples for
that exact \(d\). If the closed mixed mass is
\[
       \sum_{\mathbf j,d\ne0} S_{\mathbf j}(d)R_{\mathbf j}(d)
                   \gg T/(P_1R_0^2(\log n)^{O(1)}),
\]
Cauchy on the actual \((\mathbf j,d)\)-index set implies
\[
       \sum_{\mathbf j,d\ne0} S_{\mathbf j}(d)^2
                      \gg_\eta M^{-\eta}T/(P_1^2R_0^4).
                                                               \tag{1}
\]
The second Cauchy norm is at most \(M^\eta\sqrt T\)
after shrinking the intermediate exponents. Thus the lower
counts two actual closed squares of the **same exact
nonzero** level, at the **same** \(p,q,m\) and on the same
retained set; they need not have the same original outer
block. It is conditional on the closed branch, not a claim
about the open branch. One may impose line-freeness in
\(S_{\mathbf j}\) whenever the separately proved line-square
mean is negligible at the mixed normalization.

For fixed labels the total number of first squares is at
most \(O(n\Delta_p\Delta_{qm})\): choose one actual corner,
its \(p\)-row mate and its \(qm\)-column mate, then the
last actual corner is unique by \(pq\)-injectivity. Summed
over labels this is \(O(M^\eta n^3)\); the
\(1/R_0\) in the per-label fine-column cap is cancelled by
the number of \(m\)-labels, not retained for free.

## 3. Adaptive pruning of the second square

Give the selector the actual first square, its exact score,
and all its labels. It may use the entire input but no
unexposed root of the second square.

* If one \(p\)-row of the second must be one of \(J\)
  prescribed residues, choose its two actual edges in
  \(O(J\Delta_p^2)\) ways. Their true score fixes the
  opposite chord at the common \(d\). This complementary
  binary score is nonzero on an actual four-distinct square
  and has divisor-many lifts. Thus the aggregate marked
  two-square upper is \(O(M^\eta Jn^5/P_1^2)\).
* If one **coarse \(q\)-column** of the second is in such
  a list, choose that opposite chord inside one fine
  \(qm\)-class. Its number of possible actual pairs in
  the given coarse column is at most
  \(\sum_{u\bmod m}|Z_{q,u}|^2\le\Delta_q\Delta_{qm}\),
  where \(Z_{q,u}\) denotes the actual refinement of the
  prescribed column, not a completion of residue cells.
  The other score is again a nonzero binary divisor
  problem. The aggregate upper is
  \(O(M^\eta Jn^5/(P_2^2R_0))\). For a list of
  full fine \(qm\)-columns, replace the product of caps
  by \(\Delta_{qm}^2\), giving
  \(O(M^\eta Jn^5/(P_2^2R_0^2))\).
* If the second square contains a root in a supplied
  subset of at most \(K\) **actual** roots, choose it,
  then its actual fine-column mate, and complete the
  other chord by its exact nonzero score. The aggregate is
  \(O(M^\eta K n^4/(P_2R_0))\). Using the \(p\)-mate
  instead gives \(O(M^\eta K n^4/P_1)\). Such lists may
  be rank neighbourhoods in the actual ordered \(A\);
  no density assumption on corresponding real intervals
  is required.

For the carry, use the signed order \((x,y';y,x')\),
\(H=x+y'-y-x'\), \(d=P(x)+P(y')-P(y)-P(x')\).
A closed coherent square has \(pqm\mid H\). There is an
additional exact **integer** identity, which for pure cubes is
\[
            d-x^3+(x-H)^3
                 =3(y'-x')(y'-y)(y+x').
\]
To see this, recenter the actual rectangle at
\(x-H=y+x'-y'\) and take its two strides
\(y'-x'\) and \(y'-y\). For a general cubic with leading
coefficients \(a,b\) its right side is
\((y'-x')(y'-y)(3a(y+x')+2b)\), and replace cubes on the
left by \(P\). This last linear factor is nonzero on the
fixed tail, and the other factors are nonzero by actual
distinctness. For each fixed \((d,H,x)\) their ordered
divisors determine the two strides and all remaining
actual roots. Thus there are \(O(M^\eta n)\) blocks per
fixed \((d,H)\). If the second normalized carry
\(H/(pqm)\) lies in an arbitrary list of size \(B\) supplied
after the first square, the aggregate bound is
\[
                           O(M^\eta B n^4).              \tag{2}
\]
This uses the \(O(M^\eta n^3)\) raw first-square total.
For the noncoherent \(q\)-closed shape the same identity
uses the normalized \(H/(pq)\).

## 4. Explicit balanced coherent margins

For \(P_1=P_2=n^{1/2+\delta/8}\) the lower (1) is at least
\(M^{-\eta}n^{4+3\delta/4-4\kappa}\). Hence for each fixed
positive strict margin \(\xi\), the following simultaneous
deletions are negligible whenever their given upper
exponents are nonnegative:
\[
\begin{array}{ll}
 \text{adaptive }p\text{-row list:}
      &J\le n^{\delta-4\kappa-\xi},\\
 \text{adaptive coarse }q\text{-column list:}
      &J\le n^{\delta-3\kappa-\xi},\\
 \text{adaptive full }qm\text{-column list:}
      &J\le n^{\delta-2\kappa-\xi},\\
 \text{adaptive actual-root list:}
      &K\le n^{1/2+7\delta/8-3\kappa-\xi},\\
 \text{adaptive normalized carry list:}
      &B\le n^{3\delta/4-4\kappa-\xi}.
\end{array}
\]
Take the subpower losses small relative to \(\xi\).
For instance, when \(0<\kappa<3\delta/16\), both shared
\(p\)-rows and shared coarse \(q\)-columns are negligible.
One may remove also any bounded affine transforms of
these rows/columns supplied by the first block, and a
small rank-neighbourhood of all its actual roots. The
carry gap can be required
\(\lvert H-H'\rvert\gg pqm\,n^{3\delta/4-4\kappa-\xi}\)
(up to changing a constant in the list size). The
remaining square-square pairs have four distinct
\(p\)-rows and four distinct coarse \(q\)-columns, in
particular eight distinct actual roots. These are genuine
necessary separated sectors, not yet an upper for them.

## 5. Both-square geometric cuts without supplying a parabola

The same \(O(M^\eta n^4)\) budget also applies when the
second actual square has either of the following geometric
relations to the first at their common pure-cube nonzero score:

* They lie on one geometrically integral rational conic
  contained in their level.
* Their secant has three distinct intersections with the level,
  and its rational third point has a line direction defined
  over an extension of degree at most two.

In each case one may assume the actual blocks are themselves
line-free. The proofs of Sections 5–6 of
[the rational secant and conic analysis](quadratic-directions-in-cubic-fibres.md#5-a-target-scale-cut-for-pairs-on-a-common-rational-conic)
give \(O(M^\eta n)\) partners **for each first actual block**:
the first fixes its level, there are only divisor-many
bounded-height rational residual lines, and the relevant
conic or secant-node image gives \(O(n)\) actual completions
per line. The sparse exceptional third intersections in
those proofs cost only boundedly many direct completions
per first block. Thus summing over the \(O(M^\eta n^3)\)
actual first squares and their labels, instead of over
all \(n^4\) possible first blocks, gives the stated fourth
scale. This is negligible compared with (1) throughout
the strict balanced coherent normalization.

Similarly, after the first **inner** square and its labels,
one may supply an arbitrary list of \(J\) bounded-height
rational infinity points and count partner points on all
parabolic conics with these directions. The
[parabolic conic enumeration](closed-crt-parabolic-infinity-cut.md#1-counting-the-conics)
and a nonconstant coordinate projection give \(O(M^\eta n)\)
per direction and first square, **without** a transverse
prime hypothesis. Its aggregate cost is \(O(M^\eta J n^4)\),
with the same \(J\) threshold as the carry list in (2).
This does not apply to directions that vary arbitrarily
with the unexposed partner or with a separate outer block
not among the exposed variables. In the original
mixed count the first has \(n^4\) possibilities, so the
[sharper transverse height estimate](closed-crt-parabolic-infinity-cut.md)
is essential there.
