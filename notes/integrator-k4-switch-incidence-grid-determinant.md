# Main integrator — the remaining switch-coordinate criticality is a 4x3 incidence-root grid determinant

**Status: PROVED exact derivative-regular linearization of the switched critical carrier. Scalar eighth and the private C4 count remain OPEN.**

The preceding split reduces the three-switch / six-curl critical locus to

1. the tangent-Ceva critical branch; or
2. the (3	imes3) switch-coordinate rank drop (mathfrak S_kappa=0).

The first branch is now further reduced by A1: every zero tangent bracket is
already globally fifth-scale.  This note rewrites the second branch in
literal twelve-root coordinates.

On the derivative-regular chart, it is the determinant of a concrete
(6	imes6) matrix attached to the natural

[
4 	ext{physical score vertices}
quad	imesquad
3 	ext{perfect matchings}
]

incidence grid.

No raw ((J,Q)) gradient variables remain.

---

## 1. The 4x3 incidence grid

Color the three perfect matchings of (K_4) by

[
m=0: 01|23,qquad
m=1: 02|13,qquad
m=2: 03|12.
	ag{1}
]

For every physical vertex (iin{0,1,2,3}) and every matching (m),
there is exactly one selected edge of matching (m) incident to (i).
Let

[
r_{i,m}
]

be the selected actual root at that incidence.

Thus the twelve hollow roots are exactly the (4	imes3) array

[
(r_{i,m})_{0le ile3, 0le mle2}.
	ag{2}
]

If (e_m(i)) is the corresponding edge and (b_{e_m(i)}) its block
translation, then

[
P(r_{i,m})=v_i-b_{e_m(i)}.
	ag{3}
]

---

## 2. Fixing the three switched levels leaves one common block motion per matching

The actual switched levels are

[
t_0=b_{23}-b_{01},qquad
t_1=b_{13}-b_{02},qquad
t_2=b_{12}-b_{03}.
	ag{4}
]

Consider an infinitesimal deformation preserving all three (t_m).

For each matching (m), the two opposite block offsets must move by the
same amount.  Write that common motion as

[
eta_m.
	ag{5}
]

Fix the global score translation by (v_0=0), and write

[
c_i=dot v_i,qquad i=1,2,3,
qquad c_0=0.
	ag{6}
]

Hence the entire fixed-switch tangent space is parametrized by exactly six
numbers

[
(c_1,c_2,c_3,eta_0,eta_1,eta_2).
	ag{7}
]

---

## 3. Root motion is diagonal on the incidence grid

Assume temporarily

[
P'(r_{i,m})
e0
	ag{8}
]

for all twelve incidence roots.  Differentiate (3):

[
P'(r_{i,m}),dot r_{i,m}
=
c_i-eta_m.
]

Put

