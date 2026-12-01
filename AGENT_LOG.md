# A04 Agent Log

Issue: https://github.com/Su-long-ai/math/issues/5

Branch: `research/a04-defect-graph`

Workstream: Broad defect graph / graph inverse

## CLAIM

**PROVED (two branch-local structural results).**

1. The current heavy-level numerical hypotheses alone do **not** force a
short graph inverse.  An explicit affine-line finite-field model has
[
|mathcal R|asymp n^4,quad
m_tasymp n^{1+delta/2},quad
mathsf H(t)asymp n^{delta/2},quad
mathsf D(t),mathsf R(t)asymp n^{1+delta/2},
]
[
#(t,h)asymp n^3,quad #(t,h,q)asymp n^4,
]
and saturates the known (n^5/n^4) collision budgets, while the
level-defect graph is (C_4)-free and the fixed-level (h-q), (h-R)
graphs have only leaf cycles.  Thus label-only DRC/codegree forcing is false.

2. Actual root provenance restores strong structure.  The
outer-pair/inner-pair graph of (n^{4-o(1)}) marked records has
(n^{8-o(1)}) eight-root-distinct rectangles.  On every such rectangle the
actual resultant has an exact row+column+rank-four decomposition:
[
R(U,V)=p(U)^2+v(V)^2+A(U)cdot B(V),
]
so
[
Delta_square R
=(A(U_0)-A(U_1))cdot(B(V_0)-B(V_1)).
]
The mixed resultant difference is therefore a two-by-two bilinear form in
the genuine pair-coefficient increments.

The unrestricted scalar eighth remains **OPEN**.

## IMPACT

The branch has eliminated a major false successor: broad support plus the
current collision budgets do not by themselves imply a payable (C_4),
large codegree or mixed ((h,q,R)) cycle.

The surviving graph inverse must use actual roots.  The rank-four resultant
kernel gives a concrete arithmetic interface for that root-level rectangle
reservoir and can be compared with A02's quartic incidence classification
and A09's achieved-resultant large-sieve adaptation.

## PROOF / MECHANISM

### Sharp label-only obstruction

For prime (Q), choose (d) evaluation points and affine maps
(f_{a,b}(x)=ax+b).  Use scalar levels as affine maps and ordinary defects
as graph points ((x,f(x))).  Distinct affine maps meet in at most one
point, so level codegrees are at most one.  Lift each incidence by (k)
fresh (q)- and (R)-leaves.

With
[
d=n^{delta/2+o(1)},quad
k=n^{1+o(1)},quad
Q=n^{2-delta/2+o(1)},quad
L=n^{3-delta/2+o(1)},
]
the model reproduces all currently forced exponents exactly.

### Actual rectangle reservoir

Map each actual record ((x,y,z,w)) to an edge
[
((x,w),(y,z)).
]
The two pair-vertex classes have size at most (n^2), while the marked
family has (n^{4-o(1)}) edges.  Cauchy gives (n^{8-o(1)}) ordered
(C_4)'s; repeated pair vertices cost (O(n^6)) and root coincidences
(O(n^7)).

### Rank-four resultant kernel

For (s=x+w,p=xw,r=y+z,v=yz),
[
R=p^2+v^2+p(r^2-2v)-psr+s^2v-svr.
]
Thus
[
A=(p,-ps,s^2,-s),qquad B=(r^2-2v,r,v,vr)
]
give (R=p^2+v^2+Acdot B), and mixed rectangle differences are bilinear.

## EXPONENT LEDGER

Label obstruction, with harmless (n^{o(1)}) rounding:
- levels: (n^{3-delta/2});
- ordinary support per level: (n^{delta/2});
- full / resultant support per level: (n^{1+delta/2});
- total marked mass: (n^4);
- occupied ((t,h)): (n^3);
- occupied ((t,h,q)): (n^4);
- (sum m_{t,h}^2=n^5);
- (sum m_{t,h,q}^2=sum m_{t,R}^2=n^4).

Actual pair graph:
- at most (n^2) vertices on each side;
- (n^{4-o(1)}) marked edges;
- (n^{8-o(1)}) genuine pair rectangles.

No new (M^eta), (delta), or epsilon loss is introduced by the algebraic
rank-four identity.

## OBSTRUCTIONS / FAILED CANDIDATES

**REFUTED:** "Dyadic regularization + DRC on the abstract
((t,h,q,R)) support graph must force a (C_4)/large codegree/mixed cycle."

The affine-line model satisfies the complete current exponent ledger and is
still (C_4)-free on the level-defect projection, with leaf (q,R) labels
inside each level.

**Strongest surviving replacement:** perform graph inverse on the actual
root-pair graph, not on the compressed label graph, and retain the exact
low-rank resultant kernel.

## DURABLE FILES

- `notes/a04-label-graph-obstruction-and-root-pair-rectangles.md`
- `checkpoints/a04-label-graph-obstruction-and-root-pair-rectangles.md`
- `experiments/a04_affine_graph_obstruction.py`
- `notes/a04-rank-four-resultant-rectangle.md`
- `checkpoints/a04-rank-four-resultant-rectangle.md`
- `experiments/a04_resultant_rank4_rectangle.py`

## NEXT

Prove the **colored switching lemma** for an eight-root-distinct same-level
collision: cross-switching the two outer/inner pair vertices gives two real
cross records at symmetric scalar levels (t-Delta,t+Delta), with exact
parallelogram identities in (t,h,q) and the rank-four resultant relation.

Then split the resultant bilinear form into:
1. determinant-zero quadratic exceptional surface;
2. nondegenerate bilinear branch.

Compare (1) against A02's already-classified low-degree quartic geometry and
existing adaptive curve cuts; on (2), test whether the achieved resultant
can serve as a genuine modulus / incidence parameter without the prime-
denominator mismatch identified by A09.

## Integration rule

Do not edit global `STATUS.md` or `HANDOFF.md` from this branch. Mark the
Issue ready for integrator review when a substantive result is committed.
