# Fully private odd contacts in the high true mixed rectangles

**Weighted original mixed-scale reduction, with a smaller positive
exponent than the one-competitor direct cut.** In one orientation
all eight cross-block channels are now individually private against
the other seven *entire numerical tags*, and against arbitrary separately
supplied whole-record supports at either end. This uses a bilinear
character sieve, not eight applications of an adaptive one-root count.
The restricted scale and the absence of a generic upper remain explicit.

## 1. Genuine high rectangles and their projected measures

In the [true marked mixed lower](paired-both-open-four-exclusive-primes.md)
write \(K=K_p(d)\) for the actual marked inner count (retaining all the
true \(q,s\) labels, summed, not locked across blocks), \(R=R_4(d)\)
for the outer four-root count, \(d\ne0,\ p\mid d\). The lower is
\(\sum_{p,d} KR\gg T/(P(\log n)^{O(1)})\), with true raw
\(\sum K\ll M^{o(1)}n^4/P\) and
\(\sum_{p,d: p\mid d}R^2\ll M^{o(1)}T\).
Each fixed nonzero \(d\) has divisor-many genuine \(p\)'s. Take
\(P=n^a,\ T\ge n^{5+\delta},\ 0<a<\delta,\ n\ge M^\sigma\).
For fixed sufficiently small \(\xi>0\) retain
\[
              K\ge n^{1+\delta-a-\xi},\qquad R\ge n^{1+\delta-\xi}.
\]
The small-\(R\) mass is at most the threshold times the raw sum.
The small-\(K\) mass is at most
\[
 M^{o(1)}(n^{1+\delta-a-\xi}(n^4/P)T)^{1/2}
       =O(M^{o(1)}n^{-\xi/2}T/P).
\]
Thus the lower remains. In each retained rectangle we use the uniform
measure on the **labelled** inner records and independently the uniform
measure on the outer records. This product is the actual multiplicity
in \(KR\) at that fixed \(p,d\). No independence of \(h\) and the
various root roles *inside* a block is being assumed.

The multiplicity of an exact ordinary \(h\) among marked records is
\(M^{o(1)}n\), by the [fixed \(d,h\) count](both-open-whole-defect-squareclass.md)
via one actual root and three-pair-sum factorization. Labels cost
divisor multiplicity on true nonzero gaps; this includes the summation
over the inner \(q,s\). An exact signed outer root \(x\) has multiplicity
\(M^{o(1)}n\): expose one remaining root, then count the last pair by
the factorization of its signed cubic sum. On the distinct-absolute-root
piece the zero target is also divisor-size by its positive definite
norm. Even for initially unrestricted tuples, a cancelling remaining
pair can occur only for boundedly many choices of the extra exposed
root, costing \(O(n)\) total. We may delete the bounded collection of
equalities \(|r_i|=|r_j|\) or \(f(r_i)=\pm f(r_j)\) within an outer
signed four-tuple with cost \(M^{o(1)}n\) at fixed \(d\):
choose one of the two roots in \(n\) ways and the other in boundedly
many; count the remaining pair. Under a prescribed score cancellation
the remaining target is \(d\ne0\). Under a score equality a possible
remaining cancellation requires \(2f(r_i)=d\), giving boundedly many
such first roots. The same argument covers repetitions directly.
These deletions are uniformly a power-small fraction of \(R\) and
do not spoil the marginal bounds. They can be made on both sides
if both orientations below are used. Boundedly many exceptional exact
horizontals at each \(d\) also cost \(M^{o(1)}n\) per side by the
now distinct-absolute-root count. Reweighting to the surviving records
changes marginal bounds by at most a bounded factor.

