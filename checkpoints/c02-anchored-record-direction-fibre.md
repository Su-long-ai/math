# C02 checkpoint 32 — anchored record-transition fibre at one exact B04 direction

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED physical completion bound for the shared-record monodromy interface. Scalar eighth remains open.

Checkpoint 31 proves that a zero-voltage mixed B04 cycle has at most one
exact rational projective direction on the closing edge once the other edge
ratios and exact levels are fixed.

To use that direction arithmetically, we need the corresponding physical
completion bound in the **record-transition** graph, not merely for an
abstract B04 edge.

Fix one physical signed record

\[
q_0=(U_0,V_0)
\]

at the exact level \(t_0\), and fix either the outer or inner horizontal B04
selector.  If the selected transition direction is the primitive rational
line

\[
(r,j)=\ell(k,m),\qquad \gcd(k,m)=1,
\]

with height

\[
H_{\rm dir}=\max(|k|,|m|),
\]

then the number of target records \(q_1\) at the same exact level \(t_0\)
realizing that selected direction is

\[
\boxed{
M^{o(1)}
\left(1+\frac{M}{H_{\rm dir}}\right).
}
\tag{1}
\]

The same estimate holds with the orientation reversed.

Unlike the generic B04 edge bound, both roots of the selected source pair are
already fixed by the record anchor, so one integer step \(\ell\) fixes the
entire target pair.  The opposite pair is then recovered from one prescribed
exact binary cubic score with only \(M^{o(1)}\) choices.

## 1. Outer selected transition

Write

\[
U_0=(a_0,b_0),
\qquad
V_0=(c_0,d_0),
\]

and suppose the outer horizontal edge is selected.

With the checkpoint-28 orientation, its B04 gaps are

\[
r=a_0-a_1,
\qquad
j=b_1-b_0.
\]

Fix the exact primitive direction

\[
(r,j)=\ell(k,m),
\qquad
\gcd(k,m)=1.
\tag{2}
\]

Then

\[
\boxed{
a_1=a_0-k\ell,
\qquad
b_1=b_0+m\ell.
}
\tag{3}
\]

Thus once \(\ell\) is chosen, the entire target outer pair

\[
U_1=(a_1,b_1)
\]

is fixed.

Since all physical roots lie in an interval of length \(O(M)\),

\[
|\ell|
\ll
1+\frac{M}{H_{\rm dir}}.
\tag{4}
\]

Restricting both coordinates in (3) to the actual sparse set \(A\) can only
reduce this count.

## 2. Exact score determines the opposite pair

For one admissible \(\ell\), define

\[
\tau
=
T(U_1)-T(U_0).
\tag{5}
\]

Because the target record must remain on the same exact signed level,

\[
T(U_1)-T(V_1)=t_0
=
T(U_0)-T(V_0).
\]

Therefore

\[
\boxed{
T(V_1)
=
T(V_0)+\tau.
}
\tag{6}
\]

The right side is one prescribed exact positive binary cubic two-sum level.

The repository's uniform binary cubic two-sum theorem gives

\[
\boxed{
\#\{V_1\in A^2:T(V_1)=T(V_0)+\tau\}
\le M^{o(1)}.
}
\tag{7}
\]

Hence each step \(\ell\) produces only \(M^{o(1)}\) physical target records.

Combining (4) and (7) proves (1) for the outer selector.

## 3. Inner selected transition

For the inner selector, checkpoint 28 uses

\[
r=c_0-c_1,
\qquad
j=d_1-d_0.
\]

Fixing

\[
(r,j)=\ell(k,m)
\]

gives

\[
c_1=c_0-k\ell,
\qquad
d_1=d_0+m\ell.
\]

Again there are only

\[
O\!\left(1+\frac{M}{H_{\rm dir}}\right)
\]

possible integer steps, and once \(V_1\) is fixed the same-level equation
prescribes the exact score of \(U_1\).  The binary two-sum theorem gives only
\(M^{o(1)}\) completions.

Thus (1) holds identically for the inner selector.

## 4. Reversed orientation

If the mixed B04 path traverses the selected horizontal edge in the reverse
direction, the physical anchor fixes \(U_1\) or \(V_1\) instead of
\(U_0\) or \(V_0\).

Replacing

\[
\ell\mapsto-\ell
\]

gives the same estimate.

Therefore the bound depends only on the unoriented exact projective line.

## 5. Optional sparse-set refinement

Let

\[
L_{q_0}(k,m)
\]

be the number of integer steps \(\ell\) for which both coordinates in (3)
lie in the actual physical set \(A\).

Then the proof gives the sharper exact statement

\[
\boxed{
\#\{q_1:q_0\to q_1
\text{ realizes direction }(k:m)\}
\le
M^{o(1)}L_{q_0}(k,m),
}
\tag{8}
\]

with

\[
L_{q_0}(k,m)
\le
\min\!\left(
n,\,
1+\frac{M}{H_{\rm dir}}
\right).
\tag{9}
\]

This formulation is preferable whenever one has a genuine sparse-line bound
inside \(A\times A\).

## 6. Zero-voltage closing edge

Take a mixed B04 zero-voltage cycle through the shared physical record
\(q_*\) from checkpoint 27.

If the closing horizontal edge is incident to \(q_*\), then one endpoint
record of that transition is fixed.

Checkpoint 31 determines its exact rational direction uniquely from the
other edge ratios and exact levels.

Hence, after those other data are fixed, the number of physical choices for
the closing record is

\[
\boxed{
M^{o(1)}
\min\!\left(
n,\,
1+\frac{M}{H_{\rm close}}
\right),
}
\tag{10}
\]

where \(H_{\rm close}\) is the primitive height of the forced closing
direction.

This is the physical fibre needed for a direction-height cycle count.

## 7. Height dichotomy

For a threshold \(H_0\), every zero-voltage cycle through the shared anchor
falls into one of:

### Low closing direction
\[
H_{\rm close}\le H_0.
\]

There are only

\[
O(H_0^2)
\]

primitive rational directions of height at most \(H_0\).

### High closing direction
\[
H_{\rm close}>H_0.
\]

For each forced direction, the anchored physical closing multiplicity is at
most

\[
M^{o(1)}
\min\!\left(
n,\,
\frac{M}{H_0}
\right).
\tag{11}
\]

This is exactly the coarse/fine tradeoff used by the B01/C01
direction-height machinery, now proved in the record-transition role.

No quantitative choice of \(H_0\) closes the scalar eighth estimate by
itself; the other \(O_\delta(1)\) edge ratios in the cycle still vary.

## 8. Live successor

The record-level monodromy frontier is now:

- nonzero voltage: genuine nonidentity return germ, but not automatically a
  contradiction;
- zero voltage: one closing exact direction is forced, and from a shared
  record anchor its physical completion obeys (10).

A successful cycle trace bound must therefore control the variation of the
remaining bounded collection of edge ratios, or retain an additional
non-coboundary exact code so that the forced closing direction becomes the
last free parameter.

The natural next inputs are B01's exact-line/lift-spread code and A02's
centered switching code, applied **after** the shared record anchor is fixed.

No scalar-eighth closure is claimed.
