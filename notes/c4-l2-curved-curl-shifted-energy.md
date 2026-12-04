# C4 / ℓ=2: fixed curved curl has shifted-energy bound

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** PROVED a symmetric all-four-corners curved-label bound on the re-paired transition rectangle. For every fixed exact curved curl (Omega), the total number of true chord rectangles is bounded by the additive energy of the genuine curved chord cloud. Globally this is (M^{o(1)}n^4); on any supplied chord subset of size (m) it is (M^{o(1)}m^2). Hence the zero-curved-curl lane is already paid for every hard dyad (Uge n^{3/2+o(1)}), and a top-dyad counterexample must occupy (>n^{1-o(1)}) curved-curl values.

This is the symmetric companion to
`c4-l2-curved-label-superwide-refinement.md`.

---

## 1. Four re-paired chord states

A hard-hard transition rectangle has four genuine chord states
[
c_{00}, c_{10}, c_{01}, c_{11}
]
with exact cubic scores
[
q,quad q+D,quad q+t,quad q+D+t
]
up to a fixed orientation.

For each chord
[
c=(x,y)
]
write
[
X(c)=igl(V(c),L(c)igr),
]
where
[
V(c)=P(x)-P(y),
qquad
L(c)=(x-y)(x+y)^2.
]

Then the score coordinates form an exact additive rectangle:
[
V_{00}+V_{11}-V_{10}-V_{01}=0.
	ag{1}
]

Define the **curved curl**
[
oxed{
Omega
=
L_{00}+L_{11}-L_{10}-L_{01}.
}
	ag{2}
]

Thus in the genuine two-dimensional curved chord cloud,
[
oxed{
X_{00}+X_{11}-X_{10}-X_{01}
=
(0,Omega).
}
	ag{3}
]

---

## 2. Shifted additive quadruples are controlled by energy

Let
[
mathcal C
]
be any supplied set of true chord states and put
[
mathcal X=X(mathcal C)subsetmathbf Z^2
]
with physical multiplicity retained.

For
[
zinmathbf Z^2,
]
let
[
r_{mathcal X+mathcal X}(z)
=
#{(x_1,x_2)inmathcal X^2:x_1+x_2=z}.
]

The number of ordered quadruples satisfying
[
x_{00}+x_{11}-x_{10}-x_{01}=w
]
is
[
sum_z
r_{mathcal X+mathcal X}(z)
r_{mathcal X+mathcal X}(z-w).
]

By Cauchy,
[
oxed{
N_{mathcal X}(w)
le
sum_zr_{mathcal X+mathcal X}(z)^2
=
E_+(mathcal X).
}
	ag{4}
]

So every fixed shifted parallelogram count is bounded by the ordinary
additive energy of the curved cloud.

No positivity or small-shift assumption is used.

---

## 3. Apply the all-subset curved-chord energy theorem

The existing curved-gap theorem proves uniformly for every actual chord
subset
[
oxed{
E_+(mathcal X)
ll
M^{o(1)}
left(
sum_{cinmathcal C}w_c^2
ight)^2.
}
	ag{5}
]

On a simple canonical chord selection of cardinality
[
m=|mathcal C|
]
this is
[
oxed{
E_+(mathcal X)
ll
M^{o(1)}m^2.
}
	ag{6}
]

Take
[
w=(0,Omega).
]
Equations (3)--(6) give
[
oxed{
#{	ext{true chord rectangles with fixed curved curl }Omega}
ll
M^{o(1)}m^2.
}
	ag{7}
]

The same statement holds after imposing any hollow/private/hard-level masks,
since those only remove quadruples.

---

## 4. Global full-chord bound

The total number of genuine ordered chord states is at most
[
mle n^2.
]

Therefore, for every fixed exact integer
[
Omega,
]
[
oxed{
N_{m rect}(Omega)
ll
M^{o(1)}n^4.
}
	ag{8}
]

A retained hollow C4 has only (M^{o(1)}) physical multiplicity over its
four re-paired chord states, so
[
oxed{
N_{C_4}(Omega)
ll
M^{o(1)}n^4.
}
	ag{9}
]

This is uniform in the original and companion hard levels.

---

## 5. The zero-curved-curl lane

At
[
Omega=0,
]
the four re-paired chord labels form a true additive parallelogram in the
curved cloud.

Equation (9) gives the global bound
[
M^{o(1)}n^4.
]

The short-code target on original dyad (U) is
[
M^{o(1)}nU^2.
]

Hence the entire zero-curved-curl lane is paid whenever
[
n^4le nU^2,
]
i.e.
[
oxed{
Uge n^{3/2}.
}
	ag{10}
]

Thus every unclosed high-dyad C4 may be assumed to have
[
Omega
e0.
]

---

## 6. Fixed-menu consequence

If the curved curl belongs to a supplied set
[
Omegainmathcal O
]
of size (J), then
[
oxed{
N_{C_4}(Omegainmathcal O)
ll
M^{o(1)}J n^4.
}
	ag{11}
]

Therefore this lane is target-scale whenever
[
oxed{
J
le
M^{-o(1)}
rac{U^2}{n^3}.
}
	ag{12}
]

At the critical top scale
[
Uasymp n^2,
]
one may discard every C4 family supported on only
[
oxed{
Jle n^{1-o(1)}
}
	ag{13}
]
curved-curl values.

Consequently an unclosed top-dyad family must occupy
[
oxed{
>n^{1-o(1)}
}
	ag{14}
]
distinct exact curved-curl values.

This is a full root-power breadth statement, much stronger than a fixed
bounded menu.

---

## 7. Relation to the two one-sided curved increments

Let
[
ell_0=L_{01}-L_{00},
qquad
ell_1=L_{11}-L_{10}
]
be the two companion-direction curved increments on the two (D)-layers.

Then
[
oxed{
Omega=ell_1-ell_0.
}
	ag{15}
]

Equivalently, if
[
C_E=L_{10}-L_{00},
qquad
C_F=L_{11}-L_{01}
]
are the within-transition curved Kummer defects,
[
oxed{
Omega=C_F-C_E.
}
	ag{16}
]

So the curved curl is simultaneously

- the change of companion curved increment across the original transition;
- the change of the exact Kummer invariant across the C4 edge.

By
`c4-l2-curved-kummer-lambda-bridge.md`,
the vertex quantities (C_E,C_F), together with the ordinary transition
defects, determine the native lambda ratios up to inversion.

Thus (Omega) is the exact characteristic-zero bridge from curved additive
energy to the B09 lambda geometry.

---

## 8. Residual after the shifted-energy cut

On (Uge n^{3/2}), an unclosed superwide C4 bin may now be required to
satisfy simultaneously:

1. hard-hard support balance in ((D,t));
2. nonzero and broad curved curl (Omega);
3. broad ordinary transition defects;
4. lambda-generic native transitions;
5. no short local ((H,K)) label menu.

At the top dyad the curved-curl support alone has size
[
>n^{1-o(1)}.
]

Therefore the remaining top branch is broad on **two root-scale axes**:
the hard scalar support and the curved-curl support.

A useful successor is to combine this with the B09
lambda/mu cross-ratio equation.  Any bounded-degree dependence of the
principal escape on (Omega) is already target-scale by (11).

**Main scalar theorem remains OPEN.**
