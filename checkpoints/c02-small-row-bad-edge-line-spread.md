# C02 checkpoint — a hard small-row covariance block forces polynomial B01 exact-line spread

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED block-level phase-or-lift inverse on actual bad covariance edges. Scalar eighth remains OPEN.

Take the selected hard exact level \(t\), with live endpoint-disjoint
row-normalized mass
\[
D_t\ge n^{2+2\delta-o(1)}.
\]

Dyadically decompose the two original row populations
\[
N_g\asymp G,\qquad N_h\asymp H.
\]
There are only \(n^{o(1)}\) ordered dyadic blocks, so one block satisfies
\[
\boxed{
D_{G,H}(t)\ge n^{-o(1)}D_t
\ge n^{2+2\delta-o(1)}.
}
\tag{1}
\]

C01 has already paid every block with
\[
GH\ge n^{1+o(1)}.
\]
Thus a live \(D\)-heavy block may be assumed to satisfy
\[
\boxed{GH<n^{1+o(1)}.}
\tag{2}
\]

Let \(L_G\) and \(L_H\) be the numbers of distinct B01 exact line labels
\[
\ell=(k,m,U)
\]
used by the physical record endpoints of the bad edges on the \(G\)- and
\(H\)-sides respectively, after assigning one deterministic primitive line
label to every record.

Then
\[
\boxed{
L_GL_H
\ge
n^{2\delta-o(1)}GH.
}
\tag{3}
\]

Consequently one side satisfies
\[
\boxed{
L_{\max}
\ge
n^{\delta-o(1)}(GH)^{1/2}.
}
\tag{4}
\]

Using B01's phase-or-first-lift dichotomy, on that same side either the
cofactor-phase support or the exact first-lift support has size
\[
\boxed{
\ge
n^{\delta/2-o(1)}(GH)^{1/4}.
}
\tag{5}
\]

This spread occurs on records that are endpoints of the actual
endpoint-disjoint bad covariance block.  It is not an ambient line-label
spread statement.

---

## 1. Physical edge count of one dyadic block

Let
\[
E_{G,H}(t)
\]
be the number of ordered live physical covariance edges in the block.

Every edge has weight
\[
m_qm_r
=
\frac1{N_{g(q)}N_{g(r)}}
\asymp
\frac1{GH}.
\]
Therefore
\[
\boxed{
E_{G,H}(t)
\asymp
D_{G,H}(t)\,GH.
}
\tag{6}
\]

Using (1),
\[
\boxed{
E_{G,H}(t)
\ge
n^{2+2\delta-o(1)}GH.
}
\tag{7}
\]

So even when \(G,H\) are very small, the hard block contains a
superquadratic number of physical bad record pairs.

---

## 2. One exact B01 line contains at most \(M^{o(1)}n\) fixed-level records

B01's exact-line theorem says that for every fixed nonzero exact level \(t\)
and fixed primitive line/lift triple
\[
(k,m,U),
\]
\[
\boxed{
\#\{q:\ell(q)=(k,m,U),\ t(q)=t\}
\le
M^{o(1)}n.
}
\tag{8}
\]

All endpoint-disjoint, row, code and first-prime restrictions only reduce
this set.

Let
\[
V_G
\]
be the number of distinct physical records on the \(G\)-side which occur in
at least one edge of the selected block.  Since these records use only
\(L_G\) exact lines,
\[
\boxed{
V_G\le M^{o(1)}nL_G.
}
\tag{9}
\]
Likewise
\[
\boxed{
V_H\le M^{o(1)}nL_H.
}
\tag{10}
\]

---

## 3. Edge count forces two-sided line spread

The live covariance graph is simple after the fixed finite
pairing/orientation conventions are absorbed. Hence
\[
E_{G,H}(t)\le V_GV_H.
\tag{11}
\]

Insert (9)--(10):
\[
E_{G,H}(t)
\le
M^{o(1)}n^2L_GL_H.
\tag{12}
\]

