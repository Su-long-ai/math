# C02 checkpoint — hard small-row bad-edge mass is L2-delocalized in the B01 line-pair code

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED weighted line-pair collision bound on one hard dyadic covariance block. Scalar eighth remains OPEN.

Continue from
\`checkpoints/c02-small-row-bad-edge-line-spread.md\`.

Fix the \(D_t\)-heavy ordered dyadic block
\[
N_g\asymp G,\qquad N_h\asymp H,
\]
with
\[
D_{G,H}(t)
\ge n^{2+2\delta-o(1)}
\]
and, after C01's paid large-row deletion,
\[
GH<n^{1+o(1)}.
\]

Assign every endpoint record one deterministic B01 exact line label
\[
\ell=(k,m,U).
\]

For exact line labels \(\ell,\ell'\), let
\[
D_{\ell,\ell'}
\]
be the original row-normalized bad-edge mass in the selected block whose
\(G\)-endpoint has label \(\ell\) and whose \(H\)-endpoint has label
\(\ell'\).

Then
\[
\boxed{
\sum_{\ell,\ell'}D_{\ell,\ell'}^2
\ll
M^{o(1)}
\frac{n^2}{GH}
D_{G,H}(t).
}
\tag{1}
\]

Consequently the effective joint line-pair support is
\[
\boxed{
\frac{D_{G,H}(t)^2}
{\sum_{\ell,\ell'}D_{\ell,\ell'}^2}
\gg
M^{-o(1)}
\frac{D_{G,H}(t)\,GH}{n^2}
\ge
n^{2\delta-o(1)}GH.
}
\tag{2}
\]

Thus the polynomial B01 spread on the bad block is an \(L^2\) statement,
not merely a support-cardinality statement.

---

## 1. Physical capacity of one exact line-pair cell

B01's fixed-line theorem gives, on the fixed nonzero exact level \(t\),
\[
\#\{q:\ell(q)=\ell\}
\le
M^{o(1)}n
\tag{3}
\]
for every exact line label.

Therefore, for one ordered label pair
\[
(\ell,\ell'),
\]
the number of ordered physical record pairs is at most
\[
\boxed{
M^{o(1)}n^2.
}
\tag{4}
\]

Endpoint-disjointness, row membership and all additional C02/A02/B03
conditions only reduce this count.

Every edge in the chosen dyadic block has weight
\[
m_qm_r
\asymp
\frac1{GH}.
\]
Hence one exact line-pair cell has mass
\[
\boxed{
D_{\ell,\ell'}
\ll
M^{o(1)}
\frac{n^2}{GH}.
}
\tag{5}
\]

This bound is compatible with both A08 controls: one line may carry linear
record mass on either side, but one pair of lines still carries at most
quadratic edge count.

---

## 2. Collision bound

The cells partition the selected block:
\[
\sum_{\ell,\ell'}D_{\ell,\ell'}
=
D_{G,H}(t).
\tag{6}
\]

Using (5),
\[
\begin{aligned}
\sum_{\ell,\ell'}D_{\ell,\ell'}^2
&\le
\left(\max_{\ell,\ell'}D_{\ell,\ell'}\right)
\sum_{\ell,\ell'}D_{\ell,\ell'}\\
&\ll
M^{o(1)}
\frac{n^2}{GH}
D_{G,H}(t).
\end{aligned}
\]
This proves (1).

---

## 3. Effective support

For a positive cell measure \(D_{\ell,\ell'}\), define
\[
N_{\rm eff}^{\rm line}
=
\frac{\left(\sum_{\ell,\ell'}D_{\ell,\ell'}\right)^2}
{\sum_{\ell,\ell'}D_{\ell,\ell'}^2}.
\tag{7}
\]

By (1),
\[
N_{\rm eff}^{\rm line}
\gg
M^{-o(1)}
\frac{D_{G,H}(t)\,GH}{n^2}.
\tag{8}
\]

The hard-block lower gives
\[
D_{G,H}(t)
\ge
n^{2+2\delta-o(1)},
\]
hence
\[
\boxed{
N_{\rm eff}^{\rm line}
\ge
n^{2\delta-o(1)}GH.
}
\tag{9}
\]

This is exactly the weighted analogue of the physical edge-support lower
from the preceding checkpoint.

---

## 4. Heavy line-pair cells cannot carry the block

For any threshold \(L\ge1\), let
\[
\mathcal C_L
=
\left\{
(\ell,\ell'):
D_{\ell,\ell'}
\ge
L\frac{D_{G,H}}{N_{\rm eff}^{\rm line}}
\right\}.
\]

By the collision bound,
\[
\sum_{(\ell,\ell')\in\mathcal C_L}
D_{\ell,\ell'}
\le
\frac1L D_{G,H}
\]
up to subpower factors.

Thus, after deleting an arbitrarily small fixed fraction of the block mass,
one may retain a line-pair family whose individual cell masses are bounded
by
\[
\boxed{
M^{o(1)}
\frac{D_{G,H}}
{n^{2\delta}GH}.
}
\tag{10}
\]

So the bad-edge mass itself must spread; the many line labels found earlier
cannot all be negligible decorations.

---

## 5. Phase/lift projections

Write one exact line as
\[
\ell=(d,U),
\]
where \(d=(k,m)\) is the primitive direction, and let
\[
\lambda(d)=\alpha-\alpha^{-1}
\]
be the B01 cofactor phase.

The phase map has fibres of size at most two in \(d\) on the cleaned branch.

Therefore each joint line-pair cell
\[
(\ell,\ell')
\]
maps with bounded multiplicity in the direction coordinates and with exact
multiplicity one in the lift coordinates.

Equation (1) is consequently the correct fine energy input for any later
signed transform in

- \((\lambda_G,\lambda_H)\);
- \((U_G,U_H)\);
- or mixed phase/lift coordinates.

One must not replace it merely by the support lower (9).

---

## 6. What this does and does not solve

The complete-field cofactor chirp is exactly orthogonal for separable
coefficients, but A01's rank-one counterexample shows that an arbitrary
physical bilinear coefficient can defeat a phase-only large sieve after
row information is forgotten.

The present block has not forgotten the row information:
\[
G,H,t
\]
are fixed dyadically/exactly, and (1) gives a quantitative line-pair
collision budget inside that block.

This removes one previous ambiguity: any future failure of the phase-rich
route must be caused by genuine nonseparability across the broad line-pair
measure, not by concentration in a few exact lines.

---

## 7. Successor

The highest-value next theorem is a **row-conditioned bipartite cofactor
chirp estimate** whose input norm is the line-pair collision energy (1).

A sufficient schematic form is
\[
\|\mathcal T_{\rm phase}(D_{\ell,\ell'})\|_2^2
\ll
p^{o(1)}
\sum_{\ell,\ell'}D_{\ell,\ell'}^2
\]
after the actual A01 phase factors are retained on the endpoint records.

If such a theorem supplies one square-root/first-prime gain, (1) has already
placed the entire hard small-row block in the correct Hilbert scale.

On the lift-rich side, the analogous input is the exact integer
\((U_G,U_H)\) cell measure obtained from the same fine partition.

No scalar-eighth closure is claimed.
