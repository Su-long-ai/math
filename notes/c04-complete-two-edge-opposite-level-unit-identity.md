# C04 checkpoint 62 — complete classification of opposite-level two-edge selected-unit identity

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED exact iff classification for two consecutive opposite-level unit germs. Combined with checkpoint 61, every generic-cubic physical two-edge identity is bounded-conflict on the hard theta. Scalar eighth remains OPEN only for genuinely longer irreducible unit relations.

Checkpoint 60 found a large opposite-sign shape-inverse identity family under a
redundant-equation ansatz:
\[
(B,L,K),
\qquad
(B,-B-L,-K).
\]

Checkpoint 61 pulled that family back to physical edges and proved constant
root-private conflict degree on the generic-cubic hard theta.

The redundancy ansatz is in fact unnecessary.

For **any** two live canonical B04 unit germs at opposite exact levels
\[
K,\ -K,
\qquad K\ne0,
\]
the exact two-edge selected unit composite is the identity iff
\[
\boxed{
B_2=B_1,
\qquad
L_2=-B_1-L_1.
}
\tag{1}
\]

Thus the CP60 shape-inverse family is the **complete** two-edge
opposite-level identity locus.

No other two-edge selected-unit identity mechanism exists.

---

## 1. One-edge low unit coefficients

For one live edge with shape
\[
(B,L)
\]
and exact parameter \(K\), write its canonical unit germ
\[
F(W)
=
W+cW^{-2}+eW^{-4}+fW^{-5}+O(W^{-6}).
\]

C03/C01 give
\[
\boxed{
c=\frac KB,
}
\tag{2}
\]
\[
e=-D_c\,c,
\]
and
\[
\boxed{
f=-A_1(B,L)\frac{K^2}{B^3},
}
\tag{3}
\]
where
\[
\boxed{
A_1(B,L)
=
2(B+1)L+(B+1)^2-1
=
B(B+2)+2(B+1)L.
}
\tag{4}
\]

The live chart has
\[
K B(B+1)\ne0.
\]

For the second edge at exact level \(-K\), use shape
\[
(C,M).
\]

Then
\[
c_2=-\frac KC,
\]
while
\[
f_2
=
-A_1(C,M)\frac{K^2}{C^3},
\]
since the \(W^{-5}\) coefficient is quadratic in \(K\).

---

## 2. Identity at order \(W^{-2}\) forces equal \(B\)

For two tangent-to-identity germs
\[
F_2\circ F_1,
\]
the \(W^{-2}\) coefficient is additive:
\[
c_{\rm tot}=c_1+c_2.
\]

If
\[
F_2\circ F_1=\operatorname{Id},
\]
then
\[
0
=
\frac KB-\frac KC.
\]

Because \(K\ne0\),
\[
\boxed{
C=B.
}
\tag{5}
\]

So every opposite-level two-edge identity already has equal normalized gap
ratio
\[
\alpha_2=\alpha_1.
\]

No higher-return argument is needed for this step.

---

## 3. Identity at order \(W^{-5}\) forces the inverse \(L\)-relation

The exact composition law through \(W^{-5}\) is
\[
\boxed{
f_{\rm tot}
=
f_1+f_2-2c_1c_2.
}
\tag{6}
\]

After (5),
\[
c_2=-c_1.
\]
Hence
\[
f_{\rm tot}
=
f_1+f_2+2c_1^2.
\]

Substitute (2)--(4):
\[
0=f_{\rm tot}
=
\frac{K^2}{B^3}
\left(
-A_1(B,L)
-A_1(B,M)
+2B
\right).
\]

Since
\[
KB\ne0,
\]
identity forces
\[
A_1(B,L)+A_1(B,M)=2B.
\tag{7}
\]

Using (4),
\[
\begin{aligned}
A_1(B,L)+A_1(B,M)-2B
&=
2B(B+2)
+2(B+1)(L+M)
-2B\\
&=
2(B+1)(B+L+M).
\end{aligned}
\]

