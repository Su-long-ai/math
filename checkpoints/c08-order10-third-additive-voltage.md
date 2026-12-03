# C08 checkpoint — the order-10 return is a third exact additive B04 path coordinate

**Status: PROVED exact additive normalization of (c_{10}). Scalar eighth remains OPEN.**

The nondegenerate native return route is now reduced to first-difference
orders
[
min{2,5,8,10,11,13}.
]

The first three are already identified with the first additive voltage,
second additive voltage, and the Heisenberg central coordinate.

This checkpoint identifies the order-10 branch exactly.

For an all-unity germ
[
F(W)=W+sum_{
uge2}c_
u(F)W^{-
u}
]
of one fixed ambient cubic, put
[
D:=D_c=3ac-b^2.
]

Recall the exact lower coordinates
[
oxed{
C(F)=c_2(F),
}
	ag{1}
]
[
oxed{
E(F)=c_5(F)+C(F)^2,
}
	ag{2}
]
and
[
oxed{
Z(F)
=
c_8(F)
-rac53C(F)^3
+rac72 C(F)E(F)
+D^3C(F).
}
	ag{3}
]

They satisfy
[
C(F_2F_1)=C_1+C_2,
]
[
E(F_2F_1)=E_1+E_2,
]
and
[
Z(F_2F_1)
=
Z_1+Z_2
-rac32(C_1E_2-C_2E_1).
	ag{4}
]

Define the new order-10 coordinate
[
oxed{
X(F)
=
c_{10}(F)
+
Dleft(
rac{26}{3}C(F)^3
-18C(F)E(F)
ight)
+
rac{16}{3}D,Z(F).
}
	ag{5}
]

Then
[
oxed{
X(F_2circ F_1)
=
X(F_1)+X(F_2).
}
	ag{6}
]

Thus (X) is a third exact additive coordinate of the physical all-unity
path group.

Equivalently, eliminating (Z),
[
oxed{
egin{aligned}
X(F)
={}&
c_{10}(F)
+rac{16}{3}D,c_8(F)
-rac{2}{9}D,c_2(F)^3\
&+rac23D,c_2(F)E(F)
+rac{16}{3}D^4c_2(F).
end{aligned}
}
	ag{7}
]

---

## 1. Raw order-10 composition defect

Let
[
C_i=c_2(F_i),qquad
E_i=c_5(F_i)+C_i^2.
]

Using the universal passive Laurent identities through order nine, the exact
composition formula gives
[
egin{aligned}
c_{10}(F_2F_1)
={}&
c_{10,1}+c_{10,2}\
&+
DBig(
10E_1C_2
+26C_1E_2\
&qquad
-26C_1^2C_2
-26C_1C_2^2
Big).
end{aligned}
	ag{8}
]

The asymmetric coefficients (10,26) show immediately that a correction
using only a symmetric polynomial in the additive pair ((C,E)) cannot make
(c_{10}) additive.

This is where the already-existing Heisenberg central coordinate (Z)
enters.

---

## 2. Separate symmetric and symplectic pieces

The mixed (CE) part of (8) decomposes as
[
10E_1C_2+26C_1E_2
=
18(C_1E_2+C_2E_1)
+
8(C_1E_2-C_2E_1).
	ag{9}
]

The cubic term is
[
-26C_1C_2(C_1+C_2).
	ag{10}
]

The coboundary of
[
Dleft(rac{26}{3}C^3-18CEight)
]
cancels precisely

- the cubic term (10);
- the symmetric part in (9).

The only remaining composition defect is
[
oxed{
8D(C_1E_2-C_2E_1).
}
	ag{11}
]

But the Heisenberg coordinate has defect
[
Z(F_2F_1)-Z_1-Z_2
=
-rac32(C_1E_2-C_2E_1).
	ag{12}
]

Multiplying (12) by
[
rac{16}{3}D
]
gives exactly
[
-8D(C_1E_2-C_2E_1),
]
which cancels (11).

