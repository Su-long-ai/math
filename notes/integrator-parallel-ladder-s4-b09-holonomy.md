# Main integrator — parallel full-label ladders give genuine S4 rectangles, but B09 holonomy remains nonlinear

**Status: PROVED exact physical placement + nonlinear-holonomy guardrail. The unrestricted scalar eighth remains OPEN.**

Continue from
`notes/integrator-parallel-full-label-common-level-bundles.md`.

Take two endpoint-private witness chains
[
c_j=(u_j,v_j),qquad c'_j=(u'_j,v'_j)
]
with the same cubic increment word
[
d(c_{j+1})-d(c_j)
=
d(c'_{j+1})-d(c'_j)
=
D_j,
]
and with nonzero constant vertical displacement
[
d(c'_j)-d(c_j)=Delta.
]

A root-disjoint pair of such chains is not merely a list of common-(Delta) records.  Every adjacent pair of columns forms a genuine physical (2	imes2) chord-state ladder cell.  After checkerboard bipartition, its four **side transitions** are exactly the four atoms of an ordinary chord-transition (S_4) rectangle.

This is importantly different from the C03 critical-path no-go, where only two diagonal path edges were supplied and the two Cartesian cross edges were missing.

The linear raw moment word closes exactly around every ladder cell.  The literal B09 quotient holonomy, however, is not forced to be (1); an explicit 16-root integer fixture gives nontrivial holonomy on all three cells at several good primes.  Thus the remaining signed issue is genuinely nonlinear.

---

## 1. One ladder cell and its exact scores

Fix one step (j).  Put
[
a=c_j,qquad
b=c_{j+1},qquad
a'=c'_j,qquad
b'=c'_{j+1}.
]

Their cubic chord scores have the exact form
[
d(a)=s,qquad
d(b)=s+D,
]
[
d(a')=s+Delta,qquad
d(b')=s+D+Delta,
	ag{1}
]
where
[
D=D_j
e0,qquad Delta
e0.
]

Because the two chains are internally endpoint-private and mutually root-disjoint, the eight physical roots in
[
a,b,a',b'
]
are pairwise distinct.

The four side transitions are therefore genuine all-distinct four-root records:
[
alongrightarrow b,
qquad
blongrightarrow b',
qquad
b'longrightarrow a',
qquad
a'longrightarrow a.
	ag{2}
]

Their exact signed levels are
[
oxed{
D,quad Delta,quad -D,quad -Delta.
}
	ag{3}
]

---

## 2. Checkerboard bipartition gives the literal S4 rectangle

Use the two source chord states
[
s_1=a,qquad s_2=b'
]
and the two target chord states
[
t_1=b,qquad t_2=a'.
]

Then the four source-target atoms are
[
(s_1,t_1)=(a,b),
]
[
(s_1,t_2)=(a,a'),
]
[
(s_2,t_1)=(b',b),
]
[
(s_2,t_2)=(b',a').
	ag{4}
]

These are exactly the four side transitions in (2), up to orientation.

Hence every good parallel-chain cell supplies the full Cartesian support required by an ordinary chord-transition fourth trace:
[
oxed{
{(s_i,t_k):i,kin{1,2}}
	ext{ are all genuine physical transitions.}
}
	ag{5}
]

No edge is algebraically invented or added by Cartesian completion.

This is the precise distinction from
`checkpoints/c03-critical-path-vs-rectangle-placement-audit.md`.

---

## 3. The complete raw moment curl is exactly zero

Attach to a chord state
[
c=(u,v)
]
the true tag
[
Xi(c)
=
igl(
u-v,,
u^2-v^2,,
P(u)-P(v)
igr).
]

Write
[
L=Xi(b)-Xi(a),
qquad
L'=Xi(b')-Xi(a'),
]
and
[
Omega=Xi(a')-Xi(a),
qquad
Omega'=Xi(b')-Xi(b).
]

By direct subtraction,
[
oxed{
L+Omega'-L'-Omega=0
}
	ag{6}
]
as an exact identity in (mathbf Z^3).

Equivalently,
[
Omega'-Omega=L'-L.
	ag{7}
]

Thus every ladder cell has zero curl simultaneously in

- ordinary chord moment;
- quadratic chord moment;
- exact cubic score.

The cubic coordinate of (6) is simply
[
D+Delta-D-Delta=0.
]

This is a genuine physical full-moment rectangle identity, not a modular approximation.

---

## 4. What linear Fourier projectors can and cannot add

Any character of an additive linear functional of the complete tag (Xi) has trivial holonomy around (2), because of (6).

Therefore a Fourier projector on the same linear raw-moment curl cannot create a new independent saving on these cells; the linear closure is already built into the physical ladder.

This is consistent with the existing warnings that additive scalar-difference phases can be diagonal gauges.

The useful remaining phase must be genuinely nonlinear in the four chord states.

---

## 5. Literal B09 quotient holonomy is not automatic

Use the physical one-character B09 phase from
`notes/c04-single-character-quotient-holonomy.md`.

For a source chord
[
c=(x,y)
]
and target chord
[
d=(z,w),
]
put
[
	heta(c,d)=rac{lambda(c,d)}{mu(c,d)}
]
on the standard clean chart, where
[
lambda(c,d)
=
rac{j_c q_d-j_d q_c}{j_c q_c}
]
and (mu(c,d)) is the literal switched B09 quotient.

For the checkerboard rectangle (4), define
[
oxed{
mathcal H_{m B09}
=
rac{
	heta(a,b),	heta(b',a')
}{
	heta(a,a'),	heta(b',b)
}.
}
	ag{8}
]

The single-character fourth trace selects
[
mathcal H_{m B09}=1.
]

Equation (6) does **not** imply this condition.

---

## 6. Exact 16-root fixture

Take
[
P(x)=x^3+2x
]
and the two physical chains
[
mathcal C:
(29,20),(23,13),(19,10),(7,14),
]
[
mathcal C':
(9,15),(6,21),(24,30),(8,28).
]

Their chord scores are respectively
[
16407, 9990, 5877, -2415
]
and
[
-2658, -9075, -13188, -21480.
]

Hence both have cubic increment word
[
oxed{
(-6417,-4113,-8292)
}
	ag{9}
]
and the constant vertical displacement is
[
oxed{
Delta=-19065.
}
	ag{10}
]

All sixteen displayed roots are distinct.

For the three checkerboard cells, direct evaluation of the literal B09 quotient phase gives, modulo (p=1019),
[
oxed{
mathcal H_{m B09}
=
934, 137, 499,
}
	ag{11}
]
respectively.

In particular none is (1).

The same fixture gives nontrivial values at other good primes as well; for example:
[
p=1031:quad 507, 674, 569.
	ag{12}
]

Thus even an exact all-distinct score parallelogram with zero full raw-moment curl does not force physical B09 character closure.

---

## 7. Correct signed interface

The parallel-chain construction therefore solves one placement problem and leaves one genuine spectral problem.

**Solved:**
[
oxed{
	ext{broad parallel full-label support}
Longrightarrow
	ext{many true chord-transition }S_4	ext{ rectangles}.
}
	ag{13}
]

These rectangles have:

- all four physical matrix edges present;
- eight distinct roots per cell;
- opposite exact levels (D,Delta,-D,-Delta);
- exact zero raw ((J,Q,d)) curl.

**Not solved:**
[
oxed{
	ext{positive ladder mass}
Longrightarrow
	ext{large nonprincipal B09 holonomy mode}.
}
	ag{14}
]

The nonlinear B09 holonomy remains free and is precisely the coordinate on which the existing one-character fourth trace can save.

---

## 8. Relation to the current A2 one-power gap

A2's corrected Kummer ledger shows that the local nonprincipal (O(n)) Kummer norm, even if proved, leaves the top-scale long-necklace estimate short by exactly one factor (n) unless one local moment label is fixed.

The ladder picture identifies a concrete (TT^*) object for that missing factor:

> compare two parallel physical transitions with the same exact cubic increment (D), linked at both ends by the same exact vertical scalar (Delta), while retaining the nonlinear B09/Kummer holonomy of the checkerboard rectangle.

This is a true two-center / two-transition object.  It uses the precise physical structure absent from the one-center startup bound.

A valid next theorem may take either form:

1. a weighted collision bound for (mathcal H_{m B09}) on the ladder rectangles;
2. a (TT^*) estimate showing that broad local-moment labels plus fixed ((D,Delta)) force a paid bounded-degree carrier unless the nonprincipal character gains the missing (n^{-1}).

Do not replace (14) by the false assertion that exact score parallelograms have holonomy one.

**Main scalar theorem remains OPEN.**
