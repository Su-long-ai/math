# C4 / fixed-D transition: re-pairing supplies a second exact curved coordinate

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** PROVED exact curved-defect transformation under the fixed-increment re-pairing involution. The original and repaired curved defects satisfy
[
widetilde C-C=-A(a_0-x_1)(a_1-x_0),
]
where (A) is the ordinary transition-gap defect. Consequently ((D,A,C,widetilde C)) has uniformly bounded algebraic fibre on the live (A
e0) chart. Thus (widetilde C) is a characteristic-zero completion coordinate parallel to the raw quadratic defect (B) and the B09 symmetric factor (mu).

This continues
`c4-l2-transition-repair-hard-hard-rectangle-kernel.md`,
`c4-fixed-d-curved-defect-coordinate.md`, and
`c4-transition-mu-as-third-coordinate.md`.

---

## 1. One transition and its re-pairing

Take four physical roots
[
a_0,a_1,x_0,x_1
]
and the two original chord states
[
c=(a_0,a_1),qquad e=(x_0,x_1).
]

Use
[
P_kappa(X)=X^3+kappa X
]
and define the exact transition increment
[
D=
igl(P(x_1)-P(x_0)igr)
-
igl(P(a_1)-P(a_0)igr).
	ag{1}
]

The re-pairing involution replaces the two original chords by
[
widetilde c=(a_0,x_0),
qquad
widetilde e=(a_1,x_1).
	ag{2}
]

The elementary score rectangle gives
[
igl(P(x_1)-P(a_1)igr)
-
igl(P(x_0)-P(a_0)igr)
=
D,
	ag{3}
]
so the repaired transition has the same exact increment.

---

## 2. Curved label and the two defects

For an ordered root pair define
[
L(u,v)=(u-v)(u+v)^2.
	ag{4}
]

The original curved transition defect is
[
oxed{
C=L(x_0,x_1)-L(a_0,a_1).
}
	ag{5}
]

The repaired curved transition defect is
[
oxed{
widetilde C
=
L(a_1,x_1)-L(a_0,x_0).
}
	ag{6}
]

Let the original ordinary gaps be
[
j=a_0-a_1,
qquad
k=x_0-x_1,
]
and put
[
oxed{
A=k-j.
}
	ag{7}
]

The repaired ordinary-gap defect is the same:
[
(a_1-x_1)-(a_0-x_0)
=
k-j
=
A.
	ag{8}
]

Thus re-pairing preserves both
[
oxed{D,qquad A.}
	ag{9}
]

---

## 3. Exact factorization of the curved-defect change

Direct expansion of (4) gives
[
egin{aligned}
&L(a_1,x_1)-L(a_0,x_0)
-L(x_0,x_1)+L(a_0,a_1)\
&qquad
=
(a_0-x_1)(a_1-x_0)
(a_0-a_1-x_0+x_1).
end{aligned}
	ag{10}
]

Using (7),
[
a_0-a_1-x_0+x_1=-A.
]

Therefore
[
oxed{
widetilde C-C
=
-A(a_0-x_1)(a_1-x_0).
}
	ag{11}
]

This is a literal characteristic-zero root identity.

The two crossed gaps in (11) are genuine root differences on every
root-private transition.  Hence on the generic ordinary-defect branch
[
A
e0
]
one has
[
oxed{
widetilde C=C
Longrightarrow
	ext{a crossed root collision}.
}
	ag{12}
]

So equality of the two curved defects is already outside the live
four-distinct transition chart.

---

## 4. Gap-center form

Write
[
S=a_0+a_1,
qquad
T=x_0+x_1,
]
and put
[
m=j+k,
qquad
q=T-S.
	ag{13}
]

Then
[
a_0-x_1=rac{m-q}{2},
qquad
a_1-x_0=-rac{m+q}{2}.
]

Hence (11) becomes
[
oxed{
widetilde C-C
=
-rac A4(q^2-m^2).
}
	ag{14}
]

Equivalently,
[
oxed{
q^2
=
m^2-rac{4(widetilde C-C)}A.
}
	ag{15}
]

Thus the repaired curved coordinate reads the **center-difference square**
once the original Kummer gap data are known.

---

## 5. Combine with the Kummer identity

The original transition obeys
[
oxed{
3Am^2
=
16D-12C-A^3-16kappa A.
}
	ag{16}
]

