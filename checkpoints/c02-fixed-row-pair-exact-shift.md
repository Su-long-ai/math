# C02 checkpoint 21 — fixed original row-pair and exact switching frequency has only \(n^{2+o(1)}\) atoms

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED row-resolved exact-shift fibre. Scalar eighth remains open.

The current global obstruction is coherent aggregation across the original
A01 score rows and across exact levels.  This checkpoint isolates a sharp
physical fact in exactly those original row variables.

For the B09 alternate pairing, fix

- one good first prime \(p\);
- one ordered pair of original A01 score rows \((g,h)\);
- one exact alternate pair-score switching frequency \(\tau\).

Then the number of endpoint-disjoint eight-root physical atoms in those two
rows with switching frequency \(\tau\) is

\[
\boxed{
O_P(M^{o(1)}n^2).
}
\tag{1}
\]

No potential difference \(J\), exact carry \(t\), B03 label, or phase label
needs to be fixed.

The proof is particularly transparent: choose the alternate outer initial
pair freely (\(n^2\) choices); exact \(\tau\) gives only \(M^{o(1)}\) target
outer pairs; the two **original** row colors then recover the four
complementary roots with only subpower multiplicity on the cleaned
first-prime chart.

This is the physical row-pair counterpart of C01's row-difference
square-function formulation.

## 1. Original covariance atom

Write the two original signed records as

\[
r_0=(x,y,x',y'),
\qquad
r_1=(u,v,u',v').
\]

They have the same exact nonzero carry

\[
P(x)-P(y)-P(x')+P(y')
=
P(u)-P(v)-P(u')+P(v')
=
t,
\qquad
p\mid t.
\tag{2}
\]

Their original A01 score rows are

\[
\boxed{
g\equiv P(x)-P(y)
       \equiv P(x')-P(y')
       \pmod p,
}
\tag{3}
\]

\[
\boxed{
h\equiv P(u)-P(v)
       \equiv P(u')-P(v')
       \pmod p.
}
\tag{4}
\]

The equalities in each line follow from \(p\mid t\).

All roots lie in the cleaned first-prime core on which the root-score map
\[
z\longmapsto P(z)\pmod p
\]
is injective, or more generally has \(M^{o(1)}\) physical lifts per prescribed
residue on the fixed-ratio chart.

## 2. Alternate same-level pairing

Use the alternate B09/A01 pairing

