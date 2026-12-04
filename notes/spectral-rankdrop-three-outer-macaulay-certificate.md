# Spectral branch — finite Macaulay certificate for the three-outer common rank-drop component

**Branch:** \`research/spectral-signed-positive-transfer\`  
**Status: PROVED bounded-complexity outer certificate. Properness/nonuniversality of the certificate remains OPEN. The unrestricted scalar eighth remains OPEN.**

The preceding boundary-square inverse proves that for every fixed
\(0<\alpha<1/3\), either the rank-drop part of the true common-boundary square
already gains \(K^{-\alpha+o(1)}\), or there are three distinct actual
ordered outer pairs
\[
b_1,b_2,b_3
\]
whose specialized center rank-drop surfaces
\[
F_{b_1}=0,\qquad F_{b_2}=0,\qquad F_{b_3}=0
\]
share a positive-dimensional component containing polynomially many physical
centers.

This note converts that geometric alternative into a **finite bounded-degree
algebraic condition on the actual outer roots**.

No new prime, character, projector, or normalization is introduced.

---

## 1. Uniform bounded-degree family

After the already-fixed finite role refinement, every actual ordered outer
pair
\[
b=(s,u)
\]
determines two literal target chords and hence one denominator-cleared
Jacobian numerator
\[
F_b(X,j_1,j_2).
\]

The universal construction gives
\[
F_b\in k[X,j_1,j_2],
\qquad
\deg F_b\le D,
\tag{1}
\]
where \(D=O_P(1)\) depends only on the fixed cubic and the finite role chart.

The coefficients of \(F_b\) are bounded-degree polynomial/rational
functions of the four actual outer roots.  Clear the fixed chart
denominators once.  From now on all coefficient functions are polynomial
and have bounded degree.

The chart-degenerate denominator zeros are already separate bounded-degree
physical carriers and may be added to the final exceptional set.

---

## 2. Homogenize the three center surfaces

Introduce projective center coordinates
\[
[X_0:X_1:X_2:X_3]\in\mathbf P^3
\]
with affine chart
\[
X_0=1,\qquad
(X_1,X_2,X_3)=(X,j_1,j_2).
\]

Homogenize every specialized polynomial to the common degree \(D\):
\[
F_b^h(X_0,X_1,X_2,X_3).
\tag{2}
\]

If \(\deg F_b<D\), multiply by the appropriate power of \(X_0\).  This only
adds the hyperplane at infinity as a bookkeeping factor and is harmless
provided the affine/infinity alternatives are kept separate.  Equivalently
one may use the actual degree tuple in the resultant below; all degrees
remain \(O_P(1)\).

For a triple
\[
\mathbf b=(b_1,b_2,b_3)
\]
write
\[
V_{\mathbf b}
=
V(F_{b_1}^h,F_{b_2}^h,F_{b_3}^h)
\subset\mathbf P^3.
\tag{3}
\]

The common-component branch from the previous checkpoint implies
\[
\dim V_{\mathbf b}\ge1
\tag{4}
\]
after discarding any component supported entirely on a previously-separated
chart-degenerate hyperplane.

---

## 3. Add one variable hyperplane

Let
\[
L_{\ell}
=
\ell_0X_0+\ell_1X_1+\ell_2X_2+\ell_3X_3
\tag{5}
\]
with independent hyperplane coefficients
\[
\ell=(\ell_0,\ell_1,\ell_2,\ell_3).
\]

Form the homogeneous Macaulay resultant
\[
\boxed{
\mathcal R_{\mathbf b}(\ell)
=
\operatorname{Res}_{X_0,X_1,X_2,X_3}
\bigl(
F_{b_1}^h,
F_{b_2}^h,
F_{b_3}^h,
L_\ell
\bigr).
}
\tag{6}
\]

Because all center degrees are bounded, \(\mathcal R_{\mathbf b}\) has
bounded degree in \(\ell\) and bounded multidegree in the coefficients of
the three \(F_{b_i}\).

After the universal outer-root coefficient substitution, every coefficient
of \(\mathcal R_{\mathbf b}(\ell)\) is therefore a bounded-degree polynomial
in the twelve actual outer-root coordinates of
\[
b_1,b_2,b_3
\]
(after clearing the same fixed chart denominators).

---

## 4. Positive-dimensional common intersection implies identically zero hyperplane resultant

Assume
\[
\dim V_{\mathbf b}\ge1.
\]

Every projective hyperplane in \(\mathbf P^3_{\overline k}\) meets every
positive-dimensional projective component of \(V_{\mathbf b}\).  By the
projective dimension theorem,
\[
\dim(V_{\mathbf b}\cap V(L_\ell))
\ge
\dim V_{\mathbf b}+2-3
\ge0.
\]

Hence for **every** \(\ell\),
\[
F_{b_1}^h=
F_{b_2}^h=
F_{b_3}^h=
L_\ell=0
\]
has a nontrivial projective solution.

By the defining property of the homogeneous resultant,
\[
\mathcal R_{\mathbf b}(\ell)=0
\]
for every \(\ell\).  Therefore
\[
\boxed{
\dim V_{\mathbf b}\ge1
\Longrightarrow
\mathcal R_{\mathbf b}(\ell)\equiv0
\text{ as a polynomial in }\ell.
}
\tag{7}
\]

---

## 5. The converse also holds

Assume instead that
\[
V_{\mathbf b}
\]
is zero-dimensional or empty.

If it is empty, a generic \(L_\ell\) plainly has no common projective zero
with the three \(F_{b_i}^h\), so the resultant is nonzero.

If it is zero-dimensional, it is a finite projective scheme.  Choose a
hyperplane avoiding its finite support.  For that \(\ell\), the four
homogeneous equations have no common projective point, hence
\[
\mathcal R_{\mathbf b}(\ell)\ne0.
\]

Therefore
\[
\boxed{
\mathcal R_{\mathbf b}(\ell)\equiv0
\Longleftrightarrow
\dim V_{\mathbf b}\ge1.
}
\tag{8}
\]

This equivalence is scheme-insensitive at the level needed here: a finite
nonreduced intersection is still avoided by a hyperplane avoiding its
finite support.

---

## 6. Finite outer-root coefficient certificate

Expand
\[
\mathcal R_{\mathbf b}(\ell)
=
\sum_{\beta}
\mathscr M_\beta(\mathbf b)\,
\ell^\beta.
\tag{9}
\]

The index set \(\{\beta\}\) is finite and has size \(O_P(1)\).

After clearing the fixed coefficient denominators,
\[
\boxed{
\mathscr M_\beta
\in
\mathbf Z[
\text{twelve actual outer-root variables}
]
}
\tag{10}
\]
has bounded degree and polynomial height depending only on the fixed cubic
and role chart.

Combining (8)--(10),
\[
\boxed{
\dim V(F_{b_1},F_{b_2},F_{b_3})\ge1
\Longrightarrow
\mathscr M_\beta(b_1,b_2,b_3)=0
\quad\text{for every }\beta.
}
\tag{11}
\]

Conversely, away from the explicitly separated infinity/chart-degenerate
components, simultaneous vanishing of all \(\mathscr M_\beta\) is exactly
the common-positive-dimensional-intersection condition.

Thus the three-outer common-component branch is not an anonymous
algebraic-geometric residual.  It lies on one fixed finite family of
bounded-degree **outer-triple carriers**.

---

## 7. Compatibility with the boundary-square inverse

Take \(\alpha=1/4\) in
\`spectral-rankdrop-three-outer-common-component.md\`.

Then one of the following holds.

### A. Paid critical square
\[
\mathcal C_{\rm crit}
\le
K^{-1/4+o(1)}
\mathcal C_{\rm pos}.
\tag{12}
\]

### B. Certified outer triple
There are three distinct actual ordered outer pairs
\[
b_1,b_2,b_3
\]
and
\[
K^{1/4-o(1)}
\]
common physical centers such that
\[
\boxed{
\mathscr M_\beta(b_1,b_2,b_3)=0
\quad
\forall\beta.
}
\tag{13}
\]

All three outer pairs and all common centers come from the same
root-private synchronized book and preserve the original exact level,
row provenance and reciprocal-row normalization.

No post-hoc outer tuple was invented to satisfy (13).

---

## 8. Relation to existing resultant machinery

This is the three-surface analogue of the already-proved
pair-resultant reduction in
\`c04-two-edge-exceptional-resultant-codegree.md\`.

There the moving object was a plane curve
\[
H(s,t)=0
\]
and two first-shape specializations shared a curve component precisely on a
proper pair-resultant locus.

Here each outer pair gives a surface in three center variables.  Three
specializations are required before a positive-dimensional common
intersection is exceptional.  The variable-hyperplane resultant (6) is the
correct bounded-complexity certificate.

The same characteristic-zero / finite-field bookkeeping applies:

- if some integer coefficient \(\mathscr M_\beta\) is nonzero but vanishes
  modulo a native prime, that prime is attached to an exact low-height outer
  selector;
- if all relevant integer coefficients vanish exactly, the outer triple
  lies on a characteristic-zero bounded-degree carrier.

No free exactification of a modular equation is used.

---

## 9. What is not yet proved

The certificate family (10) is finite and bounded-degree, but this note does
**not** yet prove that it is a proper subvariety of the full outer-triple
parameter space.

For that it is enough to exhibit one live outer triple
\[
(b_1,b_2,b_3)
\]
for which
\[
V(F_{b_1},F_{b_2},F_{b_3})
\]
is zero-dimensional (or empty), equivalently
\[
\mathcal R_{\mathbf b}(\ell)\not\equiv0.
\tag{14}
\]

The universal nonvanishing of one Jacobian polynomial \(F_b\) does not by
itself imply (14), so this witness must be checked rather than assumed.

A finite-field or exact symbolic regression may be used to find a candidate,
but the durable theorem must record an exact resultant/Groebner witness or
another algebraic proof of properness.

---

## 10. Exact successor

There are now two sharply separated tasks.

1. **Properness witness.**  Find one explicit triple of live target-chord
   pairs for which the three specialized degree-\(O_P(1)\) rank-drop
   surfaces have zero-dimensional common intersection.  This proves at
   least one coefficient \(\mathscr M_\beta\) is a nonzero universal
   polynomial.

2. **Outer-triple incidence.**  Once properness is certified, push a
   polynomial family of physical outer triples satisfying (13) through the
   existing cross-prime/resultant incidence machinery, retaining the
   root-private book and exact row weights.

The boundary-square normalization itself is already paid outside this
finite outer certificate.

The unrestricted scalar eighth remains OPEN.
