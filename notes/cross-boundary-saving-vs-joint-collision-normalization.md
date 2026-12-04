# Boundary-free walk-label saving does not by itself close the CP18 joint-collision ledger

**Branch:** research/global-secant-code-pricing  
**Date:** 2026-12-04  
**Status:** exact normalization guardrail after the later cross-boundary
coherence theorem.  The boundary-free estimate is a genuine \(p^{-1}\)-scale
walk-label saving, but it is not the missing entire factor in the CP18
joint-collision lower/upper comparison.

Work on the current hard exact level and use C08's notation:

- \(P\): retained cross-code two-port walk mass;
- \(K_t\): covariance-edge square mass;
- \(\Theta\): positive common-boundary word mass;
- \(\mathcal E_{H,\nu}\): joint voltage/character collision energy.

The later boundary-free theorem proves
\[
\boxed{\mathcal E_{H,\nu}\ll L K_tP^3.}\tag{1}
\]
On the edge-uniform branch
\[
K_t/P\le n^{-2+\varepsilon+o(1)},
\]
this becomes
\[
\boxed{\mathcal E_{H,\nu}\ll
n^{-2+\varepsilon+o(1)}P^4.}\tag{2}
\]

## 1. The CP18 lower in the same \(P\)-normalization

Common-boundary Cauchy gives, on the supercritical branch,
\[
\Theta\ge L^{-1}\frac{P^2}{n^2}.\tag{3}
\]

The joint label group has
\[
p(p-1)=n^{4+o(1)}
\]
cells at the genuine first-prime scale \(p=n^{2+o(1)}\).  Therefore
\[
\mathcal E_{H,\nu}
\ge
\frac{\Theta^2}{p(p-1)}
\ge
L^{-1}\frac{P^4}{n^4p^2}.
\]
Thus
\[
\boxed{\mathcal E_{H,\nu}
\ge L^{-1}\frac{P^4}{n^{8+o(1)}}.}\tag{4}
\]

There is no hidden scalar outer normalization here: CP24 already verifies
that the common \(n^{-32}\) scalar factor cancels between upper and lower.

## 2. Exact gap left by the edge-uniform walk theorem

Compare (2) with (4).  A contradiction from the shape
\[
\mathcal E_{H,\nu}\ll K_tP^3
\]
would require
\[
\frac{K_t}{P}
\ll
n^{-8-o(1)}.\tag{5}
\]

The current edge-uniform theorem supplies only
\[
\frac{K_t}{P}
\le
n^{-2+\varepsilon+o(1)}.\tag{6}
\]

Hence the boundary-free estimate remains larger than the CP18 lower by
\[
\boxed{n^{6+\varepsilon+o(1)}}.\tag{7}
\]

So the later cross-boundary theorem removes exactly the boundary
synchronization loss identified in CP32; it does **not** turn the current
walk-collision architecture into a scalar contradiction.

## 3. Relation to the \(D_t,B_t,J_t\) ledger

This is compatible with CP24--25.

There the same lower is written as
\[
\mathcal E_{H,\nu}\ge
L^{-1}\frac{D_t^8}{n^{16}},
\]
while the generic local-fibre upper is
\[
\mathcal E^{\rm gen}_{H,\nu}
\ll
L B_t^2J_t^6.
\]

Even at the incidence floors
\[
B_t\asymp D_t/n,\qquad
J_t\asymp D_t/n^2,
\]
the generic upper is only
\[
D_t^8/n^{14},
\]
still \(n^2\) above the lower.

The two statements measure different parts of the proof:

- (1) pays **boundary synthesis** of a two-port walk label;
- the CP24 upper measures the full repeated-center/record collision tensor.

The first cannot simply be multiplied into the second without an exact
operator intertwiner; doing so would count a saving on a different
multilinear object.

## 4. Consequence

The following inference is invalid:
\[
\text{boundary-free }p^{-1}\text{ walk-label saving}
\quad\Longrightarrow\quad
\text{CP25 collision gap closed}.
\]

The live exits remain exactly the later C08 split:

1. near-uniform carrier: insert a genuine structural/operator \(p^{-1}\)
   **inside the CP20 repeated-center tensor**, with type-correct geometry;
2. large \(B_t\): exploit shared-root/root-boundary concentration;
3. large \(J_t\): exploit small-row / heavy-record concentration.

This guardrail is useful because cross-boundary coherence itself is now
closed and should not be reopened, while its saving must not be counted a
second time.

**Cross-boundary synchronization: CLOSED.**  
**CP18/CP24 scalar collision gap: OPEN.**
