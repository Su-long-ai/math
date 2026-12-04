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


---

## 10. Strengthening: (t_0) is not needed for root recovery

Section 5 used (t_0) to recover the last matching column.  That is
unnecessary once the uniform nonzero cubic chord fibre is used directly.

From Sections 2--4,
[
(h,t_1,t_2)
]
already determine, with (M^{o(1)}) multiplicity,

- all eight roots in columns (1,2);
- the physical scores
  [
  r=d_{12},qquad s=d_{13};
  ]
- hence the remaining matching-(0) edge scores
  [
  d_{01}=h,qquad d_{23}=s-r.
  ]

Both are nonzero on the four-distinct physical-position carrier.

Therefore the ordered edge (01) has only
[
M^{o(1)}
]
true root-pair lifts, and independently edge (23) has only
[
M^{o(1)}
]
true root-pair lifts.

Once those four roots are chosen, the third switched level is no longer free:
[
oxed{
t_0
=
h+r+P(x_{01})-P(x_{23}).
}
	ag{25}
]

Hence
[
oxed{
(h,t_1,t_2)
Longrightarrow
M^{o(1)}
	ext{ full twelve-root hollow states, including }t_0.
}
	ag{26}
]

So the genuine minimal scalar coordinate set is only **three exact integers**.

---

## 11. Exact one-center degree-square reduction

Let
[
mathcal T_U
=
{t:R_tge U}
]
for the two switched levels retained on the minimal bad core, and put
[
T= M^{-o(1)}U/sqrt n.
]

Choose edge (01) as the physical score (h).  Every surviving code has
[
R_hge T.
	ag{27}
]

Moreover (5) and (7) imply the literal chord incidences
[
oxed{
h-t_1in V,
qquad
h-t_2in V,
}
	ag{28}
]
where (V) is the full nonzero genuine cubic difference support.

Define
[
d_U(h)
=
#{tinmathcal T_U:h-tin V}.
	ag{29}
]

By (26), each scalar triple ((h,t_1,t_2)) has only (M^{o(1)}) physical
lifts.  Therefore
[
oxed{
mathcal I_2^{m hp}(U)
le
M^{o(1)}
sum_{h:R_hge T}
d_U(h)^2.
}
	ag{30}
]

This is a purely scalar sufficient upper which nevertheless came from the
full twelve-root arithmetic.

Using
[
1_V(v)le r(v),
]
put
[
F_U(h)
=
sum_{tinmathcal T_U}r(h-t).
	ag{31}
]
Then
[
d_U(h)le F_U(h),
]
so
[
oxed{
mathcal I_2^{m hp}(U)
le
M^{o(1)}
sum_{h:R_hge T}
F_U(h)^2.
}
	ag{32}
]

Thus the short positive target follows from the localized two-center estimate
[
oxed{
sum_{h:R_hge U/sqrt n}
left(
sum_{t:R_tge U}r(h-t)
ight)^2
ll
M^{o(1)}nU^2.
}
	ag{33}
]

The threshold constants/dyadic upper cut can be restored without changing
the scale.

---

## 12. Why (33) is exactly the support-level obstruction

The Singer perfect-difference model has

- (r(v)=1) on every nonzero difference;
- (R_tasymp n^2) on every nonzero scalar;
- (Uasymp n^2).

Then
[
F_U(h)asymp n^2
]
for (asymp n^2) values of (h), so the left side of (33) is
[
asymp n^6,
]
whereas
[
nU^2asymp n^5.
]

Thus (33) fails by exactly the already-known factor (n) in the abstract
perfect-difference model.

This is useful: the entire Singer no-go has now been localized to one explicit
degree-square quantity.  There is no additional hidden root multiplicity.

---

## 13. Relation to the centered hard-level kernel

The function in (31) is exactly the hard-level/chord convolution appearing in
the main two-center audit:
[
F_U(s)=sum_{tinmathcal T_U}r(s-t).
]

Its full square norm is
[
sum_sF_U(s)^2
=
sum_{t,t'inmathcal T_U}R_{t'-t},
	ag{34}
]
whose rank-one principal part is normalization-forced.

Equation (32) shows that the private-(C_4) short branch requires the same
correlation, but **localized to physical scores (h) which themselves have
large (R_h)**.

Therefore the latest unified centered main frontier is not merely analogous
to the C4 problem.  After the three-scalar recovery it is literally the same
hard-level/chord convolution, with one extra physical high-(R_h) mask.

A purely positive proof of (33) cannot work in the Singer model.  The missing
gain must come from the real cubic labels/holes/centered Ceva structure before
the positive collapse (31)--(34).

This gives an exact score-side bridge between the short private-C4 branch and
the long two-center branch.


---

## 14. Exact centered decomposition of the localized degree-square

Let
[
mathcal T_U={t:R_tge U},
qquad
F_U(s)=sum_{tinmathcal T_U}r(s-t).
]

In the ordinary chord Hilbert space (ell^2(mathbf Z)), main's canonical
centering gives
[
v_t=r(,cdot-t,),
qquad
v_t^circ
=
v_t-rac{R_t}{R_0}r.
]
Summing over (tinmathcal T_U),
[
oxed{
F_U
=
a_U,r
+
F_U^circ,
}
	ag{35}
]
where
[
a_U
=
rac{sum_{tinmathcal T_U}R_t}{R_0},
	ag{36}
]
and
[
F_U^circ
=
sum_{tinmathcal T_U}v_t^circ
perp r.
]

