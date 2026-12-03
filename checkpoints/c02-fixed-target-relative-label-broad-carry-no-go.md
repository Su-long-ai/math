# C02 checkpoint — fixed physical targets + fixed relative word label still leave the exact carry generically free

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED local algebraic no-go for the first successor in
\`c02-fixed-label-multicarry-boundary-star.md\`. Scalar eighth remains OPEN.

C02's fixed-label multicarry boundary star reduces the broad-carry branch to

- one fixed exact nonzero record level \(h\);
- one fixed native shift \(\tau_*\);
- one fixed genuine relative word label
  \[
  (H_*,\nu_*),
  \]
- one fixed literal left target chord \(d_*\);
- polynomially many pairwise distinct exact center translations
  \[
  D=S(r')-S(r).
  \]

A natural first target was:

> perhaps fixing the physical target and the full relative word label already
> leaves only \(M^{o(1)}\) possible exact \(D\)'s.

That statement is false at the local algebraic level.

In fact the stronger configuration with **both** physical two-port target
chords fixed still has the exact translation \(D\) as a generic free
coordinate.

The reason is the already-proved center-state theorem on main:
for fixed target chords \(d_1,d_2\), the absolute physical map
\[
\Psi(r)
=
\bigl(S(r),Z(r),Q(r)\bigr)
\tag{1}
\]
from the three-dimensional fixed-level center variety \(V\) to
\[
Y=\mathbf A^2\times\mathbf G_m
\]
is dominant and generically finite.

Fix only the relative two-port label
\[
H=H_*,
\qquad
\nu=\nu_*.
\]
Then the center-pair family with arbitrary exact translation \(D\),
\[
\Psi(r')
=
\bigl(
S(r)+D,\,
Z(r)+H_*,\,
\nu_*Q(r)
\bigr),
\tag{2}
\]
is generically a finite cover of the **four-dimensional** parameter space
\[
\boxed{
(S,Z,Q,D).
}
\tag{3}
\]

Consequently the projection to \(D\) is dominant.  On the generic locus,
\(D\) is not constrained to a finite, bounded-degree, or subpower menu by
the fixed-target relative word equations.

Thus:

\[
\boxed{
\text{fixed physical targets}
+
(H_*,\nu_*)
\not\Longrightarrow
\text{bounded exact-carry support}.
}
\tag{4}
\]

This is stronger than the previous dimension warning because it says the
broad-\(D\) direction itself is generic, not merely hidden inside a
rank-drop exceptional locus.

Therefore any proof that kills the C02 multicarry star must use genuinely
arithmetic data which are absent from the local target/relative-label map:

- the exact CRT lift relation \(D=d_{\tau_*}+pq\kappa\);
- the fixed transverse \(p\)-rows / literal integer \(h\);
- a second independent physical prime mark;
- or a characteristic-zero carrier/incidence theorem on the actual root
  set.

Another fixed-target Jacobian or another relative-label coordinate cannot
supply the missing saving.

---

## 1. Absolute center map

Fix two clean physical target chords
\[
d_1,d_2.
\]

On the fixed exact center level, use the three-dimensional center variety
\(V\).  Main's theorem
\`notes/integrator-center-score-two-port-generic-rank.md\`
proves that
\[
\Psi:V\dashrightarrow Y,
\qquad
\Psi(r)=(S(r),Z(r),Q(r)),
\]
has nonzero Jacobian and is therefore dominant and generically finite.

Hence there are dense opens
\[
V^\circ\subset V,
\qquad
U\subset Y
\]
such that
\[
\Psi:V^\circ\to U
\]
is finite and surjective.

No new Fourier coordinate is being introduced here:
\(S\) is the actual center pair score and \(Z,Q\) are the already-defined
physical two-port half-labels.

---

## 2. Fix H and nu, but not D

Fix
\[
H\in\mathbf A^1,
\qquad
\nu\in\mathbf G_m.
\]

For each scalar \(D\), define the automorphism
\[
T_D:Y\to Y,
\qquad
T_D(S,Z,Q)
=
(S+D,Z+H,\nu Q).
\tag{5}
\]

Instead of freezing \(D\), let it vary and define
\[
\mathcal W_{H,\nu}
=
\left\{
(r,r',D)\in
V^\circ\times V^\circ\times\mathbf A^1:
\Psi(r')=T_D\Psi(r)
\right\}.
\tag{6}
\]

Put
\[
\mathcal U
=
\left\{
(y,D)\in U\times\mathbf A^1:
T_Dy\in U
\right\}.
\tag{7}
\]

Because \(U\) is dense open and \(T_D\) is an algebraic automorphism for
every \(D\), \(\mathcal U\) is a dense open subset of
\[
Y\times\mathbf A^1.
\]

The map
\[
\mathcal W_{H,\nu}\longrightarrow\mathcal U,
\qquad
(r,r',D)\longmapsto(\Psi(r),D)
\tag{8}
\]
is finite on this open set: both \(r\) and \(r'\) lie in finite fibres of
\(\Psi\).

Therefore
\[
\boxed{
\dim\mathcal W_{H,\nu}
=
\dim Y+1
=
4.
}
\tag{9}
\]

This is an exact fibre-product statement, not an equation-count heuristic.

---

## 3. Exact translation is a dominant coordinate

The projection
\[
\pi_D:\mathcal U\to\mathbf A^1
\]
is dominant: for every \(D\) outside at most a proper exceptional algebraic
set, the intersection
\[
U\cap T_D^{-1}(U)
\]
is nonempty and dense in \(Y\).

Since (8) is finite and surjective over \(\mathcal U\),
\[
\boxed{
\pi_D:
\mathcal W_{H,\nu}
\to
\mathbf A^1
\text{ is dominant.}
}
\tag{10}
\]

So the exact score translation \(D\) genuinely varies on the generic
fixed-target, fixed-relative-label family.

Equivalently, freezing \(D=D_0\) cuts the dimension from four to three,
which is exactly C04 checkpoint 84's pair variety:
\[
\Psi(r')=(S+D_0,Z+H,\nu Q).
\]

The broad-\(D\) family is therefore not created by a Jacobian rank-drop.
It is the expected generic family before \(D\) is fixed.

---

## 4. Stronger-than-needed target fixing

C02's current boundary star fixes only one literal target chord \(d_*\);
the other port may move with \(D\).

The theorem above fixes **both** target chords.

Thus the no-go survives a strictly stronger local constraint than C02
currently has.

Hence no refinement which merely freezes the second target chord can turn
the broad-\(D\) star into a locally finite carry menu.

---

## 5. What the theorem does not say

This is not a construction of a growing integer counterexample.

The generic algebraic family may fail to contain many simultaneous physical
integer points satisfying

- the same two transverse prime rows;
- the exact congruence
  \[
  D\equiv d_{\tau_*}\pmod{pq};
  \]
- the required root-private \(n\)-point support;
- all original reciprocal-row weights.

Those are precisely the arithmetic restrictions still available.

So the theorem rules out only the **local algebraic closure strategy**, not
the scalar theorem.

---

## 6. Consequence for the C02 terminal inverse

The three candidate successors in
\`c02-fixed-label-multicarry-boundary-star.md\`
should now be updated:

1. **local bounded-D fibre from fixed targets/relative label:** refuted by
   (9)--(10);
2. **power-many D force a characteristic-zero carrier:** remains viable,
   but the carrier must come from CRT/integer arithmetic, not local
   rank-drop;
3. **moving right targets / second-prime incidence:** remains viable.

The highest-value next object is therefore the actual integer slice of
(6):
\[
\boxed{
D=d_{\tau_*}+pq\kappa
}
\tag{11}
\]
on the root-private fixed-\(h\), fixed-\(p\)-row corpus.

A useful theorem must show that many integer \(\kappa\)'s on this generic
fourfold force either

- a bounded-degree characteristic-zero subcarrier already covered by the
  genus ledger, or
- a new independent prime/resultant mark.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
