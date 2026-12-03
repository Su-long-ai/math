# C02 checkpoint — cross-row beta-zero excess forces a polynomial row-pair coherence book

**Issue:** #23  
**Branch:** `research/c02-projected-fiber-energy`  
**Status:** PROVED abstract Hilbert inverse for the only remaining fixed-level synthesis. Scalar eighth remains OPEN.

C02 now has two complementary facts at one genuine exact nonzero level (t):

1. exact carry / score-plane geometry alone cannot control the physical
   (eta=0) zero mode (see
   `c02-short-carry-arc-zero-mode-sharpness.md`);
2. after one original row pair ((g,h)) is fixed, the complete all-score
   physical product-difference energy is already target-scale:
   [
   |v_{g,h}|_2^2
   =
   sum_{	au,c
e0}
   |mathcal N^{g,h}_{	au,c}|^2
   ll
   M^{o(1)}rac{n^{-8}}{max(N_g,N_h)}.
   ]

Therefore the fixed-level residual is purely the coherent synthesis
[
oxed{
mathcal N_{	au,c}
=
sum_{g,h}
mathcal N^{g,h}_{	au,c}.
}
	ag{1}
]

This checkpoint gives the exact deterministic inverse for (1).

If the physical cross-row energy is a factor (K) larger than the diagonal
row-pair square function, then—after only logarithmic dyadic loss—there is
one actual original row pair whose label vector has total Hilbert
correlation (gg K) times its own energy with a family of
(gg K) other original row pairs.

In particular a fixed-power synthesis excess (K=n^sigma) forces a
polynomial **row-pair coherence book** of size
[
n^{sigma-o(1)}.
]

No row label is declared orthogonal; this is an inverse statement for the
actual coherent sum.

---

## 1. Native row-pair label vectors

At fixed (p,t), for each ordered original row pair
[
i=(g,h)
]
define the Hilbert vector
[
oxed{
v_i
=
left(
mathcal N^{g,h}_{	au,c}
ight)_{	au, c
e0}
in
mathcal H
:=
ell^2{(	au,c):c
e0}.
}
	ag{2}
]

The diagonal row-pair energy is
[
oxed{
D
=
sum_i|v_i|_{mathcal H}^2.
}
	ag{3}
]

The physical coherent fixed-level energy is
[
oxed{
S
=
left|
sum_i v_i
ight|_{mathcal H}^2.
}
	ag{4}
]

There is no approximation in (2)--(4).

The all-score row-pair incidence theorem controls every term in (3); the
remaining difficulty is exactly the cross terms in (4).

Assume
[
oxed{
Sge K D
}
	ag{5}
]
for some (K>1).

---

## 2. Dyadic localization in row-pair vector norm

Split the nonzero vectors (v_i) into dyadic norm classes
[
mathcal I_j
=
{i:2^{-j-1}eta_{max}<|v_i|le2^{-j}eta_{max}}.
]

There are only
[
L=O(log n)
]
relevant classes under the polynomial-height physical bounds.

Write
[
V_j=sum_{iinmathcal I_j}v_i.
]

By the triangle inequality,
[
left|sum_i v_iight|
le
sum_j|V_j|.
]
Hence some class (j_*) satisfies
[
oxed{
|V_{j_*}|
ge
rac{sqrt S}{L}.
}
	ag{6}
]

Put
[
mathcal I=mathcal I_{j_*},
qquad
V=sum_{iinmathcal I}v_i,
qquad
D_{mathcal I}=sum_{iinmathcal I}|v_i|^2.
]

Since
[
D_{mathcal I}le D,
]
(5)--(6) give
[
oxed{
|V|^2
ge
rac{K}{L^2}D_{mathcal I}.
}
	ag{7}
]

Define
[
K_0:=K/L^2.
]

Inside this class all vector norms are comparable:
there is an (eta>0) such that
[
oxed{
eta/2<|v_i|leeta
qquad(iinmathcal I).
}
	ag{8}
]

Thus only a subpower factor has been spent.

---

## 3. One anchor block carries the excess correlation

Expand (7):
[
|V|^2
=
sum_{iinmathcal I}
operatorname{Re}langle v_i,Vangle.
]

Also
[
D_{mathcal I}
=
sum_{iinmathcal I}|v_i|^2.
]

Therefore some
[
i_*inmathcal I
]
satisfies
[
oxed{
operatorname{Re}langle v_{i_*},Vangle
ge
K_0|v_{i_*}|^2.
}
	ag{9}
]

Write
[
i_*=(g_*,h_*).
]

Subtract the diagonal term:
[
sum_{substack{jinmathcal I\j
e i_*}}
operatorname{Re}
langle v_{i_*},v_jangle
ge
(K_0-1)|v_{i_*}|^2.
	ag{10}
]

Hence also
[
oxed{
sum_{substack{jinmathcal I\j
e i_*}}
left|
langle v_{i_*},v_jangle
ight|
ge
(K_0-1)|v_{i_*}|^2.
}
	ag{11}
]

