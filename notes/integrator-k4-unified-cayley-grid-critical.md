# Main integrator — one Cayley grid controls both remaining C4 critical lanes

**Status: PROVED exact common-coordinate reduction. The genuine all-nonzero tangent-Ceva lane and the derivative-regular switch-grid rank-drop lane are now expressed on the same (4	imes3) one-root Cayley grid. Scalar eighth remains OPEN.**

After the latest fifth-scale deletions, the short private-(C_4) critical
frontier consists of

1. genuine all-brackets-nonzero tangent-Ceva; and
2. derivative-regular switch-coordinate rank drop.

A1 has already shown that the tangent slope has a one-root Cayley
factorization.  The switch-incidence-grid determinant uses
[
rac1{P'(r)}
quad	ext{and}quad
rac r{P'(r)}.
]

For a cubic these are the first two Laurent modes of **the same Cayley
coordinate**.

Thus both surviving critical mechanisms live on one literal (4	imes3)
array of one-root variables.

---

## 1. Nonzero depressed coefficient: the Cayley coordinate

Let
[
P(X)=X^3+kappa X,qquad kappa
e0.
]

Work over the fixed quadratic extension containing (c) with
[
c^2=-rac3kappa.
	ag{1}
]

For a derivative-regular root (r), define
[
oxed{
zeta(r)=rac{1+cr}{1-cr}.
}
	ag{2}
]

Derivative regularity means
[
P'(r)=3r^2+kappa
e0.
]
Since
[
P'(r)=kappa(1-cr)(1+cr),
]
both Cayley factors are nonzero, so
[
zeta(r)in K^	imes
]
on the live chart.

Solving (2),
[
cr=rac{zeta-1}{zeta+1}.
	ag{3}
]

---

## 2. The switch-grid coefficients are the (pm1) Cayley modes

From (3),
[
1-cr=rac2{zeta+1},
qquad
1+cr=rac{2zeta}{zeta+1}.
]

Therefore
[
P'(r)
=
rac{4kappazeta}{(zeta+1)^2},
]
and hence
[
oxed{
rac1{P'(r)}
=
rac{zeta+zeta^{-1}+2}{4kappa}.
}
	ag{4}
]

Also
[
oxed{
rac r{P'(r)}
=
rac{zeta-zeta^{-1}}{4kappa c}.
}
	ag{5}
]

The incidence-grid determinant from
`integrator-k4-switch-incidence-grid-determinant.md`
uses
[
a(r)=rac1{P'(r)}
]
in the three (J)-curl rows and
[
2z(r)=rac{2r}{P'(r)}
]
in the three (Q)-curl rows.

Thus its two physical row families are exactly the symmetric and
antisymmetric Laurent modes
[
zeta+zeta^{-1},
qquad
zeta-zeta^{-1},
]
up to fixed nonzero scalars.

---

## 3. The curl row operator kills constants

For a scalar (4	imes3) incidence array (f=(f_{i,m})), define the
three-row operator (mathscr L(f)) as follows.

Use the matching sign vectors
[
s_0=(-1,-1,+1,+1),
]
[
s_1=(-1,+1,-1,+1),
]
[
s_2=(-1,+1,+1,-1),
]
and the comparison columns
[
(u_0,v_0)=(1,2),qquad
(u_1,v_1)=(0,2),qquad
(u_2,v_2)=(0,1).
]

The (m)-th row of (mathscr L(f)), in columns
[
(c_1,c_2,c_3,eta_0,eta_1,eta_2),
]
is
[
mathscr L_m(f)_{c_i}
=
s_m(i)(f_{i,u_m}-f_{i,v_m}),
	ag{6}
]
[
mathscr L_m(f)_{eta_{u_m}}
=
-sum_{i=0}^3s_m(i)f_{i,u_m},
	ag{7}
]
[
mathscr L_m(f)_{eta_{v_m}}
=
+sum_{i=0}^3s_m(i)f_{i,v_m},
	ag{8}
]
with the unused matching column zero.

Because every (s_m) has two (+1)'s and two (-1)'s,
[
oxed{
mathscr L(1)=0.
}
	ag{9}
]

So the (+2) term in (4) disappears identically from the physical switch
matrix.

---

## 4. Exact Cayley-mode form of the switch determinant

Let
[
zeta_{i,m}:=zeta(r_{i,m})
]
be the one-root Cayley coordinate on the twelve incidence roots.

By (4)--(5) and (9), the switch-grid matrix is
[
mathcal M_{m grid}
=
egin{pmatrix}
rac1{4kappa}mathscr L(zeta+zeta^{-1})\[1mm]
rac1{2kappa c}mathscr L(zeta-zeta^{-1})
end{pmatrix}.
	ag{10}
]

The row transformation
[
(zeta+zeta^{-1}, zeta-zeta^{-1})
longleftrightarrow
(zeta, zeta^{-1})
]
is invertible.  More precisely,
[
oxed{
detmathcal M_{m grid}
=
left(-rac1{4kappa^2c}ight)^3
det
egin{pmatrix}
mathscr L(zeta)\
mathscr L(zeta^{-1})
end{pmatrix}.
}
	ag{11}
]

Hence on the live chart,
[
oxed{
	ext{switch-coordinate critical}
iff
det
egin{pmatrix}
mathscr L(zeta)\
mathscr L(zeta^{-1})
end{pmatrix}
=0.
}
	ag{12}
]

This is an exact Laurent-mode rank condition on the one-root Cayley grid.

---

## 5. The same Cayley grid already carries the tangent-Ceva labels

A1's critical-point linearization proves for an edge (ij) of matching
(m):
[
oxed{
Z_{ij}
=
zeta(r_{i,m})zeta(r_{j,m}).
}
	ag{13}
]

The genuine all-nonzero tangent-Ceva relation is
[
(Z_{12}-Z_{02})
(Z_{13}-Z_{01})
(Z_{23}-Z_{03})
=
(Z_{12}-Z_{01})
(Z_{13}-Z_{03})
(Z_{23}-Z_{02}),
	ag{14}
]
with all six displayed differences nonzero.

Thus the two remaining critical branches are now:

### Ceva branch
A relation among the **edge products**
[
zeta_{i,m}zeta_{j,m}
]
of the (4	imes3) grid.

### Switch branch
A rank relation among the **first Laurent modes**
[
zeta_{i,m},
qquad
zeta_{i,m}^{-1}
]
of the same grid.

No second auxiliary coordinate system is needed.

---

## 6. Pure-cube degeneration

Let
[
kappa=0.
]

Derivative regularity is exactly
[
r
e0.
]

Put
[
oxed{
w(r)=rac1r.
}
	ag{15}
]

Then
[
rac1{P'(r)}
=
rac{w(r)^2}{3},
qquad
rac{2r}{P'(r)}
=
rac{2w(r)}3.
	ag{16}
]

Therefore
[
oxed{
detmathcal M_{m grid}
=
rac{8}{3^6}
det
egin{pmatrix}
mathscr L(w^2)\
mathscr L(w)
end{pmatrix}.
}
	ag{17}
]

A1's tangent label simultaneously degenerates to
[
W_{ij}=w(r_{i,m})+w(r_{j,m})
	ag{18}
]
up to the fixed scalar (-1/3).

So the pure-cube critical pair is also unified:

- Ceva acts on edge sums (w_i+w_j);
- switch criticality acts on the first two one-root moments (w,w^2).

The zero-root chart (r=0) is already globally fifth-scale.

---

## 7. Why this changes the next target

Previously the two open critical lanes looked unrelated:

- one six-slope projective equation;
- one (3	imes3) switch-coordinate rank drop.

They are now two projections of the same physical object.

For (kappa
e0), the reusable target is:

> **Cayley-grid critical theorem.**  
> Count true (4	imes3) incidence-root grids, with all hollow missing cells,
> three high switched scalar levels, six broad rooted books and broad joint
> curls, for which either
> [
> 	ext{edge products satisfy genuine Ceva}
> ]
> or
> [
> operatorname{rank}
> egin{pmatrix}
> mathscr L(zeta)\
> mathscr L(zeta^{-1})
> end{pmatrix}<6.
> ]

For the pure cube replace multiplicative Cayley coordinates by reciprocal
coordinates (w), edge products by edge sums, and Laurent modes by
(w,w^2).

This formulation is compatible with multiplicative-character / cross-ratio
tools in the nonzero-(kappa) case and additive moment tools in the pure
cube case, while retaining the exact physical score rows.

---

## 8. Guardrails

This common-coordinate reduction does not itself count either branch.

In particular:

- the Laurent-mode determinant may have large structured zero sets;
- the Ceva equation is projectively group-like and should not be treated as
  a generic Elekes--Szabó surface;
- dropping the exact cubic score rows leaves much larger product/sum
  configurations and is not legal;
- the six rooted-book and hollow constraints remain essential.

What is proved is that no further coordinate bridge is needed between the two
critical mechanisms.

**Main scalar theorem remains OPEN.**
