# C02 checkpoint — zero cross-label cocycle has a two-stage genuine two-port dichotomy

**Issue:** #23
**Branch:** research/c02-projected-fiber-energy
**Status:** PROVED exhaustive arithmetic routing from the two-center zero cocycle to either genuine cross-center label dispersion or a same-two-record complete two-port curve-scale fibre. Scalar eighth remains OPEN on the dispersed arithmetic branches and the residual mixed-conormal exceptional loci.

Continue c02-two-center-cross-label-cocycle.md.

Let \(\mathcal R\) be the \(K^{1-o(1)}\)-sized family of genuine aligned score parallelograms
\[
R,\quad R+U,\quad R+V,\quad R+U+V
\]
with two distinct centers \(e_0\ne f\).

For the primary physical one-port map define
\[
A_L(R)
=
F^L_{e_0}(R)
\bigl(F^L_f(R+V)\bigr)^{-1}.
\]

The previous checkpoint proves
\[
A_L(R+U)=A_L(R).
\]

Now evaluate the deterministic companion physical port on the same vertical pair:
\[
A_R(R)
=
F^R_{e_0}(R)
\bigl(F^R_f(R+V)\bigr)^{-1}.
\]

Fix any small constant
\[
0<\delta<1/20.
\]

Then one of the following three alternatives holds.

### I. Primary cross-center dispersion

The effective support of \(A_L\) on \(\mathcal R\) is at least
\[
\boxed{K^\delta.}
\]

Equivalently
\[
\boxed{
\sum_a m_L(a)^2
\le
K^{-\delta}|\mathcal R|^2,
}
\tag{1}
\]
where
\[
m_L(a)=\#\{R\in\mathcal R:A_L(R)=a\}.
\]

This is genuine arithmetic delocalization of a physical cross-center label. No scalar Fourier saving is claimed.

### II. Companion cross-center dispersion inside one fixed primary fibre

There is one primary value \(a_*\) and a subfamily
\[
\mathcal R_1
=
\{R:A_L(R)=a_*\}
\]
with
\[
|\mathcal R_1|
\ge
K^{1-\delta-o(1)},
\]
but on \(\mathcal R_1\) the companion cross-center label has effective support at least \(K^\delta\):
\[
\boxed{
\sum_c m_R(c)^2
\le
K^{-\delta}|\mathcal R_1|^2.
}
\tag{2}
\]

Again this is arithmetic delocalization only.

### III. Same-two-record complete cross-center concentration

There are fixed values
\[
\boxed{
a_*,c_*\in G_q
}
\]
and a subfamily
\[
\boxed{
|\mathcal R_2|
\ge
K^{1-2\delta-o(1)}
}
\tag{3}
\]
such that for every \(R\in\mathcal R_2\), the same two actual records
\[
R,\qquad R+V
\]
satisfy
\[
\boxed{
F^L_{e_0}(R)
\bigl(F^L_f(R+V)\bigr)^{-1}
=
a_*,
}
\tag{4}
\]
\[
\boxed{
F^R_{e_0}(R)
\bigl(F^R_f(R+V)\bigr)^{-1}
=
c_*,
}
\tag{5}
\]
and
\[
\boxed{
S(R+V)-S(R)=V.
}
\tag{6}
\]

Branch III is a legitimate two-record five-coordinate fibre. It is generically curve-scale.

