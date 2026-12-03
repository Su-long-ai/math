# C08 checkpoint — the order-11 return is a step-three central path coordinate

**Status: PROVED exact normalized group law for the (m=11) return. Scalar eighth remains OPEN.**

On the nondegenerate all-unity return branch, the only first-difference
orders through 13 are
[
2,5,8,10,11,13.
]

The normalized lower coordinates are:

[
C=c_2,
]
the first additive voltage;

[
E=c_5+C^2,
]
the second additive voltage;

[
Z
=
c_8-rac53C^3+rac72CE+D^3C,
qquad D=D_c,
]
the Heisenberg central coordinate; and

[
X
=
c_{10}
+
Dleft(rac{26}{3}C^3-18CEight)
+rac{16}{3}DZ,
]
the third exact additive voltage.

This checkpoint normalizes (c_{11}).

Define
[
oxed{
Y
=
c_{11}
+rac{10}{3}C^4
-rac{25}{2}C^2E
+rac52E^2
+5CZ
-10D^3C^2.
}
	ag{1}
]

Then, for (F_2circ F_1),
[
oxed{
egin{aligned}
Y(F_2F_1)
={}&Y_1+Y_2
+3C_2Z_1-3C_1Z_2\
&-rac92C_1C_2(E_1+E_2).
end{aligned}
}
	ag{2}
]

Thus (Y) is the central coordinate of the next extension of the
((C,E,Z,X)) path group.

The new extension is genuinely order-sensitive. If two adjacent path
pieces are exchanged,
[
oxed{
Y(F_2F_1)-Y(F_1F_2)
=
6(C_2Z_1-C_1Z_2).
}
	ag{3}
]

So the order-11 return detects the new symplectic pairing between the first
voltage (C) and the Heisenberg central coordinate (Z).

---

## 1. Raw order-11 composition

Using the universal passive identities through order nine, the raw
composition law is
[
egin{aligned}
c_{11}(F_2F_1)
={}&c_{11,1}+c_{11,2}
+10D^3C_1C_2
-4C_1^3C_2\
&+15C_1^2c_{5,2}
+6C_1c_{5,1}C_2
-8C_1c_{8,2}\
&-5c_{5,1}c_{5,2}
-2c_{8,1}C_2.
end{aligned}
	ag{4}
]

Replace
[
c_5=E-C^2
]
and
[
c_8
=
Z+rac53C^3-rac72CE-D^3C.
]

The raw defect becomes a polynomial in
[
(C_1,E_1,Z_1),qquad(C_2,E_2,Z_2).
]

---

## 2. Remove the coboundary part

The single-state correction
[
Q(C,E,Z)
=
rac{10}{3}C^4
-rac{25}{2}C^2E
+rac52E^2
+5CZ
-10D^3C^2
	ag{5}
]
is chosen so that
[
Y=c_{11}+Q.
]

Use the exact lower group laws
[
C_{12}=C_1+C_2,
]
[
E_{12}=E_1+E_2,
]
[
Z_{12}
=
Z_1+Z_2-rac32(C_1E_2-C_2E_1).
]

A direct exact expansion gives
[
egin{aligned}
&c_{11}(F_2F_1)-c_{11,1}-c_{11,2}\
&quad+
Q(C_{12},E_{12},Z_{12})
-Q(C_1,E_1,Z_1)
-Q(C_2,E_2,Z_2)\
&=
3C_2Z_1-3C_1Z_2
-rac92C_1C_2(E_1+E_2).
end{aligned}
	ag{6}
]

This is exactly (2).

---

## 3. Central-extension interpretation

The right side of (2) depends only on lower coordinates. The (Y_i)
themselves do not enter the lower group laws.

Therefore (Y) is a genuine central extension coordinate over the lower
path group.

The cocycle contains both

- an antisymmetric term
  [
  3(C_2Z_1-C_1Z_2);
  ]
- a symmetric correction
  [
  -rac92C_1C_2(E_1+E_2).
  ]

The symmetric term is part of the chosen step-three group law, but it
disappears from the adjacent-transposition difference.

