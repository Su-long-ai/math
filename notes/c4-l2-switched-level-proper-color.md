# C4 / ℓ=2: the companion switched level is a subpower-proper edge color

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** PROVED exact switched-level codegree theorem. In the parallel-transition graph at original level (t_0), fixing one transition and the companion switch (t_1) leaves only (M^{o(1)}) possible opposite transitions which can occur in a twelve-score-distinct hollow C4. Therefore the (t_1)-coloring has subpower maximum degree. This pays the entire short branch whenever the hard-level support has size at most (M^{-o(1)}sqrt{nU}).

This strengthens
`c4-l2-parallel-b09-transitions-at-original-switch.md`
without using B09.

---

## 1. Fix one transition (E_{02})

Use the matching-0 roots
[
a_0,a_1,a_2,a_3
]
and physical cross-edge pairs
[
e_{02}=(x_{02},y_{02}),
qquad
e_{13}=(x_{13},y_{13}).
]

The first transition is
[
E_{02}=(c_{02},e_{02}),
qquad
c_{02}=(a_0,a_2).
]

Assume (E_{02}) is completely fixed.

Thus
[
a_0,a_2,x_{02},y_{02}
]
and its common increment (t_0) are known.

Let the opposite candidate transition be
[
E_{13}=(c_{13},e_{13}),
qquad
c_{13}=(a_1,a_3).
]

---

## 2. The switch (t_1) fixes one nonzero chord between (a_1) and (x_{13})

The exact matching-1 switch identity is
[
t_1
=
h+P(x_{02})-P(x_{13}),
]
while the matching-0 base roots give
[
h=P(a_1)-P(a_0).
]

Therefore
[
oxed{
P(a_1)-P(x_{13})
=
t_1+P(a_0)-P(x_{02}).
}
	ag{1}
]

For fixed (E_{02}) and fixed exact (t_1), the right side is fixed.

It is **nonzero** on the twelve-score-distinct hollow carrier.

Indeed zero would give
[
P(a_1)=P(x_{13}),
]
but (a_1) and (x_{13}) are two different incidence slots at the same
physical vertex (1), belonging to two distinct translate blocks.  The
canonical hollow lift requires all twelve incidence scores to be distinct.

Hence the nonzero cubic chord fibre theorem gives
[
oxed{
M^{o(1)}
	ext{ possibilities for }(a_1,x_{13}).
}
	ag{2}
]

---

## 3. The same switch independently fixes the terminal pair (a_3,y_{13})

At physical vertices (2,3),
[
P(a_3)-P(a_2)=v_3-v_2=s-r.
]

The matching-1 block relation also gives
[
t_1
=
(s-r)+P(y_{02})-P(y_{13}).
]

Therefore
[
oxed{
P(a_3)-P(y_{13})
=
t_1+P(a_2)-P(y_{02}).
}
	ag{3}
]

Again the right side is fixed by (E_{02}) and (t_1).

It is nonzero: equality
[
P(a_3)=P(y_{13})
]
would identify two distinct incidence scores at physical vertex (3).

Thus
[
oxed{
M^{o(1)}
	ext{ possibilities for }(a_3,y_{13}).
}
	ag{4}
]

Combining (2) and (4),
[
oxed{
deg_{t_1}(E_{02})
le
M^{o(1)}.
}
	ag{5}
]

No use has been made of the B09 phase, a prime, or the remaining two edge
pairs.

The same bound holds with the roles reversed, so the (t_1)-colored
bipartite adjacency has subpower row and column degrees.

---

## 4. The other opposite pairing has the same property

For
[
E_{03},E_{12}
]
the identical argument with the matching-2 switch gives
[
oxed{
deg_{t_2}(E_{03})
le
M^{o(1)}.
}
	ag{6}
]

By permuting the three perfect matchings, every orientation has the analogous
subpower-proper companion-switch coloring.

---

## 5. Counting consequence on one (t_0)-level

Let
[
mathscr E_{t_0}
]
be the retained fixed-(t_0) transition set and let
[
N_{t_0}=|mathscr E_{t_0}|.
]

Let
[
mathcal T_U={t:R_tge U},
qquad
H=|mathcal T_U|.
]

On the switch-closed minimal bad core,
[
t_1inmathcal T_U.
]

For every fixed vertex (E_{02}) and every fixed color (t_1), (5) gives
only (M^{o(1)}) opposite transitions.  Therefore
[
oxed{
e(mathscr G_{t_0}^{02|13})
le
M^{o(1)}H N_{t_0}.
}
	ag{7}
]

Since a transition is an ordered pair of true chord states with exact score
difference (t_0),
[
N_{t_0}le M^{o(1)}R_{t_0}.
]
On the dyad (R_{t_0}asymp U),
[
oxed{
e(mathscr G_{t_0}^{02|13})
le
M^{o(1)}HU.
}
	ag{8}
]

By the subpower completion theorem from one parallel transition pair, the
same upper holds for the number of hollow C4 codes at this exact (t_0).

---

## 6. Sum over the original hard dyad

Let
[
mathcal T_U^{(0)}
=
{t_0:Ule R_{t_0}<2U}
]
and put
[
H_0=|mathcal T_U^{(0)}|le H.
]

Summing (8),
[
oxed{
mathcal I_2^{m hp}(U)
le
M^{o(1)}H H_0 U
le
M^{o(1)}H^2U.
}
	ag{9}
]

Therefore the desired short-code target
[
mathcal I_2^{m hp}(U)
ll
M^{o(1)}nU^2
]
holds whenever
[
oxed{
H
le
M^{-o(1)}sqrt{nU}.
}
	ag{10}
]

This is a purely positive characteristic-zero theorem.

---

## 7. New residual: only superwide hard-level support

Any surviving (ell=2) counterexample must now satisfy
[
oxed{
|{t:R_tge U}|
>
M^{-o(1)}sqrt{nU}.
}
	ag{11}
]

Since every unresolved hard dyad already has
[
Ugg n^{1+delta-o(1)}
]
in a fixed-power contradiction, (11) forces polynomially many exact hard
levels.

At the top scale (Uasymp n^2), it means
[
H>n^{3/2-o(1)}.
]

At lower hard levels it gives the sharper threshold
[
H>n^{1+delta/2-o(1)}
]
when (Uasymp n^{1+delta}).

Thus the short branch has been reduced from arbitrary private rectangles to a
**superwide exact hard-level support inverse problem**.

---

## 8. Relation to the centered score decomposition

The earlier scalar-principal estimate paid that principal direction for
[
Hle n^{3/2-o(1)}.
]

The new switched-color theorem is stronger away from the top:
[
Hlesqrt{nU}
]
already pays the **entire** C4 population, without assuming a centered
covariance estimate.

Hence the centered/Ceva machinery is now needed only after the positive
support has crossed the genuinely wide threshold (11).

This is exactly where the Singer support model lives, so any further gain
must use the real cubic structure of the wide hard-level set.

---

## 9. Strongest successor

Attack the superwide branch (11).

The available same-carrier structure now includes:

- one bank-first root-injective (pasymp n), (pmid t_0);
- twelve switch-shifted connector chords;
- two root-disjoint parallel B09 transition pairs;
- broad local ((H,K)) triangle labels;
- the centered hard-level covariance;
- and the exact proper switch coloring above.

A useful inverse theorem needs only save a fixed power on this superwide
hard-level support.  No generic private-C4 geometry remains.

**Main scalar theorem remains OPEN.**
