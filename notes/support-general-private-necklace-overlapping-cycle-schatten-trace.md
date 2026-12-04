# General private necklaces: exact edge-state Schatten trace for the full overlapping weighted cycle moment

**Branch:** \`research/main-general-induced-necklace-code-budget\`  
**Date:** 2026-12-04  
**Status:** PROVED exact positive trace representation of the complete overlapping weighted bipartite closed-walk moment. This is the correct normalization-preserving base for P0-C option C (direct multi-edge trace/Schatten). It does not yet identify the full literal-B09/all-\(\delta\) closed-word scalar with one twisted trace.

The recent normalization audit shows that edge-disjoint packing cannot replace
the full weighted cycle source: the source is a genuinely overlapping
multiplicative moment.

There is nevertheless a canonical copy-free Hilbert representation of that
moment.  It lives on the **physical edge-state space**, not on a basis of
individual cycles.

## 1. Weighted physical bipartite graph

Let
\[
G=(L,R,E)
\]
be any finite bipartite physical graph after all deterministic vertex/edge
preparations.

Give each physical edge
\[
e\in E
\]
a nonnegative weight
\[
b_e.
\]

For the row-normalized private-necklace source one may take
\[
b_e=\frac1{N_{g(e)}}
\]
or include the global \(n^{-2}\) physical atom factor separately.

No regularity assumption is needed for the trace identity.

Let
\[
\mathcal H_E=\ell^2(E).
\]

## 2. Left and right incidence Gram operators

Define weighted incidence maps
\[
I_L:\mathcal H_E\to\ell^2(L),
\qquad
I_R:\mathcal H_E\to\ell^2(R)
\]
by
\[
(I_Lf)(x)
=
\sum_{\substack{e\in E\\ \ell(e)=x}}
\sqrt{b_e}\,f(e),
\tag{1}
\]
\[
(I_Rf)(y)
=
\sum_{\substack{e\in E\\ r(e)=y}}
\sqrt{b_e}\,f(e).
\tag{2}
\]

Put
\[
P_L=I_L^*I_L,
\qquad
P_R=I_R^*I_R.
\tag{3}
\]

Then \(P_L,P_R\) are positive semidefinite and have exact kernels
\[
\boxed{
P_L(e,f)
=
\mathbf1_{\ell(e)=\ell(f)}
\sqrt{b_eb_f},
}
\tag{4}
\]
\[
\boxed{
P_R(e,f)
=
\mathbf1_{r(e)=r(f)}
\sqrt{b_eb_f}.
}
\tag{5}
\]

Thus one multiplication by \(P_R\) moves between physical edges sharing a
right graph root, and one multiplication by \(P_L\) moves between physical
edges sharing a left graph root.

## 3. Exact expansion of the closed-walk moment

For fixed \(k\ge2\), expand
\[
\operatorname{tr}(P_RP_L)^k.
\]

A term is an ordered edge word
\[
e_0,e_1,\ldots,e_{2k-1}
\]
with cyclic indices satisfying
\[
r(e_{2j})=r(e_{2j+1}),
\tag{6}
\]
\[
\ell(e_{2j+1})=\ell(e_{2j+2}).
\tag{7}
\]

The scalar weight of that term is
\[
\prod_{j=0}^{k-1}
\sqrt{b_{e_{2j}}b_{e_{2j+1}}}
\sqrt{b_{e_{2j+1}}b_{e_{2j+2}}}.
\]

Every edge state appears in exactly two adjacent square-root factors.
Therefore the product is exactly
\[
\boxed{
\prod_{j=0}^{2k-1}b_{e_j}.
}
\tag{8}
\]

Consequently
\[
\boxed{
\operatorname{tr}(P_RP_L)^k
=
\sum_{\substack{
(e_0,\ldots,e_{2k-1})\\
\text{alternating closed edge walk}
}}
\prod_{j=0}^{2k-1}b_{e_j}.
}
\tag{9}
\]

This is the complete overlapping weighted \(2k\)-walk moment.

Every simple endpoint-private induced necklace selected from the same
physical graph is one positive term of (9).  Hence any positive lower on the
private cycle subfamily is automatically a lower on (9).

No edge-disjointness or cycle basis is introduced.

## 4. The moment is a positive Schatten trace

Although
\[
P_RP_L
\]
need not itself be self-adjoint, define
\[
\boxed{
Q
=
P_L^{1/2}P_RP_L^{1/2}.
}
\tag{10}
\]

Then
\[
Q\ge0.
\]

By cyclicity of trace,
\[
\boxed{
\operatorname{tr}(P_RP_L)^k
=
\operatorname{tr}Q^k
=
\|Q\|_{S_k}^k.
}
\tag{11}
\]

Therefore the full overlapping cycle source is literally one positive
Schatten moment on the physical edge-state space.

This is the normalization feature that an edge-disjoint packing loses.

## 5. Equivalent vertex-space formula in the simple-edge case

If the prepared graph has at most one physical edge between any
\[
(x,y)\in L\times R,
\]
let
\[
B(x,y)
=
\begin{cases}
b_e,&e=(x,y)\in E,\\
0,&\text{otherwise}.
\end{cases}
\]

Then the same moment is
\[
\boxed{
\operatorname{tr}(BB^*)^k
=
\operatorname{tr}(P_RP_L)^k.
}
\tag{12}
\]

The edge-state formula (9) is preferable because the current C01/B09
all-\(\delta\) operator also acts on physical record/edge states.

## 6. A sharp twisted-closure lemma

Let
\[
K:\mathcal H_E\to\mathcal H_E
\]
be any bounded operator and let
\[
\eta=\|K\|_{2\to2}.
\]

Because \(Q^k\ge0\),
\[
\begin{aligned}
|\operatorname{tr}(KQ^k)|
&\le
\eta\,\operatorname{tr}Q^k.
\end{aligned}
\]

Thus
\[
\boxed{
|\operatorname{tr}(KQ^k)|
\le
\|K\|_{2\to2}
\sum_{\text{closed }2k\text{-walks}}
\prod_jb_{e_j}.
}
\tag{13}
\]

In particular, if the root-injective physical all-\(\delta\) operator can be
placed as the single closure operator \(K\) with
\[
\|K\|\ll n^{-1},
\]
then the desired one-power contraction follows with **no prefix copy norm
and no loss of overlapping cycle moment**.

Equation (13) is exact; the remaining issue is representation, not
normalization.

## 7. Operator-valued version

Let every edge state carry a Hilbert fibre \(\mathcal H_e\), and let
\[
\mathcal H=\bigoplus_{e\in E}\mathcal H_e.
\]

Tensor the positive transfer with identities on the auxiliary fibres:
\[
Q_{\rm aux}=Q\otimes I
\]
when the fibres are canonically identified, or use a common ambient Hilbert
space after zero extension.

If
\[
\mathbb K
\]
is an operator-valued physical relation with
\[
\|\mathbb K\|\le\eta,
\]
then
\[
\boxed{
|\operatorname{Tr}(\mathbb K Q_{\rm aux}^k)|
\le
\eta\,\operatorname{Tr}(Q_{\rm aux}^k)
}
\tag{14}
\]
whenever the auxiliary trace is finite / restricted to the physical finite
subspace under consideration.

This is the natural setting for exact carry, graph-gap and character axes.

The nontrivial remaining point is that arbitrary local B09 transition phases
cannot simply be declared to live in an identity tensor factor; their
closed-word placement must be matched to a genuine twisted closure.

## 8. Exact P0-C representation gate

The current P0-C can therefore be restated without any packing language.

To close the direct-trace route, prove that the literal centered closed-word
scalar can be written, after the already-legal Hilbert decorations, in the
form
\[
\boxed{
\mathcal S_{\rm closed}
=
\operatorname{Tr}(\mathbb K\,Q^k)
}
\tag{15}
\]
or a finite sum of such terms, where

- \(Q\) is the positive edge-state transfer in (10), built from the same
  original row weights;
- \(\mathbb K\) is exactly the root-injective all-\(\delta\) physical block
  (possibly with contraction-valued B09/carry decoration);
- \(\|\mathbb K\|\ll n^{-1}\).

Then (13)--(14) preserve the **entire overlapping cycle moment**, unlike
edge-disjoint packing.

If the literal B09 word instead forces nonpositive transition operators
between several positions, the task is to find a larger positive Gram
factorization whose compression gives (15).  This is the only remaining
trace-placement issue.

## 9. Why this is different from the attached-cycle no-go

The attached-cycle failure starts from a target edge and chooses one cycle
through it, turning the complementary Fourier phase into a target-dependent
gauge.

Here no cycle is chosen.

The whole family of overlapping walks is represented simultaneously by
\[
Q^k.
\]

Every edge occurrence remains an operator index inside the trace.
Nothing is collapsed into a coefficient depending on one distinguished
target.

Thus the normalization and proof order are correct by construction.

## 10. Successor

Construct the exact literal-B09 twisted transfer on the edge-state trace.

A useful first subtarget is the alternating one-chain holonomy
\[
\mathfrak h(C)
=
\prod_j\varphi(e_j,e_{j+1})^{(-1)^j}.
\]

Its character-weighted closed-walk sum is already a trace of alternating
phase-decorated left/right edge transfers.  The next question is whether
those two decorated transfers admit a common Gram dilation so that the
all-\(\delta\) closure remains the only non-isometric block.

A positive answer would implement (15) and close the cross-word gate without
word concentration or packing.