Moreover
[
oxed{
|F_U^circ|_2^2
=
sum_{t,t'inmathcal T_U}
K^circ(t,t').
}
	ag{37}
]

Let
[
H_U
=
{h:R_hge M^{-o(1)}U/sqrt n}
]
and let (M_{H_U}) be multiplication by its indicator.

The score-only C4 bound (32) is
[
mathcal I_2^{m hp}(U)
le
M^{o(1)}
|M_{H_U}F_U|_2^2.
	ag{38}
]

Substituting (35),
[
oxed{
M_{H_U}F_U
=
a_U M_{H_U}r
+
M_{H_U}F_U^circ.
}
	ag{39}
]

Thus the short branch has exactly the same two-center principal/centered
split as main, but after one physical high-(R_h) localization.

---

## 15. The principal term is the Singer obstruction and cannot be dropped

The pure principal contribution is
[
a_U^2
|M_{H_U}r|_2^2.
	ag{40}
]

Since
[
|M_{H_U}r|_2^2le R_0,
]
its global upper is only
[
rac{
(sum_{tinmathcal T_U}R_t)^2
}{R_0},
	ag{41}
]
the same normalization-forced rank-one scale as in the long two-center
audit.

In the perfect-difference model this term accounts for essentially the full
factor-(n) excess in (33).

Therefore the high-(R_h) mask does **not** by itself pay the scalar
principal direction.

The principal C4 mass has to be routed through the physical label/hole
operator before it can be discarded or cancelled.

---

## 16. The centered term is literally the main centered hard-level energy

The second term in (39) satisfies
[
|M_{H_U}F_U^circ|_2
le
|F_U^circ|_2.
]
By (37), this is exactly the centered hard-level quantity already isolated on
the long branch.

Hence no new scalar estimate is needed merely because the C4 centre is
popular.

The unresolved C4 theorem is instead an **operator-valued localization** of
(39):

- attach the genuine hollow/Ceva labels to the physical realizations of
  (F_U(h));
- route the rank-one scalar piece (a_Ur) separately;
- apply the centered physical operator to (F_U^circ) before taking the
  positive square.

This is the precise short-branch instance of the unified centered P0.

---

## 17. Updated minimal target

The three-scalar theorem and (39) reduce the entire short branch to the
following dichotomy.

### Scalar-principal labelled term

Control the physical configurations represented by
[
a_U M_{H_U}r
]
after the nontrivial Ceva / switch-critical label is retained.

### Scalar-centered labelled term

Control the configurations represented by
[
M_{H_U}F_U^circ
]
using the same physical operator.

A proof which first squares either scalar vector and only then asks for label
cancellation returns to the factor-(n) barrier.

Thus the next legal theorem is a **label-valued centered degree-square**
estimate on the actual three-scalar carrier ((h,t_1,t_2)).


---

## 18. The scalar principal piece is already target-scale below (n^{3/2}) hard-level support

Let
[
H=|mathcal T_U|.
]
On a dyadic hard set,
[
sum_{tinmathcal T_U}R_t
ll HU.
]
Hence
[
a_U
ll
rac{HU}{R_0}.
]

The localized principal score contribution in (40) satisfies
[
egin{aligned}
a_U^2|M_{H_U}r|_2^2
&le
a_U^2R_0\
&ll
rac{H^2U^2}{R_0}.
end{aligned}
	ag{42}
]

For the nonzero cubic difference multiplicity,
[
R_0=sum_d r(d)^2
ge
sum_d r(d)
gg n^2
	ag{43}
]
after the bounded diagonal/root-multiplicity convention is restored.

Therefore
[
oxed{
a_U^2|M_{H_U}r|_2^2
ll
M^{o(1)}
rac{H^2U^2}{n^2}.
}
	ag{44}
]

Consequently if
[
oxed{
Hle n^{3/2}M^{-o(1)},
}
	ag{45}
]
then
[
oxed{
a_U^2|M_{H_U}r|_2^2
ll
M^{o(1)}nU^2,
}
	ag{46}
]
exactly the short-code target.

So the scalar rank-one obstruction does **not** survive on a moderately
supported hard dyad.

---

## 19. The remaining score-only dichotomy

Equation (39) and the elementary inequality
[
|x+y|_2^2le2|x|_2^2+2|y|_2^2
]
give
[
mathcal I_2^{m hp}(U)
ll
M^{o(1)}
left(
rac{H^2U^2}{n^2}
+
|F_U^circ|_2^2
ight).
	ag{47}
]

Therefore the whole score-only short branch is closed whenever
[
Hle n^{3/2-o(1)}
]
and
[
oxed{
|F_U^circ|_2^2
ll
M^{o(1)}nU^2.
}
	ag{48}
]

If (48) fails, the same nonprincipal coherent hard-level vector isolated by
main is large:
[
left|
sum_{tinmathcal T_U}v_t^circ
ight|_2^2
gg
nU^2M^{-o(1)}.
	ag{49}
]

If instead
[
H>n^{3/2-o(1)},
	ag{50}
]
then the hard scalar support itself is genuinely super-(n^{3/2}).
This is a separate broad-support inverse branch; the Singer model lives here.

Thus the exact next split for (ell=2) is:

1. **moderate hard support:** principal paid; only the main centered covariance
   (49) can obstruct;
2. **superwide hard support:** attack the (>n^{3/2}) exact hard-level set
   using the twelve connector chords / Cayley labels / characteristic-zero
   inverse machinery.

This removes the scalar principal term from the generic moderate-support
regime without invoking Ceva.
