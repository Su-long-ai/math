# C01 correction — row-pair edge partition is not a free operator direct sum

**Status: CORRECTION to checkpoints/c01-prebessel-row-carry-placement.md.**

The exact-carry part of that checkpoint remains valid: the original
same-level condition can be imposed by the genuine row-carry Fourier
variable before the paired B09 transform, so exact t need not be
introduced by an endpoint-to-level copy map.

One sentence about the original row pair was too strong.

A physical crossed edge has a unique ordered row pair
\[
(g,h)
\quad\text{or}\quad
(g,\delta=g-h),
\]
so
\[
\mathcal E=\bigsqcup_{g,\delta}\mathcal E_{g,\delta}
\]
is indeed a partition of **edge coefficient space**, and therefore
\[
\sum_{g,\delta}\sum_{e\in\mathcal E_{g,\delta}}\|a_e\|^2
=
\sum_e\|a_e\|^2.
\tag{1}
\]

However this does **not** imply that the scalar/operator output is the
orthogonal direct sum of the \((g,\delta)\) blocks.

For one fixed source record \(q\) in row \(g\), there may be live target
records in many different rows
\[
h=g-\delta.
\]
If \(\delta\) is promoted to an orthogonal output coordinate before the
original scalar synthesis, the source coefficient \(f(q)\) is copied into
every incident \(\delta\)-slice.

The corresponding analysis map is
\[
(\mathcal D f)(q,\delta)
=
a(q,\delta)f(q),
\qquad
\delta\in\Delta(q),
\tag{2}
\]
with exact norm
\[
\boxed{
\|\mathcal D\|_{2\to2}^2
=
\sup_q
\sum_{\delta\in\Delta(q)}
|a(q,\delta)|^2.
}
\tag{3}
\]

Thus the edge partition (1) controls the **reverse/synthesis fibre of one
edge label**, not the forward row-to-slice replication of one physical
record.

This is precisely C05's forward-replication audit.

## What survives from the earlier checkpoint

The following statements remain valid.

### 1. Exact carry is paid by genuine Fourier

For one row \(g\), write
\[
P(x)-P(y)=\bar g+p\,m(c).
\]
The equality of two original record levels is imposed by
\[
\int_{\mathbb R/\mathbb Z}
e\!\left(
\theta[
m(c)-m(c')-m(d)+m(d')
]
\right)d\theta,
\]
and this factors into diagonal unit phases on the opposite crossed B09
transitions.

Hence row-carry Fourier commutes with the paired B09 transform and exact
t creates no endpoint-copy loss.

### 2. All auxiliary data may remain Hilbert decoration

At fixed physical source-row/crossed-residue block, the other crossed
transition, A02/B03 codes, exact lifts, orientations and bounded phase
labels may remain in the coefficient Hilbert space of the physical
shared-character × voltage theorem.

### 3. The local voltage theorem remains valid blockwise

For every fixed \((g,\delta)\),
\[
\sum_{c,\chi,\xi}
\|\widetilde B_{g,\delta,\chi,\xi}(c)\|^2
\le
\frac{12M^{o(1)}}p
\sum_{c,d}\|a_{c,d}\|^2.
\tag{4}
\]

What may **not** be done for free is to replace the original coherent
cross-row synthesis by
\[
\bigoplus_\delta
\widetilde B_{g,\delta}.
\]

## Correct remaining placement statistic

After exact-carry Fourier has been paid, define the weighted forward
cross-row load of one physical source record
\[
\boxed{
L_{\rm row}(q)
=
\sum_{\delta:\,\exists d\text{ live from }q}
|a(q,\delta)|^2.
}
\tag{5}
\]

Equivalently, after any further paired-code refinement, use C05's
forward-slice load
\[
L_{\rm fwd}(q)
=
\sum_{\xi\in\Xi(q)}
|a(q,\xi)|^2.
\]

A global closing argument must either:

1. prove a Bessel/Schatten bound for this forward load after the genuine
   \(1/N_g\) vertex normalization; or
2. show a polynomial violation creates the physical cycle/theta/voltage
   carrier now available in C01/C02/C04.

## Interaction with later C01 voltage-carrier checkpoints

The later local theorem
c01-voltage-carrier-paired-b09-intertwining.md is still correct **at a
fixed \((g,\delta)\) block and fixed physical prefix**.

Likewise:
- weighted common-boundary amplification;
- the prefix-load packing/book dichotomy;

remain valid structural carrier results.

They do not themselves remove the independent forward row-to-\(\delta\)
copy map.

So the exact frontier is now:

\[
\boxed{
\text{exact }t\text{ placement paid;}
\qquad
\text{cross-row / paired-slice forward replication remains live.}
\]

This correction should supersede any wording in
c01-prebessel-row-carry-placement.md claiming that all original row-pair
placement is already free.

No scalar-eighth closure is claimed.
