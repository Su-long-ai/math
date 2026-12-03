# C4 / ℓ=2: Klein-Fourier reduction of the switch-critical Cayley grid

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** PROVED exact Fourier/Schur reduction of the derivative-regular switch-grid determinant. The switch-critical count remains OPEN, but the 6x6 rank-drop is reduced to three 2-vector equations, with a finite mode-alignment / 3x3-holonomy split.

Continue from
`integrator-k4-unified-cayley-grid-critical.md`.

For (kappa
e0), switch criticality is
[
det
egin{pmatrix}
mathscr L(zeta)\
mathscr L(zeta^{-1})
end{pmatrix}=0
	ag{1}
]
on the literal (4	imes3) incidence-root Cayley grid.

The four physical vertices form the Klein four group.  The three sign vectors
used by (mathscr L) are, up to a common minus sign, exactly its three
nontrivial characters.  Fourier-transforming only the physical-vertex index
therefore diagonalizes the row signs and exposes a much smaller geometric
system.

---

## 1. Klein characters

Let
[
chi_0=(1,1,1,1)
]
and choose the three nontrivial characters
[
chi_1=(1,1,-1,-1),
]
[
chi_2=(1,-1,1,-1),
]
[
chi_3=(1,-1,-1,1).
	ag{2}
]

The sign vectors in the integrator note are
[
s_m=-chi_m
]
after the harmless relabeling (m=1,2,3).

Write the group law on the character indices as
[
chi_achi_b=chi_{aoplus b}.
	ag{3}
]

For one matching column (jin{0,1,2}) and one scalar grid (f), define
the four Hadamard coefficients
[
widehat f_j(q)
=
sum_{i=0}^3chi_q(i)f_{i,j},
qquad
qin{0,1,2,3}.
	ag{4}
]

No normalization factor is needed for rank questions.

---

## 2. Fourier coordinates for the vertex motions

The fixed-switch tangent variables are the three nonconstant physical score
motions together with the three matching-block motions.

Instead of fixing (c_0=0), quotient the common gauge
[
c_imapsto c_i+lambda,qquad
eta_jmapstoeta_j+lambda
]
and write the vertex motion in the three nontrivial Fourier directions:
[
c_i=sum_{k=1}^3 C_kchi_k(i)
	ag{5}
]
after choosing one representative of the gauge class.

This is an invertible change of the three vertex-motion coordinates.

For the (m)-th curl row, with compared matching columns
[
(u_m,v_m),
]
the coefficient of (C_k) is, up to multiplying the whole row by (-1),
[
oxed{
widehat f_{u_m}(moplus k)
-
widehat f_{v_m}(moplus k).
}
	ag{6}
]

The two block-motion coefficients are
[
oxed{
-widehat f_{u_m}(m),
qquad
+widehat f_{v_m}(m),
}
	ag{7}
]
and the unused block column is zero.

Equations (6)--(7) are just the character identity
[
s_mchi_k=-chi_{moplus k}.
]

---

## 3. Package (zeta) and (zeta^{-1}) into two-vectors

For every matching column (j) and Klein mode (q), define
[
oxed{
V_{j,q}
=
left(
widehatzeta_j(q),
widehat{zeta^{-1}}_j(q)
ight)
in K^2.
}
	ag{8}
]

Then the six scalar equations in (1) are exactly the following three
(K^2)-valued equations:
[
oxed{
sum_{k=1}^3
C_k
left(
V_{u_m,moplus k}
-
V_{v_m,moplus k}
ight)
-
eta_{u_m}V_{u_m,m}
+
eta_{v_m}V_{v_m,m}
=0,
}
	ag{9}
]
for (m=1,2,3).

Thus switch criticality is equivalent to the existence of a nonzero
[
(C_1,C_2,C_3,eta_0,eta_1,eta_2)
]
solving the three two-vector equations (9).

This is the exact Fourier normal form of the old 6x6 determinant.

---

## 4. First split: mode alignment

For each curl row put
[
oxed{
Delta_m
=
[V_{u_m,m},V_{v_m,m}]
}
	ag{10}
]
for the ordinary (2	imes2) determinant in (K^2).

If
[
Delta_m=0,
	ag{11}
]
the two matching columns are projectively aligned in the (m)-th paired
Laurent mode.

