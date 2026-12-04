# C4 / B09: the two crossed horizontal mu products are generically independent

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** PROVED generic rank two of the two horizontal symmetric-B09 products on the physical twelve-root (K_4) variety, for every integral depressed coefficient (kappa). Hence there is no universal algebraic relation between the two root-disjoint pairing products. Any one-dimensional joint-(mu) escape must lie on a proper bounded-degree critical carrier.

This continues
`c4-b09-mu-slope-plus-connector.md`,
`c4-b09-native-mu-slope-normal-form.md`, and
`c4-b09-one-principal-crossed-nonprincipal-no-go.md`.

The previous no-go proved only that one principal holonomy does not force the
crossed one at one genuine hollow fixture.  The present result is stronger:
the two horizontal (mu)-products themselves are algebraically independent
in generic physical (K_4) directions.

---

## 1. Physical twelve-root (K_4) variety

Work with
[
P_kappa(X)=X^3+kappa X.
]

For the six oriented physical edges write
[
e_{ij}=(x_{ij},y_{ij}),
qquad
d_{ij}=P_kappa(y_{ij})-P_kappa(x_{ij}).
]

The six edge scores come from four physical positions iff the three independent gradient equations
[
g_1=d_{01}+d_{12}-d_{02}=0,
]
[
g_2=d_{01}+d_{13}-d_{03}=0,
]
[
g_3=d_{02}+d_{23}-d_{03}=0
	ag{1}
]
hold.

Thus the generic physical root variety
[
mathcal V_kappa
subsetmathbf A^{12}
]
has dimension nine.

All denominator-zero, repeated-root and derivative-singular charts may be
removed; they form a proper bounded-degree exceptional set already separated
elsewhere in the repository.

---

## 2. The two root-disjoint pairing products

Use the original matching
[
01mid23.
]

Its four matching-column roots are
[
a_0=x_{01},qquad
a_1=y_{01},qquad
a_2=x_{23},qquad
a_3=y_{23}.
]

The first root-disjoint parallel pairing is
[
02mid13.
]
Its source connector chords are
[
c_{02}=(x_{01},x_{23}),
qquad
c_{13}=(y_{01},y_{23}),
]
and its target physical chords are
[
e_{02}=(x_{02},y_{02}),
qquad
e_{13}=(x_{13},y_{13}).
]

Define the horizontal symmetric product
[
oxed{
M_1
=
mu(c_{02},c_{13}),
mu(e_{02},e_{13}).
}
	ag{2}
]

The crossed root-disjoint pairing is
[
03mid12,
]
with
[
c_{03}=(x_{01},y_{23}),
qquad
c_{12}=(y_{01},x_{23}),
]
and targets
[
e_{03}=(x_{03},y_{03}),
qquad
e_{12}=(x_{12},y_{12}).
]

Put
[
oxed{
M_2
=
mu(c_{03},c_{12}),
mu(e_{03},e_{12}).
}
	ag{3}
]

These are exactly the two horizontal denominator products which remain after
the vertical native-(mu) factors have been compressed to transition slopes.

---

## 3. Rank criterion

Consider the five rational functions
[
(g_1,g_2,g_3,M_1,M_2)
	ag{4}
]
on the twelve root variables.

If their Jacobian has rank five at one live point, then

- the three physical equations are locally independent there;
- restricted to (mathcal V_kappa), the map
  [
  (M_1,M_2):mathcal V_kappa	omathbf A^2
  ]
  has differential rank two.

Consequently (M_1,M_2) are algebraically independent over the function
field of the physical constraints in a Zariski-open neighborhood.

After clearing the fixed denominators, rank failure is one bounded-degree
algebraic critical carrier.

---

## 4. A universal physical specialization

Take the six edge root pairs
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

All twelve roots are distinct.

Their ordinary gaps are
[
2,5,7,3,5,2,
]
which are the edge-gradient differences of the four vertex values
[
-1, 1, 4, 6.
]

Their pure-cubic edge scores are
[
98, 215, 2863, 117, 2765, 2648,
]
and satisfy (1):
[
98+117=215,
]
[
98+2765=2863,
]
[
215+2648=2863.
]

Therefore (1) holds for **every** (kappa), because the linear
(kappa J) parts are also an exact vertex gradient.

Use the five Jacobian columns
[
(x_{01},y_{01},x_{02},y_{02},x_{12}).
]

Exact differentiation gives the minor
[
oxed{
det J_{m univ}
=
-rac{
275400000
(kappa+75)(2kappa-877)
(6kappa^2+1177kappa+53681)
}{
13(kappa+49)^3(kappa+91)^2
}.
}
	ag{6}
]

