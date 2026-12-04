# C4 / ℓ=2: Klein mode alignment is weighted tangent-sum alignment

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** PROVED exact tangent-vector factorization of every Klein mode-alignment minor, plus an absolute fifth-scale bound for tangent collision on any pair of physical edges. The residual switch-critical mode-alignment lane is reduced to projective equality of two nonzero weighted opposite-matching tangent sums.

This checkpoint continues
`c4-l2-klein-fourier-switch-critical.md`,
`c4-l2-affine-kummer-tangent-defect.md`, and
`c4-l2-tangent-slope-collision-fifth-scale.md`.

The Klein-Fourier reduction isolated three two-column conditions
[
Delta_m=[V_{u_m,m},V_{v_m,m}]=0.
]
The point here is that each (V_{j,m}) is, after one fixed invertible change of coordinates, the sum of the two **physical tangent vectors** on the two edges in matching column (j), with completely explicit nonzero derivative weights.

Thus the switch-critical local degeneracy and the tangent-Ceva geometry use the same projective tangent vectors even before the three-column holonomy determinant is reached.

No finite-field approximation and no signed-operator placement is used.

---

## 1. One-root Cayley increments along a physical edge

Assume first
[
P(X)=X^3+kappa X,qquad kappa
e0.
]
Work over the fixed quadratic extension with
[
c^2=-3/kappa,
qquad
zeta(r)=rac{1+cr}{1-cr}.
]

For an oriented physical edge
[
e=(x_e,y_e),qquad
J_e=y_e-x_e,
]
put
[
Z_e=zeta(x_e)zeta(y_e).
]
Write
[
D_e^-=(1-cx_e)(1-cy_e),qquad
D_e^+=(1+cx_e)(1+cy_e).
]
Then
[
delta_e:=zeta(y_e)-zeta(x_e)
=
rac{2cJ_e}{D_e^-},
	ag{1}
]
and
[
zeta(y_e)^{-1}-zeta(x_e)^{-1}
=
-rac{delta_e}{Z_e}
=
-rac{2cJ_e}{D_e^+}.
	ag{2}
]

For the tangent-vector notation of the affine-Kummer checkpoint, set
[
T_e=(A_e,Q_e),
]
where
[
A_e=J_e(kappa-3x_ey_e),
qquad
Q_e=J_e(x_e+y_e).
	ag{3}
]
For two edges
[
[T_e,T_f]
=
J_eJ_fBigl((kappa-3x_ey_e)(x_f+y_f)
-(x_e+y_e)(kappa-3x_fy_f)Bigr).
	ag{4}
]

---

## 2. Pairwise Cayley mode determinant equals a weighted tangent bracket

A direct calculation from (1)--(2) gives
[
oxed{
delta_edelta_f
left(rac1{Z_e}-rac1{Z_f}ight)
=
8c^3kappa^3,
rac{[T_e,T_f]}
{P'(x_e)P'(y_e)P'(x_f)P'(y_f)}.
}
	ag{5}
]

Indeed,
[
D_e^-D_f^+-D_f^-D_e^+
=
rac{2c}{kappa}
Bigl((kappa-3x_ey_e)(x_f+y_f)
-(kappa-3x_fy_f)(x_e+y_e)Bigr),
]
while
[
P'(r)=kappa(1-cr)(1+cr).
]
Substitution into
[
delta_edelta_f(Z_e^{-1}-Z_f^{-1})
]
gives (5).

All denominators are nonzero on the derivative-regular Cayley chart already retained by the current branch.

---

## 3. A Klein column mode is a weighted sum of the two matching tangent vectors

Fix one nontrivial Klein mode (m) and one matching column (j
e m).
The sign character of mode (m) orients the two physical edges in matching column (j) from its negative vertices to its positive vertices.

Call those two oriented edges
[
e_{j,m}^{(1)},qquad e_{j,m}^{(2)}.
]
Up to the harmless fixed sign convention, the two components of the Klein vector are
[
V_{j,m}
=
left(
delta_1+delta_2,,
-rac{delta_1}{Z_1}-rac{delta_2}{Z_2}
ight).
	ag{6}
]

Define the derivative weight
[
omega_e
=
rac{sigma_e}{P'(x_e)P'(y_e)},
qquad sigma_ein{pm1},
	ag{7}
]
where (sigma_e) records only the fixed Klein orientation.

Put
[
oxed{
Theta_{j,m}
=
sum_{a=1}^2
omega_{e_{j,m}^{(a)}},T_{e_{j,m}^{(a)}}.
}
	ag{8}
]