The live chart has
\[
B+1\ne0,
\]
so
\[
\boxed{
M=-B-L.
}
\tag{8}
\]

This proves necessity of (1).

Only the first genuinely new higher-return coefficient \(c_5\) is required.

---

## 4. The condition is sufficient to all orders

Checkpoint 60 proves the converse exactly.

If
\[
C=B,\qquad M=-B-L,
\]
then in the implicit unit equations the second increment is
\[
\eta=-\Delta
\]
for every source variable \(W\).

Thus
\[
F_1(W)=W+\Delta,
\]
and
\[
F_2(F_1(W))
=
W+\Delta-\Delta
=
W.
\]

Therefore
\[
\boxed{
F_{B,-B-L,-K}^{\rm unit}
\circ
F_{B,L,K}^{\rm unit}
=
\operatorname{Id}
}
\tag{9}
\]
as an exact formal/algebraic germ.

Combining necessity and sufficiency gives the iff classification (1).

---

## 5. Physical consequence on the generic-cubic hard theta

Checkpoint 61 translates (1) to actual consecutive physical edges.

For
\[
e_1=(D,C,A,B_{\rm phys})
\]
at exact level \(t\), every opposite-level physical identity successor is
parameterized by one scalar \(\lambda\), and exact level \(-t\) gives
\[
(\lambda+1)Q(\lambda)=0.
\]

The \(\lambda=-1\) root is literal physical reversal/backtracking and is
forbidden by root privacy.

Off the already-classified critical-anchor exception,
\[
Q
\]
is a nonzero quadratic, hence there are at most two root-private successors.

The critical-anchor branch affects only \(O(1)\) private internal arms after
the first-prime smooth/root-residue cleanup.

Therefore:

\[
\boxed{
\text{every physical two-edge selected-unit identity relation on the
generic-cubic hard theta has bounded forward and reverse degree.}
}
\tag{10}
\]

For arbitrary unit phases, its adjacency operator has
\[
\boxed{
\|K_{\rm 2edge\text{-}Id}\|_{2\to2}
=O(1).
}
\tag{11}
\]

So two-edge unit cancellation is completely paid.

---

## 6. Relation to the finite-jet no-go

This theorem uses finite coefficients only to **classify a two-edge exact
identity**.

There is no conflict with the long-cycle finite-jet obstruction:

- a long return may have many low Laurent coefficients zero without being a
  product of adjacent two-edge identities;
- checkpoint 62 claims only that whenever a consecutive opposite-level
  two-edge block is exactly identity, it is the unique shape-inverse block.

Thus the remaining selected-unit identity problem is genuinely
higher-length and irreducible.

---

## 7. Exact remaining full-series obstruction

After checkpoints 58--62, on the generic-cubic edge-disjoint return packing:

- high fixed-edge books are gone;
- full exact return correspondence colors have subpower multiplicity;
- full multivalued return correspondence is never identity;
- every adjacent opposite-level two-edge unit identity block has bounded
  physical conflict degree and can be greedily removed.

Hence any surviving selected-unit identity word can be assumed to satisfy

\[
\boxed{
F_{\mathcal W}^{\rm unit}=\operatorname{Id}
\quad\text{but no adjacent two-edge subword has unit germ } \operatorname{Id}.
}
\tag{12}
\]

This is now the precise irreducible long-relation obstruction.

---

## 8. Successor

Greedily thin the edge-disjoint return packing by the bounded two-edge
identity conflict from (10).

Then attack the shortest remaining irreducible selected-unit identity word.

The next natural falsifiable target is:

> an irreducible alternating unit identity word of minimal length at least
> four forces a nonredundant two-edge factorization / edge-like-prefix
> condition already visible in the six-state return coordinates.

If false, the shortest counterword supplies the exact higher-length group
relation that future full-series arguments must handle.

No further two-edge identity classification is needed.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
