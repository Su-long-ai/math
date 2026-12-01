# A07 — dyadically homogeneous separated cycles on a bad fixed level

**Status: PROVED reduction.**  This combines the excess-scale balanced normal
form with the existing A07 rooted-color cycle amplification.  It does not
prove the generic fixed-level target.

The point is to prevent the future cycle upper bound from losing powers by
mixing unrelated physical scales.

Assume
\[
M\asymp n^2
\]
and one nonzero four-distinct level contains
\[
m\ge n^{1+\delta}
\]
records.

From the excess-scale balanced normal form, after deleting \(o(m)\) records
there is a surviving family \(\mathcal E^*\) and a scale
\[
H=n^{\delta-o(1)}
\]
such that every record
\[
r=(u_1,u_2,u_3,u_4)\in\mathcal E^*
\]
satisfies:

- all six pairwise physical gaps exceed \(H\);
- the primitive determinant entries \(s_0,r_0,a_0,b_0\) exceed \(H\);
- the physical same-sign factors satisfy
  \[
  |s|,|r|>H,\qquad |a|,|b|\gg H^2;
  \]
- the two resultant factors satisfy
  \[
  |A|,|B|>H^2,\qquad |R|>H^4.
  \]

## 1. Dyadic geometric regularization costs only a subpower factor

For each of the six unordered physical gaps
\[
|u_i-u_j|,
\qquad 1\le i<j\le4,
\]
record its dyadic interval
\[
[2^\ell H,2^{\ell+1}H).
\]
There are only \(O(\log M)\) possibilities for each gap.

Also record dyadic intervals for
\[
|s|,\ |r|,\ |a|,\ |b|,
\]
and the numerical order type of the four labelled roots on the real line.
There are only
\[
24(\log M)^{10}=M^{o(1)}
\]
combined patterns.

Pigeonholing therefore leaves
\[
\boxed{
|\mathcal E^{\rm hom}|
\ge M^{-o(1)}m
}
\tag{1}
\]
records with one common order type and one common dyadic scale for every one
of these ten physical quantities.

In particular every corresponding role-gap on every retained edge is
comparable, within a factor two, to one fixed scale
\[
G_{ij}\ge H.
\tag{2}
\]

This is a purely physical regularization; no arithmetic label has been
fixed.

## 2. Rooted arithmetic colors remain proper after regularization

Reorder a record as in the existing cycle note,
\[
(x,y,c,d)=(u_1,u_2,u_4,u_3),
\]
and use the rooted A07 colors
\[
h=x-y-d+c,
\]
\[
A=(x-y)(c-d),
\qquad
B=(x-d)(c-y).
\]

The rooted fixed-level theorems give, at any prescribed physical graph
endpoint,
\[
d_{\tau,h}(x),\quad d_{\tau,A}(x),\quad d_{\tau,B}(x)
\ll M^{o(1)}.
\]
The complementary label coordinates \(c,d\) have the same local
subpower multiplicity from the original endpoint-disjoint cycle transfer.

Hence the conflict-graph thinning from
a07-fixed-level-colored-cycle-amplification.md applies verbatim inside
\(\mathcal E^{\rm hom}\).  After another \(M^{-o(1)}\) loss all five
quantities
\[
c,\ d,\ h,\ A,\ B
\]
are proper edge colors at both graph parts.

## 3. Janzer extraction gives many homogeneous genuine cycles

Fix an integer
\[
k>1/\delta.
\]
The retained graph still has
\[
mM^{-o(1)}
\]
edges on \(O(n)\) vertices, so its average degree is
\[
n^{\delta-o(1)}.
\]
The existing Janzer conflict-cycle theorem therefore yields
\[
\boxed{
Z^{\rm hom}_{k,\tau}
\ge n^{2k\delta-o(1)}
}
\tag{3}
\]
ordered \(2k\)-cycles.

Every such cycle has simultaneously:

1. all \(6k\) physical roots distinct;
2. all \(2k\) values of each of \(h,A,B\) pairwise distinct;
3. one common labelled-root order type on every record edge;
4. for each of the six role gaps, one common dyadic scale
   \[
   [G_{ij},2G_{ij}),\qquad G_{ij}\ge n^{\delta-o(1)};
   \]
5. common dyadic scales for \(|s|,|r|,|a|,|b|\);
6. the exact cycle transition identities
   \[
   f(x_{i+1})-f(x_i)
   =
   b_{2i-1}-b_{2i},
   \]
   and the alternating complementary-score balance
   \[
   \sum_i(b_{2i-1}-b_{2i})=0.
   \]

Thus every fixed-power bad level forces polynomially many bounded-length
cycles in one single physical scale profile.  Future arithmetic estimates
do not need to pay another logarithmic/dyadic loss inside the cycle.

## 4. Relation to the new carry-cycle no-go

The main-branch carry-cycle obstruction says that on a genuine first-prime
root cycle the exact first-prime carry is a cocycle and telescopes after the
row residues are fixed.

Nothing here uses carry-only cancellation.

The surviving cycle data deliberately retain non-cocyclic observables:
\[
h,\ A,\ B,
\]
the physical gap profile, and the exact complementary cubic-difference
transitions.  On a first-prime specialization one may additionally retain
cofactor chirps, square-sum/Jacobi variables, or mixed-resultant coordinates.

Therefore the correct successor is **not** a trace made only from
first-prime carry phases.  It is an upper bound for the homogeneous
separated cycle family using one of the genuinely mixed physical
coordinates.

## 5. Stronger scale on the no-density-increment branch

If the self-scaled physical inverse takes its long alternative at
\[
H_\xi=m n^{-\xi},
\]
then the entire argument above can start from that stronger family.  In that
case every dyadic role-gap scale in (2) satisfies
\[
G_{ij}\ge m n^{-\xi}.
\]
For \(m=n^{1+\delta}\), this is
\[
G_{ij}\ge n^{1+\delta-\xi}.
\]

So the homogeneous cycle reduction is compatible both with the unconditional
baseline \(n^{\delta-o(1)}\) and with the much stronger long branch produced
when the root set has no physical \(L^2\) density increment.

## 6. Successor

The next useful cycle theorem must exploit a mixed observable which survives
closed-cycle telescoping, for example:

- A07's rooted \(A,B\) factors together with their common dyadic gap scales;
- an A03 mixed-resultant / centered-square coordinate;
- the A01 cofactor chirp on a genuine first-prime specialization.

A bound which forgets the common scale profile or uses only first-prime
carry phases is already known to be insufficient.
