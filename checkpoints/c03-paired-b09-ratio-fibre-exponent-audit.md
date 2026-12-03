# C03 checkpoint 27 — paired B09 coherent-ratio replication is exponent-zero

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED integration/exponent audit of C01 paired-ratio theorem. Scalar eighth remains OPEN.

C01's newest paired-phase analysis resolves the exact physical multiplicity left by the one-phase rank-one obstruction.

For the first B09 crossed phase, one complete-field coherent invariant is
\[
r_1=\frac{g}{j^2},
\qquad
r_2=\frac{h}{k^2}.
\]

For the switched phase, the corresponding coherent invariants are
\[
r_3=\frac{\rho}{\ell^2},
\qquad
r_4=\frac{\rho+\delta}{(\ell')^2}.
\]

C01 now proves that on the generic four-root-distinct chart,
\[
\boxed{
(r_1,r_2,r_3,r_4)
\Longrightarrow
\le16
\text{ geometric physical records}.
}
\tag{1}
\]

This checkpoint records the normalization consequence:

> the full \(p-1\) gap-scale factor in the one-phase complete operator cannot be interpreted as a genuine physical fibre once both B09 phases are retained.

Thus the remaining paired-operator problem has **zero exponent cost from physical coherent-ratio replication**.

Any surviving polynomial loss must arise from how the constant-fibre states are aggregated/coalesced in the global operator, not from one large physical ratio cell.

## 1. One-phase obstruction

C01's one-phase spectrum writes the first crossed phase as
\[
\lambda_+
=
\frac{h j^2-gk^2}{gjk}.
\]

After the normalized change of variables
\[
r=\frac{g}{j^2},
\qquad
s=\frac{h}{k^2},
\]
the complete kernel becomes, up to diagonal unit phases,
\[
\mathcal P_\chi(r,s)\otimes J_{j,k}.
\]

Therefore
\[
\boxed{
\|\mathcal K_{\lambda}\|
=
(p-1)\sqrt p.
}
\tag{2}
\]

The factor \(p-1\) is a coherent gap-scale direction.

A proof using only \(\lambda_+\) cannot remove it.

## 2. Second phase supplies an independent normalized ratio

On the same four physical roots, the switched phase has the analogous form
\[
\mu_+
=
\frac{(\rho+\delta)\ell^2-\rho(\ell')^2}
{\rho\,\ell\,\ell'}.
\tag{3}
\]

Its coherent normalized ratios are
\[
\boxed{
r_3=\frac{\rho}{\ell^2},
\qquad
r_4=\frac{\rho+\delta}{(\ell')^2}.
}
\tag{4}
\]

Thus simultaneous coherence of both phases requires fixing all four ratios
\[
(r_1,r_2,r_3,r_4).
\]

C01 proves the fibre theorem (1).

## 3. Normalization ledger

The current generic endpoint-disjoint atom already retains:

- exact original row weights \(1/(N_gN_h)\);
- exact first prime;
- exact B09 nonzero conic residue;
- quotient lift;
- both phase lines;
- A02 code labels;
- endpoint-disjointness.

Adding the normalized-ratio code
\[
(r_1,r_2,r_3,r_4)
\]
is therefore a deterministic refinement of the physical atom.

The refinement has:

| item | multiplicity cost |
|---|---:|
| first-phase ratio cell | potentially large alone |
| second-phase ratio cell | potentially large alone |
| joint four-ratio physical fibre | \(\le16\) |
| endpoint/root-overlap exceptions | separately paid |
| zero crossed-score exceptions | separately paid |

Hence the **joint** coherent-ratio refinement costs
\[
\boxed{n^{o(1)}}
\tag{5}
\]
and in fact an absolute constant before physical residue lifting.

No factor \(p\), \(p^{1/2}\), \(n\), or row population appears from the physical fibre.

## 4. What this rules out

The first-phase complete operator norm (2) might suggest that a physical family can contain \(\asymp p\) gap-scale replicas at one normalized row ratio.

That is possible for the first phase alone.

But if the same family also stays coherent for the second B09 phase, C01's theorem forces it into constant-size four-ratio cells.

Therefore the following explanation of the last scalar loss is now invalid:

> “the paired B09 operator still has a large physical rank-one gap-scale fibre.”

It does not, on the generic chart.

The remaining difficulty is how many **different** joint ratio cells can add coherently after the original scalar projection.

## 5. Interaction with C03 checkpoint 23–26

The previous C03 audit separates three kinds of labels.

### Pure support/coboundary labels
\[
z=\Delta\Tau,
\qquad
m=\Delta\omega.
\]

They are useful for fibres but their additive phases are gauges.

### Affine-centre multiplicative phase
\[
W_\square=6u\eta.
\]

It gives genuine rectangle holonomy, but cross-\(\eta\) colours can cancel the \(u\)-cross-ratio.

### Paired B09 normalized ratios
\[
(r_1,r_2;r_3,r_4).
\]

The new C01 theorem shows these have constant **joint physical fibre**.

Thus the paired B09 route has a qualitatively different advantage: its two coherent directions cannot overlap on a large physical set.

This does not automatically make the global paired operator small, but it removes the last obvious physical replication mechanism.

## 6. Exact exponent consequence

At the critical first-prime scale
\[
p=n^{2+o(1)},
\]
one phase alone has complete norm
\[
(p-1)\sqrt p
=
n^{3+o(1)}.
\]

The unwanted factor relative to the expected one-dimensional character scale is
\[
p-1
=
n^{2+o(1)}.
\]

Equation (1) says that this entire factor **cannot survive as a joint physical fibre multiplicity** once the second ratio code is retained.

So any TT*/Schur implementation that still loses \(p\) must be overcounting different joint ratio states rather than counting repeated physical states.

This is an exact diagnostic for the next operator proof.

## 7. Safe use of the theorem

The correct next operator decomposition is:

1. refine physical atoms by the first normalized ratio pair
   \[
   (r_1,r_2);
   \]
2. inside each such coherent block retain the switched pair
   \[
   (r_3,r_4);
   \]
3. use the constant joint physical fibre before any scalar coalescence;
4. only then apply TT*, Schur, Bessel, or character averaging.

One must not:

- sum the second ratio out before the first-phase rank-one direction is charged;
- replace the constant physical fibre by complete-field multiplicity;
- drop the original \(1/(N_gN_h)\).

## 8. Relation to the non-coboundary voltage branch

This checkpoint concerns the paired B09 phase branch.

C03 checkpoint 22 already separated the genuinely multi-level non-coboundary B04 voltage branch. The two mechanisms remain distinct.

The new paired-ratio theorem strengthens the B09 branch but does not turn the multi-level voltage into a coboundary or remove its aggregate problem.

So the current global architecture is:

\[
\boxed{
\begin{array}{ll}
\text{paired B09 branch:}
&
\text{constant joint coherent-ratio fibre};\\[1mm]
\text{multi-level B04 branch:}
&
\text{subpower closing fibre after retaining }m
\text{, but global voltage aggregation open.}
\end{array}
}
\tag{6}
\]

## 9. Successor

The highest-value C03 audit is now to inspect C01's forthcoming TT*/Schur implementation.

The key acceptance criterion is:

> after refining by both normalized-ratio pairs, every use of a complete-field \(p\)-sized coordinate must correspond to a genuinely distinct physical state; no factor \(p\) may be reintroduced merely by forgetting the constant-fibre code.

If the paired operator reaches the expected \(\sqrt p\) scale with the true row weights, the B09 branch is normalization-ready.

If not, C03 should identify the first coalescence map between distinct joint ratio cells.

No further one-phase fibre estimate is needed.

## 10. Verdict

**PROVED / integrated:** the two B09 coherent rank-one mechanisms have absolute joint physical fibre.

**EXPONENT COST:** zero.

**OBSTRUCTION REMAINING:** operator aggregation across many distinct joint ratio cells, not physical replication inside one cell.