Indeed, swapping (1leftrightarrow2) in (2) gives
[
Y(F_1F_2)
=
Y_1+Y_2
+3C_1Z_2-3C_2Z_1
-rac92C_1C_2(E_1+E_2).
]

Subtracting proves (3).

Thus the first genuinely order-sensitive bracket in the (Y)-coordinate
is
[
oxed{
[C,Z].
}
	ag{7}
]

---

## 4. Inverse

Because (Y) is a central extension coordinate, its inverse is obtained by
solving
[
Y(FF^{-1})=0.
]

The lower coordinates satisfy
[
C(F^{-1})=-C,
qquad
E(F^{-1})=-E,
qquad
Z(F^{-1})=-Z.
]

Substituting into (2), the cocycle vanishes:
[
3(-C)Z-3C(-Z)
-rac92C(-C)(E-E)=0.
]

Hence
[
oxed{
Y(F^{-1})=-Y(F).
}
	ag{8}
]

So return words may use the same signed traversal convention as the lower
normalized coordinates.

---

## 5. One-edge bounded-degree formula

For one exact all-unity edge
[
A_2Delta^3
+3A_1WDelta^2
+3B(W^2+D)Delta
=3K,
]
the normalized coordinate (1) simplifies to
[
oxed{
Y_e
=
rac{
5K^2(B+1)(B+2L)
}{
6B^7
}
,
mathcal Q(B,L,K,D),
}
	ag{9}
]
where
[
oxed{
egin{aligned}
mathcal Q
={}&
12B^4D^3
-4B^4K^2
-18B^3K^2L
-9B^3K^2\
&-18B^2K^2L^2
-42B^2K^2L
-3B^2K^2\
&-42BK^2L^2
-24BK^2L
-24K^2L^2.
end{aligned}
}
	ag{10}
]

Thus (Y_e) is again a bounded-degree rational function of the genuine
edge shape and exact level.

No abstract formal coordinate has been introduced without a physical
edge formula.

---

## 6. Identification of the (m=11) return colour

Let (F_i,F_j) be common-boundary arms whose first differing Laurent order
is
[
m=11.
]

Then all lower coefficients agree, including
[
c_2,c_5,c_8,c_{10}.
]

Therefore all normalized lower coordinates agree:
[
C_i=C_j,quad
E_i=E_j,quad
Z_i=Z_j,quad
X_i=X_j.
]

The correction (Q(C,E,Z)) in (1) is identical on the two arms. Hence
[
oxed{
c_{11}(F_j)-c_{11}(F_i)
=
Y(F_j)-Y(F_i).
}
	ag{11}
]

For the return word
[
R_{ij}=F_i^{-1}F_j,
]
the lower total coordinates vanish. Equation (2) then gives
[
oxed{
Y(R_{ij})
=
Y(F_j)-Y(F_i)
=
c_{11}(F_j)-c_{11}(F_i).
}
	ag{12}
]

Thus the (m=11) return-Sidon colour is exactly the new step-three central
path coordinate.

---

## 7. Updated exact return hierarchy

On (D
e0), through order 13:
[
oxed{
egin{array}{c|l}
m & 	ext{normalized path coordinate}\
hline
2 & Cquad	ext{additive}\
5 & Equad	ext{additive}\
8 & Zquad	ext{Heisenberg central}\
10 & Xquad	ext{additive}\
11 & Yquad	ext{step-three central}\
13 & 	ext{unclassified}
end{array}
}
	ag{13}
]

So the formal classification problem is now reduced to exactly one order:
[
oxed{m=13.}
	ag{14}
]

---

## 8. Operator scope

Like (Z), the coordinate (Y) is a real bounded-degree physical path
invariant and detects path order.

This does not automatically create a new scalar Fourier projector.

The useful next roles for (Y) are:

1. a deterministic conflict/rainbow colour on the short theta;
2. a noncommutative return invariant in a higher trace;
3. a candidate for bounded-fibre transfer to an already-retained
   B09/cofactor/path-code label.

The (m=11) branch no longer needs additional formal Laurent algebra.

No global `STATUS.md` or `HANDOFF.md` edit is made.
