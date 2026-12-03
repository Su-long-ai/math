# C03 checkpoint 67 — crossed row difference is a lossless refinement of the generic exact code

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED C02/C01 coordinate placement bridge on the live generic small-row branch. Scalar eighth remains OPEN only at signed cross-\(\delta\) resummation on the phase-rich lane.

Let
\[
c=(L,L',J)
\]
be the generic small-row exact code from checkpoint 59.

A physical covariance edge
\[
e=(q,q')
\]
also determines its two original A01 score rows
\[
g(e),\qquad h(e),
\]
hence the crossed row difference
\[
\boxed{
\delta(e)=g(e)-h(e)\in\mathbf F_p.
}
\tag{1}
\]

Checkpoint 59 proves
\[
(t,c)\text{ fixed}
\Longrightarrow
M^{o(1)}
\text{ physical covariance edges}.
\tag{2}
\]

Therefore one exact code cell supports only
\[
M^{o(1)}
\]
different crossed row differences:
\[
\boxed{
\#\{\delta:D_{c,\delta}>0\}
\le
M^{o(1)}.
}
\tag{3}
\]

More importantly, refining the code partition by \(\delta\) is exactly lossless in the collision norm:
\[
\boxed{
\sum_{c,\delta}D_{c,\delta}^2
\le
\sum_cD_c^2
\ll
M^{o(1)}
\frac{D}{GH}.
}
\tag{4}
\]

Every \((c,\delta)\)-cell remains near-atomic:
\[
\boxed{
D_{c,\delta}
\ll
\frac{M^{o(1)}}{GH}.
}
\tag{5}
\]

Thus the row-difference coordinate required by C01's corrected full-frequency scaled Gram can be retained on the small-row generic block with **zero exponent cost**.

Combining with C01:

> For each fixed \(\delta\), after the genuine shared \((\gamma,r,s)\) orthogonality is taken, the union over all Mellin scalings is an absolute-degree correspondence and its true row-normalized weighted collision mass is \(O(n^{-2})\).

Hence the phase-rich small-row branch no longer has any local obstruction in:

- row placement;
- Mellin scaling;
- endpoint coefficient separation;
- exact code multiplicity;
- or \(\delta\)-refinement.

The only unresolved phase-rich operation is the **signed aggregation across different \(\delta\)** values.

## 1. Refine the generic code by the physical row difference

On the dyadic block
\[
N_g\asymp G,\qquad N_h\asymp H,
\]
let
\[
D_c
=
\sum_{e:c(e)=c}w_e,
\qquad
w_e\asymp\frac1{GH}.
\]

Define
\[
D_{c,\delta}
=
\sum_{\substack{e:c(e)=c\\\delta(e)=\delta}}
w_e.
\tag{6}
\]

Then
\[
D_c=\sum_\delta D_{c,\delta}.
\tag{7}
\]

All terms are nonnegative, so
\[
\sum_\delta D_{c,\delta}^2
\le
\left(\sum_\delta D_{c,\delta}\right)^2
=
D_c^2.
\tag{8}
\]

Sum over \(c\):
\[
\boxed{
\sum_{c,\delta}D_{c,\delta}^2
\le
\sum_cD_c^2.
}
\tag{9}
\]

Insert checkpoint 59:
\[
\boxed{
\sum_{c,\delta}D_{c,\delta}^2
\ll
M^{o(1)}\frac{D}{GH}.
}
\tag{10}
\]

So retaining \(\delta\) cannot worsen the exact-code \(L^2\) input norm.

## 2. Fixed code has only subpower \(\delta\)-menu

Checkpoint 59 proves:
\[
\#\{e:c(e)=c\}
\le
M^{o(1)}.
\tag{11}
\]

Every physical edge determines exactly one ordered row pair
\[
(g,h)
\]
and therefore one \(\delta\).

Hence
\[
\#\{\delta:D_{c,\delta}>0\}
\le
\#\{e:c(e)=c\}
\le
M^{o(1)}.
\tag{12}
\]

This is stronger than merely saying that \(\delta\) is a legal deterministic colour: no generic exact code can hide a polynomial row-difference copy.

## 3. Fixed \((c,\delta)\) is still near-atomic

The physical edge count in one refined cell is at most the count in its parent code cell:
\[
\#\{e:c(e)=c,\delta(e)=\delta\}
\le
M^{o(1)}.
\]

Since every dyadic edge has weight \(\asymp(GH)^{-1}\),
\[
\boxed{
D_{c,\delta}
\ll
M^{o(1)}(GH)^{-1}.
}
\tag{13}
\]

Thus no local \(\delta\)-slice can carry a power-scale fraction of the hard block.

## 4. Exact interface with C01's full-frequency scaled Gram

C01's corrected theorem works on the true conditional states in rows
\[
g,\qquad h=g-\delta
\]
and uses the actual shared frequency triple
\[
(\gamma,r,s).
\]

After summing those physical frequencies, the fixed-\(\delta\) Gram relation has:

- forward degree at most \(108\);
- reverse degree at most \(108\);
- true weighted collision mass
  \[
  O(n^{-2})
  \]
  uniformly in \(\delta\);
- all Mellin scalings already eliminated.

The physical pair of conditional states in that theorem is exactly the same ordered row-pair type as the small-row covariance edge.

Therefore \(\delta\) is the correct common coordinate between the two constructions.

Checkpoint 67 does **not** claim that the generic code is a Hilbert direct sum in the Gram trace. It proves only the safe statement needed for placement:

\[
\boxed{
\text{the small-row measure may be refined by }\delta
\text{ before the signed Gram step with no }L^2\text{ cost}.
}
\tag{14}
\]

## 5. Interaction with the four-gap analysis

Checkpoint 66 proves that the four physical chord endpoint variables may be transformed to the four true gap coordinates with constant vector-valued norm, retaining
\[
(g,h,c,\delta)
\]
and every other exact code as Hilbert data.

Thus the phase-rich proof order may now be arranged as
\[
\boxed{
\text{physical bad edge}
\to
\text{retain }(c,\delta)
\to
\text{four gap/cofactor analysis}
\to
\text{shared }(\gamma,r,s)\text{ Gram}
\to
\text{fixed-}\delta\text{ bounded relation}.
}
\tag{15}
\]

No absolute value or row sum is required before the fixed-\(\delta\) theorem is applied.

## 6. What remains: only cross-\(\delta\) coherence

C01 already proves that summing the fixed-\(\delta\) upper bounds by absolute values loses
\[
p
\]
at the critical scale.

Checkpoint 67 does not remove that loss.

What it proves is that the loss cannot be blamed on:

- one code containing many \(\delta\)'s;
- one \(\delta\) containing a large code fibre;
- endpoint reconstruction;
- or Mellin scaling multiplicity.

The live analytic object is now exactly a cross-row square function / large sieve:
\[
\boxed{
\sum_\eta
\left\|
\sum_\delta
e_p(\eta\delta)\,
\mathcal G_\delta F_\delta
\right\|^2
}
\tag{16}
\]
with the original row weights and the fine exact code retained until after the fixed-\(\delta\) Gram.

Any successful saving must exploit actual coherence/orthogonality between **different** row differences.

## 7. Potential-rich lane remains separate

Checkpoint 65 gives at every line-rich center:
\[
\text{phase-rich}
\quad\text{or}\quad
J\text{-rich}.
\]

Checkpoint 67 applies to the phase-rich lane.

The \(J\)-rich lane should still be transferred to a non-coboundary two-edge return colour through C02's length-two composite-germ theorem; it should not be forced into the \(\delta\)-Gram merely because \(\delta\) is now well placed.

## 8. Verdict

**PROVED:** \(\delta=g-h\) is a lossless fine coordinate of the generic small-row code measure.

**PROVED:** fixed \((L,L',J,\delta)\) cells are near-atomic.

**INTEGRATED:** C01's fixed-\(\delta\) full-frequency bounded-degree Gram has the correct physical carrier type.

**ONLY PHASE-RICH GAP:** signed cross-\(\delta\) resummation.

No further fixed-\(\delta\), fixed-scaling, or local code-fibre theorem is needed.
