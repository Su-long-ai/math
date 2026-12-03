# C01 checkpoint — the opposite-sign shape-inverse identity family has subpower physical conflict degree

**Status: PROVED exact C03→C04 interface. The genuine positive-dimensional abstract shape-inverse family from C04 checkpoint 60 is physically harmless in the hard theta. Scalar eighth remains OPEN only on longer selected-unit identity mechanisms not reduced to a prescribed one-edge inverse germ.**

C04 checkpoint 60 classifies the opposite-sign redundant two-edge unit-germ
mechanism and finds one genuine two-dimensional exact identity family:
\[
(B,L,K)\longmapsto(B,-B-L,-K),
\]
with
\[
\boxed{
F^{\rm unit}_{B,-B-L,-K}
\circ
F^{\rm unit}_{B,L,K}
=
\operatorname{Id}.
}
\tag{1}
\]

As an abstract shape family this is large.

On the physical B04 edge set, however, it has **subpower forward and reverse
degree**.

The reason is immediate from C03 checkpoint 73:

> one prescribed exact canonical unit germ has only \(M^{o(1)}\) physical
> edge realizations globally over graph endpoints and over all nonzero exact
> levels.

Fix one live physical edge \(e\), and denote its exact canonical unit germ
by
\[
F_e^{\rm unit}.
\]
Any physical opposite-level partner \(f\) in the C04 shape-inverse family
satisfies
\[
\boxed{
F_f^{\rm unit}
=
(F_e^{\rm unit})^{-1}.
}
\tag{2}
\]

The right side is one **prescribed exact unit germ**. Therefore checkpoint 73
gives
\[
\boxed{
\#\{f:\ F_f^{\rm unit}=(F_e^{\rm unit})^{-1}\}
\le M^{o(1)}.
}
\tag{3}
\]

By symmetry,
\[
\boxed{
\#\{e:\ F_e^{\rm unit}=(F_f^{\rm unit})^{-1}\}
\le M^{o(1)}.
}
\tag{4}
\]

Hence the physical inverse-germ relation has Schur norm
\[
\boxed{
\|\mathcal I_{\rm inv}\|_{2\to2}\le M^{o(1)}.
}
\tag{5}
\]

For arbitrary nonnegative physical edge weights \(w_e\),
\[
\boxed{
\sum_{e\sim_{\rm inv} f}w_ew_f
\le
M^{o(1)}
\sum_e w_e^2.
}
\tag{6}
\]

All hard-theta restrictions — fixed \((p,t_*,T,\eta)\), root-private arms,
rainbow determinant/turn colours, endpoint-disjointness — only thin the
physical edge set, so (3)--(6) remain valid verbatim.

Thus the exact live positive-dimensional identity component discovered by
C04 checkpoint 60 is not a power-sized obstruction after physical
realization.

---

## 1. No physical-variable pullback is needed

C04's proposed successor was to translate
\[
B_2=B_1,\qquad L_2=-B_1-L_1
\]
back to physical root variables and prove a subpower partner count.

That translation is unnecessary for the counting theorem.

Equation (1) already says that after the first edge germ is fixed, the
second edge germ itself is fixed:
\[
F_2^{\rm unit}=F_1^{-1}.
\]

C03 checkpoint 73 is stronger than any fixed-shape/fixed-level pullback:

- it does **not** require the second exact level to be fixed in advance;
- the prescribed germ recovers the shape and exact level with absolute
  multiplicity;
- the recovered finite shape/level menu has only \(M^{o(1)}\) physical
  edge realizations globally.

In the present case the sign \(-K\) and inverse shape are already known, so
we use only a special case of that theorem.

---

## 2. Weighted Schur consequence

Let
\[
R(e,f)
=
1_{\{F_f^{\rm unit}=(F_e^{\rm unit})^{-1}\}}
\]
on any retained physical edge family.

Equations (3)--(4) give
\[
\sup_e\sum_f R(e,f)\le M^{o(1)},
\qquad
\sup_f\sum_e R(e,f)\le M^{o(1)}.
\]
Schur's test proves (5).

For (6), either apply the positive operator norm bound, or use
\[
2w_ew_f\le w_e^2+w_f^2
\]
and the two degree bounds.

Therefore a weighted theta cannot lose a fixed power merely by concentrating
on adjacent inverse-shape edge pairs.

---

## 3. Interface with C04 checkpoints 58--60

Checkpoint 58 reduces the full-series issue to the projection
\[
\text{full return correspondence}
\to
\text{selected canonical unit branch}.
\]

Checkpoint 59 places selected-unit identity inside an edge-like-prefix
algebraic condition.

Checkpoint 60 shows that within the opposite-sign **two-edge redundant
mechanism**, the only positive-dimensional constant selected-unit-germ
component is the inverse-shape family (1).

The present checkpoint pays exactly that component at physical weighted
scale.

Consequently, inside the complete two-edge redundant-equation class,
there is no remaining power-sized physical selected-unit identity carrier:

- Components I and III: no positive-dimensional constant germ fibre by
  C04 checkpoint 60;
- Component II: exact inverse germ, but physical forward/reverse degree
  \(M^{o(1)}\) by C03 checkpoint 73 and this note.

Finite exceptional points are harmless.

---

## 4. What remains

This does **not** yet prove that every long return word with selected unit
germ equal to identity contains an adjacent inverse-germ pair.

A longer prefix may itself realize the inverse of the final edge without
any consecutive two-edge cancellation.

So the exact remaining generic-cubic full-series problem is now narrower:

\[
\boxed{
\text{long prefix composite unit germ}
=
(\text{final edge unit germ})^{-1},
}
\]
with the prefix not reducible to the paid local two-edge inverse family.

C04 checkpoint 59 says such a prefix lies on the fixed edge-like-prefix
hypersurface. The next valid move is therefore B03/C06 path-code avoidance
or a bounded-degree prefix-incidence theorem **after excluding the now-paid
local inverse-germ component**.

No global STATUS.md or HANDOFF.md edit is made.