Its relative algebraic map is
\[
\boxed{
\Psi_{e_0,f}(R,R')
=
\Bigl(
S(R')-S(R),\,
F^L_f(R')F^L_{e_0}(R)^{-1},\,
F^R_f(R')F^R_{e_0}(R)^{-1}
\Bigr).
}
\tag{7}
\]

The source has dimension six and the output has five scalar coordinates.

On the live rank-three charts of the absolute outer maps
\[
\Phi_{e_0}(R)
=
(S(R),F^L_{e_0}(R),F^R_{e_0}(R)),
\]
\[
\Phi_f(R')
=
(S(R'),F^L_f(R'),F^R_f(R')),
\]
the differential is
\[
d\Psi_{e_0,f}
\sim
[-d\Phi_{e_0}(R)\ \ d\Phi_f(R')].
\]

Hence the mixed-center rank-drop locus is exactly the projection of the mixed conormal fibre product
\[
\boxed{
N_{\Phi_{e_0}}
\times_{\mathbf P^4}
N_{\Phi_f}.
}
\tag{8}
\]

Away from the already-isolated exceptional conormal projections, its expected dimension is four, so the fixed-output fibre is one-dimensional.

Thus every power-rich generic component of Branch III is in the existing terminal exact-curve format.

---

## 1. First effective-support split

Put
\[
N=|\mathcal R|=K^{1-o(1)}.
\]

For primary labels \(a\), define
\[
m_L(a)=\#\{R\in\mathcal R:A_L(R)=a\}.
\]

The effective support is
\[
R_L^{\rm eff}
=
\frac{N^2}{\sum_a m_L(a)^2}.
\]

If
\[
R_L^{\rm eff}\ge K^\delta,
\]
we are in Branch I.

Otherwise
\[
\sum_a m_L(a)^2
>
K^{-\delta}N^2.
\]

Since
\[
\sum_a m_L(a)=N,
\]
one value satisfies
\[
\max_a m_L(a)
\ge
\frac{\sum_a m_L(a)^2}{N}
>
K^{-\delta}N.
\]

Choose \(a_*\). Then
\[
|\mathcal R_1|
\ge
K^{1-\delta-o(1)}.
\]

---

## 2. Second effective-support split on the same vertical pairs

On \(\mathcal R_1\), define
\[
m_R(c)
=
\#\{R\in\mathcal R_1:A_R(R)=c\}.
\]

If
\[
\frac{|\mathcal R_1|^2}
{\sum_c m_R(c)^2}
\ge
K^\delta,
\]
we are in Branch II.

Otherwise
\[
\sum_c m_R(c)^2
>
K^{-\delta}|\mathcal R_1|^2.
\]

Thus
\[
\max_c m_R(c)
>
K^{-\delta}|\mathcal R_1|
\ge
K^{1-2\delta-o(1)}.
\]

Choose \(c_*\) and let \(\mathcal R_2\) be the corresponding fibre.

This proves (3)--(6).

---

## 3. Why Branch III is type-correct

Branch III does not use the false same-record CP20 diagonal.

For each configuration it uses two distinct actual outer records
\[
R,\qquad R+V,
\]
and evaluates, on those same two records,

- the primary physical port relative label between center \(e_0\) at \(R\) and center \(f\) at \(R+V\);
- the companion physical port relative label between the same two centers and the same two records;
- the exact score translation \(V\).

This is purely an arithmetic two-record constraint.

No claim is made that the pair is an actual polarized CP20 walk.

Therefore the CP95 / CP100 operator-arity correction does not invalidate Branch III.

---

## 4. Rank-three absolute maps

For every fixed live center \(e\), C02 already proves the complete outer map
\[
\Phi_e:
R\mapsto
(S(R),F^L_e(R),F^R_e(R))
\]
has generic rank three.

The proof uses the all-target rooted fibre theorem separately on the two deterministic ports.

Thus both
\[
\Phi_{e_0},\qquad \Phi_f
\]
are immersions on dense live charts.

---

## 5. Mixed conormal rank-drop identity

Use additive coordinates for the voltage parts and logarithmic differentials for the nonzero multiplicative parts.

Then row rescaling gives
\[
d\Psi_{e_0,f}
\sim
[-d\Phi_{e_0}(R)\ \ d\Phi_f(R')].
\]

Therefore
\[
\operatorname{rank}d\Psi_{e_0,f}<5
\]
iff there exists one nonzero covector
\[
[\lambda]\in\mathbf P^4
\]
with
\[
\lambda\,d\Phi_{e_0}(R)=0,
\qquad
\lambda\,d\Phi_f(R')=0.
\]

This proves (8).

It is the mixed-center analogue of the CP94-A outer conormal theorem.

---

## 6. Generic curve-scale conclusion

Each conormal variety
\[
N_{\Phi_e}
\]
has dimension four.

On any center chart where its projection to
\[
\mathbf P^4
\]
is generically finite, the mixed fibre product has dimension
\[
4+4-4=4.
\]

Hence the mixed relative rank-drop set has codimension at least two inside the six-dimensional record-pair source.

Outside that rank-drop set,
\[
\operatorname{rank}d\Psi_{e_0,f}=5,
\]
so one fixed value
\[
(V,a_*,c_*)
\]
has local dimension
\[
6-5=1.
\]

All equations have bounded degree depending only on the fixed cubic and role dictionary. Thus the generic fixed-output fibre is a bounded union of bounded-degree characteristic-zero curves.

A power-rich component with nonconstant endpoint projection is already paid by the terminal exact-curve / cross-prime ledger.

Constant endpoint projection is subpower by the uniform exact-score fibre theorem.

---

## 7. Exceptional mixed-conormal ledger

Branch III can still concentrate on exceptional conormal projections.

The existing C02/C04/C08 results already remove:

- score-bearing fixed-normal critical surfaces;
- genuinely two-port critical surfaces;
- root-private vertical planes;
- generic fixed-normal curve components.

The remaining exceptional geometry is the score-free one-port / varying-normal ledger already isolated elsewhere.

This checkpoint does not re-prove that final exceptional-normal classification.

It shows that no new high-dimensional object is created merely by passing from one center to the genuine two-center complete cross-label fibre.

---

## 8. Relation to the zero cocycle

On the original aligned family,
\[
A_L(R+U)=A_L(R).
\]

If Branch III occurs on a subfamily stable enough to retain both horizontal endpoints, then (4) also holds at \(R+U\).

The same is true for the companion label whenever its horizontal derivatives agree.

Thus Branch III is exactly the place where the zero cross-center cocycle can become a complete two-port zero cocycle on one exact score parallelogram.

That is the strongest algebraic branch.

---

## 9. Updated routing

The two-center eight-divisor P0 now has an exhaustive label-side split:

### Broad primary cross-label
Use (1) only as arithmetic delocalization.

### Fixed primary / broad companion cross-label
Use (2) only as arithmetic delocalization.

### Fixed complete cross-label
Use the two-record mixed-conormal / terminal-curve ledger.

This split is lossless up to the arbitrary fixed \(2\delta\) exponent and makes no operator-placement claim.

The next arithmetic work should therefore focus on Branches I--II: turn genuine cross-center label dispersion into characteristic-zero expansion/carrier structure, or synchronize it with actual right leaves.

No global status or handoff file is edited.
