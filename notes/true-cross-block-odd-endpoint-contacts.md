# Four disjoint large odd contact moduli across the genuine mixed octuple

**Original mixed-mass removal at all densities, not a synthetic graph
model or a proof of the unrestricted moment.** Use the
[actual endpoint factors](actual-endpoint-two-prime-channels.md) and the
[fixed-horizontal squareclass bounds](endpoint-conjugate-norm-and-odd-classes.md).
Choose the horizontal \(h\) from the already marked inner block, and a
*signed actual endpoint \(x\) of the other (outer) block* at that same
exact nonzero \(d\). The distinction is decisive: once the four inner
roots are known one need not pay \(\sqrt M\) to enumerate \(h\).
The prime divisors found here are finite virtual-contact primes, not
odd primes of the denominator of a moving horizontal defect.

## 1. Weighted cross test with authentic exposure timing

Denote \(G(x)=f(x)(d-f(x))\), \(T_x=J(h)-G(x)\),
\(Z_x=27h^3T_x=A_x B_x\), with channel dependence on \(h,d,k\)
understood. Use a fixed one of \(A_x,B_x,A_xB_x\), nonzero. The
total original mixed mass with its outside odd-valuation prime product
at most \(n^\tau\) is at most
\[
          O\big(M^{o(1)}(n^5+n^{5+\tau}/P)\big) .             \tag{1}
\]
The first term treats exceptional *inner* horizontals as described
below; on the regular sector only the second term is needed. The
excluded support may contain any nonzero polynomial-height mask
determined by the whole inner record, including its true \(p,q,s\),
and, if desired, **one independently specified other outer role \(y\)**
after its value has been exposed. The latter is not assumed to be a
probabilistically independent draw. A role means a fixed position.

Here is the proof. The true raw labelled inner count is
\(M^{o(1)}n^4/P\). At fixed \(h,d\) outside the bounded horizontal
exceptional list, each prescribed class for \(A,B,AB\) leaves
\(M^{o(1)}\) actual \(x\) by the fixed-horizontal lemma. Small free
odd part \(z\le n^\tau\) gives \(M^{o(1)}n^\tau\) classes after
exposing the mask: enumerate \(z\) once; inside the mask, only the
squarefree divisor matters. Only realized polynomial-height values
are needed. Choose \(y\) before this enumeration, in \(O(n)\) ways.
Knowing \(x,y,d\) leaves a true signed two-root cubic sum. Its
nonzero target factors by \(f(r)+f(t)=(r+t)(r^2-rt+t^2+k)\), giving
divisor-many possibilities. For zero target the \(r+t=0\) case
is excluded by the distinct-absolute-root record; the remaining fixed
positive-definite norm \(r^2-rt+t^2=-k\) also gives divisor-many
solutions (none at norm zero for nonzero roots). The same argument
works if the remaining original signs are opposite, since all four
roots of the outer block are written in their signed orientations
with sum of scores \(d\). This accounts for \(n^{5+\tau}/P\), not
an unweighted count of independent colours or positions.

If \(h\) is among the boundedly many exceptional values at fixed \(d\),
reverse the exposure: fix the outer four roots and hence \(d\)
(\(O(n^4)\)); for each excluded \(h\), fix one inner actual root
(\(O(n)\)), then use the divisor-size three-root completion at \(d,h\).
The genuine gap labels cost only divisor-many ways after completion.
This gives the first term of (1), negligible when \(a<\delta\) for
\(P=n^a\) and \(T\ge n^{5+\delta}\). For fixed regular \(h,d\),
any precisely zero channel \(A_x\) or \(B_x\) allows only boundedly
many \(x\) by the degrees in \(x\), so its sector is \(M^{o(1)}n^5/P\)
even without the reverse-exposure term. Apply the same rule to
zero masks specified below. Every fixed finite union here is
negligible against \(T/(P(\log n)^{O(1)})\) for any fixed
\(0<\tau<\delta\).

One may also test the squareclass of the product of a nontrivial
one-role subword \(A_x^i B_x^j\), \((i,j)\ne(0,0)\) in
\(\{0,1\}^2\), and any subword at the different role \(y\): absorb
the latter squareclass in the prescribed target before testing \(x\).
Again this uses the true degree-two completion on the remaining roles.
No independence of the two chosen vertices was used.

## 2. Four distinguished odd parts and actual root information

