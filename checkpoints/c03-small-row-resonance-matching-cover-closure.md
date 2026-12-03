# C03 checkpoint 61 — the homogeneous-resonance alternative is target-subcritical by a one-sided matching-cover bound

**Branch:** research/c03-normalization-audit  
**Issue:** #24  
**Status:** PROVED closure of the resonance alternative from checkpoints 59--60. The hard small-row branch is now forced onto the generic near-atomic \((L,L',J)\) code.

Checkpoint 60 proves that, at one fixed nonzero exact level \(t\), all B01 homogeneous-resonance records use only \(M^{o(1)}\) exact gap pairs
\[
(j,r),
\]
and the entire resonance carrier has only \(nM^{o(1)}\) records.

The stronger fact needed here is that this carrier has **subpower endpoint-disjoint matching-cover complexity**.

Combined with the hard-level ratio selector
\[
\frac{D_t}{A_t}
\ge
n^{1+\delta-o(1)},
\]
this immediately shows that edges with at least one resonant endpoint cannot carry a fixed positive fraction of the hard endpoint-disjoint covariance.

Thus the resonance-majority alternative of checkpoint 59 is impossible for every fixed scalar excess exponent \(\delta>0\).

## 1. Fixed resonant gap pair has bounded root degree

Fix one resonant exact gap pair
\[
(j,r).
\]

Checkpoint 60 gives
\[
j=\sigma d u^2,\qquad
r=\sigma d v^2
\]
and
\[
S=vL,\qquad
T=uL
\]
for one scaling parameter \(L\).

The physical record is therefore
\[
A=\frac{vL+j}{2},
\qquad
B=\frac{vL-j}{2},
\]
\[
C=\frac{uL+r}{2},
\qquad
D=\frac{uL-r}{2}.
\tag{1}
\]

Fix one physical root \(x\in A\).

If \(x\) occurs in slot \(A\), equation (1) determines \(L\) uniquely.
The same is true in each of the slots \(B,C,D\).

Therefore
\[
\boxed{
\Delta_{j,r}
:=
\max_x
\#\{\text{resonant records with gap pair }(j,r)\text{ containing }x\}
\le4.
}
\tag{2}
\]

No sparse-set assumption is used.

## 2. One gap-pair family is a bounded union of endpoint-disjoint matchings

View the physical records with fixed \((j,r)\) as a 4-uniform hypergraph on the root set.

Its root degree is at most \(4\).

The intersection graph of these records has maximum degree at most
\[
4(\Delta_{j,r}-1)\le12.
\]

Greedy coloring therefore decomposes the fixed-gap-pair family into at most
\[
\boxed{13}
\tag{3}
\]
endpoint-disjoint matchings.

Checkpoint 60 proves that the number of resonant gap pairs at fixed \(t\) is
\[
M^{o(1)}.
\]

Hence the **entire** homogeneous-resonance record carrier admits a matching cover of size
\[
\boxed{
L_{\rm res}=M^{o(1)}.
}
\tag{4}
\]

## 3. Reciprocal mass of the resonance carrier

Let
\[
S_{\rm res}(t)
=
\sum_{q\in\mathcal R_{\rm res}(t)}
\frac1{N_{g(q)}}.
\tag{5}
\]

Since \(t\ne0\), every active original row has
\[
N_g\ge2.
\]

One endpoint-disjoint matching contains at most \(n/4\) four-root records, so its reciprocal mass is at most
\[
\frac12\cdot\frac n4
=
\frac n8.
\]

Using the matching cover (4),
\[
\boxed{
S_{\rm res}(t)
\le
\frac{L_{\rm res}n}{8}
=
n^{1+o(1)}.
}
\tag{6}
\]

This is the one-sided form of the C06 matching-cover safe mechanism.

## 4. One-sided resonant covariance mass

Let
\[
A_t
=
\sum_q \frac1{N_{g(q)}}
=
\sum_g \frac{C_g(t)}{N_g}
\tag{7}
\]
be the total row-normalized exact-level record mass.

Let
\[
D_{\rm res}(t)
\]
be the endpoint-disjoint different-row covariance mass of ordered record pairs for which **at least one endpoint record is resonant**.

Ignoring endpoint-disjointness and different-row restrictions only enlarges the mass.

Pairs with the first endpoint resonant contribute at most
\[
S_{\rm res}(t)A_t.
\]

Pairs with the second endpoint resonant contribute the same amount.

Therefore
\[
\boxed{
D_{\rm res}(t)
\le
2S_{\rm res}(t)A_t
\le
n^{1+o(1)}A_t.
}
\tag{8}
\]

This argument preserves the genuine reciprocal row weights; no dyadic replacement is used.

## 5. Compare with the hard-level ratio selector

C08 checkpoint 11 localizes every fixed-power scalar failure to one exact level \(t_*\) satisfying
\[
\boxed{
\frac{D_{t_*}}{A_{t_*}}
\ge
n^{1+\delta-o(1)}
}
\tag{9}
\]
for some fixed
\[
\delta>0.
\]

Equivalently,
\[
D_{t_*}
\ge
n^{1+\delta-o(1)}A_{t_*}.
\tag{10}
\]

By (8),
\[
\frac{D_{\rm res}(t_*)}{D_{t_*}}
\le
n^{-\delta+o(1)}.
\tag{11}
\]

Thus
\[
\boxed{
D_{\rm res}(t_*)
=
o(D_{t_*}).
}
\tag{12}
\]

In particular the resonance-majority alternative
\[
D_{\rm res}\ge D/2
\]
from checkpoint 59 is impossible for sufficiently large \(n\).

## 6. Consequence for the small-row dichotomy

Checkpoint 59 split the hard small-row block into:

1. generic-line edges, where the exact
   \[
   (L,L',J)
   \]
   code has subpower physical fibre;
2. homogeneous-resonance edges.

Checkpoint 61 pays the second family globally at a power-smaller fraction of the actual hard covariance.

Therefore, after deleting
\[
n^{-\delta+o(1)}
\]
of the hard mass, one may assume
\[
\boxed{
h(q)\notin\mathcal E(L(q))
}
\]
at both endpoints of every retained hard edge.

Hence the exact generic refined-code theorem applies to essentially the entire hard small-row mass:
\[
\boxed{
\sum_{L,L',J}
D_{L,L',J}^2
\ll
M^{o(1)}
\frac{D}{GH}.
}
\tag{13}
\]

And
\[
\boxed{
(L,L',J)
\Longrightarrow
M^{o(1)}
\text{ physical gap-pair possibilities}.
}
\tag{14}
\]

There is no longer a separate conic/matching successor on this branch.

## 7. Why this is stronger than merely saying the resonance carrier has \(O(n)\) records

The cardinality bound alone only gives
\[
S_{\rm res}\ll n/G
\]
inside one dyadic row block and does not automatically beat a hard covariance.

The matching-cover argument gives the row-size-free bound
\[
S_{\rm res}\le n^{1+o(1)}
\]
with the true \(1/N_g\) weights.

The hard selector compares covariance directly to \(A_t\), so the ratio
\[
D_t/A_t
\]
is exactly the statistic needed to pay the resonance family.

This is why the resonance branch closes without any lower bound on \(G\) or \(H\).

## 8. Updated small-row frontier

**CLOSED**
- line-specific homogeneous norm resonance;
- linear A08-type resonant matching families;
- all positive-dimensional exact-line fibres arising from equation (1).

**ONLY LIVE SMALL-ROW BRANCH**
- generic exact
  \[
  (L,L',J)
  \]
  near-atomic code with collision norm (13).

The next theorem should be signed/spectral and must exploit the fact that (14) recovers the true A01 gap pair up to \(M^{o(1)}\) ambiguity.

No global STATUS.md or HANDOFF.md edit is made.
