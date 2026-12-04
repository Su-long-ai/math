# No-go — two repaired-curved vertex coordinates do not cut the source-μ plane

**Branch:** `research/global-secant-code-pricing`  
**Status:** exact differential-rank no-go on the genuine pure-cube hollow-C4
fixture.  Fixing the two opposite transitions' repaired-curved coordinates
(Psi=widetilde C-C) does **not** by itself force the crossed source
((M_1,M_2)) labels onto a curve.  The unrestricted scalar eighth remains
OPEN.

The transition-repair line proves a very strong one-transition theorem:
for fixed nonzero transition increment (D),
[
(D,Psi),qquad Psi=widetilde C-C
e0
]
has only (M^{o(1)}) physical transition lifts.

It is therefore tempting to use the two opposite transitions of one hollow
(C_4), fix their two (Psi)-values, and infer the one-curve criterion in
the crossed source-(mu) plane.

The following exact rank certificate shows that this inference is false
before adding an additional genuinely C4/grid selector.

## 1. Genuine fixture and variables

Use the standard pure-cube hollow fixture
[
P(x)=x^3,
]
with matching-0 source roots
[
(a_0,a_1,a_2,a_3)=(39,32,27,26)
]
and the two opposite target chords
[
e_{02}=(29,2),qquad e_{13}=(1,4).
]

These are part of the verified twelve-root hollow state with
[
t_0=15255
]
up to the fixed global transition orientation.  With the orientation used
below both opposite transitions have increment
[
D=-15255.
]

Use eight ambient variables
[
(a_0,a_1,a_2,a_3,x_{02},y_{02},x_{13},y_{13}).
]

Define the two transition increments
[
D_{02}
=
P(x_{02})-P(y_{02})
-P(a_0)+P(a_2),
	ag{1}
]
[
D_{13}
=
P(x_{13})-P(y_{13})
-P(a_1)+P(a_3),
	ag{2}
]
and the exact source connector score
[
h=P(a_1)-P(a_0).
	ag{3}
]

At the fixture,
[
D_{02}=D_{13}=-15255,qquad
h=-26551.
]

## 2. The two repaired-curved coordinates

For one transition whose source chord is ((u_0,u_1)) and target chord is
((v_0,v_1)), the exact repaired-curved defect difference is
[
Psi
=
-A(u_0-v_1)(u_1-v_0),
qquad
A=(v_0-v_1)-(u_0-u_1).
	ag{4}
]

Hence put
[
Psi_{02}
=
-A_{02}(a_0-y_{02})(a_2-x_{02}),
	ag{5}
]
[
A_{02}
=
(x_{02}-y_{02})-(a_0-a_2),
]
and similarly
[
Psi_{13}
=
-A_{13}(a_1-y_{13})(a_3-x_{13}).
	ag{6}
]

At the fixture,
[
oxed{
Psi_{02}=1110,qquad
Psi_{13}=6300.
}
	ag{7}
]

Both are nonzero, so this is on the live unequal-gap lane where the
near-injective ((D,Psi)) theorem applies.

## 3. Crossed source-μ coordinates

For chords (c=(x,y)), (d=(z,w)), use the exact symmetric B09 factor
[
mu(c,d)
=
rac{
(z-x)Q(w,y)-(w-y)Q(z,x)
}{
(z-x)Q(z,x)
},
qquad
Q(u,v)=u^2+uv+v^2.
	ag{8}
]

Define
[
M_1
=
mu((a_0,a_2),(a_1,a_3)),
	ag{9}
]
[
M_2
=
mu((a_0,a_3),(a_1,a_2)).
	ag{10}
]

At the same fixture,
[
oxed{
M_1=rac{10956}{26551},
qquad
M_2=rac{18542}{26551}.
}
	ag{11}
]
All denominators are nonzero on the clean chart.

## 4. Exact Jacobian ranks

Consider first the five constraint functions
[
mathcal F_0
=
(D_{02},D_{13},h,Psi_{02},Psi_{13}).
	ag{12}
]

Exact rational differentiation at the fixture gives
[
oxed{
operatorname{rank}Dmathcal F_0=5.
}
	ag{13}
]

Now append the crossed source labels one at a time:
[
mathcal F_1=(mathcal F_0,M_1),
qquad
mathcal F_2=(mathcal F_0,M_1,M_2).
]
The exact ranks are
[
oxed{
operatorname{rank}Dmathcal F_1=6,
qquad
operatorname{rank}Dmathcal F_2=7.
}
	ag{14}
]

Thus the differentials (dM_1,dM_2) are linearly independent modulo the
span of
[
dD_{02},dD_{13},dh,dPsi_{02},dPsi_{13}.
]

Equivalently, on the local fibre where
[
D_{02},D_{13},h,Psi_{02},Psi_{13}
]
are fixed, the map
[
oxed{
	ext{fibre}longrightarrow (M_1,M_2)
}
	ag{15}
]
has differential rank two at this genuine clean point.

The exact regression is
`experiments/c4-psi-does-not-cut-source-mu-rank.py`.

## 5. Consequence

The two repaired-curved vertex labels can spend their two constraints in
the two target-transition lifts while leaving the source-(mu) plane
locally dominant.

Therefore the implication
[
oxed{
(D,h,Psi_{02},Psi_{13})	ext{ fixed}
Longrightarrow
F(M_1,M_2)=0
}
]
is false on the ambient opposite-transition carrier.

In particular, the strong one-transition fact
[
(D,Psi)Longrightarrow M^{o(1)}	ext{ integer transition lifts}
]
does **not** by itself prove the short-C4 one-curve criterion.  The latter
is a statement about the projection of a multi-transition selector to the
source plane, and projection dominance is the real issue.

This is the same structural warning already encountered for two generic
principal equations: algebraic rank can be spent in unread target
directions.

## 6. Scope

This rank certificate does **not** rule out a stronger selector which uses

- the full hollow-C4 completion rather than only the two opposite
  transitions;
- one of the other matching/switch atlases;
- a Hamiltonian raw curl;
- a same-prime transverse equation;
- or an outer-record/resultant relation.

Any of those may add the missing equation which projects non-dominantly to
((M_1,M_2)).

What is ruled out is the shortcut

> “two near-injective repaired-curved coordinates are already enough to
> force the source-(mu) plane onto a curve.”

They are not.

**Main scalar eighth remains OPEN.**
