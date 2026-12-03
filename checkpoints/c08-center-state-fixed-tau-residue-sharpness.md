# C08 checkpoint — native score plus fixed two-port label can saturate fixed-tau synthesis modulo q

**Status: PROVED residue-level sharpness control. Scalar eighth remains OPEN.**

The latest integrator theorem proves that for fixed physical target chords,
the center map

\[
(X,j_1,j_2)\longmapsto(C,Z,Q)
\]

is generically finite. This is a correct and useful HBL statement.

It does not imply strictness for the final fixed-\(\tau\) center-pair
synthesis on a synchronized heavy strip.

There is a fully live finite-field cubic fixture in which one fixed absolute
two-port label \((Z,Q)\) contains a linear-size family of centers with many
different native scores \(C\). Consequently a fixed native shift
\[
\tau=C'-C
\]
can contain many center pairs, all carrying the identical relative label
\[
(H,\nu)=(0,1).
\]

Thus the generic finite fibre of \((C,Z,Q)\) is compatible with essentially
Cauchy-sharp synthesis after the absolute \((Z,Q)\) state is forgotten.

The fixture already keeps:

- one retained good prime \(q\equiv11\pmod{12}\);
- nonzero, pairwise distinct physical residues;
- fixed physical target chords;
- live nonzero source-port rows;
- one common q-native record level;
- the genuine B04 voltage and B09 quotient phase;
- distinct native scores \(C\).

What it does not keep is one common literal integer level \(h\) and the full
two-prime CRT provenance. Therefore it is not a scalar counterexample. It
proves something narrower and important:

\[
\boxed{
\text{mod-}q\text{ center Jacobian / HBL data alone cannot recover the final }K^{-1}\text{ gain.}
}
\]

Any successful strictness theorem must use the literal integer-\(h\),
CRT-lift, or synchronized companion structure beyond the residue state.

---

## 1. Fixture

Take
\[
P(X)=X^3,\qquad q=23.
\]

Fix the two physical target chords
\[
d_1=(1,2),\qquad d_2=(7,8).
\]

For a center with source ports
\[
c_1=(X,X-j_1),\qquad c_2=(X,X-j_2),
\]
define
\[
C=P(X-j_1)+P(X-j_2),
\]
\[
Z=-\zeta(c_1,d_1)+\zeta(c_2,d_2),
\]
\[
Q=\theta(c_2,d_2)\theta(c_1,d_1)^{-1}.
\]

Here \(\zeta\) is the genuine level-weighted B04 voltage and \(\theta\) the
actual B09 quotient phase.

Because \(23\equiv2\pmod3\), the cube map is bijective on
\(\mathbf F_{23}\). Hence for every source triple the fourth center root at
q-native level zero is uniquely recovered from
\[
P(X_2)
=
-P(X)+P(X-j_1)+P(X-j_2).
\]

We retain only centers for which all eight residues
\[
X,X_2,X-j_1,X-j_2,1,2,7,8
\]
are nonzero and pairwise distinct and both source-port rows are nonzero.

---

## 2. One absolute label has 18 live centers

The cell
\[
\boxed{
(Z,Q)=(20,13)
}
\]
contains exactly 18 live center triples.

Their native score set contains 13 distinct values:
\[
\boxed{
\mathcal C
=
\{2,5,6,8,10,11,12,14,16,17,19,20,21\}.
}
\]

Choose one physical center from the cell for each \(C\in\mathcal C\).

Then every selected center state is
\[
\Xi_r=(C_r,20,13).
\]

This is perfectly compatible with the generic finite-fibre theorem: each
full triple \((C,Z,Q)\) still has bounded multiplicity. The large family
appears only after \(C\) is allowed to vary.

---

## 3. Fixed native shift remains highly coherent

For the selected 13 centers count ordered score differences
\[
\tau=C'-C.
\]

The nonzero shift
\[
\boxed{\tau=9}
\]
occurs on nine ordered center pairs.

