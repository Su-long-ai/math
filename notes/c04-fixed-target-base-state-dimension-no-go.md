# C04 checkpoint 84 — fixed targets expose a three-dimensional absolute base-state obstruction

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED algebraic dimension no-go / exact minimal absolute-state target. Scalar eighth remains OPEN.

Checkpoint 83 fixes, on a near-critical terminal star,

- one anchor center-pair;
- one anchor-side physical outer pair;
- one partner-side physical outer pair;
- and on the repeated-translation branch also
  \[
  \tau,\ T_*,\ \beta_*,\ d_*.
  \]

It is tempting to combine this with main's generic center-rank theorem and conclude that a fixed relative word label should now determine the partner center-pair.

That conclusion is false for a structural reason.

For one center record evaluated against the now-fixed two physical target chords, main proves that the **absolute** center state
\[
\boxed{
\Psi(r)
=
\bigl(
S(r),\,Z(r),\,Q(r)
\bigr)
}
\tag{1}
\]
is generically finite-to-one, where

- \(S\) is the genuine center pair score (the same polynomial whose reduction is the native q-column \(C\));
- \(Z\) is the genuine two-port graph-voltage half-label against the fixed targets;
- \(Q\) is the genuine B09 quotient half-label.

The map
\[
\Psi:V\longrightarrow
Y:=\mathbf A^2\times\mathbf G_m
\tag{2}
\]
from the three-dimensional fixed-level center variety \(V\) has nonzero Jacobian, hence is dominant and generically finite.

Now fix a relative center-pair label
\[
\Delta=(T,H,\nu),
\qquad \nu\ne0,
\]
acting on \(Y\) by
\[
\boxed{
\Delta\cdot(S,Z,Q)
=
(S+T,\ Z+H,\ \nu Q).
}
\tag{3}
\]

