# C4 / B09: the two crossed ladders already carry literal transverse native levels

**Branch:** \`research/c4-l2-positive-closure-20261204\`  
**Status:** PROVED exact identification of the transverse score increments in the two root-disjoint C4 B09 rectangles and exact transposition of the literal holonomy. For the first pairing the horizontal increment is \(d_{23}-h\); for the second it is \(-(h+d_{23})\). Thus the existing two-native-prime theorem, whose second prime is attached to the transverse rectangle increment, is already typed to the same eight-root C4 cell. A new all-twelve-root companion-switch construction is not algebraically necessary for the second-prime measurement; the remaining gate is density/marked-completion on the C4 edge subset.

This continues
\`c4-l2-parallel-b09-transitions-at-original-switch.md\`,
\`support-two-native-root-scale-primes-on-transverse-score-shifts.md\`, and
\`c4-b09-two-principal-generic-codim2.md\`.

---

## 1. Physical score coordinates

Use
\[
v_0=0,\qquad
v_1=h,\qquad
v_2=h+r,\qquad
v_3=h+s,
\]
and
\[
d_{ij}=v_j-v_i.
\]

Hence
\[
d_{02}=h+r,\qquad
d_{13}=s,
\]
\[
d_{03}=h+s,\qquad
d_{12}=r,
\]
and
\[
d_{23}=s-r.
\tag{1}
\]

Fix the original matching level
\[
D=t_0.
\]

For every cross edge \(ij\in\{02,13,03,12\}\), the four-record atlas gives
a true fixed-\(D\) transition
\[
E_{ij}=(c_{ij},e_{ij}),
\]
where
\[
d(e_{ij})-d(c_{ij})=D
\tag{2}
\]
and the target physical chord \(e_{ij}\) has exact score \(d_{ij}\).

Therefore
\[
d(c_{ij})=d_{ij}-D.
\tag{3}
\]

---

## 2. First root-disjoint B09 rectangle

Take
\[
E_{02}=(c_{02},e_{02}),
\qquad
E_{13}=(c_{13},e_{13}).
\]

Their vertical increment is
\[
D.
\]

The source-horizontal exact score difference is
\[
\begin{aligned}
\Delta_1
&=
d(c_{13})-d(c_{02})\\
&=
(d_{13}-D)-(d_{02}-D)\\
&=
s-(h+r)\\
&=
\boxed{d_{23}-h}.
\end{aligned}
\tag{4}
\]

The target-horizontal difference is the same:
\[
d(e_{13})-d(e_{02})
=
d_{13}-d_{02}
=
\Delta_1.
\tag{5}
\]

Thus the same four chord states form the exact score rectangle
\[
\begin{array}{ccc}
c_{02}&\xrightarrow{\ \Delta_1\ }&c_{13}\\
\downarrow D&&\downarrow D\\
e_{02}&\xrightarrow{\ \Delta_1\ }&e_{13}.
\end{array}
\tag{6}
\]

All eight physical roots are pairwise distinct on the retained hollow C4.

---

## 3. Second root-disjoint B09 rectangle

Likewise
\[
E_{03}=(c_{03},e_{03}),
\qquad
E_{12}=(c_{12},e_{12})
\]
has horizontal increment
\[
\begin{aligned}
\Delta_2
&=
d(c_{12})-d(c_{03})\\
&=
d_{12}-d_{03}\\
&=
r-(h+s)\\
&=
\boxed{-(h+d_{23})}.
\end{aligned}
\tag{7}
\]

So its score rectangle is
\[
\begin{array}{ccc}
c_{03}&\xrightarrow{\ \Delta_2\ }&c_{12}\\
\downarrow D&&\downarrow D\\
e_{03}&\xrightarrow{\ \Delta_2\ }&e_{12}.
\end{array}
\tag{8}
\]

Again the same eight roots support both directions.

---

## 4. Literal holonomy transposes to its reciprocal

For any clean four-state score rectangle
\[
(a,b;a',b')
\]
write the gauge-free B09 holonomy in the vertical orientation as
\[
\boxed{
\mathcal H_{\rm vert}
=
\frac{
\varphi(a,b)\varphi(a',b')
}{
\varphi(a,a')\varphi(b,b')
}.
}
\tag{9}
\]

If the same rectangle is read horizontally, its holonomy is
\[
\mathcal H_{\rm hor}
=
\frac{
\varphi(a,a')\varphi(b,b')
}{
\varphi(a,b)\varphi(a',b')
}.
\]

Therefore
\[
\boxed{
\mathcal H_{\rm hor}
=
\mathcal H_{\rm vert}^{-1}
}
\tag{10}
\]
as an exact rational identity before reduction modulo any prime.

No B09 formula is changed and no gauge comparison is needed.

---

## 5. Exact two-native typing

Suppose the first rectangle (6) carries two independent root-scale marks
\[
p\mid D,
\qquad
q\mid\Delta_1,
\qquad
p\nmid\Delta_1,
\qquad
q\nmid D,
\tag{11}
\]
with all eight roots globally root/score injective at both primes.

Then

- modulo \(p\), (6) is the ordinary vertical native B09 cell;
- modulo \(q\), the **same four chord states** read horizontally form a
  native B09 cell;
- the two B09 holonomies are the same rational quantity up to inversion by
  (10).

Thus the two-native-prime theorem is type-correct on this exact C4
subconfiguration:
\[
\boxed{
p\text{ measures the original axis,}\qquad
q\text{ measures the transverse axis.}
}
\tag{12}
\]

The same statement holds for (8) with
\[
q\mid\Delta_2.
\]

---

## 6. Relation to the existing global two-prime supplier

The repository's global theorem
\[
\texttt{support-two-native-root-scale-primes-on-transverse-score-shifts.md}
\]
starts from two true four-root records at one common exact level \(t\) and
produces
\[
p\mid t,\qquad q\mid h
\]
where \(h\) is the difference of their upper integer pair scores.

For the C4 atlas pair
\[
(q_{02}^{(0)},q_{13}^{(0)}),
\]
that theorem's transverse \(h\) is exactly
\[
\Delta_1=d_{23}-h.
\]

For
\[
(q_{03}^{(0)},q_{12}^{(0)}),
\]
it is exactly
\[
\Delta_2=-(h+d_{23}).
\]

So no new algebraic identification of the second native direction is
required.

---

## 7. What remains: a smaller marked-completion gate

The global two-prime theorem does **not** automatically imply that a
power-rich restricted hollow-C4 edge set contains the same proportion of
doubly marked rectangles.

That density-retention issue remains real.

However the required marked object is now only one of the two **eight-root
B09 rectangles**, not all twelve roots and not an independently reconstructed
companion-switch C4 orientation.

A sufficient marked-completion theorem is:

> if a superwide fixed-\(D\) hollow-C4 graph carries excessive mass on the
> pairing \(E_{02}\sim E_{13}\), then after the bank-first \(p\mid D\)
> localization one may retain a subpower fraction of those actual C4 edges
> together with a second bank mark
> \[
> q\mid d(c_{13})-d(c_{02})
> \]
> and global \(q\)-injectivity on the eight roots of that pairing.

This is strictly weaker than requiring all twelve roots to survive an
independent \(q\)-mask or requiring \(q\mid t_1\).

---

## 8. Conditional payoff

Once such a doubly marked C4 edge is available, the exact same rectangle can
be split at the second prime:

- if its horizontal \(q\)-B09 mode is nonprincipal, one has a genuine
  nonprincipal measurement on the same physical edge;
- if it is principal at both \(p\) and \(q\), the same cleared holonomy
  numerator is divisible by two independent root-scale native primes, and
  the two-prime principal inverse/attached-selector ledger can be applied
  without changing physical roots.

The principal-at-both case is not claimed closed here; the point is that the
second prime now lands on the **same literal holonomy**, not on an auxiliary
surrogate.

---

## 9. Zero transverse increments

The exceptional lanes
\[
\Delta_1=0
\quad\text{or}\quad
\Delta_2=0
\]
are exact physical score relations
\[
h=d_{23}
\quad\text{or}\quad
h=-d_{23}.
\]

They are separate bounded-complexity score-collision sectors and should be
paid before invoking the two-native theorem, exactly as the global theorem
removes \(h=0\).

No assertion that they carry the superwide residual is made here.

---

## 10. Successor

The highest-value remaining second-prime task is now a **restricted
eight-root marked-completion theorem** for the actual C4 edge set.

One should not spend another round trying to prove
\[
q\mid t_1
\]
on all twelve roots.

The old global two-native theorem already has the correct second integer
direction; only its positive mass comparison to the superwide hollow-C4
subgraph is missing.

**Main scalar theorem remains OPEN.**