The quadratic factor has discriminant
[
96985,
]
which is not a square.

Hence for integral (kappa), (6) is live and nonzero except possibly at
[
kappa=-91, -75, -49.
	ag{7}
]

The half-integer root (877/2) is irrelevant for integral depressed
coefficients.

---

## 5. Exact certificates at the three exceptional integral coefficients

The same five Jacobian columns give nonzero exact minors at explicit physical
specializations.

### (kappa=-75)

Use
[
egin{array}{c|c}
01&(-34,-4)\
02&(16,-2)\
03&(46,34)\
12&(35,11)\
13&(-28,-49)\
23&(20,-37).
end{array}
	ag{8}
]

The star scores are
[
36990, -2754, -57132
]
and the companion pairs were chosen to satisfy the exact physical gradient
relations.

The five-by-five minor is
[
oxed{
-rac{
496106213735079270099
}{
1111893615778
}

e0.
}
	ag{9}
]

### (kappa=-91)

Use
[
egin{array}{c|c}
01&(1,-31)\
02&(23,8)\
03&(4,6)\
12&(12,27)\
13&(-26,24)\
23&(-19,19).
end{array}
	ag{10}
]

The star scores are
[
-26880, -10290, -30.
]

The same minor is
[
oxed{
-rac{
66822628457057204875
}{
2673045516288
}

e0.
}
	ag{11}
]

### (kappa=-49)

Scale the genuine (kappa=-1) hollow fixture roots by (7):
[
egin{array}{c|c}
01&(14,105)\
02&(70,147)\
03&(140,126)\
12&(7,119)\
13&(133,77)\
23&(154,42).
end{array}
	ag{12}
]

Scaling works because
[
P_{-49}(7x)=7^3P_{-1}(x).
]

The same Jacobian minor is
[
oxed{
rac{
5291404221981239462023
}{
5788710525000
}

e0.
}
	ag{13}
]

Thus every integral (kappa) has a live physical specialization with rank
five.

---

## 6. Generic independence theorem

Combining (6)--(13):
[
oxed{
operatorname{rank}
d(g_1,g_2,g_3,M_1,M_2)
=5
}
	ag{14}
]
on a nonempty Zariski-open subset of the physical twelve-root variety for
every fixed integral (kappa).

Equivalently,
[
oxed{
operatorname{rank}
d(M_1,M_2)|_{mathcal V_kappa}
=2
}
	ag{15}
]
generically.

Therefore there is no universal bounded-degree identity
[
F(M_1,M_2)=0
]
holding on all physical (K_4) states.

This strengthens the earlier single-fixture no-go from
“crossed principality is not forced” to
“the two horizontal symmetric products genuinely supply two independent
generic coordinates.”

---

## 7. The only low-dimensional joint-mu branch is critical

Clear the fixed B09 denominators and choose one nonzero five-by-five Jacobian
minor from (14).  Denote its numerator by
[
mathfrak J_{mu	imesmu}.
]

Then every physical family on which the joint map
[
(M_1,M_2)
]
has rank at most one is contained in
[
oxed{
mathfrak J_{mu	imesmu}=0
}
	ag{16}
]
together with the already-separated denominator charts.

So the crossed-principal successor splits cleanly:

1. **generic joint-(mu) rank two:** the two horizontal products are
   independent local coordinates;
2. **critical joint-(mu) rank drop:** one explicit bounded-degree
   characteristic-zero carrier (16).

No modular-to-integer promotion is involved in defining (16).

---

## 8. Relation to the two principal equations

This theorem does **not** by itself claim that two modular principal
equations already cut the generic branch to target scale.  Their lambda
sides also vary and must remain attached to the Kummer/native-ratio data.

What is now ruled out is the last possible universal redundancy on the
symmetric side:

- the first and crossed horizontal (mu)-products are not algebraically
  slaved to each other by physical (K_4) geometry;
- any such slaving is a proper characteristic-zero critical condition.

Together with the native three-ratio lambda normal form, the generic
crossed-principal problem is therefore a genuine **two-equation** problem,
not one equation written twice through a hidden (mu)-identity.

---

## 9. Successor

On the generic rank-two branch, combine the two principal equations with the
finite-cover lambda/Kummer coordinates and prove the expected modular
dimension drop.

On the critical carrier (16), use the existing fixed-score transition-curve,
curved-curl and connector cuts to determine whether its physical population
is already target-scale or whether one further explicit component
classification is needed.

This is now the precise crossed-principal fork.

**Main scalar theorem remains OPEN.**
