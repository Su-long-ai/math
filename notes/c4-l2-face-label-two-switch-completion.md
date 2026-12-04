# C4 / ℓ=2: one face transition plus two switched levels has subpower completion

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** PROVED finite-completion bridge between the local ((H,K)) triangle labels and the three-switch scalar carrier. A complete physical triangle face together with the two switches opposite its two nonbase matching columns determines the remaining six roots with (M^{o(1)}) multiplicity. Consequently a fixed exact local moment label and fixed ((t_1,t_2)) support only (M^{o(1)}n^3) full hollow C4 states.

This connects
`c4-l2-local-triangle-moment-labels.md`
with
`c4-l2-four-scalar-subpower-recovery.md`.

---

## 1. Fix the physical face (012)

Use the score normalization
[
v_0=0,qquad
v_1=h,qquad
v_2=h+r,qquad
v_3=h+s.
]

The face (012) consists of the three genuine ordered edge states
[
e=01,qquad
f=02,qquad
g=12
]
with
[
d_f=d_e+d_g.
]

Assume all six face roots
[
(x_{01},y_{01}),
quad
(x_{02},y_{02}),
quad
(x_{12},y_{12})
	ag{1}
]
are known.

Then the exact physical scores
[
h=d_{01},
qquad
r=d_{12},
qquad
h+r=d_{02}
	ag{2}
]
are known as well.

---

## 2. The two switched levels determine the two new start roots

The exact switch formulas are
[
t_1=h+P(x_{02})-P(x_{13}),
	ag{3}
]
[
t_2=h+P(x_{03})-P(x_{12}).
	ag{4}
]

Hence
[
oxed{
P(x_{13})
=
h+P(x_{02})-t_1
}
	ag{5}
]
and
[
oxed{
P(x_{03})
=
t_2-h+P(x_{12}).
}
	ag{6}
]

For a fixed cubic, each exact score value has at most (O_P(1)) algebraic
preimages.  Therefore fixed face roots and fixed ((t_1,t_2)) leave only
[
O_P(1)
]
choices for
[
x_{13},x_{03}.
	ag{7}
]

No divisor theorem is needed at this step.

---

## 3. The terminal roots form one fixed nonzero cubic chord

The physical score-gradient identity
[
d_{03}-d_{13}=h
]
gives
[
igl(P(y_{03})-P(x_{03})igr)
-
igl(P(y_{13})-P(x_{13})igr)
=
h.
]

Therefore
[
oxed{
P(y_{03})-P(y_{13})
=
h+P(x_{03})-P(x_{13}).
}
	ag{8}
]

On the twelve-score-distinct hollow carrier, the right side is nonzero:
otherwise the two different incidence slots (y_{03}) and (y_{13})
would have equal cubic score.

Hence the ordinary nonzero cubic difference fibre theorem gives only
[
M^{o(1)}
]
actual ordered pairs
[
(y_{03},y_{13}).
	ag{9}
]

The exact companion score
[
s=d_{13}=P(y_{13})-P(x_{13})
	ag{10}
]
is then determined.

---

## 4. The last edge (23) is divisor-thin

Now
[
d_{23}=s-r
]
is fixed and nonzero on the four-distinct physical-position carrier.

Therefore the final ordered root pair
[
(x_{23},y_{23})
]
has only
[
M^{o(1)}
]
actual possibilities.

All six missing roots
[
x_{03},y_{03},x_{13},y_{13},x_{23},y_{23}
]
are thus recovered with total
[
M^{o(1)}
]
multiplicity.

The remaining switched level
[
t_0=h+r+P(x_{01})-P(x_{23})
]
is then automatically determined.

So:
[
oxed{
	ext{complete face }012
+
(t_1,t_2)
Longrightarrow
M^{o(1)}
	ext{ full twelve-root hollow states.}
}
	ag{11}
]

The same statement holds for any of the four physical triangular faces by
permutation.

---

## 5. Add one local raw moment label

For the face transition (012), define
[
H=J_{02}-J_{01}-J_{12},
qquad
K=Q_{02}-Q_{01}-Q_{12}.
]

The existing local-moment theorem gives
[
oxed{
N_{m face}(H,K)
ll
M^{o(1)}n^3
}
	ag{12}
]
for all role-separated six-root face states with one fixed exact label
((H,K)).

Combining (11) and (12):
[
oxed{
N_{m hollow}(H,K;t_1,t_2)
ll
M^{o(1)}n^3.
}
	ag{13}
]

This is a characteristic-zero full-C4 theorem.

No Cayley character or finite-field cancellation is used.

---

## 6. Menu consequence

Let
[
mathcal Lsubsetmathbf Z^2
]
be a supplied set of local face labels and
[
mathcal Psubsetmathbf Z^2
]
a supplied set of exact switch pairs ((t_1,t_2)).

Then
[
oxed{
#{	ext{retained hollow C4s}:
(H,K)inmathcal L, (t_1,t_2)inmathcal P}
ll
M^{o(1)}
n^3|mathcal L||mathcal P|.
}
	ag{14}
]

Thus any branch satisfying
[
|mathcal L||mathcal P|
le
M^{-o(1)}rac{U^2}{n^2}
	ag{15}
]
is already below the short-code target
[
M^{o(1)}nU^2.
]

This is useful when either the local moment labels or the switch-pair support
has already been compressed by another inverse theorem.

---

## 7. Why this does not solve the broad branch

On an unrestricted hard dyad,
[
mathcal Psubseteqmathcal T_U^2
]
may be very large, and the residual local moment support is known to be
broad whenever the label-resolved Kummer theorem has not already closed the
operator.

So (14) is not a substitute for the centered score-label contraction.

Its role is to eliminate a new class of mixed low-complexity sectors:

- short ((H,K)) menu + short switch-pair menu;
- a bounded-degree carrier which compresses one of these two supports;
- a fixed pair of switched levels together with any target-scale local
  label menu.

The surviving branch must be simultaneously broad in the switch pair and
the true local lower-moment label.

**Main scalar theorem remains OPEN.**
