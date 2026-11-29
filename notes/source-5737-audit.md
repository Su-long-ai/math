# The recovered #5737 and what its exponents actually provide

The reference is [Goldbach-proofs Discussion #5737](https://github.com/CGandGameEngineLearner/goldbach-proofs/discussions/5737), not pull request 5737. It identifies the exact open residual and records a proposed route; the discussion does not assert a completed Lean proof of that residual. The exact public main-file target for the parent unconditioned problem is in [upstream PR #5084](https://github.com/CGandGameEngineLearner/goldbach-proofs/pull/5084). The private working proof is not in this checkout. Keep the three claims below separate: independently checked finite-sum reduction, primary-source quantitative claim, and open implication.

## The bridge is real but targets a weaker exponent

Write $n=|A|$, $r(v)=\#\{(a,b)\in A^2:a^3-b^3=v,\ a\ne b\}$, $V=\operatorname{supp}r$, and $L=\max(1,\max r)\ll_\eta M^\eta$. Source notation $E_{4,X^3}$ is the eighth moment $T$ here. Its support rectangle count is
\[
 Q(V)=\#\{(z,h,k)\in V^3:z-h,z+k,z-h+k\in V\}.
\]
Equivalently, every edge difference of the four labelled vertices $0,h,z,z+k$ lies in the symmetric set $V$; no edge is zero.

The source states $T\ll L^2n^4Q(V)^{1/3}+Ln^{17/3}$. The matrix proof, improved purely combinatorially, is
\[
 T\ll L^2n^4Q(V)^{1/3}+Ln^{11/2}.
\]
See [the detailed audit](5737-matrix-transfer-audit.md). In particular, $Q(V)\ll M^\eta n^{6-\rho}$ gives $T\ll M^\eta n^{6-\min(\rho/3,1/2)}$ (with the arbitrarily small exponent reassigned). At $n\asymp\sqrt M$ any fixed positive saving improves the Hughes–Wooley input $M^{1+\eta}n^4$. It **does not** establish $M^\eta n^5$: even dropping the $11/2$ error, $Q(V)$ would have to be $O(M^\eta n^3)$ whereas $Q(V)\ge\binom n4/L$ for $n\ge4$. Indeed choose four increasing cube values, translate them so the first is zero, and use the fixed nonzero difference between the first and second to lift that pair in at most $L$ ways. The last two values are then determined. Thus a stronger transfer or an appropriately restricted count is needed; see [the endpoint-disjoint longer cycle version](quantitative-disjoint-cycle-transfer.md).

## Exactly which diagonals are being discussed

* The overlap of the **twelve witness roots of the six differences** contributes at most $60n^5$ support patterns: any pair of different edge forms is independent and extends to a three-form basis so any two overlapping witnesses cost at most three free roots, plus two for the last form. If there are at most five distinct roots, the bound improves to $O(n^4)$ by the equality-type argument in the matrix audit. These are statements about support patterns, not about unrestricted endpoint weights.
* The discussion reports that at the **critical** density $n\asymp\sqrt M$, for any fixed $0<\sigma<1$, its short-chord square-sieve bound gives $Q_{\mathrm{short},M^{1-\sigma}}\ll M^\eta n^{6-\sigma}$. The published sketch does not supply all of the square-sieve bookkeeping and this statement is not used here as a newly certified general-density estimate. An independent elementary proof with that exponent is available if $|A\cap I|\ll |I|^{1/2}$ on every integer interval: the number of possible values in a marked chord of length at most $H$ is $O(n\sqrt H)$; two more independent form values each have at most $n^2$ choices. At $H=M^{1-\sigma}$ this is the reported bound. No regularity of arbitrary $A$ is inferred. A [later independently verified bound](cubic-length-band-energy.md#consequences-for-the-original-tasks) gives $n^{6-\sigma/2}$ for one short chord on arbitrary inputs, and the full $n^{6-\sigma}$ saving if two chords are short or a triangle can be re-paired into three short chords.
* The $u=v$ obstruction named in the discussion is a diagonal in its modular square-sieve sum over $u\equiv v\pmod{hpq}$, not the equal-resultant diagonal of a fixed cubic defect. Straight comparison of the two diagonal estimates is invalid. The [equal-resultant proof](fixed-resultant-shapes.md) is unchanged.
* The full-length, twelve-distinct residual is genuinely nonempty for integer cubes by explicit verification in [the earlier chord note](long-chord-bridges.md). A single example, or the source's larger real-valued family, says nothing against the target bound for integers.

## Related checked formal input

The public [bounded signed-three theorem](https://github.com/CGandGameEngineLearner/goldbach-proofs/blob/5649826/lean/Conjectures/Cuts/Taskb05654e7434f6327f2f38bbd.lean) already permits a signed ordinary sum of one indexed triple to be *any specified function of the other five endpoints*. It achieves $M^\eta n^5$ for the corresponding eight-distinct collisions. The restriction is real: to use the theorem for a stratum one must produce that function (or at most subpower many such functions) without using any of the three unknown endpoints. Merely knowing all eight satisfy a cubic identity is not that input. The earlier [short-interval rigidity module](https://github.com/CGandGameEngineLearner/goldbach-proofs/blob/5649826/lean/Conjectures/Goldbach/CubicShortIntervalRigidity.lean) handles triples in a suitably short common positive window, not arbitrary separated-window or six-chord incidences.
