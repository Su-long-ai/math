# All-nonzero column-Ceva is exactly a matching-scaled vertex gradient

**Branch:** \`research/c4-switch-grid-block-response-20261204\`  
**Date:** 2026-12-04  
**Status:** PROVED exact geometric classification of the surviving
column-Ceva branch after the zero factors are paid.  The six actual
edge-Cayley increments form a three-coloured scaled gradient on four virtual
vertices.  The representation is unique up to one global gauge.

Continue from

\`main-c4-column-ceva-edge-cayley-zero-lanes.md\`.

Write the six nonzero actual edge increments as

\[
Z_{01},Z_{02},Z_{03},Z_{12},Z_{13},Z_{23}.
\]

After the zero-factor payment, assume

\[
Z_{01}\pm Z_{23}\ne0,
\]
\[
Z_{02}\pm Z_{13}\ne0,
\]
\[
Z_{03}\pm Z_{12}\ne0.
\tag{1}
\]

The column-Ceva equation is

\[
(Z_{02}+Z_{13})
(Z_{03}-Z_{12})
(Z_{01}-Z_{23})
=
(Z_{03}+Z_{12})
(Z_{01}+Z_{23})
(Z_{02}-Z_{13}).
\tag{2}
\]

Let the three perfect-matchings be

\[
m=0:\ 01|23,\qquad
m=1:\ 02|13,\qquad
m=2:\ 03|12.
\tag{3}
\]

Then (2) is equivalent to the following exact physical normal form.

> There exist
> \[
> z_0,z_1,z_2,z_3
> \]
> and nonzero matching scales
> \[
> \lambda_0,\lambda_1,\lambda_2
> \]
> such that for every edge \(ij\) in matching \(m\),
> \[
> \boxed{
> Z_{ij}
> =
> \lambda_m(z_j-z_i).
> }
> \tag{4}
> \]
>
> Under (1), the tuple is unique up to
> \[
> z_i\mapsto az_i+b,
> \qquad
> \lambda_m\mapsto a^{-1}\lambda_m,
> \qquad a\ne0.
> \tag{5}
> \]

Thus the residual is a literal **three-coloured scaled-gradient \(K_4\)**.

---

## 1. A \(3\times3\) compatibility matrix

Put

\[
\alpha_m=\lambda_m^{-1}.
\]

Normalize

\[
z_0=0.
\]

If (4) holds, the three star edges give

\[
z_1=\alpha_0Z_{01},
\qquad
z_2=\alpha_1Z_{02},
\qquad
z_3=\alpha_2Z_{03}.
\tag{6}
\]

The three companion edges then require

\[
\alpha_0Z_{23}
=
z_3-z_2
=
\alpha_2Z_{03}-\alpha_1Z_{02},
\tag{7}
\]

\[
\alpha_1Z_{13}
=
z_3-z_1
=
\alpha_2Z_{03}-\alpha_0Z_{01},
\tag{8}
\]

\[
\alpha_2Z_{12}
=
z_2-z_1
=
\alpha_1Z_{02}-\alpha_0Z_{01}.
\tag{9}
\]

Equivalently

\[
\boxed{
M_Z
\begin{pmatrix}
\alpha_0\\
\alpha_1\\
\alpha_2
\end{pmatrix}
=0,
}
\tag{10}
\]

with

\[
\boxed{
M_Z
=
\begin{pmatrix}
Z_{23}&Z_{02}&-Z_{03}\\
Z_{01}&Z_{13}&-Z_{03}\\
Z_{01}&-Z_{02}&Z_{12}
\end{pmatrix}.
}
\tag{11}
\]

A direct determinant expansion gives

\[
\det M_Z
=
-Z_{01}Z_{02}Z_{12}
+Z_{01}Z_{03}Z_{13}
-Z_{02}Z_{03}Z_{23}
+Z_{12}Z_{13}Z_{23}.
\tag{12}
\]

On the other hand the left side minus right side of (2) is exactly

\[
\boxed{
2\det M_Z.
}
\tag{13}
\]

Therefore

\[
\boxed{
\text{column-Ceva}
\iff
\det M_Z=0.
}
\tag{14}
\]

This gives the compatibility vector \(\alpha\) directly.

---

## 2. The all-nonzero branch forces every matching scale to be nonzero

Assume (1) and let

\[
0\ne\alpha\in\ker M_Z.
\]

Suppose for example

\[
\alpha_0=0.
\]

The first two equations of (10) become

\[
Z_{02}\alpha_1
=
Z_{03}\alpha_2,
\]

\[
Z_{13}\alpha_1
=
Z_{03}\alpha_2.
\]

Hence

\[
(Z_{02}-Z_{13})\alpha_1=0.
\]

By (1),

\[
Z_{02}-Z_{13}\ne0,
\]

so

\[
\alpha_1=0.
\]

Then \(Z_{03}\ne0\) gives \(\alpha_2=0\), contradiction.

The cases \(\alpha_1=0\) and \(\alpha_2=0\) are identical, using the other
nonzero sum/difference factors.

Thus

\[
\boxed{
\alpha_0\alpha_1\alpha_2\ne0.
}
\tag{15}
\]

Hence all \(\lambda_m=\alpha_m^{-1}\) are well-defined.

---

## 3. Construct the virtual vertex potential

Choose one nonzero kernel vector \(\alpha\), set \(z_0=0\), and define
\(z_1,z_2,z_3\) by (6).

Equations (7)--(9) are precisely the remaining rows of
\(M_Z\alpha=0\).

Therefore for the companion edges

\[
Z_{23}
=
\lambda_0(z_3-z_2),
\]

\[
Z_{13}
=
\lambda_1(z_3-z_1),
\]

\[
Z_{12}
=
\lambda_2(z_2-z_1).
\]

Together with the star definitions this proves (4).

So (14) gives both necessity and sufficiency.

No finite-field completion, character expansion, or choice of an abstract
Ceva label is used.

---

## 4. The kernel is one-dimensional off the paid zero factors

Under (1),

\[
\operatorname{rank}M_Z=2.
\tag{16}
\]

Indeed rank at most one would force the first two rows of (11) to be
proportional.

Their third coordinates are both \(-Z_{03}\ne0\), so the proportionality
factor would have to be \(1\).  Therefore

\[
Z_{23}=Z_{01},
\qquad
Z_{02}=Z_{13},
\]

which violates two of the already-paid zero-factor conditions (1).

Thus

\[
\dim\ker M_Z=1.
\tag{17}
\]

The vector

\[
(\alpha_0,\alpha_1,\alpha_2)
\]

is unique up to one nonzero scalar.

After \(z_0=0\), scaling \(\alpha\mapsto a\alpha\) sends

\[
z_i\mapsto az_i,
\qquad
\lambda_m\mapsto a^{-1}\lambda_m.
\]

Restoring an arbitrary common translation \(b\) of all \(z_i\) gives
exactly the gauge (5).

No other freedom remains.

---

## 5. Equivalent opposite-edge ratio form

Define the three opposite-edge ratios

\[
r_0=\frac{Z_{23}}{Z_{01}},
\qquad
r_1=\frac{Z_{13}}{Z_{02}},
\qquad
r_2=\frac{Z_{12}}{Z_{03}}.
\tag{18}
\]

The nonzero-factor assumptions give

\[
r_m\ne\pm1.
\]

Divide (2) by

\[
Z_{01}Z_{02}Z_{03}.
\]

One obtains

\[
\frac{1+r_1}{1-r_1}
\frac{1-r_2}{1+r_2}
\frac{1-r_0}{1+r_0}
=
1.
\tag{19}
\]

Equivalently,

\[
\boxed{
r_1
=
\frac{r_0+r_2}{1+r_0r_2}.
}
\tag{20}
\]

Thus, with the one-dimensional Cayley transform

\[
\Phi(r)=\frac{1+r}{1-r},
\]

\[
\boxed{
\Phi(r_1)
=
\Phi(r_0)\Phi(r_2).
}
\tag{21}
\]

Equation (21) is only a reparameterization of the matching-scaled gradient
condition.  It should not be mistaken for an independent multiplicative
randomness statement.

---

## 6. Sharpness: ordinary vertex gradients are contained exactly

If the edge increments happen to be a true one-colour vertex gradient,

\[
Z_{ij}=z_j-z_i,
\]

then (4) holds with

\[
\lambda_0=\lambda_1=\lambda_2=1.
\]

Hence the column-Ceva equation is automatic.

This explains a genuine sharpness model:

\[
\boxed{
\text{column-Ceva cannot be paid by treating (2) as a generic
hypersurface alone.}
}
\tag{22}
\]

A closing theorem must use the fact that the actual \(Z_{ij}\) come from
six physical cubic chords and that the three matching scales interact with
the switched/hollow geometry.

---

## 7. Physical meaning of the normal form

The actual edge increment is

\[
Z_{ij}
=
\zeta(y_{ij})-\zeta(x_{ij}),
\tag{23}
\]

with a subpower integer-chord fibre after an exact value is fixed.

So the all-nonzero column-Ceva state carries two simultaneous structures on
the same \(K_4\):

### Cubic-score gradient

There are true physical score positions \(v_i\) with

\[
\boxed{
P(y_{ij})-P(x_{ij})
=
v_j-v_i.
}
\tag{24}
\]

### Cayley scaled gradient

There are virtual \(z_i\) and matching scales \(\lambda_m\) with

\[
\boxed{
\zeta(y_{ij})-\zeta(x_{ij})
=
\lambda_{m(ij)}(z_j-z_i).
}
\tag{25}
\]

Thus the surviving branch is a simultaneous two-coordinate edge
realization:

\[
\boxed{
e_{ij}
\longmapsto
\left(
v_j-v_i,\;
\lambda_{m(ij)}(z_j-z_i)
\right)
}
\tag{26}
\]

through the actual two-root cubic chord dictionary.

This is the correct object for the next incidence/inverse theorem.

---

## 8. Relation to the switch-grid block decomposition

The kernel vector \(\alpha\) in (10) is the finite, non-infinitesimal
counterpart of the matching-block motion which makes

\[
B(\zeta)
\]

singular in
\`main-c4-switch-grid-column-ceva-response-split.md\`.

Indeed the latter matrix is built from the same six sums/differences of
the actual edge increments.

The present note removes the determinant notation and exposes the geometry
of that rank loss:

\[
\boxed{
\det B(\zeta)=0
\Longleftrightarrow
\text{the six edge increments admit a common virtual vertex potential
with one scale per perfect matching.}
}
\tag{27}
\]

So the two switch-critical descendants now have genuinely different
meanings:

1. **column-Ceva:** a matching-scaled gradient exists;
2. **response collision:** the two reciprocal Cayley modes induce the same
   matching compensation on one nonzero physical score-motion direction.

This distinction should be preserved in any later counting theorem.

---

## 9. Updated successor

A useful closing theorem for the column-Ceva branch should act on the
physical realization (26), not only on the scalar product equation (2).

There are two natural directions.

### A. Matching-scale / switch coupling

Show that a power-rich family of actual chord states satisfying (24)--(25)
forces one of the matching scales \(\lambda_m\), or one scale ratio
\(\lambda_m/\lambda_{m'}\), into a short physical menu once the three
high switched levels are retained.

A short scale menu would give a genuine shared-carrier / bounded-fibre
payment.

### B. Two-gradient incidence

Treat (26) as an incidence problem between

- the true cubic score-gradient tetrahedron \(v\);
- the virtual Cayley-gradient tetrahedron \(z\);
- three matching colours \(\lambda_m\).

Any fixed-power failure of the fifth-scale bound must then produce a
high-reuse two-gradient carrier, which can be tested against the existing
cross-prime / characteristic-zero incidence machinery.

Another label-only Ceva spectral theorem is not the right next target:
(22) is an exact sharpness model.

**Main scalar eighth remains OPEN.**
