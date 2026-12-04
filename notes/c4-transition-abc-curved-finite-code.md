# C4 / transition code: ((D,A,B,C)) generically recovers both physical chords

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** PROVED exact finite algebraic recovery of a two-chord transition from one score increment and three characteristic-zero transition labels: ordinary defect (A), quadratic defect (B), and curved-gap defect (C).  This identifies the curved-Kummer label as the missing third local coordinate beyond the usual ((A,B)) raw-moment plane.

This continues
`c4-l2-curved-kummer-lambda-bridge.md`.

---

## 1. Transition coordinates

Let
[
e_0=(x_0,y_0),
qquad
e_1=(x_1,y_1)
]
be two ordered cubic chords with
[
V_i=P(x_i)-P(y_i),
qquad
V_1-V_0=D.
]

Write
[
u=x_0-y_0,qquad
v=x_1-y_1
]
and
[
S_0=x_0+y_0,qquad
S_1=x_1+y_1.
]

Define
[
oxed{A=v-u}
	ag{1}
]
and the raw quadratic transition defect
[
oxed{
B=vS_1-uS_0.
}
	ag{2}
]

The curved labels are
[
L_0=uS_0^2,
qquad
L_1=vS_1^2,
]
and
[
oxed{
C=L_1-L_0.
}
	ag{3}
]

All four quantities are literal integer observables on the actual roots.

---

## 2. ((D,A,C)) recovers the two gaps

As proved in the Kummer bridge,
[
oxed{
3A(u+v)^2
=
16D-12C-A^3-16kappa A.
}
	ag{4}
]

On
[
A
e0,
]
this fixes
[
m^2=(u+v)^2.
]

Since
[
u=rac{m-A}{2},
qquad
v=rac{m+A}{2},
]
there are at most two gap pairs
[
(u,v).
	ag{5}
]

The branch
[
A=0
]
is the equal-gap lane and is kept separately.

---

## 3. (B,C) recover the two centers once the gaps are known

Fix one of the (O(1)) gap pairs from (5).

The center equations are
[
vS_1-uS_0=B,
	ag{6}
]
[
vS_1^2-uS_0^2=C.
	ag{7}
]

Assume first
[
uv
e0,
]
which is the live nonzero-gap chart.

From (6),
[
S_1=rac{B+uS_0}{v}.
]
Substitute into (7):
[
rac{(B+uS_0)^2}{v}
-uS_0^2
=
C.
]

Equivalently,
[
oxed{
u(u-v)S_0^2
+
2uBS_0
+
B^2-vC
=
0.
}
	ag{8}
]

Thus (S_0) has at most two algebraic values, and then (S_1) is uniquely
given by (6).

When the quadratic coefficient vanishes because
[
u=v,
]
we are back on
[
A=0.
]

Other zero-gap/denominator charts are already excluded in the physical
transition carrier.

Therefore on the generic live chart
[
oxed{
(D,A,B,C)
Longrightarrow
O(1)
	ext{ pairs }(u,S_0;v,S_1).
}
	ag{9}
]

---

## 4. Recover the four roots

Once
[
u,S_0
]
are known,
[
x_0=rac{S_0+u}{2},
qquad
y_0=rac{S_0-u}{2}.
]

Likewise
[
x_1=rac{S_1+v}{2},
qquad
y_1=rac{S_1-v}{2}.
]

Hence
[
oxed{
(D,A,B,C)
Longrightarrow
O_P(1)
	ext{ algebraic transition states.}
}
	ag{10}
]

On the integer physical set the same bound holds, with only the fixed affine
normalization multiplicity.

This is stronger than the divisor-scale (M^{o(1)}) statement.

---

## 5. Degenerate lanes

The finite-recovery proof isolates only the familiar branches:

1. (A=0), equal ordinary gaps;
2. a zero chord gap;
3. fixed affine-normalization denominator primes.

The equal/reversed-gap and derivative-boundary supplier already pay the
relevant large populations on these lanes.

No new high-dimensional generic exception appears.

---

## 6. Relation to native lambda

At a native good prime
[
pmid D,
]
the transition lambda ratio is
[
Lambda
=
left(rac uvight)^2.
]

Thus ((D,A,C)) already determines
[
{Lambda,Lambda^{-1}},
]
while (B) selects the remaining center branch.

So the physical local state admits the hierarchy
[
oxed{
(A,C)
ightsquigarrow
	ext{gap/Kummer/lambda data},
qquad
B
ightsquigarrow
	ext{absolute center completion}.
}
	ag{11}
]

This identifies precisely what information the B09 symmetric (mu)-factor
must still carry after the decomposable lambda numerator is exposed.

---

## 7. Consequence for B09 escape classification

The fixed-(D) transition variety is three-dimensional at the algebraic
level.

The map
[
Elongmapsto(A(E),B(E),C(E))
]
is generically finite by (10).

Therefore any B09 principal escape surface
[
Sigma_p
]
of dimension two has a bounded-degree image surface in the genuine local
coordinates
[
(A,B,C).
]

It cannot hide an extra absolute-root dimension once (C) is retained.

The remaining question is now sharply phrased:

> does the image of the modular rank-one B09 escape in ((A,B,C)) have a
> bounded-degree dependence involving the curved coordinate (C), or can it
> project dominantly to the full ((A,B)) plane while (C) remains free?

A nontrivial dependence on (C) can be combined with the fixed-curved-curl
shifted-energy theorem; a dominant projection is the genuine hard residual.

This is a three-coordinate algebraic problem, not an unresolved root-fibre
problem.

**Main scalar theorem remains OPEN.**