These are explicit bounded-degree algebraic sublanes of the twelve-root
Cayley grid after clearing the nonzero (zeta)'s.

They are **not** declared paid here.  The point is that they are now isolated
as three concrete 2x2 minors instead of being hidden inside the 6x6
determinant.

---

## 5. Nonaligned branch: eliminate the block motions

Assume
[
Delta_m
e0
qquad(m=1,2,3).
	ag{12}
]

For a fixed vector (C=(C_1,C_2,C_3)), define
[
W_m(C)
=
sum_{k=1}^3
C_k
left(
V_{u_m,moplus k}
-
V_{v_m,moplus k}
ight).
	ag{13}
]

Equation (9) becomes
[
W_m(C)
=
eta_{u_m}V_{u_m,m}
-
eta_{v_m}V_{v_m,m}.
	ag{14}
]

Because of (12), the pair
[
V_{u_m,m},V_{v_m,m}
]
is a basis of (K^2), so Cramer's rule determines both block motions:
[
oxed{
eta_{u_m}
=
rac{[W_m(C),V_{v_m,m}]}
     {Delta_m},
}
	ag{15}
]
[
oxed{
eta_{v_m}
=
rac{[W_m(C),V_{u_m,m}]}
     {Delta_m}.
}
	ag{16}
]

Each right side is a linear form in (C).

Every block variable (eta_j) is read in exactly two of the three rows.
Equating the two readings gives three homogeneous linear equations in
(C_1,C_2,C_3):
[
oxed{
mathcal H(zeta),C=0,
}
	ag{17}
]
where every entry of the (3	imes3) matrix (mathcal H) is an explicit
ratio of (2	imes2) determinants of the vectors (8).

After multiplying rows by the nonzero (Delta_m)'s, (mathcal H) has
polynomial Laurent entries of bounded degree.

Therefore on the nonaligned branch
[
oxed{
	ext{switch critical}
iff
detmathcal H(zeta)=0.
}
	ag{18}
]

---

## 6. Exact finite critical ledger

The derivative-regular switch branch is now a finite disjunction:

### A. Mode-alignment lanes
[
Delta_1Delta_2Delta_3=0.
	ag{19}
]

### B. Genuine Fourier holonomy
[
Delta_1Delta_2Delta_3
e0,
qquad
detmathcal H(zeta)=0.
	ag{20}
]

No 6x6 determinant remains in branch B.

This is analogous in spirit to the tangent-Ceva split:

- local/projective degeneracies are exposed first;
- only a smaller global compatibility determinant survives.

---

## 7. Relation to the physical grid

The vectors (V_{j,q}) use only the four actual one-root Cayley values in
matching column (j):
[
zeta_{0,j},zeta_{1,j},zeta_{2,j},zeta_{3,j}.
]

Thus each mode-alignment equation (19) is a relation between **two physical
matching columns**, while the holonomy equation (20) is the first place all
three matching columns must interact.

This makes the next counting strategy type-correct:

1. attack the three two-column mode-alignment lanes by existing
   fixed-score / bounded-degree transition cuts whenever their physical
   pullbacks are nontrivial;
2. reserve any genuinely three-column argument for
   (detmathcal H=0).

A proof that calls all of (1) one irreducible exceptional surface would miss
this distinction.

---

## 8. Pure-cube analogue

For (kappa=0), the unified grid uses
[
w(r)=1/r
]
and the stacked modes
[
mathscr L(w^2),qquad mathscr L(w).
]

The same Klein-Fourier calculation applies verbatim with
[
oxed{
V_{j,q}^{m pc}
=
left(
widehat{w^2}_j(q),
widehat w_j(q)
ight).
}
	ag{21}
]

Hence the pure-cube switch-critical branch has the identical
mode-alignment / 3x3-holonomy split.

The already-paid zero-root chart is excluded.

---

## 9. Scope

This note does not prove that a mode-alignment lane is small and does not
bound the holonomy determinant.

What is proved is a strict reduction of the remaining switch-critical
geometry:
[
6	imes6
quadlongrightarrowquad
{3	ext{ explicit }2	imes2	ext{ minors}}
 cup{1	ext{ explicit }3	imes3	ext{ holonomy determinant}}.
]

All three high switched levels, hollow missing cells, six broad rooted books,
and the exact score rows remain available when counting either branch.

**Main scalar theorem remains OPEN.**
