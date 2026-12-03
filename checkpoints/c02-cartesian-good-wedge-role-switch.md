# C02 checkpoint 22 — outer-disjoint Cartesian wedges admit a genuine root-private multi-level B04 role-switch

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED role-switch on the outer-disjoint monotone-tail sector. Scalar eighth remains open.

Checkpoint 20 shows that internal re-pairing of each original record cannot
turn C04's endpoint-disjoint Cartesian wedge into an A05 root path.
Checkpoint 21 removes the fixed-level obstruction for genuine cross-record
transitions by extending B04's all-unity voltage to varying exact levels.

The remaining good-sector role-switch can now be constructed explicitly.

> If a C04 wedge \(s-r-u\) has the two outer records \(s,u\) endpoint-disjoint
> from each other as well as from the center \(r\), then on the monotone
> physical tail there is a bounded-choice cross-record re-pairing that
> produces a genuine length-two B04 physical path.  The two crossed records
> share exactly one graph root, all other selected physical roots are
> distinct, and both crossed levels and B04 defects are nonzero.

The original row-normalized Cartesian weight is retained as an external
decoration; the crossed exact levels are allowed to differ.

## 1. Sign classes inside one four-root record

Write one original same-\(t\) record as two positive and two negative roots:
\[
r=(x_1,x_2;\,y_1,y_2),
\]
meaning
\[
P(x_1)+P(x_2)-P(y_1)-P(y_2)=t.
\]
For the role-switch choose one positive center root
\[
x=x_1
\]
as the future common graph root.

Use the two distinct center negative roots
\[
y_1,\qquad y_2
\]
on the two arms.

Let an outer record be
\[
s=(u_1,u_2;\,v_1,v_2).
\]
Because the Cartesian atom is endpoint-disjoint,
\[
\{u_1,u_2,v_1,v_2\}
\cap
\{x_1,x_2,y_1,y_2\}
=
\varnothing.
\tag{1}
\]

## 2. A two-by-two chord lemma

Fix one center chord
\[
(x,y)
\]
with
\[
x\ne y.
\]
For an outer positive-negative chord \((u,v)\), define its gap and cubic
score
\[
g(u,v)=u-v,
\qquad
L(u,v)=P(u)-P(v).
\]
The crossed transition below is B04-generic in the two conditions relevant
here exactly when
\[
g(u,v)\ne x-y,
\tag{2}
\]
\[
L(u,v)\ne P(x)-P(y).
\tag{3}
\]

After deleting the \(O_P(1)\) initial roots below the monotonicity threshold
of the fixed cubic, \(P\) is strictly increasing on the positive physical
tail.

### Lemma
For two distinct positive outer roots \(u_1,u_2\) and two distinct negative
outer roots \(v_1,v_2\), at least one of the four chords
\[
(u_i,v_j)
\]
satisfies both (2) and (3).

### Proof
Assume contrariwise that all four chords are covered by the two bad
relations.

For fixed \(u_i\), the gap equation
\[
u_i-v=x-y
\]
has at most one \(v\); similarly for fixed \(v_j\).  Thus the gap-bad edges
form a matching in \(K_{2,2}\), of size at most two.

Because \(P\) is injective on the tail, for fixed \(u_i\) the score equation
\[
P(u_i)-P(v)=P(x)-P(y)
\]
also has at most one \(v\), and similarly after fixing \(v_j\).  Thus the
score-bad edges form another matching of size at most two.

To cover all four edges of \(K_{2,2}\), both must be perfect matchings and
they must be complementary.  Relabel so the gap matching is
\[
u_1-v_1=u_2-v_2=x-y.
\]
Then
\[
u_1-u_2=v_1-v_2=:d\ne0.
\tag{4}
\]
The complementary score matching gives
\[
P(u_1)-P(v_2)=P(u_2)-P(v_1),
\]
hence
\[
P(u_1)-P(u_2)
=
P(v_2)-P(v_1).
\tag{5}
\]
By strict monotonicity, the left side of (5) has the sign of
\[
u_1-u_2=d,
\]
while the right side has the sign of
\[
v_2-v_1=-d.
\]
Contradiction.  This proves the lemma.

## 3. Build one crossed B04 edge

Choose a chord
\[
(u,v)
\]
from the outer record satisfying (2)--(3).  Define the crossed four-root
transition in native B04 order
\[
\boxed{
e=(D,C,A,B)=(x,u,v,y).
}
\tag{6}
\]

Its exact level is
\[
\begin{aligned}
t_e
&=
P(A)-P(B)-P(C)+P(D)\\
&=
P(v)-P(y)-P(u)+P(x)\\
&=
\bigl(P(x)-P(y)\bigr)
-
\bigl(P(u)-P(v)\bigr).
\end{aligned}
\]
By (3),
\[
\boxed{t_e\ne0.}
\tag{7}
\]

Its native graph and companion gaps are
\[
r_e=C-D=u-x,
\]
\[
j_e=A-B=v-y.
\]
Endpoint-disjointness (1) gives
\[
r_ej_e\ne0.
\]

The B04 ordinary defect is
\[
\begin{aligned}
h_e
&=
j_e-r_e\\
&=
(v-y)-(u-x)\\
&=
(x-y)-(u-v).
\end{aligned}
\]
By (2),
\[
\boxed{h_e\ne0.}
\tag{8}
\]

