# Adversarial verifier — the exact divisor coordinate Psi is also broad on a genuine regular double-principal hollow C4

**Audited C4 branch:** `ae68da4ebc8e863444a1f2696ddf777e673c2d4b`,
`5a765e8b904845d01bf7bb00e14c5cfaf14825ce`,
and the genuine hollow source-mu-dominance regression
`fbeadafd320555407eebbcde864d64262691cfec`.

**Status:** the new exact coordinate
[
Psi(E)=widetilde C(E)-C(E)
]
is a valid near-injective fixed-(D) transition coordinate.  It does **not**
automatically make the regular double-principal source-(mu)-dominating branch
thin.  On main's clean hollow (p=41) fixture, the (Psi) coordinates retain
full independent tangent rank on the double-principal locus.

Thus a continuation must use a genuine incidence/energy relation involving
(Psi), not merely its bounded physical fibre.

---

## 1. Genuine hollow test point

Use the committed physical fixture
[
P(X)=X^3-X,qquad p=41,qquad t_0=1230,
]
with roots
[
(-8,-6,9,1, 15,18, -11,5, -18,-16, -13,-3).
]

Main already verifies:

- all twelve roots are distinct;
- full hollowness;
- all four native transitions have exact increment (1230);
- (41mid1230);
- both crossed literal B09 holonomies are principal;
- the double-principal locus is regular.

Let
[
F=(F_1,F_2,F_3)
]
be the three common-increment equations and
[
H=(H_1,H_2).
]

At this point
[
operatorname{rank}d(F,H)=5.
	ag{1}
]

---

## 2. Four repaired-curved divisor coordinates

For each native transition
[
E=(c,e)
]
put
[
Psi(E)
=
widetilde C(E)-C(E)
=
-Auv,
]
with the exact root notation of the repaired-curved theorem.

Write
[
Psi_{02},Psi_{13},Psi_{03},Psi_{12}
]
for the four native transitions.

Exact automatic differentiation modulo (41) gives
[
oxed{
operatorname{rank}d(F,H,Psi_{02},Psi_{13})=7,
}
	ag{2}
]
and
[
oxed{
operatorname{rank}d(F,H,Psi_{03},Psi_{12})=7.
}
	ag{3}
]

So each opposite (Psi)-pair has rank two on the tangent space of the
double-principal physical locus.

Using all four,
[
oxed{
operatorname{rank}
d(F,H,Psi_{02},Psi_{13},Psi_{03},Psi_{12})
=9.
}
	ag{4}
]

Hence the four exact divisor coordinates contribute four independent local
directions beyond the two principal equations.

---

## 3. Proper edge differences remain independent as well

Define the two opposite transition differences
[
Xi_1=Psi_{13}-Psi_{02},
qquad
Xi_2=Psi_{12}-Psi_{03}.
]

Then
[
oxed{
operatorname{rank}d(F,H,Xi_1)=6,
}
]
[
oxed{
operatorname{rank}d(F,H,Xi_2)=6,
}
]
and
[
oxed{
operatorname{rank}d(F,H,Xi_1,Xi_2)=7.
}
	ag{5}
]

So the two proper edge colors are locally independent on the regular
double-principal locus.

At this particular prime the second numerical difference happens to reduce
to zero modulo (41); its differential is nevertheless nonzero.  Therefore
this is not an identity or a tangent collapse.

---

## 4. Consequence

The near-injective theorem
[
(D,Psi)Longrightarrow M^{o(1)}
	ext{ physical transitions}
]
is correct and strong.

But the following shortcut is false:
[
oxed{
	ext{regular double-principal / source-mu-dominating}
Longrightarrow
	ext{concentration in }Psi
	ext{ or }Xi.
}
]

The genuine hollow fixture is regular and broad in these exact coordinates at
first order.

Therefore a successful (Psi)-based payment must prove something like:

- small **restricted additive energy** of the (Psi)-set;
- a correlation between (Psi) and the hard block-offset (eta);
- a mixed ((mu,Psi)) incidence theorem;
- or a characteristic-zero inverse from unusually high (Psi)-energy.

Bounded fibre by itself is not another codimension saving.

---

## 5. Relation to the native re-pair reciprocity

The verifier separately checks the new identity
[
arphi(c,d)arphi(ho c,ho d)
=
-d(c)d(ho c)
]
on the clean native same-score F17 fixture.

So the obstruction here is **not** a representation mismatch.

The B09/re-pair bridge is legal; it simply does not force the repaired exact
coordinate to collapse on a principal family.

---

## 6. Verdict

**SURVIVES**
- (Psi=-Auv);
- ((D,Psi
e0)) subpower physical fibre;
- (Xi=Psi(F)-Psi(E)) as an exact proper edge color;
- native/repaired (arphi) reciprocity.

**NO FREE CLOSURE**
The live double-principal hollow branch may remain broad simultaneously in
source-(mu), (Psi), and (Xi).  The next theorem must use a genuine
mixed energy/incidence estimate, not another local fibre statement.
