# C4 / ℓ=2: all twelve switch-shifted connector chords on the incidence grid

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** PROVED exact connector ledger. Each matching column supplies four switch-shifted cross chords in addition to its two physical matching chords. Thus every hollow C4 carries three genuine four-root (K_4) difference charts, giving twelve redundant physical-to-switch connectors. The three-scalar recovery used only two of them.

Use the (4	imes3) incidence grid
[
r_{i,m},
qquad
0le ile3,quad 0le mle2,
]
with matchings
[
m=0:01|23,qquad
m=1:02|13,qquad
m=2:03|12.
]

For each matching (m), let its two block offsets be
[
b_m^-,qquad b_m^+,
]
oriented so that
[
t_m=b_m^+-b_m^-.
]

If physical vertex (i) belongs to the first matching edge and (j) to the
opposite matching edge, then
[
P(r_{i,m})=v_i-b_m^-,
qquad
P(r_{j,m})=v_j-b_m^+.
]
Therefore
[
oxed{
P(r_{j,m})-P(r_{i,m})
=
(v_j-v_i)-t_m.
}
	ag{1}
]

Hence every cross edge of the matching partition gives a genuine chord equal
to one physical score difference shifted by the switched level.

---

## 1. Column (m=0:01|23)

Orient from ({0,1}) to ({2,3}).  The two within-block chords are
[
d_{01}=h,
qquad
d_{23}=s-r.
]

The four cross chords are
[
oxed{
egin{aligned}
d_{02}-t_0&=h+r-t_0,\
d_{03}-t_0&=h+s-t_0,\
d_{12}-t_0&=r-t_0,\
d_{13}-t_0&=s-t_0,
end{aligned}}
	ag{2}
]
up to the fixed orientation convention if the second block is reversed.

All six numbers in the corresponding oriented column are nonzero genuine
cubic differences on the twelve-score-distinct carrier.

---

## 2. Column (m=1:02|13)

Orient from ({0,2}) to ({1,3}).

The within-block physical chords are
[
d_{02}=h+r,
qquad
d_{13}=s.
]

The four cross chords are
[
oxed{
egin{aligned}
d_{01}-t_1&=h-t_1,\
d_{03}-t_1&=h+s-t_1,\
-d_{12}-t_1&=-r-t_1,\
d_{23}-t_1&=s-r-t_1.
end{aligned}}
	ag{3}
]

In particular the first line is the connector used in the three-scalar
recovery.

---

## 3. Column (m=2:03|12)

Orient from ({0,3}) to ({1,2}).

The within-block physical chords are
[
d_{03}=h+s,
qquad
d_{12}=r.
]

The four cross chords are
[
oxed{
egin{aligned}
d_{01}-t_2&=h-t_2,\
d_{02}-t_2&=h+r-t_2,\
-d_{13}-t_2&=-s-t_2,\
-d_{23}-t_2&=r-s-t_2.
end{aligned}}
	ag{4}
]

Again every displayed value is a nonzero genuine cubic difference.

---

## 4. Three genuine four-root (K_4) difference charts

For each fixed (m), the four incidence scores
[
P(r_{0,m}),ldots,P(r_{3,m})
]
are pairwise distinct.

Their six pairwise differences are exactly

- the two physical matching-edge scores; and
- the four switch-shifted cross scores in (2), (3), or (4).

Thus:
[
oxed{
	ext{each matching column is a true four-root }K_4
	ext{ inside the full cubic difference support }V.
}
	ag{5}
]

The three columns are root-disjoint because the selected hollow lift has
twelve distinct incidence roots.

This is stronger than the statement that
[
h-t_1, h-t_2in V.
]

---

## 5. Redundant connector choice for centered/inverse arguments

Every unresolved code has all six physical edge scores in the high proper-book
sector,
[
R_{d_{ij}}
gtrsim
U/sqrt n,
]
and all three switched levels in the hard sector,
[
R_{t_m}gtrsim U.
]

Equations (2)--(4) give twelve exact connectors between those two popular
scalar structures and the true difference support.

Therefore a future two-center or inverse argument may choose, from a fixed
finite menu, whichever connector has the best

- residue injectivity;
- ordinary-defect spread;
- resultant nondegeneracy;
- Cayley/Kummer label;
- or divisor attachment.

No polynomial factor is lost by this adaptive choice.

In particular, if one connector is trapped in a paid algebraic/degenerate
lane, one may move to another of the twelve before abandoning the physical
C4 carrier.

---

## 6. Two-column atlas relation

Comparing columns (1) and (2), the start-root connectors give
[
t_2-t_1
=
P(x_{13})+P(x_{03})
-P(x_{02})-P(x_{12}).
	ag{6}
]

The terminal-root gradient identities give a second four-root record at the
same exact level (t_2-t_1).

Thus the eight roots in columns (1,2) contain two genuine four-root records
on one common exact nonzero level whenever (t_1
e t_2).

This is the positive same-root atlas behind the earlier
[
N_{m hollow}(t_0,t_1,t_2)
ll
M^{o(1)}R_{t_2-t_1}
]
bound.

If (t_1=t_2), the two distinct start connectors in (3)--(4) give an exact
zero-level four-root relation and should be routed separately; it is not
silently treated as a nonzero chord fibre.

---

## 7. Successor

The three-scalar recovery reduces the score-side count to one localized
hard-level convolution.  The present connector ledger shows that the
corresponding physical state carries eleven additional true chord relations
which that positive convolution forgets.

The highest-value successor is therefore a **connector-preserving centered
inverse theorem**:

> if the localized centered hard-level convolution is too large, select one
> of the twelve connector chords on a positive fraction of the mass and force
> either a nonprincipal Cayley/B09 mode or a bounded-degree characteristic-zero
> carrier.

A proof that first discards all twelve connector identities cannot
distinguish the Singer support model.

**Main scalar theorem remains OPEN.**
