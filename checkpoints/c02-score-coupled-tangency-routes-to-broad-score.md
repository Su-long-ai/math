# C02 checkpoint — score-coupled tangency is exactly a broad absolute-score terminal, not a new rank-drop branch

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED routing of the final fully immersive fixed-target rank-drop branch into the existing broad exact-score terminal. Scalar eighth remains OPEN on that broad-score/nonexpansion terminal and the companion-word carrier problem.

After the preceding C02/C08 checkpoints, the fixed-target rank-drop ledger is:

- one-port identity/diagonal: excluded by root privacy;
- one-port reflection: paid;
- label-only tangency:
  \[
  h_x\parallel h_y,
  \]
  paid by
  \`c02-label-only-tangency-dimension-closure.md\`;
- score-coupled tangency:
  \[
  \alpha_x-\alpha_y
  \in
  \operatorname{span}\{h_x,h_y\}.
  \]

This checkpoint shows that the last branch does not create a new terminal
object.

On the clean nonreflection chart, fixing the four physical relative labels
already produces a characteristic-zero fibre of dimension at most two.

A two-dimensional component of the **full** fixed relative output can
therefore occur only when the exact score translation
\[
T=C(y)-C(x)
\]
is identically constant on one whole two-dimensional four-label component.

If the absolute score \(C(x)\) is also constant, the uniform exact pair-score
theorem gives only \(M^{o(1)}\) physical center pairs.

Hence every power-rich two-dimensional score-coupled component necessarily
has a nonconstant absolute score map
\[
C(x):W_0\to\mathbf A^1
\]
and uses polynomially many distinct literal exact scores.

More quantitatively, every prescribed score
\[
C(x)=S
\]
supports only \(M^{o(1)}\) physical partner pairs at fixed exact center level
and fixed \(T\).  Thus a physical family of size \(R\) on such a component
uses
\[
\boxed{
R\,M^{-o(1)}
}
\]
different absolute score values.

Therefore:

\[
\boxed{
\text{power-rich score-coupled tangency}
\Longrightarrow
\text{power-rich broad exact-score branch}.
}
\tag{1}
\]

The CP90/C08 rank-drop problem is no longer an independent obstruction.
Its only surviving fully immersive branch feeds directly back into the
already-integrated exact-score/nonexpansion terminal.

---

## 1. Four-label fibre after the one-port classification

Let
\[
\mathcal L(x,y)
=
\bigl(
L_1(y)-L_1(x),
L_2(y)-L_2(x),
L_3(y)-L_3(x),
L_4(y)-L_4(x)
\bigr)
\]
denote the four physical relative label coordinates, with logarithmic
notation only at the differential level for the multiplicative entries.

Fix
\[
\mathcal L(x,y)=\delta_*.
\]

By
\`c02-label-only-tangency-dimension-closure.md\`,
after identity/reflection components are removed, every reduced irreducible
component
\[
W_0\subset\mathcal L^{-1}(\delta_*)
\]
has
\[
\boxed{\dim W_0\le2.}
\tag{2}
\]

At a smooth point of every two-dimensional component the four-label
Jacobian has rank four.

---

## 2. Add the exact score translation

The full relative map is
\[
\Psi=(T,\mathcal L),
\qquad
T=C(y)-C(x).
\]

Fix
\[
\Psi(x,y)
=
(T_*,\delta_*).
\]

Take a reduced irreducible two-dimensional component
\[
Z
\subset
\Psi^{-1}(T_*,\delta_*).
\]

Since
\[
Z\subset W_0
\]
for some four-label component with
\[
\dim W_0\le2,
\]
we must have
\[
\boxed{
Z=W_0
}
\tag{3}
\]
as irreducible varieties.

Therefore
\[
\boxed{
T|_{W_0}\equiv T_*.
}
\tag{4}
\]

This is the intrinsic meaning of a two-dimensional score-coupled tangency
component: the exact score difference becomes an algebraic first integral
of one whole clean four-label correspondence surface.

No extra determinant factorization is required.

---

## 3. If the absolute score is constant, the component is physically subpower

Suppose also
\[
C(x)|_{W_0}\equiv S_0.
\]

Then by (4),
\[
C(y)|_{W_0}\equiv S_0+T_*.
\]

At the already-fixed exact nonzero center level, the uniform exact
pair-score theorem gives
\[
\#\{x:C(x)=S_0\}
\le M^{o(1)},
\]
and
\[
\#\{y:C(y)=S_0+T_*\}
\le M^{o(1)}.
\]

Hence
\[
\boxed{
\#\bigl(
W_0\cap\text{physical synchronized center pairs}
\bigr)
\le M^{o(1)}.
}
\tag{5}
\]

So a power-rich component cannot have constant absolute score.

---

## 4. Fixed absolute score has subpower partner multiplicity even when the algebraic slice is a curve

Now assume
\[
C(x)
\]
is nonconstant on \(W_0\).

For one exact integer score \(S\), the physical slice satisfies
\[
C(x)=S,
\qquad
C(y)=S+T_*.
\]

Uniform exact pair-score multiplicity gives only
\[
M^{o(1)}
\]
possible physical first centers \(x\), and for each fixed second score only
\[
M^{o(1)}
\]
possible physical second centers \(y\).

Thus, uniformly in \(S\),
\[
\boxed{
\#\{
(x,y)\in W_0(\text{physical}):
C(x)=S
\}
\le M^{o(1)}.
}
\tag{6}
\]

The fact that the characteristic-zero slice
\[
W_0\cap\{C(x)=S\}
\]
may be one-dimensional does not change this arithmetic bound.

---

## 5. A rich component forces broad literal exact-score support

Let
\[
\mathcal P
\subset
W_0
\]
be a physical family of size
\[
R.
\]

Partition it by the exact integer
\[
S=C(x).
\]

Equation (6) gives
\[
R
\le
M^{o(1)}
\#\{S:C(x)=S\text{ on }\mathcal P\}.
\]

Hence
\[
\boxed{
\#\operatorname{supp}C(x)
\ge
R\,M^{-o(1)}.
}
\tag{7}
\]

The second endpoint scores are the translated set
\[
\operatorname{supp}C(y)
=
\operatorname{supp}C(x)+T_*.
\]

So every power-rich score-coupled rank-drop component is automatically a
power-rich exact-score translation family.

---

## 6. Relation to the main broad/nonexpanding trichotomy

Main already isolates the difficult flat branch by exact-score behavior:

- a translation-broad branch in literal outer scores; or
- a low-doubling/nonexpanding exact-score core, transferred to the canonical
  CRT lift graph.

Equation (7) shows that the final fixed-target score-coupled tangency
component belongs to this same exact-score terminal.

It does **not** require a new “rank-drop” workstream.

If its score support is translation-broad, route it to the main broad-shift
branch.

If its score support is nonexpanding/low-doubling, route it to the canonical
lift-graph / heavy-discrete-derivative branch.

Thus the C08 Branch B geometry is upstream-compatible with the already
integrated scalar inverse.

---

## 7. Completed fixed-target rank-drop ledger

On the live physical chart:

1. complete-port diagonal / identity:
   excluded by root privacy;
2. one-port reflection:
   paid by fixed exact translation;
3. label-only tangency:
   at most one-dimensional after fixed labels, hence paid;
4. score-coupled tangency:
   either absolute score is fixed and physical multiplicity is \(M^{o(1)}\),
   or the family is broad in absolute exact score and returns to the
   main broad-score/nonexpansion terminal.

Therefore
\[
\boxed{
\text{fixed-target rank drop introduces no new terminal object.}
}
\tag{8}
\]

The remaining scalar obstruction is now entirely in the already-known
broad exact-score / synchronized-lift / companion-word branches.

---

## 8. Next C02 target

The highest-value successor is not another CP90 determinant.

Use the strongest current flat-branch reduction:

- fixed physical center(s);
- fixed nonzero canonical lift direction;
- fixed genuine derivative label; or, after CP92,
- one translated companion complete-word identity on a near-linear family
  of exact base scores.

The next arithmetic theorem must exploit the cubic realization of that
broad exact-score family.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