Therefore fixed
[
(D,A,C)
]
with
[
A
e0
]
determines
[
m^2
]
and hence the gap pair
[
(j,k)
]
up to a bounded sign ambiguity.

Adding
[
widetilde C
]
determines (q^2) through (15).

Let
[
p=S+T.
]
A direct gap-center expansion of (5) gives
[
oxed{
4C
=
A(p^2+q^2)+2mpq.
}
	ag{17}
]

Once (A,C,m,q) are fixed, (17) is a quadratic equation in (p).
Hence it has at most two solutions.

Then
[
S=rac{p-q}{2},
qquad
T=rac{p+q}{2},
]
and finally
[
a_0=rac{S+j}{2},quad
a_1=rac{S-j}{2},quad
x_0=rac{T+k}{2},quad
x_1=rac{T-k}{2}.
]

Consequently
[
oxed{
(D,A,C,widetilde C)
Longrightarrow
O_P(1)
	ext{ four-root transition states}
}
	ag{18}
]
over the algebraic closure, away from the fixed (2,3) charts and (A=0).

The equal-gap lane (A=0) is already isolated in the derivative-boundary
and native-(mu) ledgers.

---

## 6. Three interchangeable completion coordinates

The repository now has three bounded-degree completions of the same Kummer
core ((D,A,C)):

1. raw quadratic defect:
   [
   (D,A,B,C)Rightarrow O_P(1);
   ]
2. literal B09 symmetric factor:
   [
   (D,A,C,mu)Rightarrow O_P(1);
   ]
3. repaired curved defect:
   [
   oxed{
   (D,A,C,widetilde C)Rightarrow O_P(1).
   }
   ]

The third is purely characteristic-zero and involves no measuring prime.

Thus (widetilde C) is a lawful exact substitute whenever a proof wants
the last transition coordinate without committing to a modular B09
projection.

---

## 7. A second curved proper color on the fixed-D transition graph

For a fixed original increment (D), the repaired transition also belongs to
(mathcal E_D).

Therefore the fixed-D curved-coordinate theorem applies to
(widetilde C) as well:

- every nonzero exact (widetilde C) has only (M^{o(1)}) physical
  transition lifts;
- the zero-(widetilde C) lane has only (M^{o(1)}n) transitions.

For two fixed-D transitions (E,F), define
[
widetildeOmega
=
widetilde C(F)-widetilde C(E).
	ag{19}
]

Outside the zero-curved lane,
[
oxed{
deg(E;widetildeOmega)
le M^{o(1)}.
}
	ag{20}
]

So every hard-hard C4 edge now carries **two exact characteristic-zero
curved proper colors**
[
oxed{
Omega=C(F)-C(E),
qquad
widetildeOmega
=
widetilde C(F)-widetilde C(E).
}
	ag{21}
]

Their difference is the edge variation of the factorized crossed-gap product
in (11).

This structure is invisible in the bare hard-hard rectangle kernel.

---

## 8. Relation to B09 connector geometry

Equation (11) uses the two crossed root gaps
[
a_0-x_1,
qquad
a_1-x_0.
]

These are exactly the off-diagonal endpoint connectors that enter the
horizontal B09 (mu)-geometry after re-pairing.

Hence the quantity
[
widetilde C-C
]
is an exact integer shadow of the same crossed connector geometry measured
modulo the native prime by the B09 symmetric factor.

This provides a direct bridge:
[
oxed{
	ext{original curved coordinate}
longleftrightarrow
	ext{repaired curved coordinate}
longleftrightarrow
	ext{B09 crossed connectors}.
}
]

A principal escape which is broad in (C) but concentrated in
(widetilde C), or conversely, is therefore already a proper-color / thin
transition lane.

---

## 9. Successor

On the superwide fixed-D graph, retain both curved coordinates
[
Emapsto(C(E),widetilde C(E)).
]

A C4 edge has difference vector
[
(Omega,widetildeOmega).
]

The next useful inverse theorem is a planar difference-energy statement for
this exact two-curved transition set.  Unlike the score-only
((eta,C)) model, both coordinates now arise from the same re-pairing
involution and their difference is constrained by the factorization (11).

Any concentration on the diagonal
[
Omega=widetildeOmega
]
forces a bounded crossed-gap product relation; any broad two-dimensional
image is a natural input for the crossed-principal B09 rank-two theorem.

**Main scalar theorem remains OPEN.**
