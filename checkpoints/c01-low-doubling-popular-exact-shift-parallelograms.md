# C01 checkpoint — near-maximal exact score energy forces many popular literal-shift clean 16-root parallelograms

**Status: PROVED physicalization of branch I in the global no-saving dichotomy. Scalar eighth remains OPEN at the signed/word-level use of the fixed-exact-shift reservoirs.**

The current C01 no-saving theorem leaves two arithmetic branches on one canonical
root-private synchronized strip of (K) leaves.  Branch I is

[
E_{mathbf Z}(S)=K^{3-o(1)},
]

for the literal integer pair-score set

[
S={s_r:rinmathcal B}subsetmathbf Z,
qquad |S|=K.
]

The previous checkpoint routes this through integer BSG to a
(K^{1-o(1)}) low-doubling core.  This note records a stronger physical
form which is available *before* any Freiman modelling:

[
oxed{
	ext{there are }K^{1-o(1)}	ext{ literal exact shifts }D,
	ext{ each carried by }K^{1-o(1)}
	ext{ source--target leaf pairs.}
}
]

Moreover every such shift contains a (K^{1-o(1)})-sized
vertex-disjoint submatching.  Pairing two edges of that submatching gives
(K^{2-o(1)}) four-leaf additive parallelograms at that same exact shift.
Because the canonical strip is globally root-private, every one of those
four-leaf parallelograms is a **clean 16-root physical configuration**.
The identical exact shift occurs on both shores since the top score is
(s_r+h).

Thus Branch I is not merely an abstract low-doubling set: it contains

[
oxed{
K^{3-o(1)}
}
]

clean two-shore exact-score parallelograms, distributed over
(K^{1-o(1)}) genuinely different literal shifts, with
(K^{2-o(1)}) clean configurations per shift.

No modular-to-integer inference, extra Fourier coordinate, or new projector
is used.

---

## 1. Exact difference multiplicities

For (Dinmathbf Z) define

[
r_D
=
#{(r,r')inmathcal B^2:r
e r', s_{r'}-s_r=D}.
	ag{1}
]

The exact score map (rmapsto s_r) is injective on the canonical strip, so

[
sum_D r_D=K(K-1)=K^{2+o(1)}.
	ag{2}
]

Branch I gives

[
oxed{
sum_D r_D^2
=
E_{mathbf Z}(S)-K^2
=
K^{3-o(1)}.
}
	ag{3}
]

The harmless diagonal (D=0) contributes exactly (K^2) to the usual
additive energy and is negligible at the (K^{3-o(1)}) scale.

---

## 2. A dyadic bin of near-linear popular literal shifts

Dyadically partition the nonzero shifts by

[
Rle r_D<2R.
]

There are only (K^{o(1)}) relevant dyadic bins.  Hence one bin
(mathcal D_R) satisfies

[
sum_{Dinmathcal D_R}r_D^2
=
K^{3-o(1)}.
	ag{4}
]

Write

[
L=|mathcal D_R|.
]

Since (r_D<2R),

[
LR^2ge K^{3-o(1)}.
	ag{5}
]

On the other hand, by (2),

[
LR
le
sum_{Dinmathcal D_R}r_D
le
K^{2+o(1)}.
	ag{6}
]

Dividing (5) by (6) gives

[
oxed{
R=K^{1-o(1)}.
}
	ag{7}
]

Substituting back into (5), and using (Rle K), gives

[
oxed{
L=K^{1-o(1)}.
}
	ag{8}
]

Therefore there is a family

[
mathcal D_* subset mathbf Zsetminus{0}
]

with

[
|mathcal D_*|=K^{1-o(1)}
	ag{9}
]

such that every

[
Dinmathcal D_*
]

has

[
oxed{
r_D=K^{1-o(1)}.
}
	ag{10}
]

This is stronger than the bare BSG output for the present purpose: the
literal translation colours themselves are already numerous and
near-linear.

---

## 3. One fixed exact shift is a degree-two path graph

Fix

[
D
e0.
]

Build the directed graph

[
mathcal G_D
=
{r	o r':s_{r'}-s_r=D}.
	ag{11}
]

Injectivity of (rmapsto s_r) implies

[
deg^+_{mathcal G_D}(r)le1,
qquad
deg^-_{mathcal G_D}(r)le1.
	ag{12}
]

Because (D
e0), (mathcal G_D) has no directed cycle over the integers:
along a directed cycle the exact scores would increase by a nonzero total
multiple of (D) and return to the starting value.

Hence every connected component of (mathcal G_D) is a directed path.
Two-colour the edges of each path alternately.  One colour class contains
at least half the edges and is a genuine vertex-disjoint matching.

Thus for every (Dinmathcal D_*) there is

[
mathcal M_Dsubsetmathcal G_D
]

such that

[
oxed{
|mathcal M_D|
ge
rac12 r_D
=
K^{1-o(1)}
}
	ag{13}
]

