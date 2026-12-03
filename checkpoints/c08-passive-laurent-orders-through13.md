# C08 checkpoint — exact passive Laurent orders through 13

**Status: PROVED universal first-difference classification through order 13 for all physical all-unity composites. Scalar eighth remains OPEN.**

The preceding C08 checkpoint shows that on the nondegenerate cubic branch
[
D_c=3ac-b^2
e0
]
the alternating native three-edge path is already six-dimensional by order
13, with active Jacobian coordinates
[
(c_2,c_5,c_8,c_{10},c_{11},c_{13}).
]

This checkpoint proves that the complementary orders are not merely absent
from that one Jacobian witness. They are **universally passive** for every
all-unity physical path composite.

In addition to the already-known identities
[
c_3=0,
	ag{1}
]
[
c_4=-D_c c_2,
	ag{2}
]
[
c_6=D_c^2c_2,
	ag{3}
]
[
c_7=-3D_c c_5,
	ag{4}
]
one has the new exact identities
[
oxed{
c_9=6D_c^2c_5,
}
	ag{5}
]
and
[
oxed{
c_{12}
=
-5D_c c_{10}
-10D_c^2c_8
-6D_c^5c_2.
}
	ag{6}
]

They hold for every finite composition of native/inverse all-unity B04 edge
germs of one fixed ambient cubic.

Consequently, if two physical arm germs first differ at an order
[
mle13,
]
then
[
oxed{
min{2,5,8,10,11,13}.
}
	ag{7}
]

Combining (7) with the new order-13 decoder gives the exact nondegenerate
return split:
[
oxed{
D_c
e0
Longrightarrow
min{2,5,8,10,11,13}
}
	ag{8}
]
on the extracted fixed-order return fan.

This is the correct replacement for the false pure-(3k+2) grading.

---

## 1. One-edge identities

Use the exact all-unity edge equation
[
A_2Delta^3
+3A_1WDelta^2
+3B(W^2+D_c)Delta
=3K
	ag{9}
]
with
[
Delta(W)=sum_{mge2}d_mW^{-m}.
]

Coefficient recursion through order 12 gives the known relations
(1)--(4) and, by direct simplification,
[
oxed{
d_9-6D_c^2d_5=0,
}
	ag{10}
]
[
oxed{
d_{12}
+5D_c d_{10}
+10D_c^2d_8
+6D_c^5d_2
=0.
}
	ag{11}
]

No restriction on the edge shape ((B,L)) is used beyond the live
all-unity chart.

Thus every physical generator satisfies (5)--(6).

---

## 2. The order-nine defect is additive under composition

For a germ (F), define
[
R_9(F)
:=
c_9(F)-6D_c^2c_5(F).
	ag{12}
]

Take two all-unity germs (F_1,F_2) satisfying the lower universal
relations (1)--(4). The exact Laurent composition law through order nine
gives
[
oxed{
R_9(F_2circ F_1)
=
R_9(F_1)+R_9(F_2).
}
	ag{13}
]

One way to see the cancellation explicitly is to use
[
c_5(F_2F_1)
=
c_{5,1}+c_{5,2}-2c_{2,1}c_{2,2},
]
while the order-nine composition terms reduce, under (1)--(4), to
[
c_{9,1}+c_{9,2}
-12D_c^2c_{2,1}c_{2,2}.
]
Subtracting (6D_c^2c_5(F_2F_1)) leaves exactly the two individual
(R_9)'s.

Since every edge generator has (R_9=0), every finite path composite has
[
R_9=0.
]

This proves (5).

---

## 3. The order-twelve defect is also additive

Assume now (1)--(5) and define
[
R_{12}(F)
:=
c_{12}(F)
+5D_c c_{10}(F)
+10D_c^2c_8(F)
+6D_c^5c_2(F).
	ag{14}
]

A direct exact substitution into the Laurent composition law through
(W^{-12}) gives
[
oxed{
R_{12}(F_2circ F_1)
=
R_{12}(F_1)+R_{12}(F_2).
}
	ag{15}
]

All mixed terms cancel after using precisely

- (c_3=0);
- (c_4=-D_cc_2);
- (c_6=D_c^2c_2);
- (c_7=-3D_cc_5);
- (c_9=6D_c^2c_5).

Equation (11) says every physical edge generator has
[
R_{12}=0.
]
Therefore every physical path composite has
[
R_{12}=0,
]
which is exactly (6).

Because inverse traversals are inverses inside the same formal group,
(5)--(6) also hold for arbitrary words containing reversed physical edges.

---

## 4. First-difference classification

Let (F,G) be two physical all-unity path germs and suppose their first
different Laurent coefficient is (c_m) with
[
mle13.
]

The passive orders are excluded as follows.

### (m=3)
Both coefficients vanish by (1).

### (m=4)
Equality of (c_2) and (2) force equality of (c_4).

### (m=6)
Equality of (c_2) and (3) force equality of (c_6).

### (m=7)
Equality of (c_5) and (4) force equality of (c_7).

### (m=9)
Equality of (c_5) and (5) force equality of (c_9).

### (m=12)
All lower coefficients agree, in particular
[
c_2, c_8, c_{10}
]
agree. Equation (6) then forces equality of (c_{12}).

Thus no passive order can be the first difference. The only possibilities
through 13 are
[
2,5,8,10,11,13.
]

This proves (7).

---

## 5. Compatibility with the order-13 Jacobian

The order-13 C08 Jacobian certificate proves, for
[
D_c
e0,qquad K
e0,
]
that
[
(c_2,c_5,c_8,c_{10},c_{11},c_{13})
]
has full rank six at the physical alternating three-edge witness.

The present theorem shows that this coordinate list is not accidental:

- (c_9) carries no new direction after (c_5);
- (c_{12}) carries no new direction after
  (c_2,c_8,c_{10});
- the earlier passive orders are already controlled by (1)--(4).

So the prefix-rank growth
[
2, 5, 8, 10, 11, 13
]
is exactly aligned with the universal first-difference structure through
order 13.

---

## 6. Consequence for the current return fan

On the (D_c
e0) common-boundary germ-rainbow theta, the new order-13
decoder and prefix extraction give
[
n^{gamma/12-o(1)}
]
arms with one fixed first-difference order (mle13).

This checkpoint sharpens that statement to
[
oxed{
min{2,5,8,10,11,13}.
}
	ag{16}
]

The first three are already structurally identified:

- (m=2): genuine existing multilevel voltage;
- (m=5): second additive B04 voltage;
- (m=8): Heisenberg central return.

Therefore the genuinely unclassified nondegenerate return orders are now
only
[
oxed{
m=10, 11, 13.
}
	ag{17}
]

This is a substantial reduction from the previous generic range
(m=9,ldots,17).

---

## 7. Next exact task

Do not search all Laurent orders independently.

The remaining formal-algebra task on (D_c
e0) is only to identify
normalized path coordinates whose first uncancelled terms are
[
c_{10},quad c_{11},quad c_{13}.
]

For each one, determine whether it is

1. an additive path coordinate;
2. a central/non-coboundary coordinate in the next nilpotent layer; or
3. algebraically dependent on an already-existing physical B09/cofactor
   label on the hard theta.

The (m=5) operator-placement no-go remains in force: a newly identified
additive coordinate does not automatically supply a new legal Fourier
projector.

No global `STATUS.md` or `HANDOFF.md` edit is made.
