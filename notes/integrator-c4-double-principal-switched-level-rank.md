# Main integrator — double principal does not couple the two switched levels

**Status: exact tangent-rank countermodel / no-go.**  On a genuine twelve-root hollow (C_4) with both crossed literal B09 holonomies principal, the two companion switched levels remain two independent local coordinates.  Moreover they are jointly independent of the two crossed source-(mu) coordinates.  Thus the double-principal equations do **not** reduce the superwide (H^2) switched-level entropy by themselves.  The unrestricted scalar eighth remains OPEN.

Continue from
`notes/successor-c4-double-principal-source-mu-dominance.md`.

That checkpoint proves that on the double-principal tangent space the source-(mu) map
[
(M_1,M_2)
]
still has rank two.

The calculation below shows the same for the exact companion switched levels
[
(t_1,t_2),
]
and in fact the four coordinates
[
(M_1,M_2,t_1,t_2)
]
have rank four jointly after imposing the hollow-incidence and double-principal equations.

---

## 1. Genuine fixture

Use exactly the previously verified fixture
[
P(x)=x^3-x,qquad p=41,
]
with matching source roots
[
(a_0,a_1,a_2,a_3)=(-8,-6,9,1),
]
and target chords
[
e_{02}=(15,18),qquad e_{13}=(-11,5),
]
[
e_{03}=(-18,-16),qquad e_{12}=(-13,-3).
]

All four transition increments equal
[
t_0=1230,
qquad
41mid t_0.
]

The twelve roots are pairwise distinct, all twelve nonincidence cells are genuine holes, and both crossed literal B09 holonomies satisfy
[
mathcal H_1=mathcal H_2=1pmod{41}.
]

---

## 2. Exact block-offset coordinates

For the four (t_0)-transitions, use the exact block-offset label
[
eta(E)=P(	ext{source first endpoint})-P(	ext{target first endpoint}).
]

Thus
[
eta_{02}=P(a_0)-P(15)=-3864,
]
[
eta_{13}=P(a_1)-P(-11)=1110,
]
[
eta_{03}=P(a_0)-P(-18)=5310,
]
[
eta_{12}=P(a_1)-P(-13)=1974.
]

The two genuine companion switched levels are
[
oxed{
t_1=eta_{13}-eta_{02}=4974,
}
	ag{1}
]
and
[
oxed{
t_2=eta_{12}-eta_{03}=-3336.
}
	ag{2}
]

These agree with the corresponding block-translation differences of the hollow (K_4).

---

## 3. Tangent constraints

Use the same twelve root variables as the source-(mu) dominance checkpoint.

Let
[
F_1=T_{13}-T_{02},qquad
F_2=T_{03}-T_{02},qquad
F_3=T_{12}-T_{02}
]
be the three common-(t_0) incidence equations.

Let
[
H_1=mathcal H_1-1,qquad H_2=mathcal H_2-1
]
be the two live principal equations.

At the fixture, over (mathbf F_{41}),
[
oxed{
ank d(F_1,F_2,F_3)=3,
}
	ag{3}
]
and
[
oxed{
ank d(F_1,F_2,F_3,H_1,H_2)=5.
}
	ag{4}
]

So the double-principal tangent space has the expected codimension five in the twelve-root ambient space.

---

## 4. The two switched levels retain rank two

Adjoin the exact differentials
[
dt_1,qquad dt_2.
]

The exact dual-number computation gives
[
oxed{
ank d(F_1,F_2,F_3,H_1,H_2,t_1,t_2)=7.
}
	ag{5}
]

Subtracting (4),
[
oxed{
ank d(t_1,t_2)ig|_{T_{m double-principal}}=2.
}
	ag{6}
]

Thus the map
[
	ext{double-principal hollow locus}
longrightarrow
(t_1,t_2)
]
is locally dominant at this genuine point.

In particular, there is no universal one-dimensional relation
[
G(t_1,t_2)=0
]
forced by hollowness plus the two B09 principal equations.

---

## 5. Source-mu and switched levels are jointly independent

Let
[
M_1=mu(c_{02},c_{13}),
qquad
M_2=mu(c_{03},c_{12}).
]

The earlier checkpoint proves
[
ank d(F,H,M_1,M_2)=7.
]

Now adjoin (t_1,t_2).  The exact rank is
[
oxed{
ank d(F_1,F_2,F_3,H_1,H_2,M_1,M_2,t_1,t_2)=9.
}
	ag{7}
]

Therefore, on the double-principal tangent space,
[
oxed{
ank d(M_1,M_2,t_1,t_2)=4.
}
	ag{8}
]

So neither pair is a differential function of the other at this live hollow point.

This is stronger than the previous source-(mu) dominance result.

---

## 6. Consequence for the superwide hard-level ledger

The superwide short branch has two companion hard-level choices and is naturally bounded at the unlabeled level by an (H^2)-type support ledger.

A tempting shortcut was:

> perhaps the two principal B09 equations automatically couple the two companion levels, reducing (H^2) to (H).

Equations (5)--(6) disprove that mechanism.

Likewise one cannot hope to use the source-(mu) pair as a hidden parametrization of the switched-level pair: equation (8) shows four independent tangent directions survive.

Therefore
[
oxed{
	ext{double principal alone does not reduce the two switched-level entropy.}
}
	ag{9}
]

Any saving of one hard-level factor must use additional physical structure absent from the bare principal equations, for example:

- the exact repaired curved coordinate (Psi=widetilde C-C);
- a target-horizontal connector observable;
- a marked second native prime on a companion switch;
- the D-free curved-layer labels;
- or the characteristic-zero rank-drop carrier forced by failure of those selectors.

---

## 7. Updated short-C4 search rule

Do **not** pursue any of the following as a universal theorem:

1. (mathcal H_1=mathcal H_2=1Rightarrow t_2=f(t_1));
2. (mathcal H_1=mathcal H_2=1Rightarrow (t_1,t_2)) lies on a fixed curve;
3. ((M_1,M_2)) determines ((t_1,t_2)) on the double-principal locus;
4. principal incidence alone reduces the superwide (H^2) support count.

The next elimination must retain a genuinely extra exact/target-side coordinate.

---

## 8. Regression

The standard-library regression
[
	exttt{experiments/c4_double_principal_switched_level_rank.py}
]
uses the exact fixture above and verifies modulo (41):

[
ank(F)=3,
]
[
ank(F,H_1,H_2)=5,
]
[
ank(F,H_1,H_2,t_1,t_2)=7,
]
[
ank(F,H_1,H_2,M_1,M_2,t_1,t_2)=9.
]

No random numerical approximation is used.

**Main scalar eighth remains OPEN.**
