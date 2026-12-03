# C08 checkpoint — normalized six-state is exactly equivalent to J13 and doubles the fixed-order theta exponent

**Status: PROVED exact state compression and active-prefix extraction on the nondegenerate branch (D_c
e0). Scalar eighth remains OPEN.**

The nondegenerate all-unity return hierarchy through the exact order-13
decoder is now completely classified by six normalized physical path
coordinates
[
oxed{
mathfrak S(F)=(C,E,Z,X,Y,T).
}
	ag{1}
]

They occur at the six active Laurent orders
[
oxed{
2, 5, 8, 10, 11, 13.
}
	ag{2}
]

All intervening coefficients are universal functions of earlier active
coordinates.  Consequently (mathfrak S) is not merely a convenient
summary: it is **triangularly equivalent** to the complete raw prefix
[
J_{13}(F)=(c_2,c_3,ldots,c_{13}).
]

This immediately improves the unweighted fixed-return-order extraction on
the hard common-boundary theta.

If the original theta has
[
L=n^{gamma-o(1)}
]
arms with distinct physical (J_{13})-states, then after the usual
subpower thinning there is a subtheta of
[
oxed{
n^{gamma/6-o(1)}
}
	ag{3}
]
arms with one common first active return order
[
oxed{
min{2,5,8,10,11,13}
}
	ag{4}
]
and pairwise distinct return colours at that order.

This replaces the earlier raw 12-level prefix-tree bound
[
n^{gamma/12-o(1)}.
]

No new algebraic or spectral assumption is used.

---

## 1. The six normalized coordinates

Write
[
D=D_c=3ac-b^2.
]

The normalized coordinates are

[
oxed{C=c_2,}
	ag{5}
]

[
oxed{E=c_5+C^2,}
	ag{6}
]

[
oxed{
Z
=
c_8-rac53C^3+rac72CE+D^3C,
}
	ag{7}
]

[
oxed{
X
=
c_{10}
+Dleft(rac{26}{3}C^3-18CEight)
+rac{16}{3}DZ,
}
	ag{8}
]

[
oxed{
Y
=
c_{11}
+rac{10}{3}C^4
-rac{25}{2}C^2E
+rac52E^2
+5CZ
-10D^3C^2,
}
	ag{9}
]

and

[
oxed{
egin{aligned}
T
={}&
c_{13}
+6CX+rac{70}{9}DY\
&-25DC^4+93DC^2E-18DE^2\
&-38DCZ+9D^4C^2.
end{aligned}
}
	ag{10}
]

The retained first primes satisfy (p>3), so all displayed rational
constants are units modulo (p).

---

## 2. Triangular recovery of the active raw coefficients

The definitions invert successively.

First,
[
oxed{c_2=C.}
	ag{11}
]

Then
[
oxed{c_5=E-C^2.}
	ag{12}
]

Next,
[
oxed{
c_8
=
Z+rac53C^3-rac72CE-D^3C.
}
	ag{13}
]

Then
[
oxed{
c_{10}
=
X
-Dleft(rac{26}{3}C^3-18CEight)
-rac{16}{3}DZ.
}
	ag{14}
]

Next,
[
oxed{
c_{11}
=
Y
-rac{10}{3}C^4
+rac{25}{2}C^2E
-rac52E^2
-5CZ
+10D^3C^2.
}
	ag{15}
]

Finally,
[
oxed{
egin{aligned}
c_{13}
={}&
T-6CX-rac{70}{9}DY\
&+25DC^4-93DC^2E+18DE^2\
&+38DCZ-9D^4C^2.
end{aligned}
}
	ag{16}
]

Thus the six active Laurent coefficients are recovered uniquely from
(mathfrak S).

---

## 3. Recover every passive coefficient

The universal all-unity identities give

[
oxed{c_3=0,}
	ag{17}
]

[
oxed{c_4=-Dc_2,}
	ag{18}
]

[
oxed{c_6=D^2c_2,}
	ag{19}
]

[
oxed{c_7=-3Dc_5,}
	ag{20}
]

[
oxed{c_9=6D^2c_5,}
	ag{21}
]

and

[
oxed{
c_{12}
=
-5Dc_{10}-10D^2c_8-6D^5c_2.
}
	ag{22}
]

Therefore (11)--(22) recover the entire raw prefix
[
J_{13}
]
from (mathfrak S).

Conversely, (5)--(10) recover (mathfrak S) from (J_{13}).

Hence
[
oxed{
J_{13}
longleftrightarrow
(C,E,Z,X,Y,T)
}
	ag{23}
]
is an exact triangular bijection on the formal all-unity path state.

---

## 4. Physical fibre consequence

The order-13 decoder already proves on
[
D
e0
]
that, after the standard bounded-degree avoidance thinning,

> fixed source graph root + fixed (J_{13}) has only (M^{o(1)})
> physical native alternating three-edge paths.

By (23), fixing (mathfrak S) is exactly the same as fixing (J_{13}).

Therefore
[
oxed{
	ext{fixed source root}
+
(C,E,Z,X,Y,T)
Longrightarrow
M^{o(1)}
	ext{ physical paths}.
}
	ag{24}
]

