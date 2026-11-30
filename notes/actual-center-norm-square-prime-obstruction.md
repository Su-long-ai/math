# Genuine primitive \(p^2\) hits in the actual quadratic-center norm

This is a lower witness to the possibility of regular
\(v_p(Q)=2\), not a lower bound threatening the desired averaged
prune. It also records one elementary restriction on the
\(p^2\)-lattice in the centre variables. No generic \(p^2\) upper
is claimed.

For an oriented first scalar block let its positive and negative
roots be \((a,b)\) and \((c,e)\). Re-pair as \((a,c),(b,e)\),
write \(u=a-c,\ v=b-e,\ S=a+c,\ T=b+e\), and use the actual
\[
 Q=uS^2+vT^2,\qquad 4d=u^3+v^3+3Q
\]
for pure cubes. In the original labels of the quadratic-centre
norm selection this is \(u=x_1-x_2,\ v=y_2-y_1\) rather than
the original two chord gaps.

## 1. An exact primitive homogeneous witness

For two independent integers \(X,G>0\) put
\[
\begin{split}
 \mathbf P={}&(22X+11G,\ 224X+10G,\ 74X-2G,\ 133X-3G),\\
 \mathbf N={}&(133X+13G,\ 74X+2G,\ 224X+4G,\ 22X+3G).
\end{split}
\]
The sum of the four cubes of \(\mathbf P\) equals that of
\(\mathbf N\), identically. To verify, match the common leading
slopes \(22,74,133,224\); the paired constant offsets on the
positive and negative sides are respectively
\((11,-2,-3,10)\) and \((3,2,13,4)\).
For each \(j=1,2,3\), the sums of
\(\alpha^{3-j}(\beta_{\mathbf P}^j-\beta_{\mathbf N}^j)\)
are zero, and the degree-three leading sums coincide.
The whole ordinary defect is \(-6G\).

Use the first two positions on each side as the marked first
block. The other scalar block, of the same exact \(d\), takes the
last two positions of \(\mathbf N\) as its own positive roots and
the last two positions of \(\mathbf P\) as its own negative roots.
For the first block the exact data are
\[
\begin{array}{ll}
 u=-111X-2G, & S=155X+24G,\\
 v=150X+8G, & T=298X+12G,
\end{array}
\]
and direct expansion gives
\[
 Q=147X^2(72475X+6186G),\qquad
 d=63(134797X^3+12675X^2G+109XG^2+2G^3)>0 .
\]
Thus for every large prime \(p\), if \(X=ap\) with \(p\nmid aG\),
then \(p\nmid u v S T d\) and \(v_p(Q)=2\).
This is the actual nonzero \(Q\), not a selector supplied after
choosing the tuple.

Take \(G/X\) in a small fixed positive interval, say
\([1/K,2/K]\) for sufficiently large fixed \(K\).
Every root is positive of order \(X\). All pairwise gaps
among the eight roots have size \(\asymp_K X\): when the leading slopes
differ, take \(K\) large so offsets cannot cancel them; when
they agree, their offsets differ by a bounded nonzero
integer times \(G\). Hence both original and re-paired chords
are macroscopic, and the ordinary defect is also macroscopic.

The opposite-side two-root ordinary/square coincidences are
absent throughout the same fixed interval for sufficiently
large \(K\). Indeed the six leading sums of two distinct
slopes are all distinct, and so are the corresponding six
sums of squared slopes. For a comparison with the same
slope indices on both sides, the ordinary coefficient at \(G\)
is a pair sum from \((8,-4,-16,6)\), never zero. The square
coefficient at \(XG\) is twice a pair sum from
\((176,-296,-2128,1344)\), also never zero.
Every comparison is therefore a nonzero homogeneous
polynomial whose first nonzero term at \(G/X=0\) cannot
cancel for all sufficiently small positive \(G/X\).
If \(X/G\equiv2\bmod13\) and \(13\nmid G\), every positive
triple has cube sum congruent to \(3G^3\bmod13\), not a cube.
This follows by substituting \(X=2G\) in the four positive
forms modulo \(13\) (all four cubes individually equal
\(G^3\bmod13\)). It in particular removes the distinguished
positive-triple coincidence used in the public predicate.
If \(X\equiv2G\bmod 13^2\), the first three negative roots
have residues \((6,7,10)G\bmod13\). Only their first pair
sum vanishes modulo \(13\), and it has valuation exactly
one: it is \(207X+15G=429G\bmod13^2\).
Thus the negative triple's actual product of its three pair
sums has valuation one, while the first positive triple's
product is a \(13\)-unit. These two original triple-product
cube classes are different.

