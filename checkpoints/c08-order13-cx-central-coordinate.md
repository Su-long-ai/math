# C08 checkpoint — the order-13 return closes the nondegenerate jet hierarchy as a [C,X] central extension

**Status: PROVED exact normalized group law for the final active order through 13. Scalar eighth remains OPEN.**

For the nondegenerate cubic branch
[
D=D_c=3ac-b^2
e0,
]
C08 has now proved that the only possible first-difference orders through the
short exact decoder are
[
2,5,8,10,11,13.
]

The normalized lower coordinates are:

[
C=c_2,
]
[
E=c_5+C^2,
]
[
Z=c_8-rac53C^3+rac72CE+D^3C,
]
[
X
=
c_{10}
+Dleft(rac{26}{3}C^3-18CEight)
+rac{16}{3}DZ,
]
and
[
Y
=
c_{11}
+rac{10}{3}C^4
-rac{25}{2}C^2E
+rac52E^2
+5CZ
-10D^3C^2.
]

Their exact path laws are:

- (C,E,X) additive;
- (Z) is the Heisenberg central coordinate;
- (Y) is the next step-three central coordinate.

This checkpoint normalizes (c_{13}) and completes the hierarchy.

Define
[
oxed{
egin{aligned}
T
={}&
c_{13}
+6CX
+rac{70}{9}DY\
&-25DC^4
+93DC^2E
-18DE^2\
&-38DCZ
+9D^4C^2.
end{aligned}
}
	ag{1}
]

Then for (F_2circ F_1),
[
oxed{
T(F_2F_1)
=
T_1+T_2
+
4(C_2X_1-C_1X_2).
}
	ag{2}
]

Thus (T) is the final central coordinate needed through order 13, with
new bracket
[
oxed{[C,X].}
	ag{3}
]

Adjacent transposition gives
[
oxed{
T(F_2F_1)-T(F_1F_2)
=
8(C_2X_1-C_1X_2).
}
	ag{4}
]

So the order-13 return is genuinely order-sensitive.

---

## 1. Lower group laws used in the normalization

Write
[
(C_i,E_i,Z_i,X_i,Y_i)
]
for (F_i).

The exact lower laws are
[
C_{12}=C_1+C_2,
	ag{5}
]
[
E_{12}=E_1+E_2,
	ag{6}
]
[
Z_{12}
=
Z_1+Z_2
-rac32(C_1E_2-C_2E_1),
	ag{7}
]
[
X_{12}=X_1+X_2,
	ag{8}
]
and
[
Y_{12}
=
Y_1+Y_2
+3C_2Z_1-3C_1Z_2
-rac92C_1C_2(E_1+E_2).
	ag{9}
]

The order-13 normalization is solved inside this already-established lower
group; no new formal coordinate is assumed.

---

## 2. Raw order-13 defect

After using the universal passive identities through order 12, the raw
composition defect of (c_{13}) can be written in normalized lower
coordinates as
[
egin{aligned}
&c_{13}(F_2F_1)-c_{13,1}-c_{13,2}\
={}&
rac23Big[
-27D^4C_1C_2
+54DE_1E_2\
&quad
-141DE_1C_1C_2
-54DE_1C_2^2\
&quad
-225DE_2C_1^2
-312DE_2C_1C_2\
&quad
+22DZ_1C_2
+92DZ_2C_1\
&quad
+150DC_1^3C_2
+225DC_1^2C_2^2
+150DC_1C_2^3\
&quad
-3X_1C_2
-15X_2C_1
Big].
end{aligned}
	ag{10}
]

This shows directly that the genuinely new weight-14 interaction involves
the additive order-10 coordinate (X).

---

## 3. Exact coboundary reduction

Let
[
egin{aligned}
Q(C,E,Z,X,Y)
={}&
6CX
+rac{70}{9}DY\
&-25DC^4
+93DC^2E
-18DE^2\
&-38DCZ
+9D^4C^2.
end{aligned}
	ag{11}
]

Thus
[
T=c_{13}+Q.
]

Insert (5)--(9) into
[
Q(F_2F_1)-Q(F_1)-Q(F_2)
]
and add the raw defect (10).

Every term involving

- (D^4C_1C_2);
- (DE_1E_2);
- the cubic and quartic (C,E) monomials;
- (DZ_iC_j);

