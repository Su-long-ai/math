# C01 checkpoint — three-block Loomis–Whitney closes generic fixed-state m=5 books at square-function scale

**Status: PROVED weighted fixed-state aggregation theorem on the generic two-edge-block locus. Scalar eighth remains OPEN only at aggregation/placement of the exact total state and the fixed rank-drop branch.**

C02 has already proved two complementary facts on the \(m=5\) branch.

1. A clean two-edge block with fixed graph boundary and signed exact levels is generically finite under the genuine physical state
   \[
   \Phi(B)=\bigl(V_1(B),\Theta_{\rm B09}(B),V_2(B)\bigr).
   \]
2. A clean six-edge return word
   \[
   \mathcal W=B_0B_1B_2
   \]
   split into three consecutive two-edge blocks has subpower pair-state degree after one block and the total state are fixed.

The same closing theorem is actually cyclic in all three block positions.  Hence, for one prescribed total state
\[
T_*=(V_1,\Theta_{\rm B09},V_2),
\]
**any two physical blocks determine the third up to \(M^{o(1)}\) possibilities**.

This yields a stronger weighted theorem than the fixed-\(B_0\) Schur bound:

> for arbitrary nonnegative physical block weights \(w_i\),
> \[
> \boxed{
> M(T_*)
> :=
> \sum_{\substack{B_0,B_1,B_2\\
> \Phi(B_0)\Phi(B_1)\Phi(B_2)=T_*}}
> w_0(B_0)w_1(B_1)w_2(B_2)
> \le
> M^{o(1)}
> \prod_{i=0}^2
> \left(
> \sum_{B_i} w_i(B_i)^{3/2}
> \right)^{2/3}.
> }
> \]
>
> Consequently,
> \[
> \boxed{
> M(T_*)
> \le
> M^{o(1)}
> \left(
> A_0A_1A_2J_0J_1J_2
> \right)^{1/3},
> }
> \]
> where
> \[
> A_i=\sum_{B_i}w_i(B_i),
> \qquad
> J_i=\sum_{B_i}w_i(B_i)^2.
> \]
>
> In the symmetric case,
> \[
> \boxed{
> M(T_*)\le M^{o(1)} A J.
> }
> \]

No \(V_2\)-Fourier transform is used.  The theorem is a purely positive, exact-state, reciprocal-weight-compatible bound.

Moreover, because every physical triple of blocks has one deterministic total state,
\[
\sum_T M(T)\le A_0A_1A_2.
\]
Therefore the exact total-state collision energy satisfies
\[
\boxed{
\sum_T M(T)^2
\le
M^{o(1)}
\left(
A_0A_1A_2J_0J_1J_2
\right)^{1/3}
A_0A_1A_2.
}
\]
In the symmetric case,
\[
\boxed{
\sum_T M(T)^2
\le
M^{o(1)}A^4J.
}
\]

Thus the generic \(m=5\) state book is now a genuine square-function object globally in all three blocks.  The remaining issue is not local block replication.

---

## 1. Three-block relation at fixed total state

Let
\[
\mathcal X_i
\]
be the retained physical two-edge block families in the three cyclic positions.

All blocks are assumed to lie on the generic shortest-path locus
\[
\Delta_{\rm joint}\ne0.
\]

For one total state \(T_*\), define
\[
\mathcal R_{T_*}
=
\left\{
(B_0,B_1,B_2)\in
\mathcal X_0\times\mathcal X_1\times\mathcal X_2:
\Phi(B_0)\Phi(B_1)\Phi(B_2)=T_*
\right\},
\tag{1}
\]
including all fixed graph-boundary, signed-level, role, provenance and cleanliness constraints.

The group law here is only notation for the exact composition laws
\[
V_1(BB')=V_1(B)+V_1(B'),
\]
\[
V_2(BB')=V_2(B)+V_2(B'),
\]
\[
\Theta(BB')=\Theta(B)\Theta(B').
\]

No Fourier structure in \(V_2\) is asserted.

---

## 2. Every two coordinates have subpower completion fibre