\[
U_0=(x,y'),
\qquad
V_0=(y,x'),
\tag{5}
\]

\[
U_1=(v',u),
\qquad
V_1=(u',v).
\tag{6}
\]

Then both signed pair-pair blocks have the same exact level:

\[
T(U_0)-T(V_0)=t,
\qquad
T(U_1)-T(V_1)=t,
\tag{7}
\]
where
\[
T(a,b)=P(a)+P(b).
\]

Define the exact switching frequency

\[
\boxed{
\tau=T(U_1)-T(U_0).
}
\tag{8}
\]

By (7) it is simultaneously

\[
\tau=T(V_1)-T(V_0).
\tag{9}
\]

This is exactly the \(\tau\)-coordinate used in the C02 fixed-shift and
joint-\((J,\tau)\) checkpoints.

## 3. Choose the alternate outer transition

Choose

\[
U_0=(x,y')\in A^2.
\]

There are at most

\[
n^2
\]

choices.

Once \(U_0\) and \(\tau\) are fixed, the target outer pair must satisfy

\[
T(U_1)=T(U_0)+\tau.
\tag{10}
\]

The uniform positive binary cubic two-sum theorem gives

\[
\boxed{
\#\{U_1=(v',u)\in A^2:T(U_1)=T(U_0)+\tau\}
\le M^{o(1)}.
}
\tag{11}
\]

Thus there are only

\[
M^{o(1)}n^2
\]

possible alternate outer transitions
\[
U_0\longrightarrow U_1.
\]

## 4. The original row \(g\) recovers the first complementary pair

Fix one outer transition, hence fix

\[
x,\quad y',\quad v',\quad u.
\]

From (3),

\[
P(y)\equiv P(x)-g\pmod p,
\tag{12}
\]

and

\[
P(x')\equiv P(y')+g\pmod p.
\tag{13}
\]

On the cleaned injective root core, each congruence has at most one physical
root solution.  If one works before the final injective pruning, each
prescribed residue has at most \(O(1+M/p)=M^{o(1)}\) integer lifts on the
live large-first-prime chart.

Therefore

\[
\boxed{
\#\{V_0=(y,x')\text{ compatible with fixed }U_0,g\}
\le M^{o(1)}.
}
\tag{14}
\]

No exact level \(t\) has been fixed here.  Requiring (7) only deletes
candidates.

## 5. The original row \(h\) recovers the second complementary pair

Likewise (4) gives

\[
P(v)\equiv P(u)-h\pmod p,
\tag{15}
\]

\[
P(u')\equiv P(v')+h\pmod p.
\tag{16}
\]

Hence

\[
\boxed{
\#\{V_1=(u',v)\text{ compatible with fixed }U_1,h\}
\le M^{o(1)}.
}
\tag{17}
\]

Again, the exact same-level relation and endpoint-disjointness only thin the
candidate set.

Combining (11), (14), and (17) proves (1).

## 6. Dyadic weighted form

Restrict to

\[
N_g\asymp G,
\qquad
N_h\asymp H.
\]

One fixed ordered row pair \((g,h)\) carries the genuine covariance weight

\[
\frac1{N_gN_h}
\ll
\frac1{GH}.
\]

Therefore one exact switching frequency satisfies the row-pair physical
bound

\[
\boxed{
\mathcal M_{p;g,h}(\tau)
\ll
\frac{M^{o(1)}n^2}{GH}.
}
\tag{18}
\]

This is a **fixed row-pair** estimate.  Summing it over all row pairs by
absolute values would recover the known row-aggregation loss and is not a
closure theorem.

## 7. Fixed row difference recovers the known small-row threshold

Let

\[
\Delta=g-h\pmod p
\]

be fixed.  In a dyadic \(G\)-block the number of active first rows is at most

\[
\frac{n^2}{G},
\tag{19}
\]
because the total number of physical chords is at most \(n^2\).

For each \(g\), the row
\[
h=g-\Delta
\]
is determined.  Thus summing (18) at fixed \((p,\Delta,\tau)\) gives

\[
\boxed{
\mathcal M_{p;G,H}(\Delta,\tau)
\ll
M^{o(1)}
\frac{n^4}{G^2H}
\qquad(G\ge H).
}
\tag{20}
\]

This reproduces, in exact physical variables, why the elementary
row-resolved argument naturally closes only once

\[
G^2H\gtrsim n^2
\]

after the global normalization is inserted.  It does **not** by itself
solve the live small-row box.

The point of (20) is diagnostic: the remaining missing saving is now
localized to coherent summation over the many row pairs with common
difference \(\Delta\), not to the physical completion of one row pair.

## 8. Interaction with the joint \((J,\tau)\) incidence theorem

Checkpoint 20 proves

\[
\mathcal E(J,\tau)
\ll
M^{o(1)}n^{8/3}
\]

without fixing original rows.

The present theorem proves

\[
\mathcal E(g,h,\tau)
\ll
M^{o(1)}n^2
\]

without fixing \(J\).

These are genuinely transverse refinements:

- \((J,\tau)\) uses the Cartesian cubic incidence geometry;
- \((g,h,\tau)\) uses the true first-prime row colors and alternate pairing.

The highest-value successor is therefore to combine them rather than to
improve either marginal slice again:

> bound a fixed
> \[
> (J,\tau,\Delta=g-h)
> \]
> row-difference slice, or equivalently insert the Pach--Sharir
> pair-state curves into the finite row-difference Fourier decomposition.

A gain below the absolute sum (20) would feed directly into C01's target

\[
\sum_{\Delta\ne0}D_{p,t}(\Delta)^2.
\]

No scalar-eighth closure is claimed.
