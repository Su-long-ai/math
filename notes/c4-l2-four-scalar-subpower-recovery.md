# C4 / ℓ=2: one physical edge score plus the three switches has subpower full fibre

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** PROVED exact (M^{o(1)}) recovery of the full twelve-root hollow state from four genuine scalar coordinates ((h,t_0,t_1,t_2)). No mode-alignment, curl, prime, character, or finite-field input is needed.

This checkpoint uses the exact incidence-grid notation and the uniform exact
binary cubic sum/difference fibre theorem already integrated on main.

It is a stronger arithmetic coordinate compression than the previous
nine-output generic recovery: on the hollow twelve-score-distinct carrier,
one physical edge score and the three genuine rectangle-switch levels already
determine the entire root state with subpower multiplicity.

---

## 1. Score coordinates and switch formulas

Normalize
[
v_0=0,qquad
v_1=h,qquad
v_2=h+r,qquad
v_3=h+s.
	ag{1}
]

Use the matching columns
[
m=0:01|23,qquad
m=1:02|13,qquad
m=2:03|12.
]

For edge (ij), write
[
(x_{ij},y_{ij})
]
for the selected ordered root pair from physical vertex (i) to (j).

The exact switched levels are
[
t_0=h+r+P(x_{01})-P(x_{23}),
	ag{2}
]
[
t_1=h+P(x_{02})-P(x_{13}),
	ag{3}
]
[
t_2=h+P(x_{03})-P(x_{12}).
	ag{4}
]

All twelve incidence **scores** are pairwise distinct on the retained hollow
lift.

---

## 2. (h,t_1) recover the two starting roots in matching (02|13)

Equation (3) gives
[
oxed{
P(x_{13})-P(x_{02})=h-t_1.
}
	ag{5}
]

The right side is nonzero.

Indeed, if (h=t_1), then
[
P(x_{13})=P(x_{02}),
]
contradicting twelve-score distinctness because (x_{13}) and (x_{02})
occupy two different incidence slots.

For every fixed nonzero cubic difference, the true binary chord fibre has
size
[
M^{o(1)}.
]
Therefore
[
oxed{
(h,t_1)
Longrightarrow
M^{o(1)}
	ext{ choices for }(x_{02},x_{13}).
}
	ag{6}
]

Similarly, (4) gives the nonzero difference
[
oxed{
P(x_{12})-P(x_{03})=h-t_2,
}
	ag{7}
]
and hence
[
oxed{
(h,t_2)
Longrightarrow
M^{o(1)}
	ext{ choices for }(x_{03},x_{12}).
}
	ag{8}
]

Thus the four start roots in the two compared matching columns already have
only subpower multiplicity.

---

## 3. The physical-gradient identities recover the four terminal roots

The physical edge scores satisfy
[
d_{02}-d_{12}=h,
qquad
d_{03}-d_{13}=h.
	ag{9}
]

Expanding the first equation,
[
igl(P(y_{02})-P(x_{02})igr)
-
igl(P(y_{12})-P(x_{12})igr)
=
h,
]
so
[
oxed{
P(y_{02})-P(y_{12})
=
h+P(x_{02})-P(x_{12}).
}
	ag{10}
]

The right side is again nonzero: otherwise two distinct incidence slots
(y_{02},y_{12}) would have the same score.

Hence, after the start roots are fixed, the nonzero binary chord theorem gives
[
M^{o(1)}
]
choices for
[
(y_{02},y_{12}).
	ag{11}
]

Likewise
[
oxed{
P(y_{03})-P(y_{13})
=
h+P(x_{03})-P(x_{13})

e0,
}
	ag{12}
]
so
[
(y_{03},y_{13})
]
also has only
[
M^{o(1)}
]
choices.

Consequently
[
oxed{
(h,t_1,t_2)
Longrightarrow
M^{o(1)}
	ext{ choices for all eight roots in columns }1,2.
}
	ag{13}
]

No pair-sum exceptional score is needed; only nonzero cubic difference
fibres are used.

---

## 4. The eight recovered roots determine (r,s)

From the recovered edge pairs,
[
r=d_{12}=P(y_{12})-P(x_{12}),
	ag{14}
]
[
s=d_{13}=P(y_{13})-P(x_{13}).
	ag{15}
]

