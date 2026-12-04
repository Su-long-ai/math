# C4 / B09 principal: fixed Kummer label has bounded one-reference fibre

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** PROVED generic characteristic-zero bounded fibre. Fix one clean reference transition (E), the common exact increment (D), and the candidate Kummer coordinates ((A,C)). Outside four explicit ordinary-gap resonances and the equal/reversed-gap lanes, the literal B09 principal equation has only (O_P(1)) candidate transitions. The exceptional fixed-gap lanes have only (M^{o(1)}n) physical candidates per reference.

This uses
`c4-transition-mu-as-third-coordinate.md`
and the antisymmetric B09 kernel.

---

## 1. Reference and candidate transitions

Fix a clean reference transition
[
E=(a,b)
]
of exact score increment (D).

Write the source/target ordinary gaps of (E) as
[
j_0,qquad j_1,
]
with fixed centers
[
s_0,qquad s_1.
]

Let the candidate transition be
[
F=(a',b')
]
with source/target gaps
[
u,qquad v
]
and centers
[
S,qquad T.
]

Fix the candidate Kummer labels
[
A=v-u,
qquad
C=L(b')-L(a').
]

On
[
A
e0,
]
the exact Kummer identity determines the gap pair ((u,v)) up to (O(1)).

Fix one such pair.

The candidate centers lie on
[
oxed{
vT^2-uS^2=C.
}
	ag{1}
]

At infinity write
[
T=ho S,
qquad
vho^2=u.
	ag{2}
]

---

## 2. Asymptotic of one horizontal B09 kernel factor

For a fixed chord
[
c=(j,s)
]
and a moving chord
[
d=(k,t)
]
in gap-center coordinates, the determinant numerator
[
N(c,d)=jQ_d-kQ_c
]
has leading term
[
oxed{
N(c,d)
=
rac{3j}{4}t^2+O(t).
}
	ag{3}
]

The explicit gap-center formula for the symmetric factor gives
[
mu(c,d)
=
rac{
(-2j-k)t^2+O(t)
}{
rac14(j-k)t^2+O(t)
}
]
up to the common harmless factor convention, hence
[
oxed{
mu(c,d)
longrightarrow
-,4,rac{2j+k}{j-k}
}
	ag{4}
]
provided
[
j
e k,
qquad
k
e-2j.
]

Therefore
[
oxed{
arphi(c,d)
=
-rac{3j(j-k)}{16(2j+k)},t^2
+O(t)
}
	ag{5}
]
on this generic chart.

In particular the leading coefficient is nonzero.

---

## 3. The two horizontal candidate factors have fourth-order product

Apply (5) first to
[
arphi(a,a')
]
and then to
[
arphi(b,b').
]

Assume
[
oxed{
u
otin{j_0,-2j_0},
qquad
v
otin{j_1,-2j_1}.
}
	ag{6}
]

Then
[
arphi(a,a')
=
c_0S^2+O(S),
qquad
c_0
e0,
	ag{7}
]
and
[
arphi(b,b')
=
c_1T^2+O(T),
qquad
c_1
e0.
	ag{8}
]

Using (T=ho S) with (ho
e0),
[
oxed{
arphi(a,a')arphi(b,b')
=
c_0c_1ho^2S^4+O(S^3),
}
	ag{9}
]
with nonzero leading coefficient.

---

## 4. The vertical candidate factor has only quadratic growth

For the moving vertical pair
[
arphi(a',b'),
]
both centers scale along (1).

The determinant numerator has leading term
[
N(a',b')
=
rac34
left(
uT^2-vS^2
ight)
+O(S).
]

Using (T^2=(u/v)S^2+O(1)),
[
oxed{
N(a',b')
=
rac{3(u^2-v^2)}{4v}S^2+O(S).
}
	ag{10}
]

The symmetric factor has the finite limit already computed on the Kummer
conic:
[
oxed{
mu(a',b')
longrightarrow
rac{
4(v-u)
}{
u+v+2vho
}.
}
	ag{11}
]

If
[
u
e v,
qquad
u
e-v,
	ag{12}
]
this limit is finite and nonzero on both points at infinity.

Therefore
[
oxed{
arphi(a',b')
=
c_2S^2+O(S),
qquad
c_2
e0.
}
	ag{13}
]

The excluded (u=v) is the equal-gap lane (A=0).
The excluded (u=-v) is the reversed-gap lane and is already a derivative-boundary / lambda-collision branch.

---

## 5. Principal equation is not identically zero on the Kummer conic

The literal principal equation for (E,F) is
[
oxed{
arphi(a,b)arphi(a',b')
=
arphi(a,a')arphi(b,b').
}
	ag{14}
]

The reference factor
[
arphi(a,b)
]
is fixed and nonzero on the clean B09 chart.

By (13), the left side of (14) has pole/growth order (2) in (S).

By (9), the right side has order (4) with nonzero leading coefficient.

Hence their difference is a **nonzero bounded-degree rational function** on
the candidate center conic (1).

Consequently
[
oxed{
#{F:
D(F)=D, A(F)=A, C(F)=C, mathcal H_{m B09}(E,F)=1}
=
O_P(1)
}
	ag{15}
]
over the algebraic closure, and therefore on the physical integer set.

This is a one-reference theorem.

---

## 6. Explicit exceptional gap resonances

The asymptotic proof excluded only
[
u=j_0,quad
u=-2j_0,quad
v=j_1,quad
v=-2j_1,
	ag{16}
]
plus
[
u=v,quad u=-v.
	ag{17}
]

The last two are the equal/reversed-gap lanes already paid by the derivative-boundary supplier.

For fixed reference (E), each condition in (16) fixes one exact ordinary
gap of the candidate source or target chord.

A fixed ordinary gap supports at most (n) actual root pairs.  For each such
chord, the companion chord at exact score increment (D) has only
(M^{o(1)}) lifts.

Therefore the entire union of the four resonance lanes has
[
oxed{
M^{o(1)}n
}
	ag{18}
]
physical candidate transitions per reference.

This is already at the desired one-reference codegree scale.

---

## 7. Strong label-resolved principal codegree

Combining (15) and (18):

> For one fixed clean reference transition (E) and one fixed exact Kummer
> label pair ((A,C)), the B09-principal candidate degree is (O_P(1)) on
> the generic lane.  Summed over all explicit gap-resonant Kummer labels, the
> exceptional candidate degree is (M^{o(1)}n).

Thus the dimension-two modular rank-one escape cannot be caused by an
unresolved center parameter inside one Kummer cell.

Its dimension must come from genuine breadth in the exact labels
[
(A,C).
]

This is consistent with the strong ordinary-defect theorem and the curved-curl
breadth theorem: any power-rich principal population has to spread through
many Kummer cells.

---

## 8. Consequence for the crossed-escape problem

For one hollow C4, the opposite transition pair in the original orientation
has two candidate Kummer codes
[
(A_E,C_E),
qquad
(A_F,C_F).
]

If the pair is B09 principal, then after fixing (E) and
[
(A_F,C_F)
]
the transition (F) is boundedly determined by (15).

Therefore a crossed-principal intersection theorem no longer has to control
full transition surfaces.

It only has to control the **label graph**
[
(A_E,C_E)longleftrightarrow(A_F,C_F).
]

The physical root completion is already finite.

This lowers the next algebraic problem from a root-variety intersection to a
four-scalar Kummer-label incidence problem.

**Main scalar theorem remains OPEN.**
