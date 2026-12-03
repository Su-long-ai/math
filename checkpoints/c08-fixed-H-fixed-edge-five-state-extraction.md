# C08 checkpoint — fixed-H fixed-edge books have only five active return levels

**Status: PROVED stronger weighted return extraction inside the genuine fixed-voltage carrier. Scalar eighth remains OPEN at the broad-colour operator step.**

The previous C08 checkpoint treats an arbitrary clean fixed-edge return book
and obtains a weighted fixed-order fan of exponent (ho/6).

The actual C01 high-load branch is more structured.

Before the prefix-load dichotomy, C01 has already selected one **genuine
physical total multilevel voltage**
[
H_*inmathbf F_p.
]
The high-load alternative then fixes one physical crossed edge
[
e_*.
]

On this fixed-((H_*,e_*)) book, the first normalized return coordinate
[
C=c_2
]
is automatically constant.

Therefore the active prefix tree has only five levels
[
oxed{
E, Z, X, Y, T
}
	ag{1}
]
corresponding to first-return orders
[
oxed{
5, 8, 10, 11, 13.
}
	ag{2}
]

If the fixed-edge book has weighted load
[
L(e_*)ge n^{ho-o(1)},
]
then it contains a weighted fixed-order return fan with

[
oxed{
n^{ho/5-o(1)}
}
	ag{3}
]
distinct return colours and total physical mass

[
oxed{
n^{ho/5-o(1)}.
}
	ag{4}
]

Thus the (m=2) branch is absent from the genuine fixed-H high-load book,
and the prefix exponent improves from (ho/6) to (ho/5).

---

## 1. Additivity of the first return voltage

For the normalized all-unity path state,
[
C(F)=c_2(F)
]
is exactly additive:
[
C(F_2F_1)=C(F_1)+C(F_2),
qquad
C(F^{-1})=-C(F).
	ag{5}
]

It is the first multilevel B04 voltage coordinate.

C01's selected fixed-H carrier consists of closed words
[
mathcal C
=
mathcal Pcirc e_*^{arepsilon}
]
with
[
oxed{
C(mathcal C)=H_*.
}
	ag{6}
]

Here (mathcal P) is the complementary three-edge return prefix and
(arepsilon=pm1) is fixed by the role/orientation convention of the
chosen closing edge.

Because (e_*) is one fixed physical crossed edge,
[
C(e_*)
]
is fixed.

Using (5),(6),
[
oxed{
C(mathcal P)
=
H_*-arepsilon C(e_*).
}
	ag{7}
]

Therefore every arm in the fixed-((H_*,e_*)) book has the same
(C)-coordinate.

---

## 2. First return order cannot be 2

Take two return prefixes (mathcal P_i,mathcal P_j) in the book.

Equation (7) gives
[
C(mathcal P_i)=C(mathcal P_j).
]

Hence
[
c_2(mathcal P_i)=c_2(mathcal P_j).
]

So their relative return
[
mathcal P_i^{-1}mathcal P_j
]
has vanishing order-2 coefficient.

Thus
[
oxed{
m=2
	ext{ is impossible in a fixed-}(H_*,e_*)	ext{ book}.
}
	ag{8}
]

On the nondegenerate order-13 branch the only possible first differences
are therefore exactly (2).

---

## 3. Five-state triangular equivalence

Since (C) is fixed, the full normalized six-state
[
(C,E,Z,X,Y,T)
]
is determined by the five-state
[
oxed{
mathfrak S_5=(E,Z,X,Y,T).
}
	ag{9}
]

Conversely, together with the known constant (C_*), the five-state
recovers the complete (J_{13}) prefix by the exact triangular formulas
already proved.

Thus for a fixed source/boundary and fixed (C_*),
[
oxed{
J_{13}
longleftrightarrow
(E,Z,X,Y,T).
}
	ag{10}
]

The physical decoder therefore gives
[
oxed{
	ext{fixed source}
+
(E,Z,X,Y,T)
Longrightarrow
M^{o(1)}
	ext{ physical prefixes}.
}
	ag{11}
]

---

## 4. Five-level weighted tree

Let the fixed-edge book have total mass
[
W=L(e_*)ge n^{ho-o(1)}.
]

Each book word still has weight at most one, so every arm weight is
[
le1.
]

By (11), every complete five-state cell has total mass
[
oxed{
M^{o(1)}.
}
	ag{12}
]

Run the weighted prefix tree only in the coordinate order
[
E, Z, X, Y, T.
	ag{13}
]

For any (Rge2), either:

1. one complete five-state cell has mass (>WR^{-5}); or
2. some prefix node has mass (>WR^{-4}), at least (R) distinct next
   coordinate values, and every child has mass at most the node mass divided
   by (R).

This is the same greedy heavy-child proof as the six-level theorem, with
five levels.

---

## 5. Optimize against the physical state-cell cap

Choose
[
oxed{
R=n^{ho/5-arepsilon}
}
	ag{14}
]
for fixed small
[
0<arepsilon<ho/5.
]

The concentrated alternative would require one complete state cell of mass
[
>
WR^{-5}
ge
n^{5arepsilon-o(1)},
]
contradicting the subpower cap (12).

Therefore the broad branch occurs.

It has at least
[
oxed{
R=n^{ho/5-arepsilon}
}
	ag{15}
]
distinct return colours at one order in (2), and mass
[
egin{aligned}
W_{m node}
&>
WR^{-4}\
&ge
n^{ho-o(1)}
n^{-4(ho/5-arepsilon)}\
&=
n^{ho/5+4arepsilon-o(1)}.
end{aligned}
]

Letting (arepsilon) be arbitrarily small relative to the fixed bad
exponent gives (3)--(4).

---

## 6. Updated high-load successor

The high-load branch of C01's prefix-load dichotomy now has no weighted
prefix ambiguity on (D_c
e0):

[
oxed{
egin{aligned}
&	ext{fixed genuine voltage }H_*\
&+	ext{ fixed crossed edge }e_*\
&+ L(e_*)ge n^{ho-o(1)}
end{aligned}
}
]
forces
[
oxed{
	ext{a power-heavy fixed-order fan at }
min{5,8,10,11,13}
}
]
with exponent (ho/5).

The next treatment is order-specific:

- (m=5): determinant-derived second additive voltage (E);
- (m=8): Heisenberg central return (Z);
- (m=10): third additive voltage (X);
- (m=11): central return (Y);
- (m=13): central return (T).

There is no remaining (m=2) case inside this already-selected fixed-H
book.

---

## 7. Unweighted corollary

If a fixed-((H_*,e_*)) clean return book contains
[
L=n^{gamma-o(1)}
]
distinct physical (J_{13})-states, then the five-level active tree gives a
fixed-order subbook of cardinality
[
oxed{
n^{gamma/5-o(1)}
}
]
instead of the generic six-state
[
n^{gamma/6-o(1)}
]
or old raw-prefix
[
n^{gamma/12-o(1)}.
]

---

## 8. Scope

The theorem requires:

- an already-selected genuine fixed total graph/multilevel voltage (H_*);
- one fixed physical crossed edge (e_*);
- the clean nondegenerate (D_c
e0) three-edge return prefix;
- the order-13 decoder.

It does not claim a free cost for selecting (H_*); that cost is already
explicitly paid in C01 by the physical partition
[
Theta=sum_HTheta_H.
]

No new Fourier coordinate is introduced for the five remaining return
labels.

No global `STATUS.md` or `HANDOFF.md` edit is made.
