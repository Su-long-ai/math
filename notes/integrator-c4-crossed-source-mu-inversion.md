# Main integrator — the two crossed source mu-values are exact coordinates for the opposite connector

**Status: PROVED exact two-mu inversion on the matching-0 source quartet. The unrestricted scalar eighth remains OPEN.**

A1 has reduced the surviving private-(C_4) B09 principal escape to the
horizontal symmetric (mu)-kernels.  For the two root-disjoint pairings of
one hollow (C_4), the source-side horizontal factors are
[
mu(c_{02},c_{13}),
qquad
mu(c_{03},c_{12}),
]
where
[
c_{02}=(a_0,a_2),quad c_{13}=(a_1,a_3),quad
c_{03}=(a_0,a_3),quad c_{12}=(a_1,a_2)
]
use the same four matching-0 incidence roots.

These two (mu)-values are not an opaque pair kernel.  Their sum and
difference are exactly the ordinary gap and cubic cofactor of the opposite
connector ((a_2,a_3)), normalized by the fixed connector
((a_0,a_1)).

Consequently, after one source connector is fixed, the pair of crossed
source-(mu) values determines the other source connector with (O_P(1))
ambiguity.  Any remaining two-dimensional principal escape must therefore
come from the target-horizontal factors / connector coupling, not from free
source-side (mu)-geometry.

---

## 1. Literal symmetric B09 factor

For
[
P_kappa(X)=X^3+kappa X
]
put
[
Q_kappa(x,y)=x^2+xy+y^2+kappa.
]

For two oriented chord states
[
c=(x,y),qquad d=(z,w),
]
use the literal symmetric B09 factor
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

Work on the usual clean chart where the displayed denominator is nonzero.

---

## 2. Two crossed source pairings

Define
[
oxed{
M_1
=
muigl((a_0,a_2),(a_1,a_3)igr),
}
	ag{2}
]
[
oxed{
M_2
=
muigl((a_0,a_3),(a_1,a_2)igr).
}
	ag{3}
]

Both denominators in (1) are the same:
[
(a_1-a_0)Q_kappa(a_1,a_0).
]
Since (Q_kappa) is symmetric, put
[
j_{01}=a_0-a_1,
qquad
Q_{01}=Q_kappa(a_0,a_1).
	ag{4}
]

Direct expansion of (1), followed by adding and subtracting the two crossed
orientations, gives the exact identities
[
oxed{
M_1-M_2
=
-2,rac{a_2-a_3}{a_0-a_1},
}
	ag{5}
]
and
[
oxed{
M_1+M_2
=
2,rac{Q_kappa(a_2,a_3)}
{Q_kappa(a_0,a_1)}.
}
	ag{6}
]

No fixed-level, native-prime or modular assumption is used in (5)--(6).
They are rational identities over the integral depressed cubic.

---

## 3. Exact inversion

Assume the live source connector satisfies
[
a_0
e a_1,
qquad
Q_{01}
e0.
	ag{7}
]

The excluded cases are exactly zero-gap / zero-score connector charts already
separated in the B09 carrier.

From (5),
[
oxed{
j_{23}:=a_2-a_3
=
-rac{j_{01}}2(M_1-M_2).
}
	ag{8}
]

From (6),
[
oxed{
Q_{23}:=Q_kappa(a_2,a_3)
=
rac{Q_{01}}2(M_1+M_2).
}
	ag{9}
]

Now put
[
s_{23}=a_2+a_3.
]
The standard gap-center identity is
[
Q_{23}
=
rac{j_{23}^2+3s_{23}^2}{4}
+kappa.
	ag{10}
]

Hence
[
oxed{
s_{23}^2
=
rac{
4(Q_{23}-kappa)-j_{23}^2
}{3}.
}
	ag{11}
]

Away from the fixed prime (3), (11) leaves at most two values of
(s_{23}).  Then
[
a_2=rac{s_{23}+j_{23}}2,
qquad
a_3=rac{s_{23}-j_{23}}2.
	ag{12}
]

Therefore
[
oxed{
(a_0,a_1,M_1,M_2)
Longrightarrow
O_P(1)
	ext{ possible ordered pairs }(a_2,a_3).
}
	ag{13}
]

On a globally root-injective bank-first support, the same is an (O_P(1))
physical fibre modulo the measuring prime.

---

## 4. Differential form

Differentiating the two rational functions with respect to the opposite
connector roots gives
[
oxed{
det
rac{partial(M_1,M_2)}
{partial(a_2,a_3)}
=
-rac{
6(a_2+a_3)
}{
(a_0-a_1)
Q_kappa(a_0,a_1)
}.
}
	ag{14}
]

