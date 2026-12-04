# C4 / B09: the two full root-disjoint principal holonomies are generically independent

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** PROVED. For every depressed cubic (P_kappa(X)=X^3+kappa X), the two literal B09 holonomies attached to the two root-disjoint pairings of one physical (K_4) have generic differential rank two on the twelve-root physical variety. Hence outside one proper bounded-degree Jacobian carrier, imposing both principal equations is a genuine codimension-two condition. Any oversized crossed-principal component must lie on that critical carrier.

This strengthens
`c4-b09-crossed-mu-generic-independence.md`
from the symmetric horizontal products to the **complete literal B09 holonomies**.

---

## 1. Physical (K_4) and the two holonomies

Write the six oriented physical edge states as
[
e_{ij}=(x_{ij},y_{ij}),
qquad
d_{ij}=P_kappa(y_{ij})-P_kappa(x_{ij}).
]

The physical gradient equations are
[
g_1=d_{01}+d_{12}-d_{02}=0,
]
[
g_2=d_{01}+d_{13}-d_{03}=0,
]
[
g_3=d_{02}+d_{23}-d_{03}=0.
	ag{1}
]

Use matching (01mid23), with
[
a_0=x_{01},quad a_1=y_{01},quad
a_2=x_{23},quad a_3=y_{23}.
]

For a chord pair (c,d), let
[
arphi(c,d)
=
rac{j_cQ_d-j_dQ_c}{mu(c,d)}
]
be the exact antisymmetric B09 kernel.

### Pairing (02mid13)

Set
[
c_{02}=(x_{01},x_{23}),qquad
c_{13}=(y_{01},y_{23}).
]
Then
[
oxed{
H_1
=
rac{
arphi(c_{02},e_{02})
arphi(c_{13},e_{13})
}{
arphi(c_{02},c_{13})
arphi(e_{02},e_{13})
}.
}
	ag{2}
]

### Pairing (03mid12)

Set
[
c_{03}=(x_{01},y_{23}),qquad
c_{12}=(y_{01},x_{23}).
]
Then
[
oxed{
H_2
=
rac{
arphi(c_{03},e_{03})
arphi(c_{12},e_{12})
}{
arphi(c_{03},c_{12})
arphi(e_{03},e_{12})
}.
}
	ag{3}
]

The two principal equations are
[
H_1=1,qquad H_2=1
	ag{4}
]
over the chosen good finite field.

---

## 2. Rank certificate on one physical root configuration

Use the twelve distinct edge roots
[
egin{array}{c|c}
01&(3,5)\
02&(-6,-1)\
03&(8,15)\
12&(-5,-2)\
13&(11,16)\
23&(20,22).
end{array}
	ag{5}
]

As recorded in the crossed-(mu) checkpoint, these satisfy the physical
gradient equations (1) for **every** (kappa).

Consider the five functions
[
(g_1,g_2,g_3,H_1,H_2)
]
and the five root coordinates
[
(x_{01},y_{01},x_{02},y_{02},x_{12}).
	ag{6}
]

### Pure cube (kappa=0)

At (5),
[
H_1
=
-rac{1534316013}{1731567929},
qquad
H_2
=
rac{9387778861375}{7233641684451},
]
and the five-by-five Jacobian minor is
[
oxed{
rac{
9536018563240675826959673948928537000
}{
609840111005793783489090137001581
}

e0.
}
	ag{7}
]

### Normalized nonzero coefficient (kappa=1)

At the same roots,
[
H_1
=
-rac{766698777}{858978125},
qquad
H_2
=
rac{3305619625}{2540253393},
]
and the same Jacobian minor is
[
oxed{
rac{
166782866431453404122302290272
}{
10431350864821572152199375
}

e0.
}
	ag{8}
]

All displayed B09 denominators are nonzero at both specializations.

Therefore
[
operatorname{rank}
d(g_1,g_2,g_3,H_1,H_2)=5
]
at a live point for both (kappa=0) and (kappa=1).

---

## 3. Scaling reduces every nonzero (kappa) to (kappa=1)

Assume
[
kappa
e0
]
and work over the algebraic closure.  Choose
[
s^2=kappa.
]

Then
[
P_kappa(sX)
=
s^3(X^3+X).
	ag{9}
]

Thus root scaling
[
x=sX
]
identifies the physical (K_4) variety for (P_kappa) with the one for
(P_1).

Under this scaling,

- an ordinary gap (j) scales by (s);
- (Q_kappa) scales by (s^2);
- the determinant numerator
  [
  j_cQ_d-j_dQ_c
  ]
  scales by (s^3);
- the symmetric factor (mu) is scale-invariant, because its numerator and
  denominator both scale by (s^3);
- hence
  [
  arphi(c,d)
  mapsto s^3arphi(c,d).
  ]

Every holonomy (H_i) contains two (arphi)'s in the numerator and two in
the denominator, so
[
oxed{
H_i	ext{ is invariant under the scaling }x=sX.
}
	ag{10}
]

Therefore the generic rank-two result at (kappa=1) transfers to every
nonzero (kappa).

