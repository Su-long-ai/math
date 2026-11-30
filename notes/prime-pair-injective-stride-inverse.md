# Joint prime-pair injectivity in the true stride inverse

This strengthens the [target-scale prime-stride inverse](target-scale-prime-stride-inverse.md)
to a shared **actual** \(pq\)-injective root set with two-sided
privacy. No upgrade of the present upper bound on exact mixed
energies is claimed. The deletion argument counts exact collisions
before using any pointwise comparison; an estimate merely on the
number of discarded roots is not sufficient on the large-value
sector at this threshold.

## 1. The joint deletion in the eighth norm

Use the fixed integral cubic and injective tail of the earlier
argument, \(n\asymp\sqrt M\), \(T=\int|F_A|^8\ge n^{5+\delta}\),
\(P_0=n^{1/2+\delta/8}\), and the same dyadic prime range.
Restrict to inert primes for the pure cube if desired. For
distinct primes \(p,q\) let \(C_{p,q}\subseteq A\) consist of all
actual roots having an actual **distinct** mate modulo \(pq\).
For a fixed \(x\in A\) and a fixed \(y\ne x\), membership via that
mate implies \(p,q\mid x-y\ne0\). Since a polynomial-height
nonzero integer has \(O_\delta(1)\) divisors that are primes in the
range, it admits only \(O_\delta(1)\) ordered prime pairs. Thus
\[
              \#\{(p,q):x\in C_{p,q}\}\ll n
\]
uniformly in the actual root. Expanding the positive exact eighth
count on \(C_{p,q}\), and checking any one slot of a true collision,
gives
\[
                    \sum_{p\ne q}\|F_{C_{p,q}}\|_8^8
                                \ll nT.                 \tag{1}
\]
There are \(\asymp P_0^2/(\log n)^2\) eligible ordered prime pairs.
This is larger than \(n\) by a fixed power up to logarithms.
Consequently all but a vanishing fraction have
\(\|F_{C_{p,q}}\|_8^8\le c_0T\), for any fixed \(c_0>0\).

Let \(B_p,B_q\) be the original light-class deletions, including
the pure-cube zero residues when specified. Their retained primes
may likewise be required to satisfy the earlier separate bounds
\(\|F_{B_p}\|_8^8,\|F_{B_q}\|_8^8\le c_0T\), again for
arbitrarily small fixed \(c_0\). Work uniformly with the one actual
set
\[
                   A_{p,q}=A\setminus(B_p\cup B_q\cup C_{p,q})
\]
on **both** banks. The eighth norm of its omitted set is at most
\(3^8c_0T\): partition the union into three disjoint subfamilies,
apply the triangle inequality in \(L^8\), and use coefficient
positivity to dominate each restricted eighth count by the
representative full deletion count. Do not bound the Fourier
absolute value of a subfamily pointwise by that of its superset.

Outside at most \(2^8 3^8 c_0T\) of the exact eighth-moment mass
the omitted Fourier sum has size at most \(|F_A|/2\).
Hence \(|F_{A_{p,q}}|\ge |F_A|/2\) on the remaining sector.
As before the sector \(|F_A|^2\ll P_0 n\) costs
\(O_\eta(M^\eta P_0^2 n^4)=o(T)\). For the signed nonzero-chord
sum \(U_{p;p,q}\) of actual \(p\)-stride chords from \(A_{p,q}\),
Cauchy across the actual residue classes gives
\[
     U_{p;p,q}+|A_{p,q}|
          \ge |F_{A_{p,q}}|^2/p .
\]
The analogous \(q\)-bank uses exactly the same underlying set.
Both signed sums are \(\gg|F_A|^2/P_0\) on a positive fraction
of the eighth-moment mass, once \(c_0\) is sufficiently small
and the sector cutoff sufficiently large. Consequently
\[
 \sum_d R_{p;p,q}(d)R_{q;p,q}(d)
       =\int U_{p;p,q}^2 U_{q;p,q}^2
       \gg T/P_0^4,                                      \tag{2}
\]
where \(R_{p;p,q}\) counts two actual nonzero \(p\)-stride chords
at the same true **integer** sum \(d\). In particular this is
not a congruence proxy. Summing (2) over good ordered pairs retains
the earlier mixed lower bound \(T/(P_0^2(\log n)^2)\).