Thus (6) lies on B04's generic all-unity chart.

## 4. Two different center negative roots give a root-private path

Now let
\[
s=(u_1,u_2;\,v_1,v_2),
\qquad
u=(z_1,z_2;\,w_1,w_2)
\]
be the two outer records of the C04 wedge.

Assume the **outer-disjoint** condition
\[
V(s)\cap V(u)=\varnothing.
\tag{9}
\]

Apply the chord lemma:
- to center chord \((x,y_1)\) and outer record \(s\), choose one good
  outer chord \((u_*,v_*)\);
- to center chord \((x,y_2)\) and outer record \(u\), choose one good
  outer chord \((z_*,w_*)\).

Form
\[
e_s=(x,u_*,v_*,y_1),
\]
\[
e_u=(x,z_*,w_*,y_2)
\]
in the native order (6).

Their selected root supports are
\[
\{x,u_*,v_*,y_1\},
\qquad
\{x,z_*,w_*,y_2\}.
\]
By:
- \(y_1\ne y_2\);
- center/outer endpoint-disjointness;
- outer/outer disjointness (9),

their intersection is exactly
\[
\boxed{\{x\}.}
\tag{10}
\]

Their native graph edges are
\[
x\longleftrightarrow u_*,
\qquad
x\longleftrightarrow z_*.
\]
Therefore, after reversing the first edge, they form a genuine physical
length-two path
\[
\boxed{
u_*\longrightarrow x\longrightarrow z_*.
}
\tag{11}
\]

All four companion roots
\[
v_*,y_1,w_*,y_2
\]
are pairwise distinct and avoid the three graph roots.  Thus the path is
root-private in the exact A05/B04 sense.

## 5. The exact levels are allowed to differ

The two crossed levels are
\[
t_s
=
P(x)-P(y_1)-P(u_*)+P(v_*),
\]
\[
t_u
=
P(x)-P(y_2)-P(z_*)+P(w_*).
\]
Both are nonzero, but in general
\[
t_s\ne t_u.
\]

This is not an obstruction after checkpoint 21.

For the oriented path (11), the exact all-unity first-lift coordinate is
\[
\boxed{
\mathcal V_{\rm multi}
=
-
t_s\frac{r_s}{h_s}
+
t_u\frac{r_u}{h_u}.
}
\tag{12}
\]

No assertion
\[
p\mid t_s,\quad p\mid t_u
\]
is made.  The original first prime \(p\) remains only part of the Cartesian
wedge provenance / B09 phase data.

## 6. Bounded-choice and weight preservation

There are only finitely many choices:
- two possible positive center roots;
- the two center negative roots can be assigned to the two arms in two
  orders;
- four positive-negative chords in each outer record.

Choose any deterministic lexicographic rule among the admissible choices
from the chord lemma.  Thus every good Cartesian wedge receives one crossed
path with no summation loss.

The C04 Cartesian wedge carries its original exact product weight
\[
\boxed{
\frac1{N_g^2N_hN_k}.
}
\tag{13}
\]
The role-switch does not replace this factor by crossed-row populations.
Keep:
- the three original full records \((s,r,u)\);
- their row colors;
- the unused physical roots;
- the original C02 codes

as an external Hilbert decoration of the crossed path.

With this decoration the map is injective by construction.  Forgetting the
decoration is not required for B04's local voltage calculation.

## 7. The only remaining support obstruction is outer overlap

On the monotone tail, center/outer disjointness already supplied by C04 is
enough to avoid:
- zero crossed graph gap;
- zero crossed companion gap;
- zero crossed exact level;
- zero B04 defect,

after the bounded chord choice.

Thus the good-sector conversion fails only if
\[
\boxed{
V(s)\cap V(u)\ne\varnothing,
}
\tag{14}
\]
or if one insists on deleting the \(O_P(1)\) small roots below the monotone
tail without assigning them to the existing rooted exceptional sector.

Equation (14) is exactly a repeated physical-root concentration among the
two outer records.

## 8. Consequence for C04 checkpoint 12

C04 proves a cross-code Cartesian wedge mass
\[
\mathcal P_{\rm cross}
\ge
n^{2+2\eta-o(1)}
\]
in a supercritical cell.

Checkpoint 22 gives the precise dichotomy needed for its successor:

\[
\boxed{
\begin{array}{l}
\text{either a positive weighted portion lies on outer-disjoint wedges,}\\
\text{hence on genuine root-private length-two multi-level B04 paths;}\\
\text{or the Cartesian mass is concentrated on wedges whose two}\\
\text{outer records share an additional physical root.}
\end{array}
}
\tag{15}
\]

The second branch is now the exact weighted repeated-root quantity that must
be compared with A05's already-paid shared-root covariance bounds.

## 9. Successor

Quantify the outer-overlap branch with the original product weight
\[
1/(N_g^2N_hN_k).
\]

If it is paid, the outer-disjoint cross-code wedge mass transfers to the
root-private multi-level path family of checkpoint 22.  Then compare many
such paths by their exact voltage (12), retaining the external C02
\[
(J,\Delta\Sigma,\Delta\Tau)
\]
decoration.

No scalar-eighth closure is claimed.