cancels exactly.

The remainder is
[
oxed{
4(C_2X_1-C_1X_2).
}
	ag{12}
]

This proves (2).

No division by any physical variable is used.

---

## 4. Central-extension and inverse laws

The right side of (2) depends only on lower coordinates. The (T_i) do not
enter any lower law.

Hence (T) is a genuine central extension coordinate over the
((C,E,Z,X,Y)) path group.

For inversion,
[
C(F^{-1})=-C,qquad X(F^{-1})=-X.
]
Thus the cocycle in (2) vanishes for (F_2=F^{-1}), and
[
oxed{
T(F^{-1})=-T(F).
}
	ag{13}
]

So arbitrary physical traversal signs are handled by the usual inverse
convention.

---

## 5. One-edge formula

For one exact all-unity edge
[
A_2Delta^3
+3A_1WDelta^2
+3B(W^2+D)Delta
=3K,
]
the normalized coordinate (1) reduces to
[
oxed{
T_e
=
rac{
DK^2(B+1)(B+2L)
}{
27B^7
}
,
mathcal R(B,L,K,D),
}
	ag{14}
]
where
[
oxed{
egin{aligned}
mathcal R
={}&
1695B^4D^3
-25B^4K^2\
&-180B^3K^2L
-90B^3K^2\
&-180B^2K^2L^2
-600B^2K^2L
-66B^2K^2\
&-600BK^2L^2
-420BK^2L
-420K^2L^2.
end{aligned}
}
	ag{15}
]

Thus (T_e) is again a bounded-degree rational function of the genuine
physical B04 edge shape and exact level.

In particular,
[
D=0Longrightarrow T_e=0,
	ag{16}
]
matching the special pure/degenerate grading branch.

---

## 6. Identification of the m=13 return colour

Let (F_i,F_j) be common-boundary arms whose first differing Laurent order
is
[
m=13.
]

All coefficients below 13 agree. Therefore every normalized lower
coordinate agrees:
[
C_i=C_j,quad
E_i=E_j,quad
Z_i=Z_j,quad
X_i=X_j,quad
Y_i=Y_j.
]

The correction (Q) in (11) is identical on the two arms. Hence
[
oxed{
c_{13}(F_j)-c_{13}(F_i)
=
T(F_j)-T(F_i).
}
	ag{17}
]

For the return word
[
R_{ij}=F_i^{-1}F_j,
]
all lower total coordinates vanish, so the cocycle in (2) also vanishes.
Thus
[
oxed{
T(R_{ij})
=
T(F_j)-T(F_i)
=
c_{13}(F_j)-c_{13}(F_i).
}
	ag{18}
]

The order-13 return-Sidon colour is exactly the new central path coordinate.

---

## 7. Completed nondegenerate hierarchy through order 13

For (D
e0):
[
oxed{
egin{array}{c|c|l}
m & 	ext{coordinate} & 	ext{group type}\
hline
2 & C & additive\
5 & E & additive\
8 & Z & Heisenberg central, [C,E]\
10 & X & additive\
11 & Y & central, [C,Z]\
13 & T & central, [C,X]
end{array}
}
	ag{19}
]

All intervening orders
[
3,4,6,7,9,12
]
are universal passive functions of earlier active coordinates.

Therefore the formal Laurent classification required by the current
nondegenerate short-theta route is complete through the exact order-13
decoder.

There is no remaining unknown Laurent order on this branch.

---

## 8. What remains after the formal classification

The remaining difficulty is now entirely **physical/operator placement**.

- (C) is already the genuine multilevel voltage and has a legal existing
  additive frequency.
- (E) is additive but its new Fourier projector is not automatically
  legal; existing additive and B09 quotient states do not encode it.
- (Z) is non-coboundary and order-sensitive.
- (X) is a third additive bounded-degree path voltage, again without an
  automatic new projector.
- (Y,T) are higher central order-sensitive returns.

Thus future work should no longer derive more Laurent recurrences on
(D
e0). It should instead ask whether the hard physical theta can place a
power fraction in a fixed existing-spectral state while remaining rainbow
in one of
[
E, Z, X, Y, T.
]

That is a weighted path-code / operator question, not a formal-germ
question.

No global `STATUS.md` or `HANDOFF.md` edit is made.