The same roots must satisfy
[
d_{02}=h+r,qquad
d_{03}=h+s;
]
these are now only consistency checks and can only delete candidates.

Thus
[
r, s, s-r
]
are determined with subpower ambiguity by ((h,t_1,t_2)).

---

## 5. The third switch recovers the remaining matching column

With (r) now known, (2) becomes
[
oxed{
P(x_{23})-P(x_{01})
=
h+r-t_0.
}
	ag{16}
]

Again the right side is nonzero by twelve-score distinctness. Therefore
[
(x_{01},x_{23})
]
has only
[
M^{o(1)}
]
choices.

Finally
[
P(y_{01})-P(x_{01})=h
e0,
	ag{17}
]
and
[
P(y_{23})-P(x_{23})=s-r
e0
	ag{18}
]
on the four-distinct physical-position carrier.

Each fixed start root has only (O_P(1)) algebraic terminal roots, and the
uniform nonzero chord fibre is also (M^{o(1)}).

Therefore the last four roots have only subpower total multiplicity.

Combining all steps:
[
oxed{
(h,t_0,t_1,t_2)
Longrightarrow
M^{o(1)}
	ext{ full twelve-root hollow lifts.}
}
	ag{19}
]

The same bound holds after any root-role, privacy, hard-dyad, high-book,
derivative-regular or Ceva/switch-critical restriction.

---

## 6. Every alternative physical edge may serve as (h)

The proof used edge (01) only for notation.

By permuting the four physical vertices and the three perfect matchings, the
same argument shows:

> fix any one of the six nonzero physical edge scores, together with the
> three genuine opposite-block switched levels; the full twelve-root state
> has (M^{o(1)}) fibre.

Thus the coordinate can be chosen adaptively from whichever physical edge
has the strongest retained scalar/book information, provided the choice is
made from the fixed finite six-edge menu.

---

## 7. Relation to the high-book core

Every unresolved short code already satisfies
[
R_h
ge
|mathcal D^circ_{a,b}(h)|
>
M^{-o(1)}rac U{sqrt n}
	ag{20}
]
for all six physical edges, while on the minimal bad switch-closed core
[
R_{t_0}asymp U,qquad
R_{t_1},R_{t_2}ge U.
	ag{21}
]

Hence a surviving code is now a subpower lift of four **simultaneously
popular genuine scalar coordinates**
[
oxed{
h, t_0, t_1, t_2.
}
	ag{22}
]

This is a stronger scalar-side compression than the earlier
six-scalar/high-book support statement: no additional raw curl coordinate is
needed to recover the roots once these four exact integers are known.

It does not by itself bound the number of occupied quadruples (22).

---

## 8. New exact counting target

Let
[
mathcal Q_U
=
left{
(h,t_0,t_1,t_2):
egin{array}{l}
	ext{some retained hollow C4 realizes them},\
R_hge M^{-o(1)}U/sqrt n,\
R_{t_0}asymp U, R_{t_1},R_{t_2}ge U
end{array}
ight}.
]

Equation (19) gives
[
oxed{
mathcal I_2^{m hp}(U)
le
M^{o(1)}|mathcal Q_U|.
}
	ag{23}
]

Thus the entire (ell=2) positive branch is reduced to the genuine
four-scalar support estimate
[
oxed{
|mathcal Q_U|
ll
M^{o(1)}nU^2.
}
	ag{24}
]

A product of the four separate high-level support bounds is far too weak.
The next theorem must exploit the fact that these four popular scalars arise
from the same twelve-root switch geometry.

The centered two-star kernel and the switch-weighted score--Ceva operator are
two ways to attack exactly this correlated support problem.

---

## 9. Consequence for critical-lane bookkeeping

Since (19) holds before imposing either critical condition, the tangent-Ceva
and switch-grid rank-drop branches no longer have hidden physical root
multiplicity after the four scalar coordinates are fixed.

Therefore their role is purely to **cut the occupied four-scalar support**.
A future critical-lane theorem does not need another root-recovery Jacobian.

This also explains why the two-valued last-root mode-alignment lemma is local
rather than the final global saving: the full positive carrier has the much
stronger arithmetic recovery (19), but still needs a correlated count of its
four scalar coordinates.

**Main scalar theorem remains OPEN.**
