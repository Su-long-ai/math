# C4 / ℓ=2 no-go: one principal B09 ladder does not force the crossed ladder principal

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** exact genuine hollow-C4 counterexample.  At one native prime dividing the original switched level, one of the two root-disjoint parallel B09 ladders is principal while the crossed root-disjoint ladder is nonprincipal.  Therefore crossed-principal is a genuinely new algebraic condition, not a consequence of one principal relation.

This is the non-identity certificate needed before intersecting crossed B09 escape
surfaces.

---

## 1. Cubic and root set

Take
[
P(x)=x^3-x
]
and
[
A={1,2,ldots,25}.
]

Use physical score positions
[
oxed{
(v_0,v_1,v_2,v_3)
=
(0,3354,8250,-2166).
}
	ag{1}
]

Choose the six oriented physical edge pairs
[
egin{array}{c|c}
01&(2,15)\
02&(10,21)\
03&(20,18)\
12&(1,17)\
13&(19,11)\
23&(22,6).
end{array}
	ag{2}
]

Direct evaluation gives
[
P(y_{ij})-P(x_{ij})=v_j-v_i
]
for all six edges.

The twelve roots in (2) are pairwise distinct.

The four physical positions are hollow relative to the full (A): no
three lie in one translate of (P(A)) or of (-P(A)).

---

## 2. Six translate blocks and the three switch levels

The selected block offsets are
[
egin{array}{c|r}
01&-6\
02&-990\
03&-7980\
12&3354\
13&-3486\
23&-2376.
end{array}
	ag{3}
]

Thus the three opposite-edge switch levels are
[
oxed{
t_0=b_{23}-b_{01}=-2370,
}
	ag{4}
]
[
oxed{
t_1=b_{13}-b_{02}=-2496,
}
	ag{5}
]
[
oxed{
t_2=b_{12}-b_{03}=11334.
}
	ag{6}
]

Take
[
oxed{p=79}.
	ag{7}
]

Then
[
79mid t_0.
]

All selected roots are distinct modulo (79), and every B09 denominator used
below is a unit.

This fixture is **not** claimed to satisfy the stronger global signed-score
injectivity mask on the whole set (A); its role is to disprove an algebraic
implication between the two ladder principal equations.

---

## 3. Matching-0 connector roots

For the original matching
[
01|23,
]
the matching-0 roots at the four physical vertices are
[
a_0=2,qquad
a_1=15,qquad
a_2=22,qquad
a_3=6.
	ag{8}
]

Hence the source connector chords for the first root-disjoint pairing are
[
c_{02}=(2,22),
qquad
c_{13}=(15,6),
	ag{9}
]
and the physical target chords are
[
e_{02}=(10,21),
qquad
e_{13}=(19,11).
	ag{10}
]

For the crossed pairing,
[
c_{03}=(2,6),
qquad
c_{12}=(15,22),
	ag{11}
]
with targets
[
e_{03}=(20,18),
qquad
e_{12}=(1,17).
	ag{12}
]

Each source-to-target transition has exact score increment (t_0).

---

## 4. Literal B09 kernel

Use the repository convention
[
arphi(c,d)
=
rac{
j_cQ_d-j_dQ_c
}{
mu(c,d)
},
]
with
[
j_c=x-y,
qquad
Q_c=x^2+xy+y^2-1.
]

For a root-disjoint parallel pair
[
(a,b),qquad(a',b'),
]
put
[
mathcal H
=
rac{
arphi(a,b)arphi(a',b')
}{
arphi(a,a')arphi(b,b')
}
pmod {79}.
	ag{13}
]

---

## 5. The (02|13) ladder is nonprincipal

For
[
(a,b,a',b')
=
(c_{02},e_{02},c_{13},e_{13}),
]
the four (arphi)-values are
[
oxed{
42, 15, 22, 63
pmod{79}.
}
	ag{14}
]

The four symmetric (mu)-factors are
[
2, 43, 14, 10
pmod{79},
]
all nonzero.

Therefore
[
oxed{
mathcal H_{02|13}=22
e1
pmod{79}.
}
	ag{15}
]

---

## 6. The crossed (03|12) ladder is principal

For
[
(a,b,a',b')
=
(c_{03},e_{03},c_{12},e_{12}),
]
the four (arphi)-values are
[
oxed{
67, 12, 74, 13
pmod{79}.
}
	ag{16}
]

The four symmetric (mu)-factors are
[
14, 60, 48, 37
pmod{79},
]
again all nonzero.

Now
[
oxed{
mathcal H_{03|12}
=
rac{67cdot12}{74cdot13}
equiv1
pmod{79}.
}
	ag{17}
]

So one natural root-disjoint ladder is principal and the crossed one is not.

---

## 7. Exact consequence

This fixture proves that the implication
[
oxed{
mathcal H_{03|12}=1
Longrightarrow
mathcal H_{02|13}=1
}
]
is false even on a genuine integer cubic hollow (C_4) with

- twelve distinct roots;
- exact three-level switching;
- a native prime dividing the original switch;
- clean literal B09 denominators.

Therefore, on any irreducible B09-principal escape component on which the
crossed holonomy polynomial is not forced by an additional special
degeneracy, imposing crossed principality is a genuinely new bounded-degree
equation.

The remaining task is componentwise: classify any exceptional irreducible
principal-escape components on which the crossed equation could vanish
identically.

One cannot dismiss the crossed equation as algebraically redundant.

**Main scalar theorem remains OPEN.**
