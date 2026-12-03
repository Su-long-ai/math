# C04 checkpoint 01 — B03-refined weighted codegree/C4 dichotomy

> **2026-12-03 supersession.** Checkpoint 06 (`notes/c04-canonical-pair-code-global-codegree-repair.md`) removes the cross-anchor caveat below. The safe global refined state is now the canonical two-representative code `(a,U0,V0,U1,V1)`, whose physical fibre is independently proved `<=4` across all anchors. Therefore the abstract lemma in this file has a valid global specialization with `Delta=4` on the cleaned p-unit branch. The older fixed-anchor specialization is retained below only as the audit trail; no anchor-free **single-label** B03 theorem is assumed.

**Status.** PROVED abstract weighted codegree/C4 lemma, instantiated only with the **main-integrated fixed-anchor B03 fibre**. This does **not** close the projected-fibre off-diagonal energy. It reduces a fixed-anchor refined codegree excess to genuine \(C_4\) mass while preserving the original row normalization by square-root weights. Cross-anchor aggregation remains OPEN.

## 1. Inputs and scope

The scalar residual is the endpoint-disjoint projected-fibre off-diagonal term. The 2D Lai–Wu theorem pays only the diagonal \((s,u)=(s',u')\) term; its horizontal-column common-neighbour divisor lemma does not directly survive the projection \(u+\kappa s=w\).

For C04 we use only the B03 statement currently integrated by main. At one fixed nonzero exact carry \(t\), retain a **physical anchor** \(w\), a primitive direction, and the exact lift pair:
\[
\sigma=(w,k,m,U,V),\qquad
U=(kj-mj')/p,\quad V=(kq'-mq)/p.
\]
B03 proves
\[
\boxed{
\#\{\text{ordered records with }(w,k,m,U,V,t)\text{ fixed}\}\le4,
}
\]
with the sharper bound \(2\) when \(U=0\). Thus for one fixed-anchor refined state we may take
\[
\Delta=4.
\]

B03 also proves rooted local multiplicity \(\le4\) per prescribed graph slot for the anchor-free color \((k,m,U,V)\), but main's current HANDOFF explicitly warns that this does **not** justify replacing the anchor-refined state by an anchor-free global \(M^{o(1)}\) fibre. A newer branch-level global-norm proposal exists, but it is not used here until integrator audit.

This fixed-anchor input is the safe arithmetic analogue of a divisor-thin local common-neighbour ingredient. It does not say a projected fibre is sublinear, and it is compatible with the A08/B08 linear matching controls.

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

For a B03 fixed-anchor state \(\Delta=4\), this becomes the absolute bound
\[
\boxed{
\sum_{v<v'}d(v,v')\le \frac32 H.
}
\tag{2.7}
\]
The unresolved issue is not this local two-path load but how the endpoint-disjoint residual decomposes into, and then sums over, legitimate anchor-refined slices.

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

Hence on each legitimate B03 fixed-anchor refined slice, where \(\Delta=4\), every fixed-power excess over the Hilbert mass is forced into genuine refined \(C_4\)'s. There is no need, and in view of B08 there is no possibility, to prove that every projected fibre or every fixed direction/lift class is sublinear.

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

Consequently a fixed-power counterexample is not a single dense projected fibre. It is a many-tiny-row problem. On **each fixed-anchor refined slice**, B03 gives \(\Delta=4\), and (2.8) says:

* the low-codegree part is at an absolute constant multiple of \(H\);
* any remaining fixed-power excess on that slice must contribute a comparable amount of **two-distinct refined-state \(C_4\) mass**.

What is **not** yet proved is that the global endpoint-disjoint covariance is a controlled sum of these anchor-refined squares. Summing a local estimate over all \(w\) with no charge would reintroduce a factor as large as \(n\), precisely the loss forbidden by main's C04 warning.

Thus the scalar-fibre analogue of Lai–Wu is only partially transferred: the local codegree mechanism is exact, while the cross-anchor charging/orthogonality is still the live interface.

## 6. What is now the exact arithmetic successor

The remaining branch is not “prove codegrees are small.” It is:

> **C04-C4 successor.** On one fixed nonzero \(t\), count/refine the genuine endpoint-disjoint rectangles contributing to \(Q\), with their two distinct **anchor-refined B03 states**, exact A02 code values, first-prime colors, and original square-root row amplitudes; then prove a cross-anchor charge before summing in \(w\). Prove \(Q\le M^{o(1)}H\), or reduce a supercritical \(Q\) to an A05 theta/even-cycle family with a bounded-degree B01/B03 invariant.

The next useful interface is exact because a large \(Q\) already supplies two distinct arithmetic states on the same pair of projected vertices. This is stronger than an abstract high-codegree statement and is the right place to insert A02's bounded fixed-outer code fibres or B01's phase/lift spread.

A finite regression in experiments/c04_weighted_codegree_c4_checks.py checks (2.6), (2.8), and the unweighted identity exhaustively on small graphs.

## 7. Claim / impact / obstruction

**CLAIM.** The main-integrated B03 fixed-anchor fibre \(\le4\) plugs into the weighted codegree inequality (2.8); every fixed-power excess on a legitimate fixed-anchor refined slice is quantitatively rectangle-rich.

**IMPACT.** The local pointwise part of the projected-fibre analogue is now reduced to genuine refined \(C_4\)/theta arithmetic while preserving \(1/(N_gN_h)\). The global cross-anchor step is not silently absorbed.

**OBSTRUCTION.** No global bound for \(Q\) is proved here. The precise remaining issues are (i) a charged/orthogonal cross-anchor summation and (ii) the arithmetic multiplicity of two-distinct-state endpoint-disjoint rectangles after A02/B01 refinement.

**NEXT.** First construct the anchor charge: use the A01/C01 Hilbert-valued one-anchor operator or an A05 common-anchor cycle decomposition so that summing over \(w\) costs no free factor \(n\). Inside each charged slice, attack \(Q\) by A02 exact codes and B01 phase-or-lift spread rather than taking absolute values.