The actual signed-resultant conventions give the products
of the four cross gaps within each block; reversing the sign
of all four factors would not change the product. Explicitly
\[
\begin{split}
 R={}&(-111X-2G)(-52X+9G)(91X-3G)(150X+8G),\\
 R'={}&(150X+6G)(91X+7G)(-52X+5G)(-111X+6G),\\
 R-R'={}&-2G(3994848X^3-49385X^2G-2505XG^2+414G^3).
\end{split}
\]
They are nonzero and unequal. The two products have no
proportional pair of linear factors across the two banks.
At \(X/G\equiv2\bmod13\) their unit ratio \(R'/R\) is
\(3\bmod13\), not a cubic residue, so their raw cube classes
also differ.
If \(\gcd(X,G)=1\), the gcd of each such pair of factors
divides the fixed nonzero determinant of their coefficient
vectors: take the two integer linear combinations eliminating
\(X\) and \(G\). Thus \(\gcd(R,R')=O(1)\), by multiplying the
pairwise gcd bounds over the finitely many factors.
The gcd of all eight roots is also \(O(1)\), using any two
nonproportional root forms and \(\gcd(X,G)=1\).
In particular this is not a large-common-dilation construction.

## 2. Many witnesses at one large prime, on a residue-injective set

Fix \(0<\kappa<1\). Take arbitrarily large primes
\(p\equiv2\bmod13\), put \(n=\lfloor p^{1/(1+\kappa)}\rfloor\),
and choose a prime \(a\asymp n^2/p\) (which tends to infinity)
and \(X=ap\). For definiteness choose \(a\) between
\(\lceil n^2/p\rceil\) and twice that value for large \(p\).
Then \(a<p\) and \(a\ne13\). All marked roots will have height
\(O(X)=O(n^2)\); choose a sufficiently large constant multiple
of \(n^2\) for \(M\).

For each selected nonzero residue \(w\bmod p\), choose \(G\)
in \([X/K,2X/K]\) with
\[
             G\equiv w\bmod p,\qquad 2G\equiv X\bmod13^2 .
\]
The interval contains \(\gg_K a\) CRT lifts, since its length
is \(\asymp_K ap\). At most \(O_K(1)\) of them can be
multiples of \(a\): the pitch \(13^2p\) is a unit modulo \(a\)
and the number of CRT steps is \(O_K(a)\).
So we may impose \(\gcd(X,G)=1\).

The eight root residues mod \(p\) are the eight distinct
nonzero numbers \(\beta_i w\) with
\(\{\beta_i\}=\{11,10,-2,-3,13,2,4,3\}\), for large \(p\).
Choose \(\lfloor n/100\rfloor\) values of \(w\) greedily with
these sets pairwise disjoint; each prior value excludes at
most \(64\) new residues, and \(p/n\to\infty\).
The resulting marked roots, of cardinality \(<n/10\),
are therefore all residue-injective modulo \(p\).
They witness \(\gg n\) actual eight-distinct scalar collisions
with \(v_p(Q)=2\) at this same \(p\), each outside the
ordinary/square and triple-cube exclusions above.
This statement is separate from any high-energy hypothesis.

If an input of size exactly \(n\) with large ordinary doubling
is desired, add subsets of \([1,s]\) and \(2s[1,s]\), where
\(s=\lfloor n/3\rfloor\), then pad using unused mod-\(p\)
residues. Both sets are individually residue-injective for
large \(p\), since \(s<p\) and \(p\nmid2s\).
Remove residues already used by marked roots, costing \(<n/10\)
elements per set, and remove overlaps between the two padding
sets, costing \(O(s^2/p+1)=o(n)\) elements: for each interval
of residues \([1,s]+jp\) there is at most one point of the
step-\(2s\) progression, and only \(O(s^2/p+1)\) intervals
can meet its range. The remaining two sets still have
\(\gg n\) points each, and their cross sums are distinct
by the step \(2s\). Thus \(|2A-2A|\gg n^2\), and we can
preserve residue injectivity when further padding.
The height, density and full ordinary defect are at the
usual critical scale. The example does not provide large
mass over a range of primes for a fixed input; in particular
it does not refute a typical-prime \(p^2\)-trim.

## 3. Short-lattice obstruction that applies to every unit \(p^2\) hit

Let the actual centres \(S,T\) have absolute values at most
\(2M\), and write \(U=\max(|u|,|v|)>0\).
Suppose \(p\) is odd, \(p\nmid u v S T\), \(Q=uS^2+vT^2\ne0\),
and \(p^2\mid Q\). Set \(\lambda=S/T\bmod p^2\), a unit
square root of \(-v/u\). For fixed \(u,v\) there are at most
two such slopes. The corresponding rank-two lattice
\[
          \Lambda=\{(a,b)\in\mathbb Z^2:
                               a\equiv\lambda b\bmod p^2\}
\]
has determinant \(p^2\) and contains \((S,T)\). Its least
nonzero sup norm \(\lambda_1\) satisfies
\[
              \lambda_1\gg \min(p/\sqrt U,\ p^2/M).       \tag{1}
\]
Indeed if \(w=(a,b)\) has sufficiently smaller sup norm,
the integer \(ua^2+vb^2\), divisible by \(p^2\), has
absolute value less than \(p^2\), so is zero. Likewise
the determinant of \(w,(S,T)\) is divisible by \(p^2\)
and of absolute value less than \(p^2\); the two vectors
are collinear. The actual homogeneous \(Q\) would be zero,
a contradiction. Neither sign of \(u,v\) is needed.

At fixed \(u,v,p\) this yields at most
\[
   O\!\left(1+\frac{M}{\min(p/\sqrt U,p^2/M)}
                          +\frac{M^2}{p^2}\right)        \tag{2}
\]
possible actual centre pairs of a given eligible slope.
For completeness, a shortest vector \(w\) is primitive in
\(\Lambda\) and extends to a lattice basis. Its parallel
cosets are spaced by \(p^2/\|w\|_2\), so at most
\(O(1+M\|w\|_2/p^2)\) meet the box and each has at most
\(O(1+M/\|w\|_2)\) points. By pigeonhole in the integer
\((p+1)\times(p+1)\) box, \(\|w\|_\infty\le p\),
so the cross term \(M\|w\|_2/p^2\) is absorbed by
\(O(M/\|w\|_2)\). This proves (2) with (1).
For \(M\asymp n^2,\ U\asymp M,\ p\asymp n^{1+\kappa}\)
it is \(O(n^{2-\kappa})\), a fixed-gap centre saving.
Summing (2) over arbitrary actual gap pairs does not
reach the needed weighted bound. Also, a fixed exact
\(d\) and fixed gaps already give a divisor-sized
nonresonant norm fibre. Thus (1) is a structural restriction
on where a possible averaged argument can operate, not
a completed prune of all \(v_p(Q)\ge2\) hits.

The general issue is still the genuine weighted mean on
the same input across many large \(p\). Results such as
[Dietmann–Elsholtz–Ruzsa, arXiv:2603.17132](https://arxiv.org/abs/2603.17132)
apply prime-square information using coherence of many
subset sums; no such coherence is available here for these
actual chord labels.


[Exact regression](../experiments/actual_center_norm_square_obstruction_checks.py) checks the homogeneous identities, distinct CRT witnesses and bounded finite lattice cases.