Fix \(B_0,B_1\).

Then the four-edge prefix
\[
B_0B_1
\]
is completely physical and fixed.  The total state \(T_*\) forces the state of \(B_2\), and the cyclic graph boundary fixes both endpoints of \(B_2\).

C02's generic two-edge closing theorem therefore gives
\[
\boxed{
\sup_{B_0,B_1}
\#\{B_2:(B_0,B_1,B_2)\in\mathcal R_{T_*}\}
\le K,
}
\tag{2}
\]
where
\[
K=M^{o(1)}.
\]

Cyclically rotate the same closed word.  The identical argument gives
\[
\boxed{
\sup_{B_1,B_2}
\#\{B_0:(B_0,B_1,B_2)\in\mathcal R_{T_*}\}
\le K,
}
\tag{3}
\]
and
\[
\boxed{
\sup_{B_2,B_0}
\#\{B_1:(B_0,B_1,B_2)\in\mathcal R_{T_*}\}
\le K.
}
\tag{4}
\]

Thus all three two-coordinate projections of \(\mathcal R_{T_*}\) have subpower fibres.

This is strictly stronger than fixing one block and applying a bipartite Schur bound.

---

## 3. Weighted three-variable Loomis–Whitney lemma

We use the following elementary entropy inequality.

> **Lemma.**  
> Let
> \[
> \mathcal R\subset X_0\times X_1\times X_2
> \]
> satisfy
> \[
> \sup_{x_{\hat i}}
> \#\{x_i:(x_0,x_1,x_2)\in\mathcal R\}
> \le K
> \]
> for all \(i=0,1,2\).  Then for arbitrary nonnegative \(f_i\),
> \[
> \boxed{
> \sum_{x\in\mathcal R}
> f_0(x_0)f_1(x_1)f_2(x_2)
> \le
> K
> \prod_{i=0}^2
> \left(
> \sum_{x_i}f_i(x_i)^{3/2}
> \right)^{2/3}.
> }
> \tag{5}
> \]

### Proof

If the left side is zero there is nothing to prove.  Otherwise put the Gibbs probability measure
\[
\mathbb P(x)
=
Z^{-1}
1_{\mathcal R}(x)
\prod_i f_i(x_i),
\]
where \(Z\) is the left side of (5).

Let \(H\) be the entropy of the full triple and \(H_i\) the entropy of its \(i\)-th marginal.

Since the missing coordinate has at most \(K\) choices after the other two are fixed,
\[
H
\le
H(X_j,X_k)+\log K
\le
H_j+H_k+\log K.
\]

Sum the three inequalities:
\[
3H
\le
2(H_0+H_1+H_2)+3\log K.
\tag{6}
\]

The Gibbs identity gives
\[
\log Z
=
H+\sum_i\mathbb E\log f_i(X_i).
\]

Insert (6):
\[
\log Z
\le
\log K
+
\sum_i
\left[
\frac23 H_i
+
\mathbb E\log f_i(X_i)
\right].
\]

The entropy variational formula yields
\[
\frac23 H_i+\mathbb E\log f_i(X_i)
\le
\frac23
\log
\sum_{x_i}f_i(x_i)^{3/2}.
\]

Exponentiating proves (5).

---

## 4. Apply to physical block weights

Take
\[
f_i(B_i)=w_i(B_i).
\]

Using (2)--(4) and the lemma,
\[
\boxed{
M(T_*)
\le
M^{o(1)}
\prod_{i=0}^2
\left(
\sum_{B_i}w_i(B_i)^{3/2}
\right)^{2/3}.
}
\tag{7}
\]

The weights may be the exact products of reciprocal-row factors carried by each two-edge block.  All finite role multiplicities and fixed provenance fibres are absorbed into \(M^{o(1)}\).

No equal-weight reduction is needed.

---

## 5. Interpolate between l1 and l2 block masses

For one block family,
\[
\sum_B w(B)^{3/2}
=
\sum_B w(B)^{1/2}w(B)
\le
\left(\sum_Bw(B)\right)^{1/2}
\left(\sum_Bw(B)^2\right)^{1/2}.
\tag{8}
\]

