# C4 / ℓ=2: derivative-weighted tangent states lie on one explicit conic

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** PROVED exact one-root conic primitive for the weighted tangent vectors used by Klein mode alignment, including the unique pair-sum degeneracy. This gives a root-level geometric interface for the remaining nonzero tangent-sum alignment lane.

Continue from
`c4-l2-klein-mode-alignment-tangent-sums.md`.

The derivative weight occurring there admits an exact discrete primitive.  For
[
P_kappa(X)=X^3+kappa X
]
define, on the derivative-regular chart,
[
oxed{
mathcal U_kappa(r)
=
left(
rac{r}{P_kappa'(r)},
-rac{1}{3P_kappa'(r)}
ight).
}
	ag{1}
]

Then every derivative-weighted physical tangent vector is literally a
difference of two points of one fixed conic.

---

## 1. Exact primitive identity

For one oriented edge
[
e=(x,y),qquad
J=y-x,
]
recall
[
T_e=(A_e,Q_e)
=
igl(
J(kappa-3xy),
J(x+y)
igr).
	ag{2}
]

Direct subtraction gives
[
egin{aligned}
rac{y}{P'(y)}-rac{x}{P'(x)}
&=
rac{
y(3x^2+kappa)-x(3y^2+kappa)
}{
P'(x)P'(y)
}\
&=
rac{J(kappa-3xy)}{P'(x)P'(y)},
end{aligned}
	ag{3}
]
and
[
-rac1{3P'(y)}+rac1{3P'(x)}
=
rac{J(x+y)}{P'(x)P'(y)}.
	ag{4}
]

Hence
[
oxed{
mathcal U_kappa(y)-mathcal U_kappa(x)
=
rac{T_e}{P'(x)P'(y)}.
}
	ag{5}
]

Thus the weighted tangent vectors of the previous checkpoint are not merely
rational two-root quantities: they are exact one-root coboundaries.

---

## 2. The one-root image is one fixed conic

Write
[
(u,v)=mathcal U_kappa(r).
]
Since
[
u=rac r{3r^2+kappa},
qquad
v=-rac1{3(3r^2+kappa)},
]
one has
[
r=-rac{u}{3v}.
]
Substituting back gives
[
oxed{
u^2+v+3kappa v^2=0.
}
	ag{6}
]

Therefore
[
oxed{
mathcal U_kappa(A)
subset
mathcal C_kappa:
u^2+v+3kappa v^2=0.
}
	ag{7}
]

For (kappa=0), this is the parabola
[
v=-u^2.
]
For (kappa
e0), it is a nondegenerate central conic.

The inverse parameter
[
r=-u/(3v)
]
shows that (mathcal U_kappa) is injective on the live affine chart.

---

## 3. Klein aggregate vectors are signed four-point sums on the conic

For one mode (m) and matching column (j), the previous checkpoint defined
[
Theta_{j,m}
=
sum_{ein{m matching} j}
rac{sigma_e}{P'(x_e)P'(y_e)}T_e.
]
Using (5),
[
oxed{
Theta_{j,m}
=
sum_{ein{m matching} j}
sigma_e
igl(
mathcal U_kappa(y_e)-mathcal U_kappa(x_e)
igr).
}
	ag{8}
]

So every surviving mode-alignment condition is
[
oxed{
[Theta_{u_m,m},Theta_{v_m,m}]=0
}
	ag{9}
]
for two nonzero signed four-point sums on the same fixed conic.

This is the characteristic-zero geometric content hidden by the Laurent
Cayley modes.

---

## 4. Pair sums on the conic have bounded fibres except at one antipodal sum

For a vector (Winmathbf A^2), solutions of
[
mathcal U_kappa(a)+mathcal U_kappa(b)=W
	ag{10}
]
are intersections of
[
mathcal C_kappa
quad	ext{and}quad
W-mathcal C_kappa.
]

Unless these two irreducible conics coincide, Bézout gives (O(1)) ordered
pairs over the algebraic closure.

### Pure cube

When (kappa=0), the parabola has no finite centre.  No nonzero translation/reflection
[
W-mathcal C_0
]
equals (mathcal C_0).  Hence every pair-sum fibre is (O(1)).

### Nonzero (kappa)

The conic
[
u^2+v+3kappa v^2=0
]
has centre
[
c_kappa=
left(0,-rac1{6kappa}ight).
]
Therefore the unique translation-reflection for which
[
W-mathcal C_kappa=mathcal C_kappa
]
is
[
oxed{
W_ast=2c_kappa
=
left(0,-rac1{3kappa}ight).
}
	ag{11}
]

At this exceptional sum, the paired parameters are related by the exact
involution
[
oxed{
b=-rac{kappa}{3a}.
}
	ag{12}
]

Indeed reflection through the conic centre sends
[
mathcal U_kappa(a)
mapsto
W_ast-mathcal U_kappa(a)
=
mathcal U_kappa!left(-rac{kappa}{3a}ight).
]

Consequently
[
oxed{
#{(a,b)in A^2:
mathcal U_kappa(a)+mathcal U_kappa(b)=W}
=
O_P(1)
}
	ag{13}
]
for (W
e W_ast), while the unique exceptional fibre is the explicit
two-root carrier
[
3ab+kappa=0.
	ag{14}
]

That exceptional carrier has only (O(n)) actual ordered pairs and can be
kept explicit in any later energy argument.

---

## 5. Recovery of the two-valued last-root theorem from conic geometry

Fix one nonzero aggregate vector from one compared matching column and three
roots in the other column.

The unread conic point
[
mathcal U_kappa(r)
]
is required by projective alignment (9) to lie on one affine line determined
by the exposed data.

A line meets the conic (7) in at most two points unless the line is a conic
component, which is impossible.

Thus the two-valued Cayley quadratic of the previous checkpoint is exactly
the elementary line--conic intersection theorem in the primitive coordinates.

This provides an independent geometric proof of that finite fibre.

---

## 6. New residual in conic language

After the already-paid aggregate-zero and tangent-collision lanes, the
switch mode-alignment branch is:

> two nonzero signed four-point sums of the true root set
> [
> mathcal U_kappa(A)subsetmathcal C_kappa
> ]
> are projectively parallel, while the same eight roots remain attached to
> two genuine matching columns of one hollow C4 and to the exact switched
> scalar data.

The support-level Singer model has no analogue of the conic identity (6).

Hence the next arithmetic target can be stated as a **switch-weighted
direction-energy theorem for signed pair-sum differences on the conic**
(mathcal C_kappa).

The only intrinsic pair-sum degeneracy is already explicit in (11)--(14);
all other pair-sum fibres are bounded.

A successful bound must retain at least one exact switched level.  Summing
all switch data first leaves a generic direction-energy problem for a conic
subset, which need not by itself save the missing global root power.

**Main scalar theorem remains OPEN.**
