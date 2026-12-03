# C01 checkpoint — A03 centered residue is not a vertex gauge of any natural opposite quotient-holonomy product

**Status: PROVED exact clean-support typing no-go. Scalar eighth remains OPEN.**

Main has already proved that the physical A03 centered-residue argument
[
W_square
]
is not a source-unit times target-unit gauge of the product of the two
opposite **first** B09 phases.

A remaining tempting shortcut is to replace those first phases by the
fully physical B09 quotient holonomies
[
	heta_pm=lambda_pm/mu_pm
]
and hope that, after choosing the orientation/conjugation on the two
opposite transitions,
[
W_square(q,d)
=
a(q)b(d),
	heta_+(q,d)^{arepsilon_+}
	heta_-(q,d)^{arepsilon_-},
qquad
arepsilon_pmin{pm1}.
	ag{1}
]

That would identify the exact native A03 character with the already-typed
two-port quotient character up to diagonal unitary conjugation.

This note disproves (1) for **all four natural orientation choices** on the
same fully live exact-level fixture used by the main first-phase typing
audit.

Therefore the remaining one-character middle operator is genuinely
nonseparable: neither the opposite first phases nor the opposite quotient
holonomies can replace (W_square) by a vertex gauge.

---

## 1. Clean exact-level fixture

Work with
[
P(X)=X^3+X,
qquad
p=47equiv11pmod{12}.
]

Use the same injective cleaned root core and the four conditional records
from the main audit:
[
egin{aligned}
q_1&=((0,4),(1,10)),&
q_2&=((1,10),(17,19)),\
d_1&=((18,12),(33,32)),&
d_2&=((30,28),(18,12)).
end{aligned}
	ag{2}
]

Both (q_i) lie in original row (g=26), both (d_j) in row
(h=21), and all four records have the same exact nonzero level
[
t=940=20p.
]

For every cross cell ((q_i,d_j)), the eight physical roots are distinct
and all relevant phase arguments below are nonzero.

For one cross cell, the opposite B09 transitions are
[
R_+=(x,y,u,v),
qquad
R_-=(u',v',x',y').
]

For a four-root transition write
[
	heta=lambda/mu
]
with the genuine paired B09 phases
[
lambda
=
rac j{j'}left(1-rac{delta}{g}ight)-rac{j'}j,
qquad
mu
=
rac k{k'}left(1+rac{delta}{ho}ight)-rac{k'}k.
	ag{3}
]

---

## 2. Exact phase table

Direct modular evaluation gives

[
egin{array}{c|c|c|c|c|c}
(i,j)&lambda_+&mu_+&	heta_+&
lambda_-&mu_-&	heta_-&W_square\
hline
(1,1)&10&40&12&30&17&46&6\
(1,2)&26&44&7 &10&15&32&10\
(2,1)&10&15&32&26&24&5 &27\
(2,2)&23&14&5 &19&22&3 &26
end{array}
	ag{4}
]
in (mathbf F_{47}).

The (W_square) values are exactly those of the already-integrated A03
pair dictionary.

---

## 3. Vertex-gauge criterion

Fix signs
[
(arepsilon_+,arepsilon_-)in{pm1}^2
]
and define
[
R_{ij}^{(arepsilon_+,arepsilon_-)}
=
rac{W_{square,ij}}
{	heta_{+,ij}^{arepsilon_+}
 	heta_{-,ij}^{arepsilon_-}}.
	ag{5}
]

If (1) held on this (2	imes2) physical grid, then
[
R_{ij}=a(q_i)b(d_j)
]
would have multiplicative rank one. Hence necessarily
[
R_{11}R_{22}=R_{12}R_{21}.
	ag{6}
]

We now check all four possible sign choices.

### ((+,+))

[
R^{(+,+)}
=
egin{pmatrix}
23&29\
41&8
end{pmatrix}.
]
But
[
23cdot8=43,
qquad
29cdot41=14
pmod{47}.
	ag{7}
]

### ((+,-))

[
R^{(+,-)}
=
egin{pmatrix}
23&39\
38&25
end{pmatrix},
]
and
[
23cdot25=11,
qquad
39cdot38=25
pmod{47}.
	ag{8}
]

### ((-,+))

[
R^{(-,+)}
=
egin{pmatrix}
22&11\
13&12
end{pmatrix},
]
and
[
22cdot12=29,
qquad
11cdot13=2
pmod{47}.
	ag{9}
]

### ((-,-))

[
R^{(-,-)}
=
egin{pmatrix}
22&31\
43&14
end{pmatrix},
]
and
[
22cdot14=26,
qquad
31cdot43=17
pmod{47}.
	ag{10}
]

Every determinant test fails.

Therefore
[
oxed{
W_square

e
a(q)b(d),
	heta_+^{arepsilon_+}	heta_-^{arepsilon_-}
}
	ag{11}
]
on the live physical support for every natural product/conjugate
orientation of the two quotient holonomies.

---

## 4. Consequence for the current one-character coherence book

C01 now proves that any centered cross-row synthesis excess can be
localized, without (p)-loss, to one genuine nonprincipal character
(chi_*).

C05 and the integrator prove strong physical estimates for the quotient
holonomy
[
chi_*(	heta)=chi_*(lambda/mu).
]

Equation (11) shows that these facts cannot be composed by a diagonal
vertex gauge:
[
chi_*(W_square)

otequiv
	ext{source unit}	imes	ext{target unit}	imes
chi_*(	heta_+^{arepsilon_+}	heta_-^{arepsilon_-}).
]

Thus the remaining operator is not merely a known quotient-holonomy
operator in different vertex coordinates.

The exact missing object is a **joint nonseparable kernel** retaining both

1. the native A03 product character (chi_*(W_square)), and
2. whichever B09 quotient-holonomy / voltage coordinate is used to obtain
   physical cancellation.

No second independent character is available: both are evaluated using the
same (chi_*).

---

## 5. What remains legitimate

This no-go does not invalidate:

- C01's centered Mellin-character isometry;
- C05's row-to-cofactor vertex Bessel maps;
- B09's local paired-phase Bessel theorem;
- the genuine voltage × quotient-holonomy Plancherel estimates on their
  correctly typed physical carriers.

It only rules out the shortcut that identifies the native A03 character
with the quotient-holonomy character up to vertex diagonal conjugation.

Therefore the next valid routes are:

1. derive the actual joint kernel
   [
   K_{chi_*}(q,d)
   =
   chi_*(W_square(q,d))
   	imes
   	ext{(typed B09/voltage factor)}
   ]
   and prove its norm directly after the legitimate vertex Bessel maps; or
2. use a physical path/two-port construction where the quotient-holonomy
   coordinate is already part of the scalar-expanded object, rather than
   substituting it for (W_square).

No global STATUS.md or HANDOFF.md edit is made.