Use a fixed inner mask containing \(3dh\), all true inner labels/data
whose supports are to be avoided, and the nonzero resultants in the
variable \(X\) needed below. At regular \(h\), \(A_X,B_X\) are coprime
as polynomials, except for finitely many additional \(h\)'s at fixed
\(d,k\): a common \(X\) is one of \(z,w\); then \(3z^2+k=0\),
\(3w^2+k=0\), \(z=w\), or \(f(z)=f(w)=d/2\). In each case one virtual
endpoint and then the other have boundedly many values. Also protect
\(\operatorname{Res}_X(B_X,(3X^2+k)(3X^2+4k)(2f(X)-d))\).
Its zeros likewise occur at boundedly many \(h\)'s: there are
boundedly many \(X\) and \(B_X\) is monic in \(h\). The integer
resultants have polynomial height. Harmless additional finite branch
and conductor factors of the true inner record may be included.

For the fixed pair \(x,y\) of distinct outer roles, in the tests at
\(x\) append \(A_y B_y\) to the mask. In the tests at \(y\) append
\(A_x B_x\) instead. These are *four different applications* of
(1), with the order of revealing the two roles reversed as necessary.
By a finite union we may simultaneously retain the entire outside
odd-valuation products \(m_x^A,m_x^B,m_y^A,m_y^B>n^\tau\). They
are pairwise coprime: same-role coprimality is by the fixed inner
resultant, and across the two roles each whole other-role channel
was expressly excluded. The entire new products, not necessarily
each individual factor prime, have the prescribed magnitude.