and no two edges in (mathcal M_D) share a leaf.

This extraction uses exact integer translation only; no graph-theoretic
regularity lemma is needed.

---

## 4. Every pair of matching edges is an exact-score parallelogram

Take two distinct edges of (mathcal M_D),

[
r_1	o r_1',
qquad
r_2	o r_2'.
]

They use four distinct leaves and satisfy

[
s_{r_1'}-s_{r_1}
=
D
=
s_{r_2'}-s_{r_2}.
	ag{14}
]

Equivalently,

[
oxed{
s_{r_1'}+s_{r_2}
=
s_{r_1}+s_{r_2'}.
}
	ag{15}
]

The top score of leaf (r) is exactly

[
s_r+h.
]

Therefore the same four leaves also satisfy

[
(s_{r_1'}+h)+(s_{r_2}+h)
=
(s_{r_1}+h)+(s_{r_2'}+h),
	ag{16}
]

and the horizontal exact difference is still (D) on both shores:

[
(s_{r_i'}+h)-(s_{r_i}+h)=D.
	ag{17}
]

So one pair of matching edges gives a **two-shore exact-score
parallelogram** with synchronized literal translation (D).

For each fixed (Dinmathcal D_*), the number of unordered pairs of
matching edges is

[
inom{|mathcal M_D|}{2}
=
K^{2-o(1)}.
	ag{18}
]

---

## 5. Global root privacy upgrades every parallelogram to 16 distinct roots

A canonical synchronized strip is globally root-private: distinct leaves
have disjoint physical root sets.

Each leaf is one genuine four-root record.  The four leaves

[
r_1, r_1', r_2, r_2'
]

in Section 4 are pairwise distinct because (mathcal M_D) is
vertex-disjoint.

Therefore their physical root sets are pairwise disjoint.  Every
parallelogram from (18) contains exactly sixteen distinct physical roots.

Hence, for every (Dinmathcal D_*),

[
oxed{
#{
	ext{clean 16-root two-shore parallelograms at exact shift }D
}
=
K^{2-o(1)}.
}
	ag{19}
]

Summing over the (K^{1-o(1)}) distinct shifts in (9),

[
oxed{
#{
	ext{clean 16-root two-shore exact-score parallelograms}
}
=
K^{3-o(1)}.
}
	ag{20}
]

Different (D)'s give different oriented exact translation colours, so no
cross-(D) overcount affects the exponent.

---

## 6. Compatibility with the CRT strip labels

All leaves of the strip lie on the same literal exact vertical level (h)
and the same fixed first-prime row pair.

For one fixed native (q)-shift (	au), every literal difference has the
form

[
D=d_	au+pq,kappa.
	ag{21}
]

The present theorem does not require the popular (D)'s to lie above one
single (	au).  It is an exact-integer statement across the whole Branch-I
core.

If one later refines by (Dmod q), every fixed-(D) reservoir remains a
legal synchronized center-pair family, and the top shore has the *same*
carry increment by (17).

Thus the theorem is compatible with both:

- C01's exact-carry refinement;
- C02's fixed-(	au) matching/word-vector synthesis.

No exact-shift Hilbert direct sum is asserted.

---

## 7. Why this is stronger than saying “low doubling”

Integer BSG supplies a set

[
S'subset S,
qquad
|S'|=K^{1-o(1)},
qquad
|S'-S'|=K^{1+o(1)}.
]

That is useful but hides the physical leaf geometry.

Equations (9)--(20) expose the actual object carried by the near-maximal
energy:

1. (K^{1-o(1)}) distinct literal shifts;
2. (K^{1-o(1)}) almost-disjoint center pairs at each shift;
3. (K^{2-o(1)}) four-leaf parallelograms at each shift;
4. (K^{3-o(1)}) clean 16-root paired-shore relations in total.

This is the exact form needed by any successor that wants to retain

- literal carry;
- B04 graph voltage;
- B09 quotient phase;
- exact two-port word labels;
- or full-correspondence colours

before another Cauchy step.

---

## 8. Updated Branch-I successor

Do not continue Branch I as an abstract Freiman-model problem unless the
model is used to price the physical roots.

The sharper next target is:

> Fix one popular literal shift
> [
> Dinmathcal D_*.
> ]
> On its (K^{1-o(1)})-edge root-private translation matching and
> (K^{2-o(1)}) clean 16-root parallelogram reservoir, classify the
> distribution of the already-physical two-port relative label
> [
> (H,
u)
> ]
> or of an already-retained B04 full-correspondence colour.

An (n^{-o(1)})-fibre theorem or a power-saving collision theorem on this
**fixed exact (D)** reservoir would pay Branch I without inventing an
exact-shift Fourier projector.

Conversely, if the physical label can remain critically concentrated on
(K^{2-o(1)}) such clean parallelograms at one literal (D), that
concentration is an exact characteristic-zero carrier and should be
classified directly.

No global `STATUS.md` / `HANDOFF.md` edit is made.