## 2. Consequences at the same exact levels

The set \(A_{p,q}\) is injective modulo \(pq\). Every nonzero
\(p\)-chord in it is therefore nondivisible by \(q\) in ordinary
length, and vice versa. For pure cubes at inert primes the cube
map on the residue field is injective, so this proves both chord
scores and both lengths on **each side** are private from the
other prime. This is stronger than keeping merely one private bank.

All previously needed upper counts apply coefficientwise to
these pair-dependent banks, using the original \(W_p\) and class
size bound \(B_0\). For clarity the old pruning is valid even
though the new chord sets vary with both primes:

* Every nonzero exact \(d\) admits \(O_\delta(1)\) prime-pair
  labels; handle \(d=0\) separately. The pointwise bound
  \(R_{p;p,q}(d)\le D W_p\), with \(D\) the divisor score cap,
  and support \(pq\mid d\) give the same low-level estimate.
* A repeat in a \(p\)-block costs \(O(B_0W_p)\) per \(p\) in
  total over \(d\), using the original light \(p\)-bank to
  dominate all its restricted repeat coefficients. At any
  nonzero \(d\) there are only \(O(1)\) competing \(q\)'s,
  so there is no extra prime multiplicity.
* For a small \(p\)-side level count \(<L_0\), bound it by
  \(L_0\) and sum original \(q\)-block counts. Again at each
  nonzero \(d\) the other prime multiplicity is bounded, so
  the loss is \(O(L_0\sum_q W_q^2)\) as before.
* No shared-prime error is needed. A fixed actual root lies in
  at most \(O(DB_0)\) candidate blocks on a given side and
  level, so actual endpoint-disjoint selection across both
  sides goes through unchanged.

Thus the earlier numerical level count and matching size hold
with the added requirements of a common actual \(pq\)-injective
retained set and two-sided privacy. There is also a useful local
completion rule for pure cubes: once the first actual \(p\)-chord
and the actual base of the second are given, the congruence
\(q\mid d\) allows at most one second upper endpoint. Its cubic
score determines that endpoint modulo \(q\); the \(p\)-stride
determines its class modulo \(p\); the common set is injective
modulo \(pq\). This alone gives only \(nW_p\) possible \(p\)-blocks
for one pair of primes, not the missing exact energy upper.

## 3. Finite lists of paired affine coincidences

The one-slot count works for more than the equality of residues.
For a prescribed finite list of integer polynomial pairs
\((L_i(x,y),K_i(x,y))\) of polynomial value height, fixed across the tested primes, delete every
\(x\) having a distinct actual mate \(y\) with
\[
          p\mid L_i(x,y),\qquad q\mid K_i(x,y),
\]
**except when both evaluated integers are zero**. Assume that
for each \(x\) each of \(L_i(x,y)\), \(K_i(x,y)\) vanishes at
only \(O(1)\) actual \(y\)'s. If both evaluations are nonzero,
a fixed mate and list entry supply \(O(1)\) eligible prime
pairs. If just one evaluation is zero, there are \(O(1)\) such
mates per \(x\) and list entry, and only \(O(P_0)\) eligible
ordered prime pairs per mate (one prime comes from divisors
of a nonzero value). Thus with \(J\) list entries the per-root
incidence bound becomes \(O(J(n+P_0))\). Equation (1) and
the common-bank proof work without change for fixed \(J\),
or even \(J\le n^{\delta/8}\) with uniform polynomial heights
and zero-fibre constants. Exact common zeros cannot be charged
to divisors and are explicitly not claimed to be removed.

For example include all signs
\(L=x\pm y,\ K=x\pm y\) on the positive tail. For a distinct
mate these evaluations never vanish, so the common set can
additionally be chosen injective under \(x\mapsto x^2\bmod pq\):
a simultaneous square coincidence is one of the four signed
pairs. More generally let \(L=x-y-a,\ K=x-y-b\) for all integer
offsets \(|a|,|b|\le n^\tau\) with \(2\tau<\delta/8\).
After the pair-dependent deletion, a simultaneous short offset
in both residues of two actual roots must be the same true
integer displacement, \(x-y=a=b\). There is no claim that the
remaining true short displacements are removable by this
argument. These assertions remove actual pair-dependent
coincidences while retaining the true common-level lower count;
they do not force a nontrivial scalar-to-planar transfer.