Thus the crossed source-(mu) map is generically étale in
((a_2,a_3)).

The only extra critical divisor beyond the standard B09 denominator chart is
[
a_2+a_3=0.
	ag{15}
]

Equation (13) is stronger than this differential statement, because the
global fibre is already bounded even across the critical value after the
finite square-root ambiguity in (11) is retained.

---

## 5. Physical meaning inside the hollow C4

The four roots
[
a_0,a_1,a_2,a_3
]
are the matching-0 incidence roots.

Thus

- ((a_0,a_1)) is the source connector on the matching edge (01);
- ((a_2,a_3)) is the opposite source connector on (23);
- (M_1) is the source-horizontal (mu) for the (02|13) parallel
  pairing;
- (M_2) is the source-horizontal (mu) for the (03|12) pairing.

Equations (8)--(9) say that the two crossed B09 pairings together read the
raw ordinary/cofactor state of the opposite connector.

So the pair
[
(M_1,M_2)
]
is not merely two auxiliary finite-field labels.  It is a finite algebraic
coordinate system for a genuine physical connector chord.

---

## 6. Consequence for the two-principal escape

For the two root-disjoint B09 pairings, the principal identities have the
schematic form
[
M_1,N_1=K_1,
qquad
M_2,N_2=K_2,
	ag{16}
]
where

- (M_1,M_2) are the two source-horizontal factors above;
- (N_1,N_2) are the corresponding target-horizontal (mu)-factors;
- (K_1,K_2) are finite algebraic covers of the native vertical Kummer /
  lambda data by A1's three-ratio normal form.

The present theorem shows that there is no hidden positive-dimensional
source-side freedom once (M_1,M_2) are retained.

Hence any power-rich component on which both principal equations fail to
cut dimension must organize the target factors
[
(N_1,N_2)
]
in a way coupled to the genuine opposite connector recovered by
(8)--(12).

This sharpens A1's current successor:

[
oxed{
	ext{remaining joint principal geometry}
=
	ext{target-horizontal connector coupling},
}
	ag{17}
]
not an arbitrary joint (mu)-surface on both sides.

---

## 7. Search rule for the next elimination

A future elimination should therefore use one of the following equivalent
coordinate sets:

1. ((a_0,a_1,M_1,M_2));
2. the two genuine opposite connector states
   ((a_0,a_1)), ((a_2,a_3));
3. ((j_{01},Q_{01},j_{23},Q_{23})).

Do not keep four independent source-horizontal (mu) variables or treat
the two crossed source factors as unrelated.

The next useful resultant/Jacobian is only the one involving the two
**target-horizontal** factors after this source inversion.

**Main scalar eighth remains OPEN.**


---

## 8. One connector plus the two crossed source-mu values recovers the full C4 up to subpower multiplicity

The inversion above can be combined with the exact original switch.

Fix
[
t_0,
qquad
c_{01}=(a_0,a_1),
qquad
M_1,M_2.
]

By (8)--(13), the opposite matching connector
[
c_{23}=(a_2,a_3)
]
has only (O_P(1)) possibilities.

Now put
[
h=P(a_1)-P(a_0).
	ag{18}
]
The source connector (c_{02}=(a_0,a_2)) satisfies
[
P(a_2)-P(a_0)=h+r-t_0,
]
hence
[
oxed{
r=P(a_2)-P(a_0)+t_0-h.
}
	ag{19}
]
Likewise
[
oxed{
s=P(a_3)-P(a_0)+t_0-h.
}
	ag{20}
]

Therefore all six exact physical edge scores are determined:
[
oxed{
h,quad h+r,quad h+s,quad r,quad s,quad s-r.
}
	ag{21}
]

The four target physical chords
[
e_{02},e_{03},e_{12},e_{13}
]
have respectively the fixed nonzero exact scores
[
h+r,quad h+s,quad r,quad s.
]

For a fixed nonzero cubic score, the true ordered physical chord fibre is
(M^{o(1)}) by the standard binary cubic-difference divisor theorem.
Consequently
[
oxed{
(t_0,c_{01},M_1,M_2)
Longrightarrow
M^{o(1)}
	ext{ complete twelve-root hollow C4 states}.
}
	ag{22}
]

All hollow/private/distinct-root conditions only delete completions.

Since fixed exact nonzero (h) itself has only (M^{o(1)}) possible
ordered connector lifts, one also has
[
oxed{
(t_0,h,M_1,M_2)
Longrightarrow
M^{o(1)}
	ext{ full C4 states}.
}
	ag{23}
]

Thus the source-horizontal pair ((M_1,M_2)), together with one ordinary
exact connector score, is already a complete physical code for the short
carrier.

This should be used before introducing any further target-side raw labels.
