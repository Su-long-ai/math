# A07 — near-diagonal energy of the fixed-level compressed-cell surface

**Status: PROVED using the Jing--Wu surface-energy theorem already audited by
A09.**  This is a pointwise theorem on one prescribed nonzero scalar level.
It gives an almost-Sidon exact difference code in the raw lower moments
((h,q,R)).

Work in the integral depressed coordinate
[
f(u)=u^3+kappa u
]
and fix
[
	au=f(u_1)-f(u_2)-f(u_3)+f(u_4)
e0.
]
For a four-distinct record put
[
h=u_1-u_2-u_3+u_4,qquad
q=u_1^2-u_2^2-u_3^2+u_4^2,
]
and
[
R=(u_1-u_2)(u_1-u_3)(u_4-u_2)(u_4-u_3)
e0.
]

The exact four-point identity is
[
oxed{
12R=h^4+4kappa h^2+3q^2-4	au h.
}
	ag{1}
]

## 1. The fixed-level compressed-cell surface is irreducible and line-free

Let
[
Sigma_	au:
F_	au(h,q,R)
=
12R-h^4-4kappa h^2-3q^2+4	au h
=0.
	ag{2}
]

It is irreducible over (mathbb R) (indeed over (mathbb Q)) because it
is a graph, linear in (R) with nonzero constant coefficient.

More importantly,
[
oxed{Sigma_	au	ext{ contains no nonconstant affine line}.}
	ag{3}
]

Parametrize a putative affine line by
[
h=h_0+alpha t,qquad
q=q_0+eta t,qquad
R=R_0+gamma t.
]
Substitution into (2) gives a polynomial in (t).

The coefficient of (t^4) is
[
-alpha^4,
]
so containment of the whole line forces (alpha=0).

With (alpha=0), the coefficient of (t^2) is
[
-3eta^2,
]
hence (eta=0).

Then the coefficient of (t) is
[
12gamma,
]
so (gamma=0).  Thus the line is constant.

This line-free conclusion is uniform in (	au,kappa); the nonzero-level
assumption is not even needed for (3).

## 2. Jing--Wu gives near-diagonal additive energy for every cell subset

A09 audited Jing--Wu, *Near diagonal additive energy bound for points on
algebraic surfaces*, Theorem 1.1, in
`notes/a09-jing-wu-outer-moment-energy.md`:

for an irreducible real algebraic surface (Sigma) of bounded degree and
finite (CsubsetSigma),
[
E_+(C)
ll_arepsilon
Lambda_Sigma(C)|C|^{2+arepsilon},
	ag{4}
]
where (Lambda_Sigma(C)) is the maximum number of points on an affine
line contained in (Sigma).

By (3),
[
Lambda_{Sigma_	au}(C)=1.
]
Therefore every finite set of distinct genuine compressed cells
[
Csubseteq
{(h,q,R):	ext{an actual record on level }	au}
]
satisfies
[
oxed{
E_+(C)ll_arepsilon |C|^{2+arepsilon}.
}
	ag{5}
]

No physical ruling correction is needed here: there are no surface lines at
all.

## 3. Lift the cell energy back to actual record pairs

Let (mathcal E_	au) be any marked family of four-distinct records on
the fixed level, of size
[
m=|mathcal E_	au|.
]
For a compressed cell (c=(h,q,R)), let (w(c)) be its record
multiplicity.

Fixed ((	au,R)) fibres are (M^{o(1)}) by the existing
fixed-resultant theorem.  Since fixing ((	au,h,q)) also fixes (R)
through (1),
[
oxed{
K:=max_c w(c)ll M^eta.
}
	ag{6}
]

Let
[
C={c:w(c)>0}.
]
Then
[
|C|ge m/K.
	ag{7}
]

For a shift (dinmathbb Z^3), define the actual record-pair
multiplicity
[
M_	au(d)
=
sum_{c-c'=d}w(c)w(c').
	ag{8}
]
Since each cell-pair contributes at most (K^2),
[
M_	au(d)le K^2 r_{C-C}(d).
]
Hence, by (5),
[
egin{aligned}
sum_d M_	au(d)^2
&le
K^4 E_+(C)\
&ll
M^eta |C|^{2+arepsilon}\
&ll
M^eta m^{2+arepsilon}.
end{aligned}
	ag{9}
]
As usual, intermediate epsilons are chosen smaller and absorbed into the
displayed (M^eta).

Thus the raw fixed-level compressed-shift energy is near minimal:
[
oxed{
sum_{Delta h,Delta q,Delta R}
M_	au(Delta h,Delta q,Delta R)^2
ll M^eta m^{2+arepsilon}.
}
	ag{10}
]

## 4. Almost quadratic exact shift support

Every ordered record pair contributes to exactly one compressed shift, so
[
sum_dM_	au(d)=m^2.
]
Cauchy with (10) gives
[
oxed{
#{(Delta h,Delta q,Delta R)	ext{ attained}}
gg
M^{-eta}m^{2-arepsilon}.
}
	ag{11}
]

This is essentially the largest possible support.

The zero shift already costs only
[
M_	au(0)
=
sum_cw(c)^2
le Km
ll M^eta m.
	ag{12}
]

More generally, for any (Lge1),
[
sum_{d:,M_	au(d)>L}M_	au(d)
le
rac1Lsum_dM_	au(d)^2
ll
M^etarac{m^{2+arepsilon}}{L}.
	ag{13}
]

If the level is bad,
[
mge n^{1+delta},
]
take (L=m^ho) and choose
(arepsilon,eta) sufficiently small relative to (delta,ho).
Then the high-multiplicity shifts contain only (o(m^2)) record pairs.

Therefore a ((1-o(1))m^2) family of pairs can be required to satisfy
[
oxed{
M_	au(Delta h,Delta q,Delta R)le m^ho
}
	ag{14}
]
in addition to all previous A07 generic-pair conditions.

## 5. Relation to the other A07/A03 codes

The current bad-level normal form already supplies:

- nearly (m^2) distinct A03 pair-code points ((U,V));
- nearly (m^2) exact outer same-sign moment shifts;
- nearly (m^2) exact inner same-sign moment shifts;
- large (Delta A,Delta B,Delta C,Delta R);
- large corrected tangent excess;
- large
  [
  W_square=-9Delta Q_+Delta Q_-.
  ]

Equation (11) adds a third independent near-Sidon exact code:
[
oxed{
(Delta h,Delta q,Delta R).
}
	ag{15}
]

Unlike the A09 global compressed-cell threefold theorem, this is a **single
fixed-level surface theorem**.  Fixing (	au) drops the ambient cell
variety from dimension three to a line-free surface, so the stronger
near-diagonal exponent follows directly.

## 6. What remains open

This still does not prove
[
mll M^eta n.
]
A three-dimensional shift range is large enough to hold (m^{2-o(1)})
distinct values when (m) is only mildly superlinear.

The obstruction is now not repeated exact algebraic labels.  A bad level
would have to embed almost all of its (m^2) record pairs simultaneously
into several near-Sidon exact coordinate systems that are linked by the
same actual roots.

The highest-value successor is to exploit the **compatibility between these
codes**, especially:
[
(Delta h,Delta q,Delta R),
quad
(Delta S_+,Delta Q_+),
quad
(Delta S_-,Delta Q_-),
quad
(U,V),
]
with
[
Delta S_+=Delta S_-,
qquad
W_square=-9Delta Q_+Delta Q_-,
qquad
36Delta R=U+V.
]

A closure must use those cross-code relations or an assigned-prime signed
coupling; another one-code energy estimate is unlikely to improve the
exponent.
