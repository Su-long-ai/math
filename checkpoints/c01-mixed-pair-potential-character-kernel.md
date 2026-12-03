# C01 checkpoint — exact mixed-character kernel on two cubic pair-score planes

**Status: PROVED signed algebraic normal form + complete-field correlation geometry. Scalar eighth remains OPEN.**

The live four-state remainder now sits on two broad pair-score planes
[
C, Dinmathbf F_p,
qquad
	au=D-C
e0.
]

After the standard affine depression and harmless fixed scaling, write
[
P_kappa(x)=x^3+kappa x,
qquad
phi(x)=3x^2.
]

For an ordered pair ((x,y)) with
[
P_kappa(x)+P_kappa(y)=C,
]
put
[
s=x+y.
]

On the nonzero pair-score plane (C
e0), necessarily (s
e0), and the
pair potential is the exact rational function
[
oxed{
A_C(s)
=
phi(x)+phi(y)
=
s^2-2kappa+rac{2C}{s}.
}
	ag{1}
]

Thus for two nonzero score planes (C,D), the nonprincipal Mellin character
of one potential difference is, up to separable one-variable unit phases,
the character of the explicit polynomial
[
oxed{
F_{C,D}(s,t)
=
s t^3-s^3t+2Ds-2Ct.
}
	ag{2}
]

Indeed
[
A_D(t)-A_C(s)
=
rac{F_{C,D}(s,t)}{st}.
	ag{3}
]

Therefore a multiplicative character satisfies
[
chi(A_D(t)-A_C(s))
=
chi(F_{C,D}(s,t))
overline{chi(s)},
overline{chi(t)}.
	ag{4}
]

The denominator in (3) is a diagonal unitary gauge.  The genuinely
nonseparable signed kernel is exactly (chi(F_{C,D})).

This is the precise kernel hidden by the positive MPSS Cartesian envelope.

---

## 1. The generic kernel curve is absolutely irreducible

Homogenize (2):
[
mathcal F_{C,D}(s,t,u)
=
s t^3-s^3t+2Ds,u^3-2Ct,u^3.
	ag{5}
]

Assume
[
CD
e0,
qquad
D
epm C.
	ag{6}
]

The four points at infinity are
[
[1:0:0],quad
[0:1:0],quad
[1:1:0],quad
[1:-1:0],
]
and direct differentiation shows that none is singular in characteristic
(p>3).

At an affine singular point, Euler's identity and the two affine partial
derivatives imply
[
Ds=Ct.
	ag{7}
]

Since (CD
e0), write
[
t=(D/C)s.
]
Substitution into (F=0) gives
[
rac DC
left(
rac{D^2}{C^2}-1
ight)s^4=0.
	ag{8}
]

The point (s=0) is not singular because the affine derivatives there are
(2D) and (-2C).

Hence a singularity would force
[
D=pm C,
]
contrary to (6).

Therefore the projective quartic (5) is smooth.  In particular it is
geometrically integral:
[
oxed{
CD
e0, D
epm C
Longrightarrow
F_{C,D}	ext{ is absolutely irreducible.}
}
	ag{9}
]

So the generic nonprincipal kernel is not a disguised product of one
source factor and one target factor.

---

## 2. All obvious algebraic resonances are explicit

The exceptional score relations factor exactly.

If
[
D=C,
]
then
[
oxed{
F_{C,C}(s,t)
=
-(s-t)igl(s^2t+st^2-2Cigr).
}
	ag{10}
]
This is the already-paid switching-zero lane
[
	au=D-C=0.
]

If
[
D=-C,
]
then
[
oxed{
F_{C,-C}(s,t)
=
-(s+t)igl(s^2t-st^2+2Cigr).
}
	ag{11}
]
This is one explicit reflected pair-score lane.

If one score plane is zero, then
[
F_{0,D}(s,t)
=
sigl(t^3-s^2t+2Digr),
	ag{12}
]
or symmetrically
[
F_{C,0}(s,t)
=
-tigl(s^3-st^2+2Cigr).
	ag{13}
]

Thus every coordinate/same-score/reflection factorization is visible
directly in (10)--(13).  Away from these lanes there is no algebraic
rank-one factor.

---

## 3. Exact row resultant