[
a_{i,m}:=rac1{P'(r_{i,m})},
qquad
z_{i,m}:=rac{r_{i,m}}{P'(r_{i,m})}.
	ag{9}
]

Then

[
oxed{
dot r_{i,m}=a_{i,m}(c_i-eta_m),
}
	ag{10}
]

and

[
oxed{
rac12rac{d}{depsilon}r_{i,m}^2
=
z_{i,m}(c_i-eta_m).
}
	ag{11}
]

So after the three switched levels are frozen, every root motion is a
rank-one row-minus-column potential on the actual (4	imes3) incidence
grid.

---

## 4. The three Hamiltonian sign vectors

Use the three sign vectors

[
s_0=(-1,-1,+1,+1),
]
[
s_1=(-1,+1,-1,+1),
]
[
s_2=(-1,+1,+1,-1).
	ag{12}
]

The vector (s_m) is constant on each edge of matching (m), with opposite
sign on the two matching edges.

Let

[
(u_0,v_0)=(1,2),qquad
(u_1,v_1)=(0,2),qquad
(u_2,v_2)=(0,1).
	ag{13}
]

Thus the (m)-th Hamiltonian curl compares the two matching columns other
than (m).

The exact raw curl identities can be written

[
C^J_m
=
sum_{i=0}^3
s_m(i)igl(r_{i,u_m}-r_{i,v_m}igr),
	ag{14}
]

and

[
C^Q_m
=
sum_{i=0}^3
s_m(i)igl(r_{i,u_m}^2-r_{i,v_m}^2igr).
	ag{15}
]

These are exactly the three (J)- and three (Q)-Hamiltonian curls already
used by A1.

---

## 5. Explicit 6x6 switched-critical matrix

Differentiate (14)--(15) using (10)--(11).

Use the column order

[
(c_1,c_2,c_3,eta_0,eta_1,eta_2).
	ag{16}
]

For (m=0,1,2), the (J)-curl row has

[
oxed{
M^{J}_{m,c_i}
=
s_m(i)igl(a_{i,u_m}-a_{i,v_m}igr),
qquad i=1,2,3,
}
	ag{17}
]

[
oxed{
M^{J}_{m,eta_{u_m}}
=
-sum_{i=0}^3s_m(i)a_{i,u_m},
}
	ag{18}
]

[
oxed{
M^{J}_{m,eta_{v_m}}
=
+sum_{i=0}^3s_m(i)a_{i,v_m},
}
	ag{19}
]

with the third (eta)-column zero.

The (Q)-curl row is the identical formula with (a) replaced by
(2z):

[
oxed{
M^{Q}_{m,c_i}
=
2s_m(i)igl(z_{i,u_m}-z_{i,v_m}igr),
}
	ag{20}
]

[
oxed{
M^{Q}_{m,eta_{u_m}}
=
-2sum_{i=0}^3s_m(i)z_{i,u_m},
}
	ag{21}
]

[
oxed{
M^{Q}_{m,eta_{v_m}}
=
+2sum_{i=0}^3s_m(i)z_{i,v_m}.
}
	ag{22}
]

Let

[
oxed{
mathcal M_{m grid}
=
egin{pmatrix}
M^J_0\M^J_1\M^J_2\
M^Q_0\M^Q_1\M^Q_2
end{pmatrix}.
}
	ag{23}
]

Then on the derivative-regular chart:

> **Incidence-grid switched criticality.**  
> The three switched levels and six raw curls fail to be local coordinates
> precisely when
> [
> oxed{detmathcal M_{m grid}=0.}
> 	ag{24}
> ]

Indeed, a kernel vector of (mathcal M_{m grid}) is exactly a nonzero
physical infinitesimal deformation which preserves all three switched levels
and all six curls.  Conversely every such deformation has the form
(10) because fixing the switched levels forces (5).

Thus (24) is the literal physical form of the remaining
(mathfrak S_kappa=0) branch.

---

## 6. Relation to the previous Ceva split

The fixed-position/curl coordinate system instead freezes the (c_i)'s and
lets the six edge-gradient variables move.  Its singularity is the
tangent-Ceva determinant.

The present matrix freezes the three opposite-block **differences** and keeps
the common matching motions (eta_m).

Therefore the two critical mechanisms have a transparent geometric
distinction:

- **Ceva:** the six chord tangent directions fail to recover the edge-state
  gradients at fixed physical score positions;
- **grid rank drop:** even after the fixed-position system is regular, the
  three matching-block common motions can compensate the three score-vertex
  motions while leaving all six curls unchanged.

This is exactly the chain-rule split already proved.

---

## 7. Genuine witness checks

The regression
`experiments/integrator_k4_switch_grid_determinant.py`
builds the literal matrix (23).

For the pure-cube hollow witness

[
(39,32),(29,2),(30,8),(3,13),(1,4),(27,26),
]

the incidence grid is

[
egin{pmatrix}
39&29&30\
32&1&3\
27&2&13\
26&4&8
end{pmatrix}
]

and

[
oxed{
detmathcal M_{m grid}
=
rac{231102402684067}
{127242913993127106969600}

e0.
}
	ag{25}
]

For the (kappa=1) twelve-distinct-root witness

[
(2,-8),(-11,-20),(-27,-23),(-31,-33),(-3,20),(-24,7),
]

the grid is

[
egin{pmatrix}
2&-11&-27\
-8&-3&-31\
-24&-20&-33\
7&20&-23
end{pmatrix}
]

and

[
oxed{
detmathcal M_{m grid}
=
-rac{1727118389671658379}
{2695007264179313371030614781}

e0.
}
	ag{26}
]

So the grid determinant is not identically zero in either fixed-cubic
regime.

---

## 8. Why this representation is useful

The previous (3	imes3) Schur-complement definition of
(mathfrak S_kappa) was exact but implicit.

Equation (23) exposes the actual arithmetic entries:

[
rac1{P'(r)}
quad	ext{and}quad
rac{r}{P'(r)}
	ag{27}
]

on the twelve real incidence roots.

Thus any future rank-drop classification can use:

1. repeated / aligned derivative reciprocals;
2. finite-field or integer relations among (P'(r));
3. the existing derivative-separated first-prime cleanups;
4. row/column structure of the (4	imes3) hollow incidence grid;
5. the genuine missing nonincidence cells.

A proof does not need to manipulate the full switched (12	imes12)
Jacobian again.

The next exact task is to classify or count
[
detmathcal M_{m grid}=0
]
after the already-paid zero tangent-bracket lanes have been removed.

---

## 9. Scope

This note is stated on the derivative-regular chart (8).  The finitely many
characteristic-zero derivative-zero root values are a separate explicit
lane; no claim that they are automatically paid is made here.

No claim is made that the grid determinant factors into vertex-local terms.
No scalar closure is inferred from the two nonzero witnesses.

**Main scalar theorem remains OPEN.**
