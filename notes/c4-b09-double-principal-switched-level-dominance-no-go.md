# C4 / B09 no-go — double principality does not compress the two switched levels

**Branch:** \`research/c4-crossed-principal-jacobian-20261204\`  
**Status:** EXACT NATIVE-PRIME COUNTERMODEL to the shortcut
\[
H_1=H_2=1
\Longrightarrow
(t_1,t_2)\text{ lies on a one-dimensional modular carrier}.
\]
The same genuine hollow \(p=41\) double-principal fixture has full tangent rank two in the switched-level pair even after one physical edge score \(h\) is fixed.

This complements
\`successor-c4-double-principal-source-mu-dominance.md\`:

- that checkpoint shows \((M_1,M_2)\) remains rank two on the double-principal tangent;
- the present calculation shows \((t_1,t_2)\) also remains rank two on the **native** double-principal tangent after fixing \(h\).

Therefore a principal-branch proof cannot replace the target-horizontal connector problem by a curve count in either the source-\(\mu\) plane or the two switched hard levels.

---

## 1. Genuine hollow fixture

Use
\[
P(x)=x^3-x
\]
and the twelve pairwise distinct roots
\[
(a_0,a_1,a_2,a_3)=(-8,-6,9,1),
\]
\[
e_{02}=(15,18),\quad
e_{13}=(-11,5),
\]
\[
e_{03}=(-18,-16),\quad
e_{12}=(-13,-3).
\]

Every target-source transition increment is exactly
\[
t_0=1230,
\]
and
\[
p=41\mid1230.
\]

The full hollow / missing-incidence verification and the two literal principal equalities are recorded in the source-\(\mu\)-dominance checkpoint.

All twelve roots lie in one globally root-injective \(p=41\) residue support.

---

## 2. Native same-score equations

For
\[
V(x,y)=P(x)-P(y),
\]
put
\[
T_{ij}=V(e_{ij})-V(c_{ij}),
\]
with
\[
c_{02}=(a_0,a_2),\quad
c_{13}=(a_1,a_3),\quad
c_{03}=(a_0,a_3),\quad
c_{12}=(a_1,a_2).
\]

Modulo \(41\),
\[
T_{02}=T_{13}=T_{03}=T_{12}=0.
\]

Use the four native equations
\[
G_0=T_{02},
\]
\[
G_1=T_{13}-T_{02},\qquad
G_2=T_{03}-T_{02},\qquad
G_3=T_{12}-T_{02}.
\]

At the fixture,
\[
\boxed{
\rank_{\mathbf F_{41}}d(G_0,G_1,G_2,G_3)=4.
}
\tag{1}
\]

---

## 3. Literal principal residuals

Let
\[
\Pi_1
=
\Pi(c_{02},e_{02},c_{13},e_{13}),
\]
\[
\Pi_2
=
\Pi(c_{03},e_{03},c_{12},e_{12})
\]
be the clean cross-multiplied B09 principal residuals from
\`c4-b09-crossed-principal-jacobian-rank.md\`.

At this fixture,
\[
\Pi_1=\Pi_2=0\pmod{41},
\]
and
\[
\boxed{
\rank_{\mathbf F_{41}}
d(G_0,G_1,G_2,G_3,\Pi_1,\Pi_2)=6.
}
\tag{2}
\]

Thus this is a generic native double-principal point, not a principal-Jacobian rank-drop point.

---

## 4. The true switched levels as root functions

Use the exact physical score
\[
h=P(a_1)-P(a_0).
\]

The actual matching-1 and matching-2 switch levels are
\[
\boxed{
t_1
=
h+P(x_{02})-P(x_{13}),
}
\tag{3}
\]
\[
\boxed{
t_2
=
h+P(x_{03})-P(x_{12}),
}
\tag{4}
\]
where \(x_{ij}\) is the start root of the selected physical edge \(e_{ij}\).

At the integer fixture,
\[
h=294,
\qquad
t_1=4974,
\qquad
t_2=-3336.
\]

Modulo \(41\),
\[
(h,t_1,t_2)\equiv(7,13,26).
\tag{5}
\]

These are the genuine scalar coordinates from the three-switch hollow atlas; no surrogate frequency is introduced.

---

## 5. Full switched-level tangent rank on the double-principal carrier

Adjoining \(h\) to the native double-principal system raises rank by one:
\[
\boxed{
\rank
d(G_0,G_1,G_2,G_3,\Pi_1,\Pi_2,h)=7.
}
\tag{6}
\]

Adjoining \(t_1\) then gives
\[
\boxed{
\rank
d(G_0,G_1,G_2,G_3,\Pi_1,\Pi_2,h,t_1)=8.
}
\tag{7}
\]

Finally
\[
\boxed{
\rank
d(G_0,G_1,G_2,G_3,\Pi_1,\Pi_2,h,t_1,t_2)=9.
}
\tag{8}
\]

Therefore the differential of
\[
(t_1,t_2)
\]
restricted to the **native double-principal, fixed-\(h\) tangent space** has rank
\[
\boxed{2.}
\tag{9}
\]

So locally there are two independent switched-level directions left after both B09 principal equations and one physical edge score have been fixed.

---

## 6. Exact no-go

The hoped-for modular implication
\[
\boxed{
H_1=H_2=1,\quad h=h_*
\Longrightarrow
(t_1,t_2)\text{ lies on a bounded-degree curve}
}
\tag{10}
\]
is false at the generic differential level.

In particular one cannot obtain the missing \(p^{-1}\) merely by:

1. imposing both crossed principal equations;
2. projecting to the two switched hard levels;
3. counting \(O(p)\) possible \((t_1,t_2)\)-values.

The image may be two-dimensional.

This is the switched-level analogue of the source-\(\mu\)-dominance no-go.

---

## 7. Why this does not contradict three-scalar recovery

Main proves
\[
(h,t_1,t_2)
\Longrightarrow
M^{o(1)}
\]
complete integer hollow states.

That theorem controls the **physical fibre after all three scalar values are prescribed**.

The present rank calculation concerns the number of possible scalar pairs \((t_1,t_2)\) on a modular double-principal family with \(h\) fixed.

A generically two-dimensional image is perfectly compatible with subpower fibres.

Thus three-scalar recovery removes hidden root multiplicity but does not by itself reduce the support of the switched-level pair.

---

## 8. Consequence for the target-horizontal residual

The double-principal branch has now survived two natural two-dimensional projections:

1. source-horizontal coordinates
   \[
   (M_1,M_2);
   \]
2. switched scalar coordinates
   \[
   (t_1,t_2).
   \]

Therefore the missing cut must retain a genuinely target-horizontal / connector-sensitive observable.

The exact \(\mu\)-slope normal form shows what remains:
\[
\mu(c,d)
=
\frac{4Aq}{q^2-A^2}
-
\frac{V(d)-V(c)}
{(w-y)Q_\kappa(z,x)}.
\]

The second term contains the real crossed connector chord. Discarding it and keeping only source-\(\mu\) or switched scalar values cannot close the branch.

The next useful theorem must couple at least one target-horizontal \(\mu\) factor to one of the twelve switch-shifted connector chords, or route a nonprincipal holonomy before this connector information is projected away.

---

## 9. Scope

This is a finite-field native-prime obstruction. It does **not** claim a characteristic-zero two-dimensional family at fixed exact integer \(t_0\).

Its role is exactly the one needed for the root-scale modular program: at the native measuring prime, double principality does not create a one-dimensional switched-level image.

**Main scalar theorem remains OPEN.**