Define
\[
A_i=\sum_{B_i}w_i(B_i),
\qquad
J_i=\sum_{B_i}w_i(B_i)^2.
\tag{9}
\]

Then
\[
\left(
\sum w_i^{3/2}
\right)^{2/3}
\le
A_i^{1/3}J_i^{1/3}.
\]

Substituting in (7),
\[
\boxed{
M(T_*)
\le
M^{o(1)}
\left(
A_0A_1A_2J_0J_1J_2
\right)^{1/3}.
}
\tag{10}
\]

If the three cyclic block families are bounded by one common pair
\[
A_i\le A,\qquad J_i\le J,
\]
then
\[
\boxed{
M(T_*)\le M^{o(1)}AJ.
}
\tag{11}
\]

This is the natural three-block square-function scale.

---

## 6. Exact total-state collision energy

Every retained physical block triple determines exactly one value
\[
T=\Phi(B_0)\Phi(B_1)\Phi(B_2).
\]

Therefore, without any orthogonality assumption,
\[
\boxed{
\sum_T M(T)
\le
A_0A_1A_2.
}
\tag{12}
\]

Now
\[
\sum_T M(T)^2
\le
\left(\max_T M(T)\right)
\sum_T M(T).
\]

Using (10) and (12),
\[
\boxed{
\sum_T M(T)^2
\le
M^{o(1)}
\left(
A_0A_1A_2J_0J_1J_2
\right)^{1/3}
A_0A_1A_2.
}
\tag{13}
\]

In the symmetric case,
\[
\boxed{
\sum_T M(T)^2
\le
M^{o(1)}A^4J.
}
\tag{14}
\]

This is a positive exact-state collision theorem.  It does not declare the \(T\)-cells to be Hilbert-orthogonal in the scalar operator.

Whenever the surrounding scalar reduction genuinely asks for equality of the total physical state, (13)--(14) are directly available.

---

## 7. Relation to the weighted first-difference decomposition

C01's weighted first-difference theorem proves that a polynomial coherent common-boundary theta has a fixed first-return order \(m\) carrying a constant fraction of its genuine weighted pair mass.

On the \(m=5\) branch:
- the total first voltage is fixed across the retained arms;
- the return colour is the second voltage difference;
- the actual B09 quotient state remains physically retained.

Hence an exact equality collision of two \(m=5\) returns is naturally a fixed-\(T\) six-edge word of the form treated above.

The present theorem therefore supplies the correct square-function estimate **inside every generic exact return-state cell**, with no new \(V_2\) projector.

What remains is to verify the precise scalar lower/trace object in which these exact-state collisions occur before any state coordinate is forgotten.

---

## 8. Rank-drop branch

All arguments above assume every two-edge block used for closing lies on
\[
\Delta_{\rm joint}\ne0.
\]

The complementary branch is concentration on the fixed bounded-degree hypersurface
\[
\Delta_{\rm joint}=0
\]
in the existing shortest-path B03 code.

This is not an adaptive return-colour condition.

Therefore it is eligible for the existing B03/C06 hypersurface-avoidance machinery, provided the polynomial is nonzero on the retained code component; otherwise its identity components must be classified.

Thus the \(m=5\) frontier splits cleanly:

1. **generic blocks:** fixed-state mass is bounded by (10), collision energy by (13);
2. **rank-drop blocks:** one fixed pre-supplied algebraic exceptional locus.

---

## 9. Successor

The next calculation should be an exact normalization insertion, not another local fibre theorem.

Starting from the weighted first-order-\(m=5\) pair mass, identify the corresponding six-edge equality-collision quantity and substitute (13).

If the resulting exponent reaches the hard-level target, the generic m=5 branch closes.

If it misses, record the exact remaining factor in terms of the block l1/l2 masses \(A_i,J_i\); that factor is the only legitimate global m=5 load left.

In parallel, charge or classify \(\Delta_{\rm joint}=0\) using B03/C06.

No global STATUS.md or HANDOFF.md edit is made.
