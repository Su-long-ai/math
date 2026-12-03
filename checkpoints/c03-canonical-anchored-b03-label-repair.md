# C03 checkpoint 04 — repair of the B03→C04 label interface by canonical anchored directions

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED independent interface audit + canonical direction refinement. An earlier C04 snapshot briefly used an over-strong unanchored fibre; the current C04 branch has already corrected itself to the safe fixed-anchor \(\Delta=4\) formulation. The canonical direction result below is additional.

## 1. Audit of the B03 fibre hypothesis and concurrent C04 correction

During this C03 pass an earlier C04 checkpoint-01 snapshot instantiated its abstract codegree lemma using an unanchored full label
\[
\sigma=(k,m,U,V)
\]
with claimed global degree \(M^{o(1)}\) across all anchors. That statement is stronger than current B03.

B03 checkpoint 02 proves
\[
\boxed{
\#\{(x,y,z,w):(w,k,m,U,V,t)\text{ fixed}\}\le4.
}
\tag{1}
\]
After the anchor is forgotten it records only
\[
\boxed{
\#\{(x,y,z,w):(k,m,U,V,t)\text{ fixed}\}\le4n.
}
\tag{2}
\]
B03 also gives a genuine cross-anchor repetition witness for the same unanchored label, so the anchor cannot be deleted for free.

While this audit was being written, C04 advanced to commit
\[
\texttt{4a9b19eb579dbd5f5ae01f3098a1a251cec81e7d}
\]
and its current checkpoint 01 now uses exactly the safe anchor-refined state
\[
\sigma=(w,k,m,U,V),\qquad \Delta=4,
\]
explicitly warning that an anchor-free global subpower fibre is unavailable.

Therefore there is **no current disagreement between C03 and C04** on the B03 fibre theorem. The abstract C04 weighted codegree/C4 lemma remains valid, and its current arithmetic instantiation is also valid.

The new contribution of this checkpoint is instead the deterministic canonical choice of the direction \((k,m)\) below, which removes the remaining noncanonical direction-menu duplication on the generic p-unit chart.

## 2. Canonical projective direction on the generic p-unit chart

For one physical four-root record write
\[
j=x-y,\qquad j'=z-w,
\]
\[
q=P[x,y],\qquad q'=P[z,w],
\]
so the exact carry is
\[
t=jq-j'q'.
\]

Work on the generic first-prime chart already used by the switching arguments:
\[
p\nmid jj'qq',
\qquad
p\mid t.
\tag{3}
\]

