# C4 / ℓ=2 no-go: the three switch orientations do not force a principal B09 ladder

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** exact true-root counterexample to several tempting multi-switch B09 shortcuts. On a genuine twelve-root hollow pure-cube C4 with native (pmid t_0), all six natural root-disjoint parallel-ladder holonomies from the three switch orientations are nonprincipal. Their orientationwise products and total product are also nontrivial.

This does not obstruct a statistical/spectral use of the six holonomies.  It
only forbids pointwise claims such as “one switch orientation must be
principal” or “the three orientations multiply to one”.

---

## 1. Genuine fixture

Use
[
P(x)=x^3
]
and the exact fixture already checked by
`experiments/check_support_private_rectangle_translation_tetrahedron.js`:
[
t_0=15255,
qquad
p=113,
qquad
113mid t_0.
]

The selected twelve roots are
[
{2,3,4,30, 29,13,1,8, 39,32,27,26}.
]

The four physical score positions are
[
v=(0,-26551,-24381,-26488).
]

The six selected physical edge root pairs are
[
egin{array}{c|c}
01&(39,32)\
23&(27,26)\
02&(29,2)\
13&(1,4)\
03&(30,8)\
12&(3,13).
end{array}
]

All twelve incidence scores are distinct, and the hollow/private checks in
the existing regression pass.

The two companion positive levels are
[
t_1=-2163,
qquad
t_2=422.
]

Neither is divisible by (113).

---

## 2. Literal B09 holonomy

For chord states (c,d), use the exact antisymmetric B09 kernel
[
arphi(c,d)
=
rac{
j_cQ_d-j_dQ_c
}{
mu(c,d)
}
]
with the existing orientation convention.

For a root-disjoint parallel pair
[
(a,b),qquad(a',b')
]
the literal holonomy is
[
mathcal H
=
rac{
arphi(a,b)arphi(a',b')
}{
arphi(a,a')arphi(b,b')
}.
]

All denominators below are units modulo (113).

For each of the three opposite-edge switch orientations there are two
natural root-disjoint parallel pairings of the four cross edges.

---

## 3. Orientation (01|23)

The two pairings are
[
02|13,
qquad
03|12.
]

Direct exact rational evaluation followed by reduction modulo (113) gives
[
oxed{
mathcal H_{02|13}=14,
qquad
mathcal H_{03|12}=86
pmod{113}.
}
]

Thus neither is principal.

Their product is
[
oxed{
14cdot86equiv74
otequiv1pmod{113}.
}
]

---

## 4. Orientation (02|13)

The two cross pairings are
[
01|23,
qquad
03|12.
]

The literal holonomies are
[
oxed{
91,qquad66
pmod{113}.
}
]

Again neither is principal, and
[
oxed{
91cdot66equiv17
otequiv1pmod{113}.
}
]

---

## 5. Orientation (03|12)

The two cross pairings are
[
01|23,
qquad
02|13.
]

The literal holonomies are
[
oxed{
87,qquad26
pmod{113}.
}
]

Again neither is principal, and
[
oxed{
87cdot26equiv2
otequiv1pmod{113}.
}
]

---

## 6. No total product identity

The product of all six natural holonomies is
[
oxed{
14cdot86cdot91cdot66cdot87cdot26
equiv30
otequiv1pmod{113}.
}
]

So even after using all three switch orientations and both root-disjoint
pairings in each orientation, there is no universal pointwise principal
product law of this form.

---

## 7. Consequences

The fixture rules out the following shortcuts:

1. **At least one switch is principal.** False.
2. **At least one of the two root-disjoint ladders in an orientation is
   principal.** False.
3. **The two ladder holonomies of one orientation multiply to one.** False.
4. **The product over all three orientations is one.** False.
5. **Native divisibility (pmid t_0) forces principal holonomy on the
   original orientation.** False.

Therefore the positive superwide C4 population cannot be partitioned into
principal graphs without leaving a genuine all-nonprincipal sector.

A valid B09 closure must be statistical/operator-theoretic or combine the
holonomy with another physical label.  It cannot rely on a pointwise
multi-switch identity.

This makes the curved-Kummer / lambda-mu joint label route, rather than a
principal-only KST route, the correct remaining target.

**Main scalar theorem remains OPEN.**
