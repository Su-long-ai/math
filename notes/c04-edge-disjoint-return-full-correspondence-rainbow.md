# C04 checkpoint 58 — edge-disjoint return packing is automatically full-correspondence rainbow

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED exact full-series color control on the new C02 edge-disjoint return-packing branch. Scalar eighth remains OPEN at selected-unit-branch visibility.

C02 checkpoint \`6e66e31f\` removes the high fixed-edge-book branch on the
weighted root-private hard theta.

After the weighted first-difference localization, either one is already in
the arm-\(\ell^2\)/full-jet concentration branch, or weighted greedy extracts
a polynomial family
\[
\mathscr R
\]
of pairwise physical-edge-disjoint return words.

Each return word is obtained from two root-private theta arms and has fixed
length
\[
2k,
\]
with the prescribed alternating exact levels \(\pm t_*\).

Checkpoint 57's tail-spectrum argument applies verbatim to these return
words, including inverse-oriented edges.

Therefore:

\[
\boxed{
\text{one prescribed full exact return correspondence}
\Longrightarrow
M^{o(1)}
\text{ return words in }\mathscr R.
}
\tag{1}
\]

Hence every polynomial edge-disjoint return packing is automatically
full-correspondence rainbow up to subpower multiplicity.

Moreover the **full** return correspondence of a nonempty live word can
never be the identity correspondence: the final edge has two projective
nonunit branches, neither with multiplier \(1\), and those multipliers remain
visible in the full return branch divisor.

Thus the only surviving identity phenomenon is exactly the known one:

\[
\boxed{
\text{the selected canonical all-unity branch may be identity even though
the full multivalued return correspondence is not.}
}
\tag{2}
\]

This isolates the scalar loss sharply.  It is no longer a physical
prefix/book multiplicity, a full-correspondence multiplicity, or an exact
identity of the complete B04 relation.

---

## 1. Return words remain on the live edge chart

Let
\[
\mathcal P_i,\mathcal P_j
\]
be two hard-theta arms of length \(k\).

The oriented return word is
\[
\mathcal W_{ij}
=
\mathcal P_i^{-1}\mathcal P_j.
\]

Every constituent physical edge is one of the same retained hard-level B04
edges. Reversal changes orientation and exact level sign but does not leave
the live unit chart:
\[
B=\alpha-1\ne0,\qquad \alpha\ne0.
\]

The canonical unit branch of an inverse-oriented edge is the inverse formal
germ of the forward unit branch, so it is still a local isomorphism at
infinity with multiplier \(1\).

Thus the prefix-unit argument from checkpoint 57 applies to the signed
\(2k\)-edge word without modification.

---

## 2. Last-edge spectrum survives the whole signed prefix

Write
\[
\mathcal W=e_1e_2\cdots e_{2k}.
\]

Let
\[
F_{<2k,0}
\]
be the composition of the canonical unit branches of the first \(2k-1\)
oriented edges.

Then
\[
F_{<2k,0}(W)=W+O(W^{-2})
\]
and has multiplier one.

For every projective branch \(G\) of the final edge,
\[
G\circ F_{<2k,0}
\]
is a branch of the full exact return correspondence and has the same leading
multiplier.

Hence the final edge's projective nonunit spectrum
\[
S(e_{2k})
\]
is contained, with multiplicity, in the branch divisor of the full return
correspondence:
\[
\boxed{
S(e_{2k})
\subset
\operatorname{Spec}_\infty\mathscr C(\mathcal W).
}
\tag{3}
\]

---

## 3. Fixed full return color has subpower physical-word fibre in an edge-disjoint packing

For fixed \(k\), the \(2k\)-edge composite has only \(O_k(1)\) branches at
infinity.

Exactly as in checkpoint 57:

1. one prescribed full return correspondence gives only \(O_k(1)\)
   candidate size-two final-edge spectra;
2. C01's projective-spectrum recovery gives \(O_k(1)\) candidate final-edge
   shapes;
3. the fixed-shape/fixed-nonzero-level physical edge theorem gives
   \(M^{o(1)}\) candidate final physical edges.

Now use C02's extracted packing:
distinct words in
\[
\mathscr R
\]
are physical-edge-disjoint.

Therefore no two distinct words in the packing use the same final physical
edge.

Consequently
\[
\boxed{
\#\{
\mathcal W\in\mathscr R:
\mathscr C(\mathcal W)=C
\}
\le M^{o(1)}.
}
\tag{4}
\]

This proves (1).

For arbitrary nonnegative word weights \(u_{\mathcal W}\),
\[
\nu(C)
=
\sum_{\mathscr C(\mathcal W)=C}u_{\mathcal W}
\]
therefore satisfies
\[
\boxed{
\sum_C\nu(C)^2
\le
M^{o(1)}
\sum_{\mathcal W\in\mathscr R}u_{\mathcal W}^2.
}
\tag{5}
\]

---

## 4. Full exact identity correspondence is impossible

For one live edge, the branch multiplier polynomial is
\[
(\mu-1)Q(\mu)=0
\]
with
\[
Q(1)=3B\ne0.
\]

Thus the two projective nonunit branches are genuinely distinct from the
canonical unit branch in the sense that
\[
\boxed{
1\notin S(e).
}
\tag{6}
\]

They may collide with each other or contain \(0\) or \(\infty\), but neither
is the unit multiplier.

By (3), every nonempty return word has in its full branch divisor the two
nonunit projective multipliers of its final edge.

The literal identity correspondence
\[
W_{\rm out}=W_{\rm in}
\]
has only the unit branch at infinity with multiplier \(1\).

Hence
\[
\boxed{
\mathscr C(\mathcal W)
\ne
\operatorname{Id}
}
\tag{7}
\]
for every nonempty live return word.

This is an exact full-series statement, not a finite-jet test.

---

## 5. Why this does not yet close the scalar branch

The scalar/all-unity return follows only the canonical unit branch.

It is possible for
\[
F^{\rm unit}_{\mathcal W}=\operatorname{Id}
\]
while
\[
\mathscr C(\mathcal W)\ne\operatorname{Id},
\]
because the nonunit branches of the multivalued correspondence may remain
nontrivial.

Thus (7) is not a substitute for an operator-visible higher-return
frequency.

What checkpoint 58 removes is every remaining **full-relation** explanation
for a large edge-disjoint return packing.

If the scalar branch remains large, it must be because the positive/spectral
projection has discarded the nonunit branch data and retained only the
canonical all-unity germ.

---

## 6. Interface with the current m=5 decomposition

The latest weighted m=5 routing is now:

1. weighted prefix extraction — paid by C04 checkpoint 56;
2. prefix-to-\(V_2\) deterministic copy — constant cost by C02
   \`22db20ae\`;
3. high fixed-edge book — excluded by C02 \`6e66e31f\`;
4. remaining generic branch — polynomial edge-disjoint return packing;
5. full exact return-correspondence collisions on that packing — paid by
   (4)--(5).

Therefore the unresolved m=5 issue is **not** another book/codegree theorem.

It is exactly the projection
\[
\boxed{
\mathscr C(\mathcal W)
\longmapsto
F^{\rm unit}_{\mathcal W}
}
\tag{8}
\]
inside the scalar proof order.

No local path fibre, prefix load, fixed-edge load, or full-correspondence
multiplicity remains on this branch.

---

## 7. Successor

The next useful theorem must involve the selected unit branch itself.

Two precise possibilities remain:

1. prove a weighted bound for the number/energy of edge-disjoint return
   words with one prescribed canonical unit return germ;
2. identify an already-physical scalar/B09 coordinate whose equality is
   forced whenever two full correspondences share the same selected unit
   germ, so the existing projector pays the merge.

Absent one of these, further refinement of full correspondence colors cannot
affect the scalar branch.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
