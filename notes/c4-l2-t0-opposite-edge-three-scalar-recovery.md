# C4 / ℓ=2: original switch plus the two opposite physical edge scores recover the full hollow state

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** PROVED a three-scalar subpower recovery theorem. Fixing
[
(t_0,d_{01},d_{23})
]
determines the complete twelve-root hollow (C_4) with (M^{o(1)}) multiplicity. Equivalently, the two crossed source-(mu) values enter only through the single combination (M_1^2-M_2^2), because
[
d_{23}/d_{01}=-(M_1^2-M_2^2)/4.
]
This is a strictly smaller exact code than the previous ((t_0,h,M_1,M_2)) recovery.

This continues
`integrator-c4-crossed-source-mu-inversion.md`
and
`c4-l2-four-scalar-subpower-recovery.md`.

---

## 1. Matching-0 notation

Use the physical score normalization
[
v_0=0,qquad
v_1=h,qquad
v_2=h+r,qquad
v_3=h+s.
]

For the original matching
[
01mid23,
]
let the four incidence roots be
[
a_0,a_1,a_2,a_3
]
with
[
P(a_1)-P(a_0)=d_{01}=h,
	ag{1}
]
[
P(a_3)-P(a_2)=d_{23}=s-r.
	ag{2}
]

The two matching block offsets differ by
[
t_0=b_{23}-b_{01}
e0.
	ag{3}
]

All six physical edge scores are nonzero on the retained hollow/root-private
carrier.

---

## 2. Fixing the two opposite physical edge scores fixes both source connectors up to subpower multiplicity

For every fixed nonzero exact cubic difference (d), the binary cubic chord
divisor theorem gives
[
#{(x,y)in A^2:P(y)-P(x)=d}
le M^{o(1)}.
	ag{4}
]

Hence fixed
[
h=d_{01}
]
leaves only
[
M^{o(1)}
]
possible ordered pairs
[
(a_0,a_1).
	ag{5}
]

Likewise fixed
[
d_{23}=s-r
]
leaves only
[
M^{o(1)}
]
possible ordered pairs
[
(a_2,a_3).
	ag{6}
]

Thus the entire matching-0 source quartet has only
[
M^{o(1)}
]
possibilities once ((h,d_{23})) are fixed.

---

## 3. The original switch reads the remaining two physical score coordinates

For one selected source quartet, compare the cross connector (a_0	o a_2).

The matching-0 incidence equations give
[
P(a_2)-P(a_0)
=
(v_2-b_{23})-(v_0-b_{01})
=
h+r-t_0.
]
Therefore
[
oxed{
r
=
P(a_2)-P(a_0)+t_0-h.
}
	ag{7}
]

Similarly
[
P(a_3)-P(a_0)
=
h+s-t_0,
]
so
[
oxed{
s
=
P(a_3)-P(a_0)+t_0-h.
}
	ag{8}
]

Consequently the full physical score (K_4) is fixed:
[
oxed{
d_{01}=h,quad
d_{02}=h+r,quad
d_{03}=h+s,quad
d_{12}=r,quad
d_{13}=s,quad
d_{23}=s-r.
}
	ag{9}
]

No companion switched level (t_1,t_2) has been supplied.

---

## 4. Complete the remaining four physical edge pairs

The only selected incidence roots not yet fixed are the four physical edge
pairs
[
e_{02},quad e_{03},quad e_{12},quad e_{13}.
]

Their exact nonzero scores are the four fixed integers
[
h+r,qquad h+s,qquad r,qquad s.
]

By (4), each has only
[
M^{o(1)}
]
actual ordered root-pair lifts.

Multiplying the bounded number of subpower factors still gives (M^{o(1)}).

Therefore
[
oxed{
(t_0,h,d_{23})
Longrightarrow
M^{o(1)}
	ext{ complete twelve-root physical }C_4	ext{ states}.
}
	ag{10}
]

Hollowness, twelve-root distinctness, hereditary privacy, high rooted books
and hard-level conditions only delete completions.

Thus
[
oxed{
N_{m hollow}(t_0,h,d_{23})
le M^{o(1)}.
}
	ag{11}
]

By rotating the matching, the analogous statement holds for either other
opposite physical edge pair.

---

## 5. Crossed source mu values collapse to one physical score ratio

Let
[
M_1
=
mu((a_0,a_2),(a_1,a_3)),
]
[
M_2
=
mu((a_0,a_3),(a_1,a_2)).
]

The crossed-source inversion theorem gives
[
M_1-M_2
=
-2rac{j_{23}}{j_{01}},
	ag{12}
]
[
M_1+M_2
=
2rac{Q_{23}}{Q_{01}},
	ag{13}
]
where
[
j_{01}=a_0-a_1,qquad
j_{23}=a_2-a_3,
]
and
[
Q_{ij}=Q_kappa(a_i,a_j).
]

Since
[
h=P(a_1)-P(a_0)=-j_{01}Q_{01},
]
[
d_{23}=P(a_3)-P(a_2)=-j_{23}Q_{23},
]
multiplying (12)--(13) yields
[
oxed{
rac{d_{23}}{h}
=
-rac{M_1^2-M_2^2}{4}.
}
	ag{14}
]

Hence after (h) is fixed, the source-side pair ((M_1,M_2)) is
overcomplete for physical recovery.

Only the single exact combination
[
oxed{
Delta_mu:=M_1^2-M_2^2
}
	ag{15}
]
is needed to recover the opposite physical edge score:
[
d_{23}
=
-rac h4Delta_mu.
	ag{16}
]

Combining with (10),
[
oxed{
(t_0,h,Delta_mu)
Longrightarrow
M^{o(1)}
	ext{ complete hollow C4 states}.
}
	ag{17}
]

This identity is characteristic-zero; no native prime or modular lift is
used.

---

## 6. Relation to the D-free curved code

A1's current D-free code is
[
(t,ell,ell^+)
Longrightarrow M^{o(1)}
	ext{ full states}.
]

Equation (17) gives a second three-label code of a different type:
[
oxed{
(	ext{original switch}, 	ext{one physical edge score},	ext{one crossed-B09 source invariant}).
}
]

The two codes retain complementary information:

- ((t,ell,ell^+)) removes the original hard direction entirely;
- ((t_0,h,Delta_mu)) keeps the original hard scalar but compresses the
  entire crossed source-(mu) geometry to one exact scalar.

A support/inverse theorem may use whichever code is better aligned with the
available hard-level or B09 distribution.

---

## 7. What this does not prove

The theorem does not by itself close the superwide count.

The Singer support model already warns that three exact score coordinates can
have sixth-scale support.

The gain is that any future crossed-principal argument should **not** keep
two independent source-horizontal (mu) variables after (h) is present.
Their only recovery-relevant combination is the physical opposite-edge score
ratio (14).

The remaining nonlinear principal information must therefore come from the
target-horizontal factors / connector coupling, exactly as identified by the
main integrator.

**Main scalar theorem remains OPEN.**
