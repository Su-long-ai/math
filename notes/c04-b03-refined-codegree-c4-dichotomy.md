# C04 checkpoint 01 — B03-refined weighted codegree/C4 dichotomy

**Status.** PROVED combinatorial transfer lemma on the live fixed-nonzero-\(t\) bank, using the latest global B03 full-lift fibre theorem as arithmetic input. This does **not** close the projected-fibre off-diagonal energy. It reduces every fixed-power codegree excess to genuine repeated-label \(C_4\) mass while preserving the original row normalization by square-root weights.

## 1. Inputs and scope

The scalar residual is the endpoint-disjoint projected-fibre off-diagonal term. The 2D Lai–Wu theorem pays only the diagonal \((s,u)=(s',u')\) term; its horizontal-column common-neighbour divisor lemma does not directly survive the projection \(u+\kappa s=w\).

For C04 we use the stronger current B03 input. At one fixed nonzero exact carry \(t\), write the primitive direction and full exact lift label as
\[
\sigma=(k,m,U,V),\qquad
U=(kj-mj')/p,\quad V=(kh'-mh)/p.
\]
The global exact-lift norm theorem proves, after removing its explicitly \(nM^{o(1)}\)-payable zero-norm component, that each fixed full label \(\sigma\) is realized by only
\[
\Delta=M^{o(1)}
\]
true physical records **across all anchors**, not merely at one anchor.

This is the correct arithmetic analogue of the divisor-thin ingredient in Lai–Wu for the present projected problem. It does not say a projected fibre is sublinear, and it is compatible with the A08/B08 linear matching controls.

We now isolate what this input gives for arbitrary nonnegative weights.

## 2. Abstract weighted refined-incidence graph

Let \(\Sigma\) be a set of refined arithmetic states and \(V\) a set of projected-fibre vertices. Put nonnegative incidence amplitudes
\[
a_{\sigma v}\ge0.
\]
Assume every refined state is incident to at most \(\Delta\) vertices:
\[
|\{v:a_{\sigma v}>0\}|\le\Delta.
\tag{2.1}
\]