This is the weighted coherence-book lower bound.

---

## 4. Polynomially many distinct row-pair leaves

For every (jinmathcal I), Cauchy and (8) give
[
|langle v_{i_*},v_jangle|
le
|v_{i_*}|,|v_j|
le
eta|v_{i_*}|.
]

But (8) for the anchor gives
[
eta<2|v_{i_*}|.
]

Therefore each individual leaf contributes at most
[
oxed{
|langle v_{i_*},v_jangle|
<
2|v_{i_*}|^2.
}
	ag{12}
]

Combining (11)--(12), the number of distinct nonzero-correlating row-pair
leaves is at least
[
oxed{
#left{
j
e i_*:
langle v_{i_*},v_jangle
e0
ight}
ge
rac{K_0-1}{2}.
}
	ag{13}
]

Thus if
[
K=n^{sigma-o(1)}
]
for fixed (sigma>0), then
[
L^2=n^{o(1)}
]
and
[
oxed{
#	ext{ leaves}
ge
n^{sigma-o(1)}.
}
	ag{14}
]

The leaves are genuinely distinct original row pairs.

No assumption is made that they have distinct row differences; if desired
one may split further by equality of (g), (h), or (delta=g-h) and
either obtain another polynomial subbook or identify the exact repeated-row
concentration.

---

## 5. The book correlation is a physical four-state object

For a leaf
[
j=(g,h)
]
the correlation with the anchor is
[
oxed{
langle v_{g_*,h_*},v_{g,h}angle
=
sum_{	au,c
e0}
mathcal N^{g_*,h_*}_{	au,c}
overline{
mathcal N^{g,h}_{	au,c}
}.
}
	ag{15}
]

Thus the row-pair book is not an abstract graph.

Every edge of the book says that two different original row pairs use the
**same native physical labels**
[
(	au,c)
=
(Delta C,Delta A,Delta B)
]
with coherent complex phase.

Expanding one term of (15) gives exactly the native four-state
difference-state configuration, with all original reciprocal row weights
still present.

This is the correct object on which the existing:

- A01 cofactor/Jacobi phase;
- C01 native difference-state kernel;
- C08 exact-code retyping;
- fixed-center / low-doubling inverse

can act.

---

## 6. Why this is stronger than saying “many rows are active”

A crude Cauchy estimate over (R) active row pairs only says
[
Sle R D.
]

The inverse above says that near saturation cannot be completely diffuse.

A factor-(K) excess forces one **specific physical row-pair block** to
carry total correlation mass
[
gg K_0|v_{i_*}|^2
]
against at least
[
gg K_0
]
other comparable blocks.

So the remaining synthesis is a rooted book problem, not a generic
large-support problem.

This is exactly the form needed for a next arithmetic/cofactor attack.

---

## 7. Insert the physical fixed-row-pair upper bound

For
[
i=(g,h)
]
the new mainline theorem gives
[
oxed{
|v_i|^2
ll
M^{o(1)}
rac{n^{-8}}{max(N_g,N_h)}.
}
	ag{16}
]

After the dyadic localization (8), all leaves of the book have comparable
actual physical energy.

Hence a fixed-power global synthesis failure cannot be blamed on a few
exceptionally large fixed-row-pair diagonal blocks: it forces polynomial
**multiplicity of coherent comparable blocks**.

This cleanly separates:

- local row-score arithmetic, already paid by (16);
- global cross-row phase/code coherence, represented by (15).

---

## 8. Relation to the sharp short-carry model

The isolated-carry AP model from the preceding checkpoint saturates
(eta=0) because it is free to align all exact-shift coefficients with
the same sign.

In the physical scalar problem, equations (13)--(15) show what an analogous
saturation would require after real row-score geometry is inserted:

> one original row-pair block must be coherently aligned in the native
> ((	au,c)) Hilbert space with polynomially many other original row-pair
> blocks.

So the correct physical replacement for “AP-aligned short arcs” is a
row-pair coherence book.

That is the first place where the genuine signed/cofactor phase can
distinguish the physical problem from the abstract carry extremizer.

---

## 9. Successor

Fix the anchor row pair
[
(g_*,h_*)
]
from (9).

The next theorem should bound
[
oxed{
sum_{g,h}
left|
sum_{	au,c
e0}
mathcal N^{g_*,h_*}_{	au,c}
overline{mathcal N^{g,h}_{	au,c}}
ight|
}
	ag{17}
]
using a phase/code retained **before** the row-pair synthesis.

Two legitimate routes are now sharply typed:

1. use the actual A01/C01 cofactor character on the shared
   ((	au,c)) four-state configuration and prove subpower/target
   correlation degree from one anchor row pair;
2. show that a polynomial coherence book from (14) forces the C08
   fixed-center / low-doubling full three-code carrier, then use its
   existing exact-code physical structure.

Do not return to another positive carry-count or score-plane incidence
estimate: those have already been exhausted.

No global STATUS.md or HANDOFF.md edit is made.
