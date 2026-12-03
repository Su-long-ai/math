# C01 checkpoint — native A03 character is not a vertex gauge of any signed product of the two opposite B09 quotient phases

**Status: PROVED clean exact-level typing no-go for the full quotient phases. Scalar eighth remains OPEN.**

Main already proves that the native A03 centered-residue argument
[
W_square
]
is not a separable vertex-gauge modification of the product of the two opposite **first** B09 phases.

A natural repair is to replace each first phase by the actual physical B09 quotient phase
[
	heta=lambda/mu
]
and hope that, for the two opposite crossed transitions,
[
W_square
]
differs from one of
[
	heta_+	heta_-,
qquad
	heta_+/	heta_-,
qquad
	heta_-/	heta_+,
qquad
(	heta_+	heta_-)^{-1}
]
only by source/target vertex factors.

This checkpoint disproves all four possibilities on one clean exact-level (2	imes2) physical grid.

Thus the full A03/A04/B09 intertwining cannot be a simple two-opposite-edge quotient-phase product followed by diagonal conjugation.

Any successful use of the actual quotient phase must keep a genuinely nonseparable residual / one-transition Hilbert coefficient, or introduce another already-physical coordinate.

---

## 1. Clean physical fixture

Work with
[
P(X)=X^3+X
]
at
[
p=47equiv11pmod{12}.
]

Use the injective first-prime root core
[
mathcal A=
{0,1,2,3,4,5,6,8,9,10,11,12,14,15,17,18,19,23,25,26,28,29,30,32,33,38,39,41,42,45,46}.
]

As in the existing first-phase typing no-go, use
[
egin{aligned}
q_1&=((0,4),(1,10)), & g&=26,\
q_2&=((1,10),(17,19)),& g&=26,\
d_1&=((18,12),(33,32)),& h&=21,\
d_2&=((30,28),(18,12)),& h&=21.
end{aligned}
	ag{1}
]

Every record has exact nonzero level
[
t=940=20p,
	ag{2}
]
and every cross cell ((q_i,d_j)) has eight distinct physical roots with distinct score residues.

---

## 2. Actual quotient phase on one crossed transition

For a source chord
[
c=(x,y)
]
and target chord
[
d=(z,w),
]
write
[
g=P(x)-P(y),
qquad
h=P(z)-P(w),
qquad
delta=g-h,
]
[
alpha=rac{x-y}{z-w}.
]

The first B09 phase is
[
lambda
=
alphaleft(1-rac{delta}{g}ight)-alpha^{-1}.
	ag{3}
]

For the second phase put
[
ho=P(z)-P(x),
qquad
eta=rac{z-x}{w-y},
]
and
[
mu
=
etaleft(1+rac{delta}{ho}ight)-eta^{-1}.
	ag{4}
]

On the live chart all displayed denominators and phases in this fixture are nonzero.

The actual quotient phase is
[
oxed{
	heta(c,d)=lambda/mu.
}
	ag{5}
]

For a covariance cell ((q,d)), let
[
	heta_+
]
be (5) on the positive crossed transition
[
R_+=(q_0,d_0),
]
and let
[
	heta_-
]
be (5) on the opposite transition
[
R_-=(d_1,q_1)
]
with the physical orientation used by B09.

---

## 3. Exact four-cell values

Direct evaluation in (mathbf F_{47}) gives:

[
egin{array}{c|c|c|c}
(i,j)&W_square&	heta_+&	heta_-\hline
(1,1)&6&12&46\
(1,2)&10&7&32\
(2,1)&27&32&5\
(2,2)&26&5&3
end{array}
	ag{6}
]

All entries are nonzero.

These are exact values, not numerical approximations.

---

## 4. Test every signed two-quotient product

For
[
(arepsilon_+,arepsilon_-)in{pm1}^2,
]
put
[
Theta_{arepsilon_+,arepsilon_-}
=
	heta_+^{arepsilon_+}
	heta_-^{arepsilon_-}.
	ag{7}
]