Expanding the determinant of the two vectors (6) and applying (5) term by term gives
[
oxed{
[V_{u_m,m},V_{v_m,m}]
=
8c^3kappa^3,
[Theta_{u_m,m},Theta_{v_m,m}].
}
	ag{9}
]

Therefore every Klein mode-alignment lane is exactly
[
oxed{
Delta_m=0
iff
[Theta_{u_m,m},Theta_{v_m,m}]=0.
}
	ag{10}
]

This is an identity on the actual twelve roots.

So the local switch-critical branch is not an unrelated Laurent-mode phenomenon: it is projective alignment of two derivative-weighted sums of the same tangent vectors that appear in tangent-Ceva.

---

## 4. Pure-cube analogue

Let now
[
kappa=0,qquad w(r)=1/r
]
on the already-retained nonzero-root chart.

For an oriented edge (e=(x,y)),
[
w(y)-w(x)=-rac{J_e}{x_ey_e},
]
and
[
w(y)^2-w(x)^2=-rac{Q_e}{x_e^2y_e^2}.
]

For the pure-cube tangent vector
[
T_e=(A_e,Q_e),
qquad
A_e=J_e^3-d_e=-3J_ex_ey_e,
]
one has
[
left(
w(y)^2-w(x)^2,,
w(y)-w(x)
ight)
=
rac1{x_e^2y_e^2}
left(
-Q_e,,
rac{A_e}{3}
ight).
	ag{11}
]

The fixed linear map
[
(A,Q)mapsto(-Q,A/3)
]
is invertible. Hence the pure-cube vectors
[
V_{j,m}^{m pc}
=
(widehat{w^2}_j(m),widehat w_j(m))
]
also equal fixed invertible images of derivative-weighted sums
[
Theta_{j,m}^{m pc}
=
sum_{ein{m matching} j}
rac{sigma_e}{x_e^2y_e^2}T_e.
	ag{12}
]

Consequently the same projective tangent-sum interpretation of mode alignment holds for the pure cube.

---

## 5. Tangent collision on any two physical edges is fifth-scale

The existing tangent-collision checkpoint proved the (M^{o(1)}n^5) bound when the two colliding edges are adjacent, because those are the brackets appearing in tangent-Ceva.

The same bound also holds for **opposite** physical edges.

For any two ordered edge states (e=(x,y)), (f=(u,v)), tangent collision is
[
D(e,f)=0,
]
where
[
D(e,f)
=
(kappa-3xy)(u+v)
-(x+y)(kappa-3uv).
	ag{13}
]
Exactly as in the previous checkpoint, after fixing ((x,y,u)), equation (13) is linear in (v), apart from an (O(n^2)) degenerate triple set. Therefore
[
oxed{
#{(x,y,u,v)in A^4:D(e,f)=0}
ll_P n^3.
}
	ag{14}
]

Suppose now that (e,f) are an opposite pair, for example (01) and (23).
Their four roots have (O(n^3)) possibilities by (14).

Choose one connecting edge, say (02), freely at cost (n^2).
After normalizing (v_0=0), the exact scores
[
d_{01},quad d_{02},quad d_{23}
]
determine all four physical positions:
[
v_1=d_{01},qquad
v_2=d_{02},qquad
v_3=d_{02}+d_{23}.
]
Hence the remaining three edge scores
[
d_{03}, d_{12}, d_{13}
]
are fixed. On the hollow branch they are nonzero, so each remaining ordered root pair has only (M^{o(1)}) lifts by the cubic chord divisor bound.

Thus
[
oxed{
N_{m hollow}(D(e,f)=0)
ll
M^{o(1)}n^5
}
	ag{15}
]
for an opposite pair as well.

Combining with the existing adjacent-pair proof:
[
oxed{
	ext{tangent collision between any two of the six physical edges is globally fifth-scale.}
}
	ag{16}
]

---

## 6. Zero aggregate tangent vector is therefore paid

Each aggregate vector in (8) is a nonzero-weighted sum of exactly two tangent vectors:
[
Theta=omega_eT_e+omega_fT_f,
qquad
omega_eomega_f
e0.
]

If
[
Theta=0,
]
then
[
T_eparallel T_f,
]
so
[
[T_e,T_f]=0.
]
The two edges (e,f) are the opposite pair belonging to one matching column.

By (16), this entire lane costs only
[
M^{o(1)}n^5.
]