So the six-state tuple is a legitimate deterministic full path colour.  It
does not hide an additional path-lift multiplicity.

---

## 5. First differing state coordinate equals first differing Laurent order

Order the normalized state as
[
C, E, Z, X, Y, T.
	ag{25}
]

Let two physical arm germs (F,G) agree in all preceding state coordinates
and first differ at one coordinate in (25).

### First difference in (C)

Then (c_2(F)
e c_2(G)), so
[
m=2.
]

### First difference in (E)

Equality of (C) gives equality of (c_2,c_3,c_4).  By (12),
different (E) is exactly different (c_5), so
[
m=5.
]

### First difference in (Z)

Equality of (C,E) fixes every raw coefficient through (c_7).  Equation
(13) shows different (Z) is exactly different (c_8), so
[
m=8.
]

### First difference in (X)

Equality of (C,E,Z) fixes (c_8,c_9).  Equation (14) shows different
(X) is exactly different (c_{10}), so
[
m=10.
]

### First difference in (Y)

Equality of (C,E,Z,X) fixes every raw coefficient through (c_{10}).
Equation (15) shows different (Y) is exactly different (c_{11}), so
[
m=11.
]

### First difference in (T)

Equality of the first five normalized coordinates fixes
[
c_2,ldots,c_{12}
]
using (11)--(15) and (22).  Equation (16) shows different (T) is exactly
different (c_{13}), so
[
m=13.
]

Thus
[
oxed{
	ext{first differing normalized state coordinate}
Longleftrightarrow
	ext{first differing Laurent order}.
}
	ag{26}
]

---

## 6. Six-level active prefix tree

Take the germ-rainbow common-boundary theta after the order-13 decoder
thinning.  It has
[
L=n^{gamma-o(1)}
]
arms with pairwise distinct (J_{13})-states, hence by (23) pairwise
distinct six-states.

Build the prefix tree in the six coordinates (25).

Suppose every node had fewer than (B) children.  Then the number of leaves
would be (<B^6).

Since there are (L) distinct leaves,
[
B^6ge L.
]
Hence some node has at least
[
oxed{
L^{1/6}
}
	ag{27}
]
children.

Take one representative arm below each child.

All chosen arms have the same preceding normalized coordinates and pairwise
distinct next coordinate.  By (26), their pairwise relative returns have
one common first nonzero Laurent order in the set (4), and the
corresponding return colours are pairwise distinct.

Therefore the selected subtheta has
[
oxed{
L^{1/6}
=
n^{gamma/6-o(1)}
}
	ag{28}
]
arms.

This proves (3)--(4).

---

## 7. Exact group law of the compressed state

The six-state is also closed under physical path composition.

For (F_2circ F_1),

[
C_{12}=C_1+C_2,
	ag{29}
]

[
E_{12}=E_1+E_2,
	ag{30}
]

[
Z_{12}
=
Z_1+Z_2-rac32(C_1E_2-C_2E_1),
	ag{31}
]

[
X_{12}=X_1+X_2,
	ag{32}
]

[
Y_{12}
=
Y_1+Y_2
+3C_2Z_1-3C_1Z_2
-rac92C_1C_2(E_1+E_2),
	ag{33}
]

and

[
T_{12}
=
T_1+T_2+4(C_2X_1-C_1X_2).
	ag{34}
]

The inverse is coordinatewise negation:
[
oxed{
mathfrak S(F^{-1})
=
-mathfrak S(F).
}
	ag{35}
]

Thus a relative return state
[
mathfrak S(F_i^{-1}F_j)
]
is computed entirely inside this six-dimensional nilpotent polynomial
group.

This is useful for deterministic conflict/rainbow bookkeeping: no raw
12-coordinate Laurent prefix needs to be carried after this checkpoint.

---

## 8. Weighted interface

The weighted (B_h) theorem already shows that **after one first-return
coordinate is fixed**, a Sidon/(B_h) thinning retains an explicit
polynomial fraction of arbitrary physical (ell^2) arm mass.

The remaining weighted issue is therefore only the active six-level prefix
tree itself.

Equation (24) sharpens that future dichotomy:

1. either a broad active-prefix node retains polynomial physical mass, in
   which case the fixed-order (B_h) theorem applies; or
2. the mass concentrates on a small number of complete six-state cells,
   each of which contains only (M^{o(1)}) physical paths at a fixed source.

No 12-level passive-coordinate concentration has to be tracked.

This checkpoint does not yet claim the second branch is globally paid; it
only reduces the weighted prefix problem to six genuine physical states.

---

## 9. Scope

The improvement (28) applies to the nondegenerate branch
[
D_c
e0.
]

At
[
D_c=0
]
the existing order-17 decoder remains valid, but the universal full
six-coordinate triangular classification through 17 has not been proved.
Do not transfer the (gamma/6) exponent there without a separate
argument.

No new Fourier projector is introduced by the six-state compression.
Coordinates (E,X) are additive physical path labels but still do not carry
a free scalar spectral normalization; (Z,Y,T) are central/order-sensitive
labels.

No global `STATUS.md` or `HANDOFF.md` edit is made.