Fix (C,D) and regard (2) as a cubic in the target parameter (t):
[
F_s(t)
=
s t^3-(s^3+2C)t+2Ds.
	ag{14}
]

For two source parameters (s,u), exact elimination gives
[
oxed{
operatorname{Res}_t(F_s,F_u)
=
-2D,(s-u)^3
igl(su(s+u)-2Cigr)^3.
}
	ag{15}
]

Assume (D
e0).

Thus two distinct source rows can share a zero of the signed kernel only if
[
oxed{
su(s+u)=2C.
}
	ag{16}
]

For fixed nonzero (s), equation (16) is quadratic in (u).  Hence outside
the diagonal (u=s), each source row has at most two other source rows with
a common target zero.

This is an exact bounded-codegree statement for the divisor of the mixed
character kernel.

---

## 4. Repeated target roots occur on only a finite source menu

The discriminant of the target cubic (14) is
[
oxed{
operatorname{Disc}_t(F_s)
=
4sleft[
(s^3+2C)^3-27D^2s^3
ight].
}
	ag{17}
]

On the active prime class
[
pequiv2pmod3,
]
the cube map is bijective.

For (s
e0), set
[
y=s^3.
]
The bracket in (17) is the cubic polynomial
[
(y+2C)^3-27D^2y.
	ag{18}
]

Therefore there are at most three nonzero source parameters (s) for which
the target cubic has a repeated root:
[
oxed{
#{s
e0:operatorname{Disc}_t(F_s)=0}le3.
}
	ag{19}
]

So the generic row has three simple target zeros, and by (15) those zero
divisors are disjoint from all but (O(1)) other source rows.

---

## 5. Complete-field signed correlation bound

Let (chi) be any nonprincipal multiplicative character, extended by zero.

After absorbing the separable factors in (4), define
[
K_chi(s,t)=chi(F_{C,D}(s,t)).
]

For two nonexceptional distinct source rows (s,u) that do not satisfy
(16), the rational function
[
F_s(t)/F_u(t)
]
has disjoint simple zero and pole divisors.  It is therefore not a
(d)-th power for the order (d>1) of (chi).

The Weil bound gives
[
oxed{
left|
sum_{tinmathbf F_p}
K_chi(s,t)overline{K_chi(u,t)}
ight|
ll sqrt p.
}
	ag{20}
]

Every source row has only (O(1)) exceptional partners from (16), plus the
finite repeated-root menu (19).  Schur on (KK^ast) consequently gives
the complete-field operator estimate
[
oxed{
|K_chi|_{2	o2}
ll p^{3/4}.
}
	ag{21}
]

This is a genuine signed saving against the complete all-ones scale (p).

It does **not** by itself close the physical problem at
[
|S_C^Phi|,|S_D^Phi|asympsqrt p,
]
because restricting both sides to arbitrary square-root-size physical
subsets can make the trivial support bound stronger than (21).

The value of (21) is structural: the live (6/13) gap is not caused by a
hidden complete-field rank-one character kernel.  It is a sparse-set
multiplicative-energy problem.

---

## 6. Exact four-state interpretation

For one pair-score plane (C), the physical pair representations map to a
subset of the parameter line (s=x+y), with bounded multiplicity.  The
second potential coordinate of a conditional state is an independent copy
of the same construction.

Hence the nonprincipal Mellin component of the matched
[
(	au,c)
]
four-state form is a weighted fourth moment built from the two copies of
the kernel (4).

In the ideal Cartesian equal-weight model it reduces to
[
rac1{p-1}
sum_{chi
e1}
left|
sum_{sinSigma_C, tinSigma_D}
a_s b_t,
chi(F_{C,D}(s,t))
ight|^4,
	ag{22}
]
up to diagonal unit phases and bounded physical multiplicities.

Thus the exact analytic residual is now:

> a restricted mixed-character fourth moment for the smooth quartic kernel
> (F_{C,D}), on two physical root-sum subsets of size at most
> (p^{1/2+o(1)}), with the original reciprocal row weights retained.

The positive MPSS theorem gives the current (6/13) loss after forgetting
this quartic structure.

A successful C01 continuation must exploit (9), (15), or an additional
native signed phase to improve that restricted fourth moment.  Merely
reapplying a complete-field Weil bound or another fixed-fibre theorem cannot
close the square-root-density case.

No global STATUS.md or HANDOFF.md edit is made.
