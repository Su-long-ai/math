# C03 checkpoint 63 — type correction: checkpoint 62 is conditional, not an integrated small-row spectral bound

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED typing correction. Scalar eighth remains OPEN.

Checkpoint 62 proves a valid abstract inequality for a family of physical atoms that simultaneously carries:

1. the generic small-row exact code
   \[
   c=(L,L',J),
   \]
2. a common finite-group spectral label
   \[
   \ell\in\mathbf F_p^+\times\mathbf F_p^\times,
   \]
3. the same coefficient measure in both decompositions.

The inequality
\[
\mathcal P_{\rm code,diag}
\le
\left(\sum_cD_c^2\right)^2
\tag{1}
\]
is correct under that common-carrier hypothesis.

However the current repository has **not** proved that the C01 edge-uniform second-frequency group-parallelogram carrier is the same Hilbert/operator object as the C02/C03 edge-concentrated small-row covariance block on which
\[
(L,L',J)
\]
is defined.

The global proof has already split into two different branches:

- **near-uniform / edge-uniform:** controlled through two-port walk measures, relative labels, second frequency moments, and dense-cycle/monodromy placement;
- **edge-concentrated / small-row:** controlled through dyadic original rows, exact B01 lines, first lifts/cofactor phases, and the generic \((L,L',J)\) near-atomic code.

Therefore checkpoint 62 must be read only as a reusable conditional lemma. It is **not** presently an integrated reduction of the small-row scalar branch to C01's group-parallelogram energy.

No result from checkpoint 61 or checkpoint 59 is affected.

## 1. Why the two carriers are not automatically identical

The small-row block begins with actual endpoint-disjoint covariance edges
\[
(q,q')
\]
weighted by
\[
\frac1{N_{g(q)}N_{g(q')}}.
\]

Its exact code
\[
(L(q),L(q'),J(q,q'))
\]
is attached directly to that covariance edge.

By contrast, C01's group-parallelogram fourth moment is formed after the two-port walk construction. Its atoms are center-synthesized walk states with labels
\[
(Z,Q)
\in
\mathbf F_p^+\times\mathbf F_p^\times.
\]

A walk atom contains additional center/boundary choices and is not literally one covariance edge.

No current theorem gives a coefficient-preserving bijection
\[
\boxed{
\text{small-row covariance edge}
\longleftrightarrow
\text{one C01 spectral walk atom}
}
\tag{2}
\]
under which both the \((L,L',J)\) code and the group label are simultaneously retained.

Without (2), inserting checkpoint 59's collision norm into the C01 fourth moment would be a type error.

## 2. What remains valid from checkpoint 62

The following purely measure-theoretic statement remains valid and reusable:

> Whenever a later operator placement theorem produces a common physical atom measure carrying both code \(c\) and spectral label \(\ell\), the code-diagonal parallelogram contribution is bounded by
> \[
> \left(\sum_cD_c^2\right)^2.
> \]

Thus checkpoint 62 may be invoked **after** a common-carrier intertwining is proved.

It may not be used to assert that such an intertwining already exists.

## 3. Correct current small-row frontier

Checkpoint 61 closes the homogeneous resonance globally.

Hence the only live small-row branch is the generic exact code with
\[
\boxed{
\sum_{L,L',J}
D_{L,L',J}^2
\ll
M^{o(1)}
\frac{D}{GH}.
}
\tag{3}
\]

Checkpoint 59 further proves that one code recovers the true physical gap pair on both endpoints up to \(M^{o(1)}\) ambiguity.

C02's small-row inverse separately proves that on at least one endpoint side there is polynomial breadth in one of:

- genuine B01 cofactor phase;
- exact first lift \(U\).

Those statements live on the **same bad covariance edges**, so they may be combined without any carrier mismatch.

Therefore the correct next theorem is not a group-parallelogram bound. It is a signed, row-weighted transform on the bad-edge bipartite graph itself.

## 4. Correct phase-rich target

Suppose the \(G\)-side is phase-rich.

For every bad covariance edge \(e=(q,q')\), keep:

- the actual \(G\)-side endpoint record \(q\);
- its B01 cofactor phase \(\lambda(q)\);
- the exact generic code \((L(q),L(q'),J(e))\);
- the opposite endpoint \(q'\) as a Hilbert coordinate;
- the original coefficient \(1/(N_gN_h)\).

The desired theorem is a vector-valued phase transform **before** summing \(q'\):
\[
\boxed{
\mathbb E_\chi
\left\|
\sum_{e}
a_e\chi(\lambda(q))
\,\mathbf e_{q',\,L,L',J}
\right\|_{\mathcal H}^2
\ll
M^{o(1)}
\sum_e|a_e|^2.
}
\tag{4}
\]

A scalar cofactor transform after \(q'\) has been summed is not enough because the endpoint coefficient can absorb the chirp.

## 5. Correct lift-rich target

If instead the broad side is first-lift rich, keep the exact integer lift
\[
U(q)
\]
before the bad-edge sum is collapsed.

The analogous target is an additive square function
\[
\boxed{
\int_0^1
\left\|
\sum_e
a_e e(\alpha U(q))
\,\mathbf e_{q',\,L,L',J}
\right\|_{\mathcal H}^2
\,d\alpha
\ll
M^{o(1)}
\sum_e|a_e|^2.
}
\tag{5}
\]

For literal distinct integer \(U\)'s, Parseval is exact. The live issue is the physical multiplicity after all records sharing \(U\) and the opposite endpoint state are retained.

Checkpoint 59's exact-code fibre is the natural tool for charging that multiplicity.

## 6. Relation to the near-uniform branch

C01's latest autocorrelation Plancherel theorem correctly removes the apparent boundary-copy loss on the near-uniform branch.

Its successor also proves that the trivial relative-label character is an exact positive spectral floor, so that branch cannot be closed by improving the same positive autocorrelation energy alone.

This does not change the small-row branch.

The current global strategy is genuinely bifurcated:

\[
\boxed{
\begin{array}{ll}
\text{near-uniform} &\to \text{dense cycle / non-coboundary return placement},\\
\text{small-row concentrated} &\to \text{B01 phase/lift signed transform}.
\end{array}
}
\tag{6}
\]

The two routes may later meet, but they must not be identified prematurely.

## 7. Verdict

**CORRECTION:** checkpoint 62 is a conditional common-carrier lemma only.

**UNCHANGED:** homogeneous resonance is closed; generic \((L,L',J)\) is the only small-row branch.

**NEXT:** prove the phase-rich or lift-rich Hilbert transform directly on the bad covariance edge measure with the opposite endpoint retained.
