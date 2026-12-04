# B09/A02 weighted principal graph — corrected prime-scale row-preserving KST

**Branch:** \`research/b09-a02-root-injective-weighted-gate-20261204\`  
**Status:** PROVED abstract weighted codegree theorem and its corrected modular B09 application. The useful \(n\)-scale deficit is conditional on the **same A2 ladder carrier** having bounded residue multiplicity at the chosen B09 prime.

The corrected main frontier gives, for one good prime \(p\), a modular principal graph on distinct physical fixed-\(D\) transitions. Outside a dimension-two modular common component, its two-reference physical codegree is
\[
\boxed{
L_p\ll_P |A_p|\rho_p^4,
}
\tag{1}
\]
where
\[
A_p=\{a\bmod p:a\in A\},
\qquad
\rho_p=\max_{\bar x\in\mathbf F_p}
\#\{a\in A:a\equiv\bar x\pmod p\}.
\tag{2}
\]

The earlier unconditional substitution \(L_p\ll n\) on a generic root-scale prime is invalid and is **not** used here.

This note supplies the exact weighted graph theorem needed once the prime-scale gate is paid.

---

## 1. Weighted codegree lemma

Let \(G=(V,E)\) be a finite simple undirected graph with
\[
|N(u)\cap N(v)|\le L
\qquad(u\ne v).
\tag{3}
\]

Give its vertices arbitrary nonnegative weights \(w_v\). Put
\[
W=\sum_vw_v,
\qquad
\beta=\max_v w_v,
\tag{4}
\]
and
\[
\mathcal P
=
\sum_{\{u,v\}\in E}w_uw_v.
\tag{5}
\]

Then
\[
\boxed{
\frac{2\mathcal P}{W^2}
\le
\frac{\beta}{W}
+
\sqrt{\frac{L\beta}{W}}
}
\tag{6}
\]
for \(W>0\).

Equivalently,
\[
\boxed{
\mathcal P
\le
\frac12\beta W
+
\frac12\sqrt L\,\beta^{1/2}W^{3/2}.
}
\tag{7}
\]

No dyadic replacement and no uniform-weight assumption is used.

### Proof

Normalize
\[
p_v=w_v/W,
\qquad
\rho=\max_vp_v=\beta/W,
\]
and let
\[
q_v=\sum_{u\in N(v)}p_u.
\]
The ordered weighted edge probability is
\[
S=\sum_vp_vq_v=\frac{2\mathcal P}{W^2}.
\]

Cauchy gives
\[
S^2\le\sum_vp_vq_v^2.
\]
Expanding by common neighbours,
\[
\sum_vp_vq_v^2
=
\sum_{u,z}p_up_z
\sum_{v\in N(u)\cap N(z)}p_v.
\]

For \(u=z\), the contribution is
\[
\sum_up_u^2q_u
\le
\rho S.
\]
For \(u\ne z\), the common-neighbour set has at most \(L\) vertices, each of mass at most \(\rho\), so the contribution is at most
\[
L\rho\sum_{u\ne z}p_up_z
\le L\rho.
\]
Hence
\[
S^2\le\rho S+L\rho.
\]
Solving,
\[
S\le
\frac{\rho+\sqrt{\rho^2+4L\rho}}2
\le
\rho+\sqrt{L\rho},
\]
which is (6).

---

## 2. Effective-support form

Define
\[
\boxed{
R_\infty=\frac W\beta.
}
\tag{8}
\]
Then
\[
\boxed{
\frac{2\mathcal P}{W^2}
\le
R_\infty^{-1}
+
\sqrt{\frac L{R_\infty}}.
}
\tag{9}
\]

For equal weights \(R_\infty=|V|\), so this recovers the Kővári--Sós--Turán exponent.

The point for the scalar source is that \(R_\infty\) is computed from the **actual physical weights**, not from the number of transitions.

---

## 3. Correct modular B09 application

Fix one B09 prime \(p\), one exact nonzero transition increment \(D\), and one retained A2 ladder cell after the already-paid subpower thinning to distinct physical local transitions.

Attach to each transition \(e\) its original nonnegative scalar majorant \(w_e\). It may retain exactly:

- reciprocal row factors \(1/N_g\) or their physical products;
- exact-level normalization;
- exact lifts and provenance;
- A02/B03 selectors;
- Hilbert coefficient norms.

No crossed-row population is introduced.

On the generic modular branch, the corrected main codegree theorem gives (1). Therefore
\[
\boxed{
\frac{2\mathcal P_{p,\rm prin}}{W^2}
\ll_P
R_\infty^{-1}
+
\sqrt{
\frac{|A_p|\rho_p^4}{R_\infty}
}.
}
\tag{10}
\]

This is the correct row-preserving principal-population theorem at one B09 prime.

---

## 4. Root-injective specialization

If the **same physical ladder carrier** is globally root-injective at \(p\), then
\[
\rho_p=1,\qquad |A_p|=n.
\]
Equation (10) becomes
\[
\boxed{
\frac{2\mathcal P_{p,\rm prin}}{W^2}
\ll_P
R_\infty^{-1}
+
\sqrt{\frac n{R_\infty}}.
}
\tag{11}
\]

Thus if
\[
R_\infty\ge n^{1+\eta},
\tag{12}
\]
then
\[
\boxed{
\frac{2\mathcal P_{p,\rm prin}}{W^2}
\ll
n^{-\eta/2+o(1)}.
}
\tag{13}
\]

This is exactly the fixed-power weighted deficit wanted for the centered character ledger.

But (13) is **conditional on the same-carrier root-injective placement**. The separate global root-injective positive supply cannot simply be substituted after the A2 long-necklace carrier has already been extracted.

---

## 5. General bounded-lift gate

More generally, write
\[
L_p^\ast=|A_p|\rho_p^4.
\]
If
\[
\boxed{
R_\infty\ge L_p^\ast n^\eta,
}
\tag{14}
\]
then
\[
\boxed{
\frac{2\mathcal P_{p,\rm prin}}{W^2}
\ll
n^{-\eta/2+o(1)}
+
R_\infty^{-1}.
}
\tag{15}
\]

So the exact quantity that must be compared with the original weighted support is not \(n\) by fiat but the physical modular codegree scale
\[
|A_p|\rho_p^4.
\]

This makes the prime-scale gate explicit.

---

## 6. Concentration alternative

If \(R_\infty\) is small, then by definition one physical transition carries a large fraction of the original mass:
\[
\beta=W/R_\infty.
\tag{16}
\]

Thus a failure of weighted effective support is itself a physical concentration inverse, not a graph-normalization artefact.

The lawful weighted dichotomy at one good prime is therefore:
\[
\boxed{
\begin{array}{l}
\text{either }R_\infty\gg |A_p|\rho_p^4
\text{ and modular principal mass is sparse},\\
\text{or the original reciprocal-row mass is concentrated on a short transition set},\\
\text{or the two-reference system enters a dimension-two modular B09 component.}
\end{array}
}
\tag{17}
\]

No characteristic-zero correspondence is inferred from the last alternative at one prime.

---

## 7. Relation to the current main gate

The repository already has a separate globally root-injective two-prime positive supply. The unresolved question is compatibility/proof order:

> can the A2 full-label / long-necklace / parallel-ladder extraction be rerun **inside** a marked root-injective positive corpus while retaining the first-prime mark and original reciprocal-row weights?

Once that bridge is proved, (11)--(13) immediately upgrade the corrected unweighted KST theorem to the actual scalar measure.

Alternatively, a direct proof that the ladder's B09 prime satisfies
\[
\rho_p=M^{o(1)}
\]
would allow (10) to be used without rerunning the extraction.

The abstract weighted theorem itself is unconditional; only the substitution \(L_p\ll n\) is gated.

**Main scalar theorem remains OPEN.**