For every one of those pairs,
\[
H=Z'-Z=0,
\qquad
\nu=Q'Q^{-1}=1.
\]

Thus
\[
\boxed{
\tau=9
\quad\Longrightarrow\quad
(H,\nu)=(0,1)
}
\]
on nine different center edges in this small fixture.

This is exactly the shape that makes fixed-\(\tau\) Cauchy sharp: native
score distinguishes the vertices, but the relative two-port label does not
distinguish the matching edges.

---

## 4. Difference energy is at the dense/Cauchy scale

Include the diagonal and let
\[
r_{\mathcal C}(\tau)
=
\#\{(C,C')\in\mathcal C^2:C'-C=\tau\}.
\]

Exact counting gives
\[
\boxed{
\sum_\tau r_{\mathcal C}(\tau)^2
=
1301.
}
\]

The Cauchy lower in \(\mathbf F_{23}\) is
\[
\frac{|\mathcal C|^4}{23}
=
\frac{13^4}{23}
=
1241.78\ldots.
\]

So the score set itself is already near dense-additive scale.

The residue state therefore exhibits precisely the mechanism that can
cancel C02's center-pair \(K^{-1}\) gain when center pairs are synthesized
inside one native-\(\tau\) matching.

---

## 5. Why this does not contradict the center Jacobian theorem

The theorem
\[
(C,Z,Q)\text{ fixed}
\Longrightarrow
O(1)\text{ centers}
\]
is a pointwise statement.

The fixture uses many different values of \(C\), with the same \((Z,Q)\).
No fibre of the full map is large.

Likewise the additive \(\gamma\)-coordinate cannot help:
on the CRT book
\[
e_q(\gamma(C'-C))
=
e_q(-\gamma C)e_q(\gamma C')
\]
is a vertex gauge and telescopes on closed words.

Hence:

- \(C\) is a valid deterministic HBL coordinate;
- \(C\) is not an additional non-coboundary phase;
- generic center recovery is compatible with coherent fixed-\(\tau\)
  synthesis.

---

## 6. Exact remaining hope

The fixture is only modular.

It does not require all selected centers to arise from one synchronized
two-prime CRT strip with the same literal nonzero integer level
\[
h,\qquad q\mid h,
\]
nor does it retain the fixed original \(p\)-row pair and integer CRT lift.

Therefore the surviving falsifiable theorem is now very narrow:

> Integer-level companion strictness. A polynomial root-private
> synchronized strip on one literal nonzero integer \(h\), fixed original
> \(p\)-rows, and unique CRT cells cannot realize a residue pattern analogous
> to the fixture on a polynomial fraction of its centers.

Equivalently, if fixed-\(\tau\) center synthesis is Cauchy-sharp, the
literal integer lifts / companion records must force a paid exact arithmetic
carrier.

A theorem using only finite-field \((C,Z,Q)\) geometry cannot prove this.

---

## 7. Regression

The standard-library regression is

experiments/c08_center_state_fixed_tau_residue_sharpness.py

It verifies:

- 18 live centers in \((Z,Q)=(20,13)\);
- 13 distinct native scores;
- fixed nonzero \(\tau=9\) with multiplicity 9;
- relative label \((H,\nu)=(0,1)\) on those edges;
- score-difference energy \(1301\);
- energy above the finite-group Cauchy floor.

Expected terminal line:

center_state_fixed_tau_residue_sharpness=PASS

---

## 8. Verifier ledger

- \((C,Z,Q)\) generic finite center fibre: **PROVED / compatible**;
- native \(C\) supplies another spectral saving: **FALSE / vertex gauge**;
- finite-fibre center theorem alone makes fixed-\(\tau\) synthesis strict:
  **FALSE**;
- residue-level fixed-\(\tau\) Cauchy saturation with live two-port labels:
  **EXPLICITLY REALIZED**;
- remaining possible strictness: **literal integer-\(h\) / CRT-lift /
  companion-record coupling only**.

No global STATUS / HANDOFF edit is made.