Then
\[
jq\equiv j'q'\pmod p.
\]
Since \(j,q'\) are units,
\[
\boxed{
\alpha
\equiv
j'j^{-1}
\equiv
q(q')^{-1}
\pmod p.
}
\tag{4}
\]

Thus there is exactly one projective residue direction in
\(\mathbf P^1(\mathbf F_p)\) compatible with both lift congruences.

Choose the deterministic integer representative
\[
\boxed{
(k,m)=(\alpha_0,1),
\qquad
1\le\alpha_0\le p-1,
\quad
\alpha_0\equiv\alpha\pmod p.
}
\tag{5}
\]
It is primitive and has \(km\ne0\).

Define the exact lifts
\[
\boxed{
U=\frac{\alpha_0 j-j'}p,
\qquad
V=\frac{\alpha_0 q'-q}p.
}
\tag{6}
\]
Equation (4) proves that both are integers.

Hence every generic physical record has one and only one **canonical full lift label**
\[
\lambda_{\rm can}=(\alpha_0,1,U,V).
\tag{7}
\]

No arbitrary menu of congruent integer directions is introduced.

## 3. Keep the physical anchor: degree at most four

Define the canonical **anchored** arithmetic state
\[
\boxed{
\widetilde\sigma
=
(w,\alpha_0,1,U,V).
}
\tag{8}
\]

At fixed \((p,t)\), B03 theorem (1) applies literally to (8), because it is valid for every primitive integer direction and has no height restriction. Therefore
\[
\boxed{
\deg(\widetilde\sigma)\le4.
}
\tag{9}
\]

This is stronger than the \(\Delta=M^{o(1)}\) hypothesis required by the abstract C04 checkpoint-01 codegree lemma.

Since every physical record is assigned exactly one state (8), there is also no multiplicity cost from the direction menu.

Thus C04's weighted two-path/C4 inequality can be instantiated with
\[
\boxed{\Delta=4}
\tag{10}
\]
provided the residual incidence is built from these canonical anchored states.

## 4. Compatibility with row normalization

C04 inserts a row-\(g\) incidence with amplitude
\[
a_{\widetilde\sigma,v}
=
\widetilde a_{\widetilde\sigma,v}/\sqrt{N_g}.
\]
Nothing in the canonicalization changes the physical record or its original row. Hence a codegree-square cross term from rows \(g,h\) still carries
\[
\frac1{\sqrt{N_gN_h}}\frac1{\sqrt{N_gN_h}}
=
\frac1{N_gN_h}.
\tag{11}
\]

The repair therefore preserves the exact normalization audited in C03 checkpoints 01 and 03.

## 5. Compatibility with C04 two-label rigidity

C04 checkpoint 02 proves that two distinct normalized full labels with nonparallel integer directions have at most four common physical records.

For canonical representatives (5), two different residue directions
\[
\alpha_0\ne\beta_0
\]
give integer directions
\[
(\alpha_0,1),\qquad(\beta_0,1)
\]
with determinant
\[
\alpha_0-\beta_0\ne0.
\]
So the two-label rigidity theorem applies directly.

If the canonical directions agree, then for a fixed physical record equations (6) determine \(U,V\) uniquely; two different labels with the same canonical direction have no common record.

Adding the anchor \(w\) to the state only thins common-neighbour fibres.

Therefore the canonical anchored graph retains all of C04 checkpoint 02's pairwise rigidity.

## 6. What is repaired and what remains open

### Repaired

1. There is no need for a noncanonical direction menu on the generic p-unit chart.
2. The current C04 fixed-anchor fibre bound \(4\) is independently confirmed; the earlier unanchored snapshot is recorded only as a superseded audit point.
3. The weighted C04 low-codegree / genuine-\(C_4\) dichotomy may be run with \(\Delta=4\).
4. Original \(1/(N_gN_h)\) row weights are unchanged.

### Still open

This repair does **not** bound the genuine rectangle mass \(Q\). A bipartite graph can have left degree at most four and still contain quadratically many \(C_4\)'s if many distinct left states repeatedly hit the same small right set.

C04 checkpoint 02 prevents one **fixed pair of full labels** from supporting many physical records, but a large \(Q\) can spread over many distinct canonical anchored label pairs.

Thus the live arithmetic successor is now cleaner:

> Bound the rectangle mass generated by **many distinct canonical anchored states**, or prove that a fixed-power rectangle excess forces B01 phase/lift spread before absolute values.

The previous “build a canonical direction assignment” subproblem is closed on the p-unit generic chart.

## 7. Interaction with the C03 cross-t factorization

Checkpoint 03 proved, for fixed alternate inner endpoint \(V=((y,x'),(v',u))\),
\[
D_{G,H}(V)
\ll
M^{o(1)}
\frac{r_G^-(y)r_H^+(u)}{GH}.
\]

The present checkpoint canonically labels every contributing fixed-\(t\) physical record, but B03 bound (9) is still a **fixed-\(t\)** theorem. It does not by itself control how many distinct canonical anchored states occur as \(t\) varies.

Therefore the two remaining losses are now separated cleanly:

- **within one exact \(t\):** C04 may use canonical anchored states with degree \(4\);
- **across exact \(t\):** C03 checkpoint 03's rooted row loads remain the correct aggregation problem.

No fixed-\(t\) theorem should be summed over all \(t\) without an additional square-function/row-load argument.

## 8. Audit verdict

**REFUTED AS A B03 CONSEQUENCE**
\[
\text{fixed unanchored }(k,m,U,V,t)
\Longrightarrow M^{o(1)}\text{ records across all anchors}.
\]
B03 gives only \(4n\) in this unanchored form and has an explicit cross-anchor repetition witness. The current C04 branch no longer assumes this statement.

**PROVED / CURRENTLY ALIGNED**
\[
\text{canonical anchored }(w,\alpha_0,1,U,V,t)
\Longrightarrow \le4\text{ records}.
\]

This repair is normalization-safe and removes direction-menu duplication on the generic p-unit sector.

**NEXT**
Push the canonical anchored state through the exact C04 projected-fibre construction and write the resulting \(Q\) directly in the alternate B09/A01 variables. The first target is to identify whether a rectangle fixes two rooted endpoints; if yes, A05 shared-root payment can be invoked legitimately. If not, isolate the remaining four-distinct-root rectangle and feed its two canonical labels into the A02 transition code.