This proves (6).

---

## 3. Inverse and ordered paths

Because (X) is exactly additive,
[
oxed{
X(F^{-1})=-X(F).
}
	ag{13}
]

For an ordered physical path
[
mathcal P=(F_1^{arepsilon_1},ldots,F_k^{arepsilon_k}),
]
with inverse traversals represented by the inverse germs,
[
oxed{
X(mathcal P)
=
sum_{i=1}^k
arepsilon_i X(F_i).
}
	ag{14}
]

Thus (X) is a genuine path voltage in the algebraic sense: no path-order
area correction remains after the normalization (5).

This does **not** mean the scalar operator already contains a Fourier
projector in (X).

---

## 4. One-edge formula

For the exact edge recursion
[
A_2Delta^3
+3A_1WDelta^2
+3B(W^2+D)Delta
=3K,
]
the normalized coordinate (5) simplifies to
[
oxed{
X_e
=
rac{DK}{9B^5}
left[
9B^4D^3
+
K^2,mathcal P(B,L)
ight],
}
	ag{15}
]
where
[
oxed{
egin{aligned}
mathcal P(B,L)
={}&
2B^4
+12B^3L
+6B^3
+12B^2L^2\
&+36B^2L
+4B^2
+36BL^2
+24BL
+24L^2.
end{aligned}
}
	ag{16}
]

So (X_e) is a bounded-degree rational function of the genuine B04 edge
shape ((B,L)), exact level parameter (K), and the fixed ambient cubic
parameter (D).

In particular,
[
oxed{
D=0Longrightarrow X_e=0.
}
	ag{17}
]

This matches the separate (D=0) three-step prefix behaviour and explains
why (c_{10}) becomes an active direction only on the nondegenerate
(D
e0) branch.

---

## 5. Identification of the (m=10) return colour

Let (F_i,F_j) be two common-boundary arms whose first differing Laurent
coefficient is at
[
m=10.
]

Then all coefficients below 10 agree. In particular
[
C_i=C_j,qquad
E_i=E_j,qquad
Z_i=Z_j.
]

All correction terms in (5) are therefore equal on the two arms. Hence
[
oxed{
c_{10}(F_j)-c_{10}(F_i)
=
X(F_j)-X(F_i).
}
	ag{18}
]

For the return
[
R_{ij}=F_i^{-1}F_j,
]
additivity gives
[
oxed{
c_{10}(R_{ij})
=
X(R_{ij})
=
X(F_j)-X(F_i).
}
	ag{19}
]

Thus the order-10 return-Sidon colour is exactly a difference of one
physical bounded-degree additive path coordinate.

---

## 6. Updated return classification

On (D
e0), through order 13:
[
oxed{
egin{array}{c|l}
m & 	ext{normalized physical path coordinate}\
hline
2 & Cquad	ext{(first multilevel voltage)}\
5 & Equad	ext{(second additive voltage)}\
8 & Zquad	ext{(Heisenberg central / ordered-area coordinate)}\
10 & Xquad	ext{(third exact additive voltage)}\
11 & 	ext{unclassified}\
13 & 	ext{unclassified}
end{array}
}
	ag{20}
]

So the genuinely unclassified formal orders have dropped from three to two:
[
oxed{m=11, 13.}
	ag{21}
]

---

## 7. Operator warning

The (m=10) classification is analogous to the earlier (m=5)
classification.

Equation (14) proves that (X) is a real physical bounded-degree additive
path invariant.

It does **not** create a new legal normalized Fourier average in the scalar
operator.

The exact next questions are:

1. whether (X) is already encoded with bounded fibre by a retained B09 /
   cofactor / turn-code spectral state; or
2. whether the hard theta can carry a power fraction with fixed existing
   spectral labels but varying (X).

If neither holds, (X) remains available only as a deterministic
conflict/rainbow colour.

No global `STATUS.md` or `HANDOFF.md` edit is made.
