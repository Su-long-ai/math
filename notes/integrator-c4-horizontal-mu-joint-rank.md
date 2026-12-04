# Main integrator — the two horizontal mu-products are genuinely two-dimensional on the hollow C4 incidence variety

**Status: PROVED explicit tangent-rank witness / no-go for a universal one-dimensional horizontal-mu image. The unrestricted scalar eighth remains OPEN.**

A1's current crossed-principal successor reduces the surviving nonlinear data
to the two horizontal symmetric products from the two root-disjoint pairings:
[
H_1
=
mu(c_{02},c_{13})mu(e_{02},e_{13}),
qquad
H_2
=
mu(c_{03},c_{12})mu(e_{03},e_{12}).
]

A tempting next shortcut would be to hope that the twelve-root hollow
incidence equations themselves force
[
(H_1,H_2)
]
onto a universal one-dimensional algebraic image.

They do not.

On an already-integrated genuine twelve-root hollow fixture, the common-level
incidence variety is smooth of the expected codimension three and the map
[
(H_1,H_2)
]
has tangent rank two.  The same rank calculation survives reduction modulo
the native good prime.

Therefore any one-dimensional joint image used to close the crossed-principal
branch must come from **additional principal/Kummer/connector structure**,
not from the bare hollow incidence geometry.

---

## 1. The three incidence equations

Use matching-0 source roots
[
a_0,a_1,a_2,a_3
]
and the four target physical chords
[
e_{02},e_{13},e_{03},e_{12}.
]

Put
[
c_{02}=(a_0,a_2),quad
c_{13}=(a_1,a_3),quad
c_{03}=(a_0,a_3),quad
c_{12}=(a_1,a_2).
]

For an oriented physical chord (e=(x,y)), write
[
d(e)=P_kappa(y)-P_kappa(x).
]

Define the four transition increments
[
T_{ij}=d(e_{ij})-d(c_{ij}).
]

A twelve-root matching-0 hollow atlas satisfies
[
T_{02}=T_{13}=T_{03}=T_{12}=t_0.
]

Thus, after eliminating (t_0), the ambient incidence variety is cut out by
the three equations
[
oxed{
F_1=T_{13}-T_{02}=0,quad
F_2=T_{03}-T_{02}=0,quad
F_3=T_{12}-T_{02}=0.
}
	ag{1}
]

The remaining hollow/private/distinct-root conditions are open conditions and
do not change the local dimension.

---

## 2. The two horizontal products

Use the literal symmetric B09 kernel
[
mu((x,y),(z,w))
=
rac{
(z-x)Q_kappa(w,y)
-
(w-y)Q_kappa(z,x)
}{
(z-x)Q_kappa(z,x)
},
]
where
[
Q_kappa(u,v)=u^2+uv+v^2+kappa.
]

Set
[
oxed{
H_1
=
mu(c_{02},c_{13})mu(e_{02},e_{13}),
}
	ag{2}
]
[
oxed{
H_2
=
mu(c_{03},c_{12})mu(e_{03},e_{12}).
}
	ag{3}
]

These are exactly the two horizontal (mu)-products left after A1's native
vertical-slope compression, one for each root-disjoint parallel pairing.

---

## 3. A genuine twelve-root witness

Take
[
P(X)=X^3-X
qquad(kappa=-1)
]
and the already-integrated hollow fixture
[
(a_0,a_1,a_2,a_3)=(2,15,22,6),
]
[
e_{02}=(10,21),quad
e_{13}=(19,11),quad
e_{03}=(20,18),quad
e_{12}=(1,17).
	ag{4}
]

All twelve roots are distinct.

The four exact transition increments are
[
T_{02}=T_{13}=T_{03}=T_{12}=-2370.
	ag{5}
]

Thus (4) is a point of the exact characteristic-zero incidence variety (1).

It is also the bank-first native fixture at
[
p=79,
qquad
79mid2370.
]

All B09 denominators used in (2)--(3) are nonzero on the clean chart.

---

## 4. Tangent rank over characteristic zero

Use the twelve root variables
[
(a_0,a_1,a_2,a_3,
x_{02},y_{02},
x_{13},y_{13},
x_{03},y_{03},
x_{12},y_{12}).
]

At the point (4), direct differentiation gives
[
oxed{
ank_mathbf Q
D(F_1,F_2,F_3)=3.
}
	ag{6}
]

Hence the hollow incidence variety is smooth of codimension three there.

After adjoining the two horizontal products,
[
oxed{
ank_mathbf Q
D(F_1,F_2,F_3,H_1,H_2)=5.
}
	ag{7}
]

Therefore the differential of
[
(H_1,H_2)
]
on the tangent space of the incidence variety has rank
[
oxed{2.}
	ag{8}
]

So the joint horizontal-(mu) map is locally dominant onto a
two-dimensional image at this genuine physical point.

---

## 5. The same rank survives at the native prime

Reduce the exact Jacobian entries modulo
[
p=79.
]

All denominators are units on the fixture.  Gaussian elimination gives
[
oxed{
ank_{mathbf F_{79}}
D(F_1,F_2,F_3)=3,
}
	ag{9}
]
and
[
oxed{
ank_{mathbf F_{79}}
D(F_1,F_2,F_3,H_1,H_2)=5.
}
	ag{10}
]

The two horizontal products themselves are
[
H_1equiv61pmod{79},
qquad
H_2equiv38pmod{79}.
]

Thus the rank-two phenomenon is present on the actual native finite-field
carrier, not only over (mathbf Q).

---

## 6. Consequence: no bare-hollow one-dimensional mu identity

Equations (6)--(10) rule out any universal bounded-degree relation
[
G(H_1,H_2)=0
]
which is forced solely by the three common-transition incidence equations on
the whole live hollow component.

In particular, the successor
[
	ext{“prove the joint image of }(H_1,H_2)	ext{ is always one-dimensional”}
]
is false without additional hypotheses.

This is consistent with
`notes/integrator-c4-crossed-source-mu-inversion.md`:

- the two source-horizontal (mu)'s already form coordinates for the
  opposite source connector;
- the target-horizontal factors have enough genuine freedom to make the two
  products jointly two-dimensional.

---

## 7. Correct crossed-principal dichotomy

A1's two crossed B09 principal equations should therefore be organized as:

### Generic rank-two horizontal image

The pair
[
(H_1,H_2)
]
has two independent local directions.

Then imposing the two principal/Kummer equations is expected to cut two
dimensions.  The next theorem should prove this by a Jacobian/resultant of
the **principal equations themselves**, after A1's lambda and native-mu
compressions.

### Rank-drop exceptional carrier

If those two principal equations fail to cut independently, that failure is
an additional bounded-degree Jacobian/resultant condition involving

- the exact Kummer cells;
- the horizontal connector corrections;
- and the two target-horizontal (mu)-factors.

That is the correct bounded-degree carrier to classify/pay.

The rank-drop condition is genuinely extra; it is not an identity of the
hollow C4 incidence variety.

---

## 8. Regression

The standard-library regression
[
	exttt{experiments/c4_horizontal_mu_joint_rank.py}
]
checks

- the exact common transition increment (-2370);
- twelve-root distinctness;
- the two horizontal product values;
- rank (3) for the incidence Jacobian;
- rank (5) after adjoining (H_1,H_2);
- the same (3	o5) rank jump modulo (79).

This is an exact derivative/rank certificate at one physical point, not a
random numerical heuristic.

**Main scalar eighth remains OPEN.**