Hence, for any fixed \(0<\theta<\delta-a-\xi\) and all sufficiently
large \(M\), the projected horizontal distribution \(\mu(h)\) of the
marked inner and the projected distribution \(\nu(x)\) of any given
outer role satisfy
\[
             \|\mu\|_2^2,\ \|\nu\|_2^2\le n^{-\theta}.
\]
One may reverse their roles: the retained outer \(h\) has the same
absolute \(M^{o(1)}n\) multiplicity on \(R\), and a fixed marked
endpoint on \(K\) likewise costs \(M^{o(1)}n\), including actual
labels. The original \(p,q,s\) are never sampled as uniform primes.

## 2. The separated two-record twists and the same-J ridge

Use the integer functions \(F(h,x)=A_x(h),B_x(h)\), or \(A_x(h)B_x(h)\)
from [the actual endpoint channels](actual-endpoint-two-prime-channels.md).
For any prescribed nonzero polynomial-height rational scalar and
two nonzero polynomial-height rational twists, one depending on the
**whole** source record and the other on the **whole** target record,
\[
 \Pr_{\rm rectangle}\{F\ne0:\ F\ \text{times those twists is a square}\}
                 \ll M^{o(1)}n^{-\theta/4}.                    \tag{1}
\]
Here and below the harmless \(o(1)\) may be paid from a fixed exponent
margin. This is the
[two-bank square sieve](virtual-chord-centre-power-sieve.md#1-complete-operator-and-sparse-integer-estimate)
with the following explicit uniform checks for this new quartic and
the actual original weights.

For each auxiliary prime \(\ell>3,\ell\nmid d\), denote by \(\chi_\ell\)
its quadratic character, zero at zero. The complete matrix
\(T_\ell(h,x)=\chi_\ell(F(h,x))\) has operator norm
\(O(\ell^{3/4})\). At all but \(O(1)\) geometric \(h\)'s, the tested
polynomial in \(X\) has its expected degree \(2,4,6\) and is squarefree.
Indeed \(h\ne0\) and the virtual pair \(z,w\) with
\(z+w=h,\ f(z)+f(w)=d\) is distinct except at at most three \(h\)'s.
Then \(A\) has roots \(z,w\), and
\(B=(3h)^2 F_z(X)F_w(X)\) with \(F_z=X^2+zX+z^2+k\).
Nonseparability of either quadratic requires \(3z^2+4k=0\)
or the corresponding \(w\)-equation; there are \(O(1)\) such \(h\)
by the partner's prescribed cubic score. Their intersection requires
\(2h^3+2kh+d=0\). A shared root of \(A,B\) requires
\(3z^2+k=0,\ 3w^2+k=0\), or \(f(z)=f(w)=d/2\), also \(O(1)\).
The argument over the algebraic closure is uniform in the reduced
coefficients, including \(k=0\). Every regular root \(X\) of any of
these polynomials satisfies \(f(X)(d-f(X))=J(h)\). Therefore two
regular rows with different \(J\)'s have no common root. For each
fixed \(h\) at most nine regular \(h'\) have \(J(h')=J(h)\), since
the numerator has degree nine and \(P(0)=-d^3\ne0\). For unlike
\(J\)'s the product of the two row polynomials is geometrically
nonsquare, giving \(O(\sqrt\ell)\) for its complete quadratic sum
by [Weil's character bound](https://doi.org/10.1073/pnas.34.5.204).
The at most nine ridge entries can cost \(\ell\) each and the
\(O(1)\) discarded rows have Frobenius norm \(O(\sqrt\ell)\).
Maximum row sum of regular \(T_\ell T_\ell^*\) proves the stated norm.

For clarity take the independent auxiliary prime band
\(Z\asymp n^{\theta/2}\log^3(2M)\), with \(\asymp Z/\log Z\)
usable primes after removing divisors of \(6d\). On a genuine
nonzero square pass, all but \(O(\log M/\log Z)\) of the character
tests are one, uniformly even with record-dependent twists and
denominators of polynomial height. Define the character of a
rational as zero at any nonunit numerator/denominator; this produces
the needed separated factors. Square the sum of tests and average.
Equal-prime terms cost \(O(\log Z/Z)\) after normalization.
For two unlike primes in the band the product kernel has operator
norm \(O(Z^{3/2})\) by CRT and tensor product. Compression of signs
within a residue bin is bounded in absolute value by its untwisted
mass, even if many *different complete records* in the bin have
different twists. The mean squared norm of the horizontal residue
masses modulo products of two unlike primes is
\(\le\|\mu\|_2^2+O(\log^2(2M)/Z^2)\): only primes dividing the
nonzero bounded coordinate difference can create an unequal-integer
collision. The same holds for \(\nu\). Cauchy over the prime pairs
therefore gives \(O(Z^{3/2}(n^{-\theta}+\log^2(2M)/Z^2))\),
which proves (1). A zero \(F\)-value on a regular row has probability
\(O(n^{-\theta})\) by its bounded root count and the target point-mass
bound from §1 (not an inference using only the displayed \(\ell^2\)
bound). Note the two auxiliary primes are *not* the native \(q,s\).

## 3. Fully private original odd factors, with genuine orientations

Let \(S_I,S_O\) be separate nonzero polynomial-height integer masks
of the two full records, and retain any fixed \(0<\tau<\theta/4\).
If the product of odd-valuation primes of \(F\) outside both masks
is at most \(n^\tau\), enumerate that positive squarefree integer
and its sign, and enumerate two divisor indices. At a record each
index picks one of the sorted signed divisors of its own mask (pad
by 1); there are uniformly \(M^{o(1)}\) possible indices. This covers
the failure: assign each masked prime in the actual odd kernel to
one eligible mask, once. A *given* pair of indices is a pair of
separated twists, not one jointly selected reference for all pairs.
By (1) and a union bound the relative failure is
\(O(M^{o(1)}n^{\tau-\theta/4})=o(1)\) uniformly on each high
rectangle. Thus the sum of surviving true weights retains the
original mixed lower by summing a uniform fraction of each rectangle.
A **joint** two-record mask is not justified this way.

On the source block take \(S_I\) to include \(3dh\), its true labels
when present, its other supplied integer data, and the nonzero
\(X\)-resultants for \(A,B\) and their branch exclusions detailed in
[the earlier cross-block note](true-cross-block-odd-endpoint-contacts.md#2-four-distinguished-odd-parts-and-actual-root-information).
On the target block with four signed actual roots \(r_i\) having
\(\sum_i f(r_i)=d\), put \(s_i=f(r_i)\) and include in \(S_O\) its
supplied record data and
\[
                       \prod_{i<j}(s_i-s_j)(s_i+s_j) .
\]
All these outer tags are nonzero after the exact deletions in §1.
If a prime outside both masks divides any \(A\) or \(B\) belonging to
two different target roles \(i,j\), their \(T\)'s vanish modulo that
prime, hence \(s_i(d-s_i)=J(h)=s_j(d-s_j)\). Either \(s_i=s_j\)
modulo it, or \(s_i+s_j=d\), in which case the other two signed
scores sum to zero. Both alternatives contradict the outer mask.
At the same role \(A,B\) cannot both vanish by the inner resultant.
Take the finite union of (1) for all eight channels and keep their
outside odd prime products. **Each exceeds \(n^\tau\), and no prime
of any one of these products divides any other of the eight actual
full tags at all**, even to even exponent. The previous endpoint
versus non-endpoint three-root splitting conclusions survive.
This is stronger privacy than merely allocating eight disjoint products,
at a smaller guaranteed \(\tau\).

The same argument with the two records reversed gives the eight
individually-private products in the opposite direction on the same
surviving mass, by a finite union. The two direction systems are
**not** asserted to be mutually coprime: a tag built out of opposite
orientation still depends jointly on the same two records. Nor has
this two-parameter test been applied at the much smaller fourth-scale
ordered-row lock. The hurdle remains a genuine coupled mean saving
for the many records having all these independent finite witnesses.
