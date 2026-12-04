# Main integrator — native B09 mu is a quadratic transform of one normalized center shift

**Status: PROVED exact native same-score normal form. The unrestricted scalar eighth remains OPEN.**

A1 has reduced the surviving principal-C4 modular escape to genuine
pair-dependent (mu)-geometry: the decomposable (lambda) side is already
a finite algebraic cover of the exact Kummer cells and the
(mu)-cross-ratio.

On the native vertical transitions there is a further exact simplification
which is useful for the next component classification.

Let
[
c=(x,y),qquad d=(z,w)
]
be one clean B09 transition at a good prime (p), and suppose its exact
increment (D=d(d)-d(c)) satisfies
[
pmid D.
]
Then the source and target cubic chord scores are equal modulo (p).

On this chart the symmetric switched B09 factor is not a generic
two-chord rational function. It is exactly
[
oxed{
mu(c,d)
=
rac{z-x}{w-y}
-
rac{w-y}{z-x}.
}
]
Equivalently, after normalizing the displacement of the chord centers by the
change of ordinary gap, it is one fixed quadratic rational function of one
scalar.

---

## 1. Literal B09 mu

For the depressed cubic
[
P_kappa(X)=X^3+kappa X
]
write
[
Q_kappa(a,b)=a^2+ab+b^2+kappa.
]

Use the literal switched factor
[
oxed{
mu(c,d)
=
rac{
(z-x)Q_kappa(w,y)
-
(w-y)Q_kappa(z,x)
}{
(z-x)Q_kappa(z,x)
}.
}
	ag{1}
]

Work on the already-cleaned chart where all displayed denominators and
phases are nonzero.

---

## 2. Native same-score identity

The native condition
[
pmid D
]
is
[
P_kappa(z)-P_kappa(w)
equiv
P_kappa(x)-P_kappa(y)
pmod p.
	ag{2}
]

Rearrange:
[
P_kappa(z)-P_kappa(x)
equiv
P_kappa(w)-P_kappa(y)
pmod p.
	ag{3}
]

Put
[
A=z-x,qquad B=w-y.
]
Then (3) gives
[
oxed{
A,Q_kappa(z,x)
=
B,Q_kappa(w,y)
=:T
quad(mod p).
}
	ag{4}
]

On the live B09 chart
[
T
e0,qquad A B
e0.
]

Hence
[
Q_kappa(z,x)=T/A,
qquad
Q_kappa(w,y)=T/B.
]

Substitute into (1):
[
egin{aligned}
mu(c,d)
&=
rac{
A(T/B)-B(T/A)
}{T}\
&=
oxed{
rac AB-rac BA.
}
end{aligned}
	ag{5}
]

Thus with
[
eta=rac AB=rac{z-x}{w-y},
]
[
oxed{
mu=eta-eta^{-1}.
}
	ag{6}
]

No cubic coefficient remains explicitly in this native formula.

---

## 3. Gap/center coordinates

Write
[
j=x-y,qquad r=z-w
]
for the source and target ordinary gaps, and
[
s=x+y,qquad t=z+w
]
for their center sums.

Then
[
A=z-x
=
rac{(t-s)+(r-j)}2,
]
[
B=w-y
=
rac{(t-s)-(r-j)}2.
	ag{7}
]

The live nonzero-(mu) chart excludes the equal-gap degeneration needed
below. Put
[
Delta j=r-j
e0
]
and define the normalized center shift
[
oxed{
eta=rac{t-s}{r-j}.
}
	ag{8}
]

Equation (7) gives
[
eta=rac{eta+1}{eta-1}.
	ag{9}
]

Therefore
[
oxed{
mu
=
rac{eta+1}{eta-1}
-
rac{eta-1}{eta+1}
=
rac{4eta}{eta^2-1}.
}
	ag{10}
]

So native (mu) is a one-variable Cayley-type rational function.

---

## 4. Fixed mu leaves at most two normalized center shifts

Prescribe one nonzero
[
minmathbf F_p^	imes.
]

Equation
[
m=rac{4eta}{eta^2-1}
]
is
[
oxed{
meta^2-4eta-m=0.
}
	ag{11}
]

Hence
[
oxed{
mu(c,d)=m
Longrightarrow
etainmathcal E_m,
qquad
|mathcal E_m|le2.
}
	ag{12}
]

The exceptional values
[
eta=pm1
]
are exactly the zero cross-gap denominators (A=0) or (B=0), already
outside the clean chart.  The value (eta=0) gives (mu=0), also already
separated.

Thus there is no positive-dimensional fibre in the normalized center-shift
coordinate at one fixed native (mu).

---

## 5. Equal-gap lane

If
[
r=j,
]
then (A=B=(t-s)/2) and equation (5) gives
[
mu=0
]
whenever the crossed gaps are live.

Therefore the all-nonzero principal lane automatically has
[
oxed{r
e j.}
	ag{13}
]

So the normalization (8) loses no live generic mass.

---

## 6. Interface with A1's Kummer lambda compression

A1 proves that on the same native transition the exact Kummer cell
[
(A_{m Kum},C_{m Kum})
]
determines the vertical one-chord lambda ratio
[
{Lambda,Lambda^{-1}}
]
with only two-valued ambiguity.

The present theorem supplies the complementary statement:
[
oxed{
mu
Longrightarrow
	ext{at most two normalized center shifts }eta.
}
	ag{14}
]

Thus a native transition has two independent compressed coordinates:

- Kummer data control the projective **gap-scale** lambda ratio;
- (mu) controls the normalized **center-shift** ratio.

This makes precise why the surviving C4 principal escape can no longer hide
a two-dimensional fibre inside one native transition.

Any remaining dimension-two freedom must come from how the horizontal
pairings couple the compressed native transitions, i.e. from the two
nontrivial (mu)-cross-ratios across the hollow C4.

---

## 7. Consequence for the crossed-principal successor

For the two root-disjoint native vertical transitions of a hollow C4, fixing
their individual (mu)-values fixes both normalized center shifts with
(O(1)) ambiguity.

A1's three-ratio theorem then says that after the two Kummer cells and the
pair-level (mu)-cross-ratio are prescribed, the remaining horizontal
lambda ratio is quadratic.

Therefore a future component classification may use
[
(	ext{Kummer cells}, eta_E,eta_F, 
	ext{horizontal mu data})
]
instead of four unconstrained root-pair coordinates.

This note does **not** claim that the complete (mu)-cross-ratio is already
one-dimensional: the horizontal transitions need not be native at the same
prime.  It only removes the native vertical (mu) fibre.

**Main scalar theorem remains OPEN.**