Combine with (7):
\[
n^{2+2\delta-o(1)}GH
\le
M^{o(1)}n^2L_GL_H.
\]
Therefore
\[
\boxed{
L_GL_H
\ge
n^{2\delta-o(1)}GH.
}
\tag{13}
\]

This proves (3).

Taking square roots,
\[
\max(L_G,L_H)
\ge
n^{\delta-o(1)}(GH)^{1/2}.
\tag{14}
\]

---

## 4. Phase-or-first-lift spread on the bad-edge side

Choose the side realizing (14).

Write

- \(\mathcal D\) for its primitive direction set \((k,m)\);
- \(\mathcal U\) for its exact first-lift values \(U\);
- \(\mathcal P\) for its B01 cofactor phases
  \[
  \lambda=\alpha-\alpha^{-1}.
  \]

Each exact line is one pair
\[
((k,m),U),
\]
so
\[
L_{\max}\le|\mathcal D|\,|\mathcal U|.
\tag{15}
\]

On the cleaned first-prime branch the phase map has fibre at most two in
the direction coordinate:
\[
|\mathcal P|\ge|\mathcal D|/2.
\tag{16}
\]

Thus
\[
L_{\max}
\le
2|\mathcal P|\,|\mathcal U|.
\tag{17}
\]

Consequently
\[
\boxed{
\max(|\mathcal P|,|\mathcal U|)
\ge
\sqrt{L_{\max}/2}
\ge
n^{\delta/2-o(1)}(GH)^{1/4}.
}
\tag{18}
\]

This is (5).

---

## 5. Why this is stronger than the old global line-spread theorem

The original B01 statement says a superlinear fixed-level **record family**
must use many exact line labels.

Here the input is different:

- one hard endpoint-disjoint covariance block;
- the original row weights are retained;
- both endpoint record sets are forced by actual bad edges;
- the block is already inside the C01 live small-row box.

Equation (13) ties the line spread directly to the physical bad-edge count.

In particular the spread cannot be supplied by isolated records which do
not participate in the scalar obstruction.

---

## 6. Mandatory boundary controls remain compatible

A08.17 uses one fixed low-height exact line with linear record mass.
It cannot support (7) by itself: one exact line supplies only
\(M^{o(1)}n\) endpoint records, hence at most \(M^{o(1)}n^2\) ordered
record pairs.

A08.20 uses linearly many high directions with fixed lifts.  It is
compatible with (18): its spread occurs on the phase/direction side, but
its total family is only linear and again cannot by itself create the
superquadratic edge count (7).

Thus the theorem does not falsely eliminate either mandatory control.

---

## 7. Interaction with the row product

The phase/lift lower (18) strengthens as \(GH\) grows.

At the top of the live C01 box,
\[
GH=n^{1-o(1)},
\]
one side has
\[
L_{\max}\ge n^{\delta+1/2-o(1)}
\]
exact line labels and therefore
\[
\max(|\mathcal P|,|\mathcal U|)
\ge
n^{\delta/2+1/4-o(1)}.
\]

At the smallest row products one still retains the unconditional
\[
\max(|\mathcal P|,|\mathcal U|)
\ge
n^{\delta/2-o(1)}.
\]

So every live \(D\)-heavy small-row block is polynomially broad in one of
the two genuine B01 cancellation coordinates.

---

## 8. Successor

Split the selected bad-edge block by the dichotomy (18).

### Phase-rich
Retain the actual cofactor phase on the broad endpoint side and use A01's
cofactor-chirp transform **before** summing the opposite endpoint records.

The remaining task is a bipartite, row-weighted version of the A01
phase-aligned large sieve, with the opposite endpoint kept as a Hilbert
coordinate.

### Lift-rich
Retain the exact integer first lift \(U\) as a Fourier coordinate.  Do not
evaluate at zero frequency before the bad-edge sum is formed.

Because the line spread already lives on one \(D\)-heavy block, either
transform only has to recover one power from a fixed dyadic row product,
not from the entire scalar family at once.

No scalar-eighth closure is claimed.