If there were source/target vertex units
[
a(q),qquad b(d)
]
such that
[
oxed{
W_square(q,d)
=
a(q)b(d)
Theta_{arepsilon_+,arepsilon_-}(q,d),
}
	ag{8}
]
then the (2	imes2) matrix
[
R^{arepsilon_+,arepsilon_-}_{ij}
=
rac{
W_square(q_i,d_j)
}{
Theta_{arepsilon_+,arepsilon_-}(q_i,d_j)
}
	ag{9}
]
would have multiplicative rank one.

Equivalently its determinant would vanish.

The four ratio matrices and determinants modulo (47) are:

### (+,+)
[
R^{+,+}
=
egin{pmatrix}
23&29\
41&8
end{pmatrix},
qquad
det R^{+,+}=29
e0.
	ag{10}
]

### (+,-)
[
R^{+,-}
=
egin{pmatrix}
23&39\
38&25
end{pmatrix},
qquad
det R^{+,-}=33
e0.
	ag{11}
]

### (-,+)
[
R^{-,+}
=
egin{pmatrix}
22&11\
13&12
end{pmatrix},
qquad
det R^{-,+}=27
e0.
	ag{12}
]

### (-,-)
[
R^{-,-}
=
egin{pmatrix}
22&31\
43&14
end{pmatrix},
qquad
det R^{-,-}=9
e0.
	ag{13}
]

Therefore (8) is false for every signed product of the two actual quotient phases.

---

## 5. Operator consequence

For the one physical nonprincipal character (chi_*), none of the natural identities
[
chi_*(W_square)
stackrel{m false}{=}
	ext{vertex gauges}
	imes
chi_*(	heta_+^{pm1}	heta_-^{pm1})
	ag{14}
]
holds on the live physical covariance support.

Hence the scalar native character cannot be inserted into the two-opposite B09 quotient-phase kernel merely by diagonal unitary conjugation.

This strengthens the earlier first-phase typing no-go:

- replacing first phases by actual quotient phases is necessary for the B09 local fibre theorem;
- but even the two actual quotient phases do not combine into the native A03 argument by a separable two-vertex correction.

The mismatch is genuinely nonseparable.

---

## 6. What remains possible

This checkpoint does **not** say the quotient-phase route is useless.

C05's fixed-source theorem is Hilbert-valued and only needs one crossed transition to carry
[
chi(	heta(c,d)).
]

A valid scalar intertwining could still have the form
[
chi(W_square(q,d))
=
chi(	heta_+(q,d))
cdot
Xi_{chi}(q,d),
	ag{15}
]
where the residual coefficient
[
Xi_{chi}
]
is kept inside the opposite-transition Hilbert state and is controlled by an independent physical structure.

What (10)--(13) prove is that
[
Xi_chi
]
cannot be reduced to:
- a source vertex gauge;
- a target vertex gauge;
- the other quotient phase with either orientation;
- or any product of those three operations.

So the next successful middle operator must genuinely retain joint two-transition data.

---

## 7. Successor

For one fixed source conditional record (q), one first crossed transition (R_+), and the actual quotient phase (	heta_+), define the residual character argument
[
oxed{
mathcal R_{m phys}(q,d)
=
W_square(q,d)/	heta_+(q,d).
}
	ag{16}
]

The next useful theorem is one of:

1. prove that after fixing the first-transition gap ratio (alpha_+), the map
   [
   dmapsto
   igl(
   	heta_+(q,d),
   mathcal R_{m phys}(q,d)
   igr)
   ]
   has bounded physical fibre while the opposite transition remains an honest Hilbert coordinate; or
2. exhibit a growing exact family on which (mathcal R_{m phys}) has coherent rank-one behaviour, forcing the route to use a closed-word / full-series invariant instead.

Do not try another signed product of (	heta_+) and (	heta_-): the clean fixture already rules out the entire natural four-element orientation menu.

No global STATUS.md or HANDOFF.md edit is made.
