# C04 checkpoint 50 — CORRECTION: private same-carry fans do not yet inherit the CP48 matching-cover degree

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** CORRECTED / arithmetic specialization retracted. The abstract weighted matching-cover lemma remains valid. Scalar eighth remains OPEN.

> **Correction to the original checkpoint 50.**
>
> The first version incorrectly transferred C04 checkpoint 48's
> \(M^{o(1)}\) fixed-half-label degree from the **fixed-center two-port walk
> graph** to an arbitrary bipartite graph between the two new private
> same-carry record fans. That transfer is not justified.

Checkpoint 48 fixes a physical center record and one covariance edge incident
to that center. The half-label
\[
(H_{\rm gr},Q_{\rm phys})
\]
then prescribes the complete single-port graph-voltage/phase label of the
**other** covariance edge, where the all-boundary theorem gives only
\(M^{o(1)}\) possibilities.

The new mainline same-carry theorem instead supplies two independent record
families
\[
\mathcal F_L,\mathcal F_R
\]
in two distinct score planes. It does not identify them as two leaves of one
fixed physical center. Fixing one record in \(\mathcal F_L\) therefore does
not fix one covariance edge in checkpoint 48's typed sense.

Thus the assertion
\[
\boxed{
\text{fixed source record }q
+
(H_{\rm gr},Q_{\rm phys})
\Longrightarrow
M^{o(1)}
\text{ target records }r
}
\]
has **not** been proved for the independent-fan graph.

The nearby proved pair-state theorem, C04 checkpoint 38, is consistent with
this warning: after fixing both centers and one walk state, one free physical
companion root can remain, giving an \(nM^{o(1)}\) degree until an additional
genuine label/boundary condition is retained.

## 1. What remains correct

The abstract matching-cover lemma from the original checkpoint is valid.

Let
\[
E\subset L\times R
\]
be any bipartite graph whose edges carry labels \(\lambda\), and suppose every
label subgraph \(E_\lambda\) has bipartite maximum degree at most \(\Delta\).
Give vertices arbitrary nonnegative weights \(a_q,b_r\), and put
\[
\rho_\lambda=\sum_{(q,r)\in E_\lambda}a_qb_r,\qquad
P=\sum_\lambda\rho_\lambda,
\]
\[
A_2=\sum_q a_q^2,\qquad B_2=\sum_r b_r^2.
\]
König edge-colouring gives
\[
\boxed{\rho_\lambda\le\Delta\sqrt{A_2B_2}}
\tag{1}
\]
and therefore
\[
\boxed{
\sum_\lambda\rho_\lambda^2
\le
\Delta\sqrt{A_2B_2}\,P.
}
\tag{2}
\]

The regression
\[
\texttt{experiments/c04\_weighted\_half\_label\_matching\_energy.py}
\]
still tests this combinatorial inequality correctly.

What is retracted is only the arithmetic assertion
\[
\Delta=M^{o(1)}
\]
for the independent private-fan record graph merely by citing checkpoint 48.

## 2. Exact missing typed bridge

To apply (2) to the new same-carry private fans, one now needs one genuinely
new statement.

### A. Edge-rooted / common-center transfer

Show that a power fraction of the two private families can be represented as
the two leaf sets of the same genuine C02/C08 two-port center graph, with the
original scalar weights retained. Then checkpoint 48 applies literally.

### B. Independent record-pair fibre theorem

For a fixed source record in one true score plane, use the extra data actually
available from the second private fan — its fixed score plane, common exact
nonzero \(t\), and endpoint-disjoint provenance — to prove directly that
prescribing
\[
(H_{\rm gr},Q_{\rm phys})
\]
leaves only \(M^{o(1)}\) target records.

This would be a new theorem, not the current checkpoint-48 theorem.

Without A or B, the safe nearby bound is the older pair-state
\(nM^{o(1)}\) scale, not a subpower degree.

## 3. What the new mainline fan theorem really supplies

The support theorem
\[
\texttt{notes/support-native-two-private-same-carry-matching-fans.md}
\]
does prove:

- the same genuine nonzero integer \(t\) on both sides;
- two distinct true score planes;
- polynomially many actual records on each side;
- mutual root and signed-score separation;
- the original distinguished cross-plane pair inside the same construction.

It explicitly does **not** give a shared old row for the alternatives,
common-center two-port incidence, or inherited original row weights on all
newly selected alternatives.

The relevant missing object is therefore the **edge-rooted/common-center
provenance needed by CP48**, or an independent replacement theorem proving
the same fibre bound without that provenance.

## 4. Checkpoint 51 is unaffected

Checkpoint 51 works directly on the genuine fixed-row exact-\(t\) record
operator. Its equal-gap theorem
\[
j(c)=j(d)
\]
gives constant bipartite degree between fixed original rows and hence
\[
\|\mathcal A^{\rm pole}_{g,h,t}\|_{2\to2}
\le
M^{o(1)}
\frac{1}{n^2\sqrt{N_gN_h}}.
\]
So the graph-voltage pole lane remains paid/reduced to the harmonic-row load.
Only the attempted finite-voltage independent-fan CP48 transfer is withdrawn.

## 5. Successor

The next discriminating calculation is:

> Fix one source record \(q\) in one private score plane, fix the target
> private score plane, retain the common exact nonzero \(t\), and prescribe
> the native signed record-block label
> \[
> (H_{\rm gr},Q_{\rm phys}).
> \]
> Is the target-record fibre \(M^{o(1)}\), or does a genuine one-parameter
> family survive?

If the fixed target plane kills the CP38 free-root parameter, that proves the
needed independent-fan bridge. If not, the surviving parameter is a concrete
obstruction and C04 should return to the genuine common-center/two-port route.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