Define the Hilbert mass
\[
H=\sum_{\sigma,v}a_{\sigma v}^2,
\tag{2.2}
\]
and for distinct \(v,v'\) the weighted codegree
\[
d(v,v')=\sum_\sigma a_{\sigma v}a_{\sigma v'}.
\tag{2.3}
\]
Also define the genuine two-state rectangle mass
\[
Q=
\sum_{v<v'}\;
\sum_{\sigma<\tau}
a_{\sigma v}a_{\sigma v'}
a_{\tau v}a_{\tau v'}.
\tag{2.4}
\]
Every monomial in \(Q\) uses two distinct refined states and two distinct projected vertices, hence is a genuine \(C_4\) in the refined incidence graph.

Finally put
\[
\mu=\max_{\sigma,\ v\ne v'}a_{\sigma v}a_{\sigma v'}.
\tag{2.5}
\]

### Lemma 2.1 — total two-path load

\[
\boxed{
\sum_{v<v'}d(v,v')
\le \frac{\Delta-1}{2}\,H.
}
\tag{2.6}
\]

**Proof.** For one \(\sigma\), let its nonzero amplitudes be \(x_1,\dots,x_r\), \(r\le\Delta\). Then
\[
\sum_{i<j}x_ix_j
\le \frac{r-1}{2}\sum_i x_i^2
\le \frac{\Delta-1}{2}\sum_i x_i^2
\]
by \(2x_ix_j\le x_i^2+x_j^2\). Sum over \(\sigma\). \(\square\)

Thus the **first** codegree moment is already divisor-thin:
\[
\sum_{v<v'}d(v,v')\le M^{o(1)}H
\tag{2.7}
\]
on the B03 bank.

### Lemma 2.2 — low-codegree / true-\(C_4\) split

For every threshold
\[
\Lambda\ge 2\mu,
\]
\[
\boxed{
\sum_{v<v'}d(v,v')^2
\le
\frac{\Lambda(\Delta-1)}2\,H+4Q.
}
\tag{2.8}
\]

**Proof.** If \(d(v,v')\le\Lambda\), then
\[
d(v,v')^2\le \Lambda d(v,v').
\]
Summing these pairs and using (2.6) gives the first term in (2.8).

For a pair with \(d>\Lambda\), put
\[
x_\sigma=a_{\sigma v}a_{\sigma v'}.
\]
Then \(0\le x_\sigma\le\mu\) and
\[
d^2=\sum_\sigma x_\sigma^2+
2\sum_{\sigma<\tau}x_\sigma x_\tau.
\]
Since
\[
\sum_\sigma x_\sigma^2\le \mu\sum_\sigma x_\sigma=\mu d
\le \frac12d^2
\]
when \(d>2\mu\), its rectangle contribution satisfies
\[
\sum_{\sigma<\tau}x_\sigma x_\tau\ge \frac14d^2.
\]
Sum over the high-codegree pairs. \(\square\)

### Corollary 2.3 — fixed-power excess is rectangle-rich

If \(\Lambda\ge2\mu\) and
\[
\sum_{v<v'}d(v,v')^2
\ge
\Lambda(\Delta-1)H,
\tag{2.9}
\]
then
\[
\boxed{
Q\ge\frac18
\sum_{v<v'}d(v,v')^2.
}
\tag{2.10}
\]

Hence with \(\Delta=M^{o(1)}\) and bounded incidence amplitudes, every \(n^\gamma\) fixed-power excess over the Hilbert mass is forced into genuine refined \(C_4\)'s. There is no need, and in view of B08 there is no possibility, to prove that every projected fibre or every fixed direction/lift class is sublinear.

## 3. Unweighted sharpening

For \(a_{\sigma v}\in\{0,1\}\), let \(E\) be the number of incidences. Then
\[
d(v,v')^2=d(v,v')+2\binom{d(v,v')}{2},
\]
so exactly
\[
\boxed{
\sum_{v<v'}d(v,v')^2
=
\sum_{v<v'}d(v,v')+2Q
\le
\frac{\Delta-1}{2}E+2Q.
}
\tag{3.1}
\]

Thus a matching or a union of essentially unique refined two-paths has \(Q=0\) and remains allowed at linear scale. The A08 affine matching and B08 fixed-lift matching are therefore controls, not counterexamples to this lemma.

## 4. Original row weights are compatible with the split

Suppose a physical incidence belonging to an A01 score row \(g\) is inserted with amplitude
\[
a_{\sigma v}
=
\frac{\widetilde a_{\sigma v}}{\sqrt{N_g}},
\qquad
0\le \widetilde a_{\sigma v}\le1.
\tag{4.1}
\]
When a codegree square is expanded, a cross term using original rows \(g,h\) carries
\[
\left(\frac1{\sqrt{N_gN_h}}\right)^2
=
\boxed{\frac1{N_gN_h}}.
\tag{4.2}
\]
Thus the B03 refinement and the \(C_4\) split can be performed without replacing the genuine row populations by crossed-row populations and without discarding the reciprocal normalization.

This is an algebraic normalization statement, not yet the missing C01 linearization: one must still identify the endpoint-disjoint B09/A01 residual with a controlled sum of such refined codegree squares, with bounded phase-slice and A02-code multiplicity.

On an active nonzero carry row \(N_g\ge2\), so the elementary incidence amplitudes are bounded. More generally one can simply take \(\Lambda=2\mu\) in (2.8), so no lower bound on row size is needed in the abstract lemma.

## 5. Exponent consequence on the maximal-excess row scale

A01's self-bootstrap says that a maximal excess exponent \(\delta_*>0\) forces the live dyadic rows to satisfy
\[
N_g\le n^{\delta_*/4+o(1)}
\]
while each heavy exact level occupies
\[
n^{1+\delta_*/4-o(1)}
\]
distinct score rows.

Consequently a fixed-power counterexample is not a single dense projected fibre. It is a many-tiny-row problem. Once its endpoint-disjoint covariance is represented in the refined graph above, the B03 global fibre bound gives \(\Delta=M^{o(1)}\), and (2.8) says:

* the low-codegree part is at the natural \(M^{o(1)}H\) scale;
* any remaining fixed-power excess must contribute a comparable amount of **two-distinct-full-label \(C_4\) mass**.

This is the scalar-fibre replacement for the part of Lai–Wu where divisor-thin common neighbours prevent large graph reuse.

## 6. What is now the exact arithmetic successor

The remaining branch is not “prove codegrees are small.” It is:

> **C04-C4 successor.** On one fixed nonzero \(t\), count/refine the genuine endpoint-disjoint rectangles contributing to \(Q\), with their two distinct full B03 labels, exact A02 code values, first-prime colors, and original square-root row amplitudes. Prove \(Q\le M^{o(1)}H\), or reduce a supercritical \(Q\) to an A05 theta/even-cycle family with a bounded-degree B01/B03 invariant.

The next useful interface is exact because a large \(Q\) already supplies two distinct arithmetic states on the same pair of projected vertices. This is stronger than an abstract high-codegree statement and is the right place to insert A02's bounded fixed-outer code fibres or B01's phase/lift spread.

A finite regression in experiments/c04_weighted_codegree_c4_checks.py checks (2.6), (2.8), and the unweighted identity exhaustively on small graphs.

## 7. Claim / impact / obstruction

**CLAIM.** B03 global full-lift divisor-thinness implies the weighted projected-fibre codegree inequality (2.8); every fixed-power codegree excess is quantitatively rectangle-rich.

**IMPACT.** The direct pointwise projected-fibre analogue of Lai–Wu is unnecessary. C04 can move immediately to genuine refined \(C_4\)/theta arithmetic while preserving \(1/(N_gN_h)\).

**OBSTRUCTION.** No bound for \(Q\) is proved here. The precise remaining issue is the arithmetic multiplicity of two-distinct-full-label endpoint-disjoint rectangles after A02/B01 refinement.

**NEXT.** Attack \(Q\) by exact A02 code fibres first; if their outer data do not determine the B03 labels, isolate the missing label multiplicity and feed it to the B01 phase-or-lift spread rather than taking absolute values.