The pair variety
\[
\mathcal P_\Delta
=
\{
(r,r')\in V\times V:
\Psi(r')=\Delta\cdot\Psi(r)
\}
\tag{4}
\]
is **generically three-dimensional**, not zero-dimensional.

More precisely, on a dense open set it is a finite cover of the absolute base-state space
\[
(S,Z,Q).
\]

Therefore even after fixing

- the physical targets;
- the exact center-score translation \(T_*\);
- the genuine graph-voltage difference \(H\);
- the genuine quotient-phase ratio \(\nu\);

one still has the full three coordinates of one absolute center state free.

This is the center-state version of checkpoint 82's “source + base label” obstruction.

It is stronger because it remains true after the targets are frozen by checkpoint 83 and even when \(T\) is interpreted as an exact characteristic-zero score translation.

Hence the next theorem **must** couple the partner-dependent absolute shift \(a_f\) to an absolute center state. Relative labels alone cannot do it.

---

## 1. The absolute center map

Fix one physical two-port target pair
\[
d_1,d_2
\]
after the finite role refinement.

On the fixed exact nonzero center level, use coordinates
\[
(X,j_1,j_2)
\]
for the three free center parameters; the fourth center root is recovered with bounded degree.

Put
\[
S
=
P_\kappa(X-j_1)+P_\kappa(X-j_2).
\tag{5}
\]

This is an **exact polynomial**, not merely a modular label. Its reduction modulo the active q-prime is the native center column \(C\).

Let
\[
Z
=
-\zeta(c_1,d_1)+\zeta(c_2,d_2),
\tag{6}
\]
\[
Q
=
\theta(c_2,d_2)\theta(c_1,d_1)^{-1}.
\tag{7}
\]

Main's center-rank checkpoint proves
\[
\boxed{
\det
\frac{\partial(S,Z,Q)}
{\partial(X,j_1,j_2)}
\not\equiv0
}
\tag{8}
\]
for every fixed rational depressed cubic, after excluding the standard finite bad-target / denominator charts.

Thus \(\Psi=(S,Z,Q)\) is dominant and generically finite.

---

## 2. Generic-finite maps are finite over a dense open set

By generic finiteness there exist dense open subsets
\[
V^\circ\subset V,
\qquad
U\subset Y
\]
such that
\[
\Psi:
V^\circ\longrightarrow U
\]
is finite and surjective after shrinking \(U\) if necessary.

Let
\[
T_\Delta:Y\to Y
\]
be the algebraic automorphism
\[
T_\Delta(S,Z,Q)
=
(S+T,Z+H,\nu Q).
\tag{9}
\]

The set
\[
U_\Delta
=
U\cap T_\Delta^{-1}(U)
\tag{10}
\]
is a dense nonempty open subset of the irreducible threefold \(Y\).

For every
\[
y\in U_\Delta,
\]
the two finite fibres
\[
\Psi^{-1}(y),
\qquad
\Psi^{-1}(T_\Delta y)
\]
are both nonempty.

Hence
\[
\mathcal P_\Delta^\circ
=
\{
(r,r')\in V^\circ\times V^\circ:
\Psi(r')=T_\Delta\Psi(r)
\}
\tag{11}
\]
is finite over \(U_\Delta\).

Therefore
\[
\boxed{
\dim \mathcal P_\Delta^\circ
=
\dim U_\Delta
=
3.
}
\tag{12}
\]

This is not an equation-count heuristic; it is an exact fibre-product statement.

---

## 3. Direct equation count agrees

Two centers contribute
\[
3+3=6
\]
local variables.

Fixing the relative state imposes exactly three scalar equations:
\[
S'-S=T,
\tag{13}
\]
\[
Z'-Z=H,
\tag{14}
\]
\[
Q'/Q=\nu.
\tag{15}
\]

So the expected dimension is
\[
6-3=3.
\tag{16}
\]

Equation (12) proves this expected dimension is actually realized on the generic locus.

There is no hidden fourth local equation coming from the center-rank theorem.

---

## 4. Exact translation does not change the conclusion

Checkpoint 79 fixes a literal integer translation
\[
T_*.
\]

Because \(S\) in (5) is already the exact characteristic-zero pair score, imposing
\[
S'-S=T_*
\]
is precisely equation (13).

Thus the repeated-\(T_*\) refinement does **not** remove one of the three base-state parameters in (12); it is already the first relative-state coordinate.

Likewise fixing the CRT wrap and lift jump explains the arithmetic provenance of this same exact translation, but it does not create another independent local algebraic equation in \((S,Z,Q)\).

So even over characteristic zero,
\[
\boxed{
T_*,H,\nu
\text{ fixed}
\not\Longrightarrow
\text{finite center-pair fibre}.
}
\tag{17}
\]

This is an algebraic no-go, not merely a modular projection-order warning.

---

## 5. Relation to checkpoint 82's absolute shift

Checkpoint 82 writes the one-port relative-template freedom using a partner-dependent absolute group shift
\[
a_f.
\]

Checkpoint 84 identifies what that missing datum must ultimately control.

A relative center-pair state fixes only the translation
\[
\Psi(r')=T_\Delta\Psi(r).
\]

One must still locate the absolute base point
\[
\boxed{
\Psi(r)=(S,Z,Q).
}
\tag{18}
\]

Thus any successful use of \(a_f\) has to recover, directly or indirectly, enough of the absolute coordinates in (18).

This sharpens the desired theorem from the vague statement

> “\(a_f\) should depend on the lift”

to the concrete target

\[
\boxed{
(\text{one exact absolute score/lift coordinate},\,a_f)
\Longrightarrow
M^{o(1)}
\text{ possible absolute }(S,Z,Q)
}
\tag{19}
\]

or an equivalent bounded-degree statement.

Since \(a_f\in\mathbf F_q\times\mathbf F_q^\times\) has two scalar components, (19) has exactly the correct parameter count: one exact scalar plus the two components of \(a_f\) can in principle determine the three-dimensional base state.

This is the minimal dimensionally viable closure route.

---

## 6. What fixed p-rows do and do not do locally

The synchronized strip also fixes two transverse p-score rows.

Those are essential arithmetic data, but they are congruence conditions at another prime.

They cannot simply be subtracted from the characteristic-zero dimension (12).

C01's determinant audit already proves that the naive two-prime congruence filtration is below the required archimedean threshold at critical height.

So a valid proof of (19) must actually use one of:

1. an exact lift relation;
2. a deep p/q-adic relation;
3. a characteristic-zero carrier;
4. an anisotropic determinant/incidence argument beating the known equal-box deficit.

Merely saying “the p-row removes another dimension” is not valid.

---

## 7. A local source-recovery theorem using only relative labels is impossible

Suppose one tried to prove a bounded-degree statement of the form
\[
d_1,d_2,T,H,\nu
\Longrightarrow
O_P(1)
\text{ center pairs}.
\tag{20}
\]

Equation (12) rules this out algebraically on the generic locus.

The only way (20) could become true on the physical terminal star is through additional arithmetic restrictions which cut the absolute base-state family.

Therefore checkpoint 83's fixed targets are useful, but they do **not** by themselves solve checkpoint 82.

They make the remaining missing datum exact:

\[
\boxed{
\text{absolute base-state control.}
}
\tag{21}
\]

---

## 8. Successor

Work on checkpoint 83's fixed-target repeated-\(T_*\) normal form.

For every partner center edge \(f=(r,r')\), retain the absolute base state
\[
\Psi(r)=(S,Z,Q)
\]
and the partner shift
\[
a_f.
\]

The next discriminating theorem should be one of:

1. **base-state recovery**
   \[
   (S\text{ or lift},a_f)
   \Longrightarrow
   O_P(1)
   \text{ values of }(Z,Q);
   \]
2. **broad-shift inverse:** a polynomial menu of \(a_f\) forces a bounded-degree exact carrier in the physical cubic/lift variables;
3. **countermodel:** construct a growing physical repeated-\(T_*\) star in which \(a_f\) remains algebraically independent of the absolute base state.

Do not spend more work on additional relative anchor templates: checkpoint 84 proves that no finite list of relative coordinates can remove the three-dimensional base-state freedom.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
