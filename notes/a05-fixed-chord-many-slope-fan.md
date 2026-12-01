# A05 — the fixed-chord multi-carry fan is automatically a generic many-slope fan

**Status.** This sharpens the physical fan from
`a05-cross-row-fixed-chord-multicarry-fan.md`.  The unrestricted scalar
eighth remains open.

Keep one good first prime (p=p_ast), one fixed score row
(g=g_ast
e0), one fixed physical chord
[
c_ast=(x_ast,y_ast),
]
and
[
Lge n^{delta/2-o(1)}
]
partner chords
[
c_i=(x_i,y_i)
]
in the same row, with distinct exact carries
[
t_i=omega(c_ast)-omega(c_i).
]
Every carry also has an endpoint-disjoint witness in another genuine score
row.

Write
[
j_ast=x_ast-y_ast,qquad
j_i=x_i-y_i,
]
and
[
q_ast=Q_P(x_ast,y_ast),qquad
q_i=Q_P(x_i,y_i),
]
so
[
omega(c_ast)=j_ast q_ast,qquad
omega(c_i)=j_iq_i.
]

All retained first-prime chords have nonzero gap and cofactor modulo (p).

## 1. A fixed exact gap occurs only constantly often inside one score row

Fix a nonzero exact integer gap (j).  Write a chord as
[
(x,y)=(y+j,y).
]
The row condition is
[
jQ_P(y+j,y)equiv gpmod p.
]
Since (p
mid j), this is
[
Q_P(y+j,y)equiv gj^{-1}pmod p.
]
For a cubic
[
P(X)=aX^3+bX^2+cX+d
]
with good (p
mid3a),
[
Q_P(y+j,y)
=
3ay^2+(3aj+2b)y+(aj^2+bj+c)
]
is a genuine quadratic in (y).  Hence there are at most two residue
classes (ymod p).

The cleaned root core contains at most one actual root in each residue class
modulo (p).  Therefore
[
oxed{
#{cinmathcal R_g:operatorname{gap}(c)=j}le2.
}
	ag{1}
]

Consequently the (L) partner chords realize
[
oxed{
#{j_i}ge L/2
ge n^{delta/2-o(1)}.
}
	ag{2}
]

Since (j_ast) is fixed, the ordinary defects of the central records
[
h_i=j_ast-j_i
]
have the same support size:
[
oxed{
#{h_i}
ge n^{delta/2-o(1)}.
}
	ag{3}
]

Thus the fixed-chord fan is already broad in the exact ordinary defect,
without invoking the global Lai--Wu support theorem.

## 2. Determinant residue is almost injective in the modular slope

For the central record ((c_ast,c_i)), A01's determinant is
[
Omega_i
=
j_ast q_i-j_iq_ast.
]
Since both chords lie in row (g),
[
j_ast q_astequiv j_iq_iequiv gpmod p.
]
Put
[
r_i=j_i/j_astinmathbf F_p^	imes.
]
Then
[
q_astequiv g/j_ast,
qquad
q_iequiv g/j_i,
]
so
[
oxed{
rac{Omega_i}{g}
equiv
r_i^{-1}-r_i
pmod p.
}
	ag{4}
]

For a prescribed value (z), the equation
[
r^{-1}-r=z
]
is
[
r^2+zr-1=0,
]
and therefore has at most two solutions in (mathbf F_p).  Combining with
(2),
[
oxed{
#{Omega_imod p}
ge L/4
ge n^{delta/2-o(1)}.
}
	ag{5}
]

Likewise the modular slopes (r_i) themselves have
[
n^{delta/2-o(1)}
]
support.

## 3. Scaled-Gram exceptional directions are negligible inside the fan

A02's scaled-potential Gram classification leaves only finitely many
positive-dimensional modular gap-ratio directions:
[
j_i=pm j_ast,
]
and, when (-1) is a square modulo (p),
[
j_i=pmsqrt{-1},j_ast.
]
These are only (O(1)) values of (r_i).

Delete them.  By (2) the fan retains
[
oxed{
n^{delta/2-o(1)}
}
	ag{6}
]
partners, every one lying in the generic finite-fibre scaling regime.

Thus branch 2 of A05's multi-carry dichotomy does **not** survive by hiding
on A02's exceptional dual-scaling lines.

## 4. Exact light-cone normalization from the fixed chord

For each partner,
[
t_i+Omega_i
=
(j_ast-j_i)(q_ast+q_i),
]
[
t_i-Omega_i
=
(j_ast+j_i)(q_ast-q_i).
	ag{7}
]
The first prime divides (t_i) but not (Omega_i), so all four factors in
(7) are units modulo (p).

Hence the pinned fan simultaneously has polynomial support in

* exact carry (t_i);
* exact ordinary defect (h_i=j_ast-j_i);
* modular slope (r_i=j_i/j_ast);
* determinant residue (Omega_imod p);

with only bounded multiplicity between the last two coordinates.

## 5. Strategic consequence

The sharp-linear multi-carry branch has now been reduced past every
fixed-slope exception:

> one fixed physical chord has polynomially many endpoint-disjoint same-row
> partners, on polynomially many generic modular gap directions and
> determinant residues, and every exact carry is re-realized by another
> genuine score row.

A useful successor must exploit this **pinned many-slope cross-row
re-realization**.  Neither a fixed-ratio estimate nor a local
positive-dimensional Gram classification can finish it.