Together with (7), this covers all depressed cubics.

---

## 4. Generic independence theorem

Let
[
mathcal V_kappa
=
{g_1=g_2=g_3=0}
subsetmathbf A^{12}
]
on the clean root-distinct B09 chart.

Equations (7)--(10) prove
[
oxed{
operatorname{rank}
d(H_1,H_2)|_{mathcal V_kappa}
=2
}
	ag{11}
]
on a nonempty Zariski-open subset for every fixed (kappa).

Hence (H_1,H_2) are algebraically independent as generic functions on the
physical (K_4) variety.

In particular, the two principal equations in (4) are not copies of one
hidden universal equation.

This is stronger than the previous true-root counterexample which only
showed that one principal condition does not imply the other pointwise.

---

## 5. Oversized simultaneous-principal components are critical

Clear all fixed B09 denominators and let
[
mathfrak J_{m hol}
]
be one nonzero five-by-five Jacobian numerator certifying (11).

Outside
[
mathfrak J_{m hol}=0,
]
the map
[
(H_1,H_2):mathcal V_kappa	omathbf A^2
]
is a submersion.

Therefore the simultaneous principal fibre
[
H_1=1,qquad H_2=1
]
has the expected codimension two there.

Any irreducible component of the simultaneous-principal locus with codimension
less than two must satisfy
[
oxed{
mathfrak J_{m hol}=0.
}
	ag{12}
]

After reduction modulo every sufficiently good prime, the same statement
holds away from the reduction of this fixed characteristic-zero critical
carrier.

Thus the crossed-principal fork is now exact:

1. **generic:** two genuinely independent modular principal equations;
2. **critical:** one explicit bounded-degree characteristic-zero Jacobian
   carrier.

No modular equation has been promoted to characteristic zero; the critical
carrier comes from the universal characteristic-zero Jacobian itself.

---

## 6. Consequence for the former dimension-two B09 escape

The corrected one-prime principal codegree theorem leaves a dangerous
dimension-two modular rank-one correspondence for one pairing.

The present result shows that requiring the **second root-disjoint pairing**
to be principal cannot preserve that excess dimension generically.

Outside (12), the crossed principal equation is an independent equation and
must lower the geometric dimension by one.

Therefore the only way a two-way principal escape can remain
super-codegree is to concentrate on the fixed carrier
[
mathfrak J_{m hol}=0
]
or on an already-separated B09 denominator/lambda-collision chart.

This is precisely the generic dimension drop sought by the crossed-principal
successor.

---

## 7. What remains

This does not yet prove that the critical carrier (12) is target-scale on
arbitrary sparse (A).

The remaining short-branch algebraic task is now sharply isolated:

> classify/pay the physical population on
> [
> mathfrak J_{m hol}=0
> ]
> while retaining the superwide hard-hard, curved/Kummer, connector and
> hollow constraints.

All generic crossed-principal geometry is now settled.

**Main scalar theorem remains OPEN.**


---

## 8. The codimension two survives after fixing the original switch and one connector score

For counting the superwide short branch, it is important that the two
principal equations do not obtain their apparent independence merely by
moving the original scalar or the physical score base.

Keep the same physical matching (01mid23).  Define
[
h=d_{01}
]
and
[
oxed{
t_0
=
d_{02}-P_kappa(x_{23})+P_kappa(x_{01}),
}
	ag{13}
]
which is exactly
[
b_{23}-b_{01}
]
on the selected hollow incidence lift.

Consider the seven functions
[
oxed{
(g_1,g_2,g_3,t_0,h,H_1,H_2).
}
	ag{14}
]

On the same universal root configuration (5), use the seven root coordinates
[
(x_{01},y_{01},x_{02},y_{02},x_{03},y_{03},x_{12}).
]

### Pure cube

At (kappa=0), the corresponding seven-by-seven Jacobian minor is
[
oxed{
-rac{
880104173897543543046719622107022339000000
}{
3771535443793113010510198225922399
}

e0.
}
	ag{15}
]

### Normalized nonzero coefficient

At (kappa=1), the same minor is
[
oxed{
-rac{
1475728638201403982654248646656
}{
5740469119296909546875
}

e0.
}
	ag{16}
]

The scaling argument of Section 3 again transfers the second certificate to
every nonzero (kappa).

Therefore
[
oxed{
operatorname{rank}
d(t_0,h,H_1,H_2)
igm|_{mathcal V_kappa}
=4
}
	ag{17}
]
generically.

Equivalently, on a generic fixed-((t_0,h)) fibre,
[
oxed{
operatorname{rank}
d(H_1,H_2)
igm|_{mathcal V_kappa, t_0,h}
=2.
}
	ag{18}
]

Thus the crossed-principal codimension is not supplied by variation of the
original switch or the physical connector score.  Even after both are fixed,
the two literal principal equations remain genuinely independent.

Any component of
[
t_0=t_*,qquad
h=h_*,qquad
H_1=H_2=1
]
with larger than expected dimension must lie on the corresponding
seven-by-seven Jacobian rank-drop carrier.

This is the form needed for the superwide hard-hard counting ledger.