On \(m_x^A\), the integer \(x\) is a true local virtual endpoint
for the *other block's horizontal* \(h\):
\(f(x)-f(x-h)=d\). On every prime of \(m_x^B\), \(x\) is **not**
that virtual endpoint; its score is one of the two virtual scores,
and all three inverse roots of \(f(X)=f(x)\) split there. This is
the full-root statement of the [two-channel lemma](actual-endpoint-two-prime-channels.md#3-what-the-two-channels-really-certify-at-a-new-prime),
with all same-vertex exclusions handled by inner-only resultants.
The [explicit conjugate-norm formula](endpoint-conjugate-norm-and-odd-classes.md)
also gives the square root of \(-3x^2-4k\) on the full \(m_x^B\);
the two identical statements hold for \(y\) on its separate products.
No prime herein is a prior true inner \(q,s\), nor does a pole prime
of \(h\) count. An odd product at a single other role is not being
silently replaced by the union of all other-role masks.

## 3. A real four-root obstruction to triple sharing, at the same cost

The actual remaining two outer endpoints have not been spent in
§2. Write \(s+t=d,\ st=J(h)\) for the two virtual *scores* here
(\(s,t\) do not denote marked primes in this paragraph).
For the known competing role \(y\) append the nonzero numerator of
\[
 H_y=(f(y)^2+d f(y)+J(h))
          (f(y)^2+d f(y)+9J(h)-2d^2)
\]
to the \(x\)-test mask, and symmetrically append \(H_x\) to the
\(y\)-test. An exactly zero mask costs only boundedly many possible
values of that one endpoint (two quadratics in its score), and hence
at most \(M^{o(1)}n^5/P\) mass by choosing one other endpoint and
completing the remaining pair. At good primes in the resulting products,
no denominator of \(J\) vanishes.

Indeed at a given component prime, \(T_r=0\) for a signed outer role
\(r\) precisely when its score equals \(s\) or \(t\). If all three
roles *other than \(y\)* are incident in this sense, their scores lie
in \(\{s,t\}\), and the genuine four-score sum \(d\) forces
\[
           f(y)\in\{-s,-t,s-2t,t-2s\}.
\]
These four possibilities are roots of the two displayed quadratics,
using \(st=J\). Thus at each prime retained for \(x\), the role \(y\)
is already not incident, and **at most one** of the other two outer
roles can be incident. The claim holds with roles exchanged on the
\(y\)-products. It uses a single pre-exposed competitor and the exact
integer four-score equation, not an assumption of random residues.

This does not assert privacy from all three other outer roles or a
single choice of four moduli satisfying incompatible protections for
every choice of competitor simultaneously. It does give an exact,
all-density, weighted cross-block obstruction: a near-counterexample
must have two disjoint kinds of finite odd contacts at each of two
actual distinguished outer vertices, outside the whole inner supports,
with at most one additional outer incidence at any of their primes.
No count controlling the remaining generic configurations is obtained.

## 4. Allocating eight disjoint products without asserting eight private tags

One can in fact allocate **one large pairwise coprime squarefree product
to every one of the eight channels of all four outer roles** by using
§3 in a finite graph. This does not upgrade the products to divisors
private from every other unselected channel.

Apply §§1--3 for all finitely many choices of target role and competing
role, and retain their common surviving mixed mass. In this one octuple
call a prime eligible if it avoids the fixed inner mask and is incident
(\(T_x=0\)) with at most two outer roles. At every eligible prime at most
one of \(A_x,B_x\) vanishes per role. Form eight abstract vertices, one
per channel. Group primes by the **nonempty subset of those eight tags
in which their valuation is odd**. This subset has at most two vertices.
The singleton group at a vertex and the pair groups on its incident
edges are all distinct groups in a global partition of eligible primes.
Their weights are sums of \(\log\ell\) over distinct member primes.
For every vertex \(v\) and every other *role* \(y\), the weight of
eligible odd primes at \(v\) not incident at all with role \(y\) exceeds
\(\tau\log n\): the original §3 product is a subset of these primes.

Call a group large when it has weight at least \((\tau/10)\log n\).
Any vertex without a large singleton must have at least two large
incident pair groups. Otherwise, if there is one large pair, choose
its other vertex's role as \(y\); if there is none take any other role.
The singleton and all remaining at most six incident pair groups
then have combined weight less than \(\tau\log n\), contradicting
the preceding requirement. No pair touches both channels of one role.
In the graph of large pair groups put a loop wherever the singleton
is large. Each component has a loop or an ordinary cycle: without
loops its minimum degree is at least two. Allocate pairwise distinct
groups to all vertices by choosing a loop as root, or assigning cycle
edges cyclically; complete from that root set along a spanning forest,
each new vertex assigned its edge to its parent. An isolated vertex
with a loop causes no exception.

The selected prime products are pairwise coprime since the groups
are disjoint, and each is at least \(n^{\tau/10}\). A singleton
**odd** group can still divide one other actual tag to even order.
If desired, select a most substantial one of its at most seven
full incidence types (no second role, or either channel at one of
three other roles). The resulting modulus still exceeds
\(n^{\tau/70}\) up to an inessential endpoint equality. Thus each
allocated product can have one homogeneous contact pattern on *all*
its primes, and on a doubleton they touch exactly the two named roles.
The eight channels need not all be globally private, nor has the
construction fixed in advance which competitor each final product
avoids. The endpoint or split-cubic interpretation for its named
owner remains valid throughout.

## 5. Direct locked-row transfer: at least three opposite roles

There is a separate application at the much smaller acquired scale
of the [ordered bottom \(q\)-row lock](locked-q-row-octagons-or-large-q-hexagons.md).
First remove the bounded list of intrinsic exceptional horizontals
at every \(d\) from the original *inner* counts, at the \(M^{o(1)}n^5\)
mixed cost proved in §1. Then perform the same positive lower-bound
and locking argument. In its eight-distinct surviving branch the
available squared mass is \(T/(P^2Q^2(\log n)^{O(1)})\); nothing
here proves that the alternate repeated-root hexagon branch is absent.

Choose either marked block as anchor \(I\), fix it completely, and
use its known \(h,d\). The raw total of anchor choices is still
\(M^{o(1)}n^4/P\). For each partner signed role call it *bad* if
any of \(A_x(h),B_x(h),A_x(h)B_x(h)\) is zero or has outside
odd-valuation prime product at most \(n^\tau\). The nonzero
polynomial-height excluded masks here may be chosen after seeing
the anchor \(I\), **not a free partner role**. They can include the
anchor-only resultants and \(p,q,s_I\). If two distinct partner
roles are bad, select their offending channels. Each role then has
at most \(M^{o(1)}n^\tau\) possible actual roots by §1's class
test at the known regular \(h\) (a zero tag has only boundedly many).
After both are chosen the remaining two-root cubic sum has only
divisor-many admissible completions as before; all post-hoc gap
labels have divisor multiplicity. Thus the total two-bad-role cost is
\[
                     M^{o(1)} n^{4+2\tau}/P .
\]
This is negligible at the locked scale when
\(2\tau+a+2b-1<\delta\) with strict margin, \(Q=n^b\).
Take the finite union over choices of roles/channels and, by symmetry,
over both orientations. Every surviving locked pair consequently
has at least three true partner roles with **both** cross channels'
outside odd parts \(>n^\tau\), in either orientation. At each such
role the two moduli are coprime by the anchor-only resultant and have
the genuine endpoint versus fully-split inverse interpretations.
The rule can coexist with the separate
[native own-gap and reflection ordinary radicals](locked-q-endpoint-channel-radicals.md)
at their stated budgets. At this fourth-scale projection neither
pairwise coprimality between distinct partner roles nor privacy
against the native gap/reflection factors is asserted; §§2--4 used
the greater original mixed budget to protect competitor-dependent
masks. These different normalizations must not be interchanged.
