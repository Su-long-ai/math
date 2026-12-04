# C4 / ℓ=2: curved-gap refinement of the superwide hard-hard rectangle kernel

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** PROVED a genuine cubic edge-label refinement of the superwide hard-hard sector.  After choosing the exact block-offset model, every nonzero curved-gap increment (ell) gives a subpower fibre for fixed ((D,t,ell)).  The zero-curved-increment lane has only (M^{o(1)}U) pairs per original (D).  Therefore every unclosed dyadic hard-hard bin is necessarily broad in an exact characteristic-zero cubic label.

This is the first direct use of
`cubic-gap-curved-chord-energy.md`
inside the superwide short branch.

---

## 1. Source-layer chord attached to a block-offset vertex

Fix an original transition increment
[
D
]
and use the exact block-offset model.

A retained transition vertex (E) has
[
eta(E)=eta
]
and, after the re-pairing involution, a source chord
[
c_E=(a_0,x_0)
]
with exact score
[
V(c_E)=P(a_0)-P(x_0)=eta
]
up to the fixed sign convention.

Choose one canonical physical transition for every realized (eta).
The discarded multiplicity is only (M^{o(1)}).

For
[
c=(x,y)
]
write the true curved-gap label
[
oxed{
L(c)=(x-y)(x+y)^2
}
	ag{1}
]
in depressed coordinates.

Put
[
L_E=L(c_E).
]

---

## 2. A C4 edge has exact label ((t,ell))

For an opposite transition pair
[
E,F
]
forming a retained hollow C4 at original increment (D), the companion
switch is
[
t=eta(F)-eta(E).
]

Define the curved increment
[
oxed{
ell=L_F-L_E.
}
	ag{2}
]

Thus the source-layer chord pair satisfies
[
oxed{
V(c_F)-V(c_E)=t,
qquad
L(c_F)-L(c_E)=ell.
}
	ag{3}
]

This is an exact integer label on the actual physical roots.

---

## 3. Fixed nonzero ((t,ell)) has subpower chord-pair fibre

The curved-gap theorem proves:

> for any actual chord subset, fixing an exact score difference
> (Delta V) and a nonzero exact curved difference (Delta L)
> leaves only (M^{o(1)}) ordered chord-pair lifts.

Apply it to (3).

For
[
ell
e0,
]
fixed exact
[
(t,ell)
]
there are only
[
M^{o(1)}
]
possible source-layer chord pairs
[
(c_E,c_F).
	ag{4}
]

Now fix also the original increment (D).

For each source-layer chord (c_E) of score (eta), the target
re-paired chord has fixed score
[
eta-D
]
and hence only (M^{o(1)}) true lifts.

The same holds for (F).

Undoing the re-pairing gives the two physical transitions, and one opposite
parallel transition pair determines the complete hollow C4 with only
(M^{o(1)}) multiplicity.

Therefore
[
oxed{
N_{m hollow}(D,t,ell)
le
M^{o(1)}
qquad(ell
e0).
}
	ag{5}
]

This is a characteristic-zero full-C4 fibre theorem.

---

## 4. The zero-curved-increment lane

At
[
ell=0
]
we do not claim the fixed-(t) subpower fibre from the preceding theorem.

Instead use the exact raw-label fibre from the curved-gap note:
for one fixed nonzero value
[
L(c)=L_0,
]
there are only (M^{o(1)}) true chords.

Let
[
N_D
]
be the number of retained fixed-(D) transition vertices; on the hard dyad
[
N_Dle M^{o(1)}U.
]

After choosing one canonical source-layer chord per transition, the number of
ordered pairs with equal curved label is
[
sum_{L_0}
#{E:L_E=L_0}^2
le
M^{o(1)}N_D.
]

Hence
[
oxed{
#{	ext{hollow C4 edges at fixed }D:ell=0}
le
M^{o(1)}U.
}
	ag{6}
]

This is summed over all companion switches at once.

---

## 5. Dyadic hard-hard bin

Let
[
mathcal D_U={D:Ule R_D<2U},
qquad H_U=|mathcal D_U|,
]
and
[
mathcal T_W={t:Wle R_t<2W},
qquad H_W=|mathcal T_W|,
qquad Wge U.
]

Let
[
Lambda_{U,W}
]
be the set of realized triples
[
(D,t,ell),
qquad
Dinmathcal D_U,quad
tinmathcal T_W,quad
ell
e0,
]
on retained hollow C4s.

By (5)--(6),
[
oxed{
mathcal I_{U,W}
le
M^{o(1)}
left(
|Lambda_{U,W}|+H_UU
ight).
}
	ag{7}
]

Thus if
[
H_UUle nU^2,
]
equivalently
[
H_Ule nU,
]
the zero-curved lane is already target-scale.

In particular this always holds throughout the standard high range
[
Uge n^{3/2}
]
by
[
H_UUle n^4.
]

---

## 6. Necessary curved-label breadth in every unclosed bin

Suppose a dyadic bin still exceeds the target
[
M^{o(1)}nU^2
]
after the zero-curved lane is paid.

Then (7) forces
[
oxed{
|Lambda_{U,W}|
>
M^{-o(1)}nU^2.
}
	ag{8}
]

Since there are only
[
H_UH_W
]
possible score pairs ((D,t)), the average number of realized nonzero curved
increments per occupied score pair is at least
[
oxed{
M^{-o(1)}
rac{nU^2}{H_UH_W}.
}
	ag{9}
]

On the already-unclosed support-balance sector
[
H_UH_W>nU,
]
this lower is compatible with at most (U), but it is polynomially large
whenever the support product is not itself close to its maximal permitted
size.

Thus the residual is **simultaneously broad** in

- original scalar level (D);
- companion scalar level (t);
- exact curved-gap increment (ell).

---

## 7. Symmetric target-layer refinement

The same construction may be made on the target re-paired chord
of score
[
eta-D.
]

Let its curved label be
[
L_E^{+}.
]
A C4 edge then carries a second increment
[
ell^{+}=L_F^{+}-L_E^{+}.
]

For fixed
[
(D,t,ell^+),qquad ell^+
e0,
]
the same subpower full-C4 fibre holds.

Therefore the residual may be required to be broad on **both** true fixed-(D)
layers unless one layer already pays the target.

No independence between
[
ell,ell^+
]
is asserted.

Their difference is a genuine one-transition label and is the natural next
place to connect the curved-gap theorem to the local raw-moment/B09
transition geometry.

---

## 8. Why this is new relative to support balance

The Singer / Golomb score-support models can saturate the hard-hard support
conditions, but they do not carry the actual cubic label (1) with the
divisor-scale fixed-((t,ell)) fibre.

Thus (5) is a real cubic gain.

It still does not close the whole positive count because a bad family may
spread over very many (ell)'s.  The precise remaining task is now a
**broad-label contraction/inverse theorem**, rather than an unlabeled
rectangle bound.

The strongest available companions to this curved label are

- the B09 (lambda/mu) cross-ratio equation;
- the local ((H,K)) transition labels;
- the twelve connector chords;
- and the centered hard-level covariance.

A fixed-power relation between (ell) and any one of these labels would
immediately pay a large part of the superwide sector by (5).

**Main scalar theorem remains OPEN.**
