# C03 checkpoint 61 — resonance-majority forces the smaller row-product regime

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED exponent consequence of checkpoint 60. Scalar eighth remains OPEN.

Checkpoint 60 proves that on a hard dyadic block
\[
N_g\asymp G,\qquad N_h\asymp H,
\]
a homogeneous-resonance majority implies at least one of
\[
A_H\gg M^{-o(1)}\frac{D\,G}{n},
\qquad
A_G\gg M^{-o(1)}\frac{D\,H}{n},
\tag{1}
\]
where
\[
D=D_{G,H}(t)
\]
is the row-normalized endpoint-disjoint block mass and
\[
A_H=\sum_{h:N_h\asymp H}\frac{C_h(t)}{N_h},
\qquad
A_G=\sum_{g:N_g\asymp G}\frac{C_g(t)}{N_g}.
\]

The uniform fixed-translation bound
\[
C_h(t)\le M^{o(1)}N_h
\]
and
\[
\sum_h N_h=n^2
\]
give the elementary but decisive capacity bounds
\[
\boxed{
A_H\le M^{o(1)}\frac{n^2}{H},
\qquad
A_G\le M^{o(1)}\frac{n^2}{G}.
}
\tag{2}
\]

Combining (1) and (2) yields
\[
\boxed{
D\,G\,H\le M^{o(1)}n^3.
}
\tag{3}
\]

On the hard block,
\[
D\ge n^{2+2\delta-o(1)}.
\]
Therefore every resonance-majority hard block satisfies
\[
\boxed{
GH\le n^{1-2\delta+o(1)}.
}
\tag{4}
\]

Equivalently, for every fixed \(\varepsilon>0\),
\[
\boxed{
GH\ge n^{1-2\delta+\varepsilon}
\quad\Longrightarrow\quad
D_{\rm gen}\ge D/2
}
\tag{5}
\]
for all sufficiently large \(n\), where \(D_{\rm gen}\) is checkpoint 59's generic exact-\((L,L',J)\) mass.

Thus the homogeneous cone cannot occupy the upper part of the small-row product range. The generic near-atomic line-pair-\(J\) code is automatic there.

## 1. Capacity of one dyadic side

For every active row \(h\) with
\[
N_h\asymp H,
\]
A01's fixed-translation theorem gives
\[
\frac{C_h(t)}{N_h}\le M^{o(1)}.
\tag{6}
\]

The number of such rows is at most
\[
\#\{h:N_h\asymp H\}
\ll \frac{n^2}{H},
\tag{7}
\]
because the row populations are disjointly counted in
\[
\sum_hN_h=n^2.
\]

Hence
\[
A_H
=
\sum_{h:N_h\asymp H}
\frac{C_h(t)}{N_h}
\le
M^{o(1)}
\#\{h:N_h\asymp H\}
\le
M^{o(1)}\frac{n^2}{H}.
\tag{8}
\]

The \(G\)-side bound is identical.

No endpoint-disjointness or spectral input is used; these can only reduce the masses.

## 2. Insert checkpoint 60's resonance lower bound

Suppose the resonance alternative has at least half the block mass.

Checkpoint 60 gives either
\[
A_H
\gg
M^{-o(1)}\frac{DG}{n}
\]
or
\[
A_G
\gg
M^{-o(1)}\frac{DH}{n}.
\]

In the first case, combine with (8):
\[
\frac{DG}{n}
\ll
M^{o(1)}\frac{n^2}{H},
\]
hence
\[
DGH\ll M^{o(1)}n^3.
\]

The second case gives the same inequality.

This proves (3).

## 3. Hard-block exponent

The hard small-row block already satisfies
\[
D\ge n^{2+2\delta-o(1)}.
\]

Insert into (3):
\[
n^{2+2\delta-o(1)}GH
\le
n^{3+o(1)}.
\]

Therefore
\[
GH
\le
n^{1-2\delta+o(1)}.
\]

This is a strict strengthening of the older coarse small-row restriction
\[
GH<n^{1+o(1)}
\]
on the resonance branch.

## 4. Consequence for the generic exact-code branch

Checkpoint 59 proves on the generic branch
\[
\sum_{L,L',J}D_{L,L',J}^2
\ll
M^{o(1)}\frac{D}{GH},
\tag{9}
\]
and
\[
N_{\rm eff}^{L,L',J}
\gg
M^{-o(1)}DGH.
\tag{10}
\]

By (5), throughout
\[
GH\ge n^{1-2\delta+\varepsilon}
\]
the hard block is automatically generic-majority. Hence (9)–(10) apply without any remaining conic alternative.

At the lower endpoint,
\[
DGH
\ge
n^{2+2\delta-o(1)}
n^{1-2\delta+\varepsilon}
=
\boxed{
n^{3+\varepsilon-o(1)}.
}
\tag{11}
\]

So every such block carries at least \(n^{3+\varepsilon-o(1)}\) effective exact \((L,L',J)\) code cells, with the true physical gap pair recovered up to \(M^{o(1)}\) multiplicity.

This is the clean regime for the signed cofactor/one-port transform.

## 5. What remains below the threshold

The only place where the homogeneous resonance may still dominate is
\[
\boxed{
GH\le n^{1-2\delta+o(1)}.
}
\tag{12}
\]

This is now a genuinely smaller row-product regime.

Checkpoint 60 also says that such a resonance-majority block lives on at most
\[
nM^{o(1)}
\]
resonant records on one side and forces the opposite reciprocal mass to be extremely large.

Therefore the correct successor below (12) is not another homogeneous-conic classification. It is a density/packing argument using the small carrier against the large opposite-side reciprocal mass.

## 6. Verdict

**PROVED:** resonance-majority implies
\[
DGH\le n^{3+o(1)}.
\]

**PROVED:** every hard block with
\[
GH>n^{1-2\delta+o(1)}
\]
is automatically in the generic near-atomic \((L,L',J)\) branch.

**NEXT:** use the generic collision norm (9) in a signed one-port/cofactor transform on the upper small-row product regime; separately exploit the \(nM^{o(1)}\) resonance carrier below the threshold.
