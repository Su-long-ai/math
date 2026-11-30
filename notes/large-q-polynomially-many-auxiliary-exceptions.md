# Power-many auxiliary exceptions on one actual sparse input

This combines the
[mixed-sign auxiliary minor example](large-q-mixed-sign-auxiliary-minor-obstruction.md)
across a polynomial number of auxiliary primes.
The resulting actual root set and nonnegative bank weights
are fixed across all grids. It rules out uniform or
subpower-exception **absolute** sampling estimates, not
the larger many-prime average or an upper for the signed
exact zero coefficient.

Work with pure cubes, \(M\asymp n^2\), \(P=n^a,\ Q=n^b\),
\(1/2<b<1\), and a fixed preassigned classical rational
mask of measure \(o(1)\). Include also any fixed finite
number of the controlled (possibly translated) native
\(p q^k\) masks. Take
\[
 0<\kappa<\min\{1-a-b,\ (1-\delta-a)/5\},\qquad
 K=\lfloor n^\kappa\rfloor,\qquad n_0=\lfloor n/K\rfloor .
\]
All margins are strict, and assume the small-excess native
mask range, e.g. \(\delta<1/2\). Write \(I_i\) for \(K\)
chosen short modular score bins at distinct auxiliary
primes \(r_i\asymp M,\ r_i\equiv2\bmod3\).

## Disjoint actual clusters

At each prime \(r_i\) use the bin preimage construction
with length \(n_0\), not \(n\). There are
\(\asymp M/n_0\asymp nK\) bins, and each contains
\(n_0\) actual roots via the cubic permutation.
For any fixed true nonzero gap, the quadratic calculation
in the one-prime example now costs \(O(n_0)\) across
all the bins. Thus the average nonzero \(d\)-multiple
edge count is \(O(n_0^2/d)\), and the separate short-gap
tests scale the same way. The Markov/label-average proof
selects a positive fraction of bins good for \(1-o(1)\)
of the actual \(p,q\) pairs. Previously selected actual
roots contaminate at most \(n\) bins; their fraction
\(O(1/K)\) is negligible. Choose a disjoint good bin
at every step. The available inert primes in a fixed
dyadic band are more than enough.

Apply the real phase-sector step at a translate
\(\theta_i\) which avoids the preassigned classical
mask on most of its first \(\asymp r_i/n_0\) sample
points. Keep \(\gg n_0\) actual roots from that bin
in one fixed-small sector of \(\theta_i x^3\bmod1\).
Their union over \(i\) has size \(\asymp n\), with
all roots in \([1,M]\).
Since \(P Q\ll n_0\) with a fixed power margin,
the actual per-cluster \(p,q,pq\) light deletions
and the true mixed-sign count apply with \(n_0\)
in place of \(n\). Set that cluster's weights to
zero for any of its bad label pairs. The combined
actual endpoint pools are still light at the global
size \(n\), because each of their populations is
bounded by the sum of the individual light caps.
The original union of roots does not depend on the
auxiliary grid used in any subsequent test.

Keep one common disjoint three-color assignment of the
allowed \(q\)-derivative values to the three roles at each
\(p,q\), identical across all clusters. Initially choose
these colorings randomly. Every valid own-cluster raw
cycle with its three distinct derivatives survives with
probability \(3^{-3}\). Normalize each cluster's survival
mass by its total pre-coloring valid raw mass, so the
ratio is in \([0,1]\) and has expectation \(3^{-3}\).
There is therefore a single fixed system of colorings
that keeps a fixed fraction of that mass in a positive
fraction of the clusters. Use only these clusters as
possible good auxiliary grids.

In each such cluster, for the coherent points
\(\theta_i+j/r_i\), \(1\le j\ll r_i/n_0\),
outside its two classes of masks, the own-cluster
per-row bank magnitudes are bounded below by a constant
times their raw masses: the true root phases in the
real sector and in the short modular bin are coherent.
The choice of \(\theta_i\) removed \(o(r_i/n_0)\)
points at the classical mask, while the native bound
\(1+O(\lambda p q^k r_i)\) likewise removes \(o(r_i/n_0)\).
Consequently the normalized sum of own-cluster absolute
row products over these samples and all labels is
\[
                     \gg \frac{n_0^5}{P^2Q^2
                                              (\log n)^{O(1)}} .
                     \tag{1}
\]
This uses the mixed \(H\to L',\,L'\to H,\,H\to H\)
raw matrix lower, so the selected term families have
both gap signs. Apart from these legitimate role filters
and the common derivative assignment, all three factors
are independent actual banks.

## Fix the same nonnegative weights for all the grids

For every role bank delete cross-cluster edges, and
multiply all edges of cluster \(i\) by one common real
\(t_i\in[0,1]\), the same in all three roles. Every
resulting term still uses genuine depth-one contacts,
distinct regular derivative roles (by the common
colors) and mixed signs. In particular six-distinctness
holds even if its three edges belong to different
clusters, since within a contact the endpoints are
distinct and different contacts have different \(q\)-rows.
The weights are chosen once, not separately for each grid.

To find good fixed choices, draw the \(t_i\)'s independently
uniformly in \([0,1]\). Fix a cluster \(i\), one of its
coherent samples and one row product. Condition on all
other \(t_j\)'s. In role \(\ell\) its actual aggregate
bank is \(z_\ell+t_i w_\ell\), where \(w_\ell\) is the
own-cluster bank. If \(w_\ell\ne0\), the set of \(t_i\)'s
with \(|z_\ell+t_i w_\ell|<c|w_\ell|\) has length at most
\(2c\), by intersecting a straight line with a disk.
Thus all three aggregate roles have magnitude at least
\(c\) times their corresponding own-cluster magnitude
with probability at least \(1-6c\); a vanishing own-cluster
factor contributes no weight and needs no condition.

For each cluster take the fraction of its **deterministic
own-cluster mass in (1)** at sample/row pairs satisfying
this magnitude condition. This fraction is in \([0,1]\)
with expectation at least \(1-6c\). At fixed small \(c\)
it exceeds a fixed positive constant with positive
probability. Averaging the number of clusters where this
happens shows that one choice of all the \(t_i\)'s works
at \(\gg K\) distinct auxiliary primes. At each such
prime the actual aggregate normalized sum of **absolute**
products (outside both masks) has lower (1) up to an
absolute factor.

At the forced scale \(n^{4+\delta}/(P Q^2)\), this
exceeds the target by \(n^{1-\delta-a-5\kappa}\) up to logs.
It does not imply a signed lower after cancellation,
nor a non-negligible proportion of all primes in the
auxiliary band. It uses globally fixed actual weights,
but not an affine-record maximizing set. In particular
none of these fixtures rules out a sharp continuous
weighted estimate or the many-prime average with
polynomially many permitted exceptions.