Therefore, after one global fifth-scale deletion, every surviving mode-alignment configuration satisfies
[
oxed{
Theta_{u_m,m}
e0,qquad
Theta_{v_m,m}
e0,
qquad
Theta_{u_m,m}parallelTheta_{v_m,m}.
}
	ag{17}
]

The switch-critical mode-alignment residual is thus a **genuine projective equality of two nonzero weighted opposite-matching tangent sums**, not a zero-vector degeneration.

---

## 7. Updated switch-critical ledger

For each of the three Klein modes, the former lane
[
Delta_m=0
]
has now split into:

1. **aggregate zero:** PAID at (M^{o(1)}n^5);
2. **nonzero tangent-sum alignment:**
   [
   [Theta_{u_m,m},Theta_{v_m,m}]=0,
   qquad
   Theta_{u_m,m},Theta_{v_m,m}
e0.
   ]

On the complementary branch where all three (Delta_m
e0), the existing
(3	imes3) Fourier-holonomy determinant remains the only switch-critical condition.

Thus the live switch-critical geometry is now
[
oxed{
{	ext{three nonzero weighted tangent-sum alignments}}
 cup{detmathcal H=0}.
}
]

This is strictly closer to the tangent-Ceva carrier and removes every local zero-vector artefact.

---

## 8. Successor

The highest-value next test is whether one nonzero tangent-sum alignment can be combined with one genuine switched scalar level before summing that level.

The alignment is bilinear in four physical tangent vectors, while a switched level reads the missing base score exactly. A bounded-degree fixed-switch fibre theorem for
[
[Theta_{u_m,m},Theta_{v_m,m}]=0
]
would pay the entire mode-alignment branch without touching the three-column holonomy determinant.

A proof that first discards the exact switched level returns to a two-equation four-root surface and should not be expected to save the missing root power.

**Main scalar theorem remains OPEN.**


---

## 9. Nonzero mode alignment has a two-valued last-root fibre

The original Klein coordinates also give a useful exact finite-prefix statement.

Fix one mode (m).  Write
[
V_{u_m,m}=(S,T),
]
and suppose
[
(S,T)
e(0,0).
	ag{18}
]
By the preceding section this is exactly the surviving nonzero aggregate-vector branch.

In the other matching column (v_m), expose three of its four one-root Cayley values.  Let the unread value be
[
z=zeta(r),
]
and let its Klein sign be
[
arepsilonin{pm1}.
]
Write the already-exposed partial sums as
[
S_0,qquad T_0,
]
so that
[
V_{v_m,m}
=
left(
S_0+arepsilon z,,
T_0+arepsilon z^{-1}
ight)
	ag{19}
]
up to the fixed convention of whether the second coordinate is written with the global minus sign; changing that convention multiplies the final polynomial by (-1) and has no effect on the conclusion.

The alignment equation
[
[V_{u_m,m},V_{v_m,m}]=0
]
is
[
S(T_0+arepsilon z^{-1})
-
T(S_0+arepsilon z)
=0.
]
Multiplying by (z
e0),
[
oxed{
-arepsilon T z^2
+
(ST_0-TS_0)z
+
arepsilon S
=0.
}
	ag{20}
]

This polynomial is identically zero in (z) only if
[
S=T=0,
]
which is excluded by (18).  Therefore it has at most two roots over the algebraic closure.

Since the Cayley map
[
rmapstozeta(r)=rac{1+cr}{1-cr}
]
is Möbius and injective on the live affine chart,
[
oxed{
	ext{one full compared column + three roots of the other column + mode alignment}
Longrightarrow
O(1)
	ext{ choices for the last physical root.}
}
	ag{21}
]

The pure-cube chart is identical after replacing (z) by (w(r)=1/r): the alignment equation is again quadratic in the unread nonzero reciprocal coordinate.

This is a true physical-root finite fibre, not a residue-count statement.

---

## 10. What the last-root fibre does and does not pay

Equation (21) is useful when another exact condition has already fixed the remaining score degree of freedom, for example inside a switch-weighted fibre or a multi-constraint critical intersection.

It must **not** by itself be advertised as the global missing (n^{-1}).  The two compared matching columns contain four physical edge states.  Before mode alignment, their physical score compatibility already consumes one completion constraint, and a naive reordering of the eight roots can spend the quadratic last-root recovery on that same degree of freedom.

Thus a global fifth-scale use of (21) must retain an additional independent datum—most naturally one genuine switched level or the three-column holonomy condition—before summing the corresponding scalar coordinate.

The correct successor is therefore not another dimension count, but a weighted fixed-switch use of the two-valued fibre (21).
