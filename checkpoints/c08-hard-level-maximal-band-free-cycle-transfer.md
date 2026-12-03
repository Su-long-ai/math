# C08 checkpoint 17 — hard-level carrier transfer is genuinely maximal-band-free

**Status: PROVED / independent verifier checkpoint.**

This note independently audits the current C03 checkpoint 44 transfer from the
C08 hard exact level into the A05 heavy-fibre/Janzer cycle machinery.

The conclusion is positive, with one useful scope clarification:

> the C08-selected exact level already supplies, without any maximal-band
> tiny-row hypothesis, a same-((p,t)) family from which one can extract
> (n^{1+delta-o(1)}) edge-disjoint bounded-length cycles, each internally
> endpoint-disjoint and rainbow in the cross-transition row (ho).

This verifies the selector **provenance** needed by the current structural
successor.  It does **not** by itself preserve the physical multiplicative
character through a later positive cycle extraction, so the signed proof-order
gap isolated by C08 checkpoint 16 remains real.

---

## 1. Inputs being audited

C08 checkpoint 13 gives one exact nonzero level (t_*) such that, for some
fixed (delta>0),

[
A_{t_*}
=
sum_g rac{C_g(t_*)}{N_g}
ge n^{1+delta-o(1)}.
	ag{1}
]

A01's fixed-translation partner theorem gives

[
rac{C_g(t_*)}{N_g}le M^{o(1)}
	ag{2}
]

uniformly in (g).  Hence

[
R_p(t_*):=#{g:C_g(t_*)>0}
ge n^{1+delta-o(1)}.
	ag{3}
]

C03 checkpoint 44 then refines to a common primitive determinant / lifted
shift cell at only subpower cost.  The point to verify is that the subsequent
cycle extraction does not secretly use the older maximal-band row-size
hypothesis.

The relevant graph theorem is already stated on main in

- `notes/heavy-fiber-rainbow-cycles.md`.

Its hypothesis is only that a specified class of four-distinct exact-level
blocks has cardinality

[
r_ell > C_{k,eta} M^eta n^{1+1/k},
	ag{4}
]

and the class is explicitly allowed to carry any additional admissibility
conditions.

Thus row-size dyadicity is not part of the extremal input.

---

## 2. Select one record per active row without collapsing graph edges

After the already-paid (n^{1+o(1)}) exceptional sectors are deleted, and
after the subpower primitive-determinant / lifted-shift pigeonholes, retain a
family (mathcal R_*) of size

[
|mathcal R_*|ge n^{1+delta-o(1)}
	ag{5}
]

at one common physical cell

[
(p,t_*,T,eta).
]

Choose at most one physical record from each surviving active row (g).

For the A05 graph orientation, take as the graph edge the chord whose
first-prime score residue is precisely the row colour (g).  If two chosen
records produced the same oriented graph chord, that chord would have the
same score residue, hence the same row colour.  Since the chosen records have
distinct (g)'s, the graph edges are distinct.

Therefore the selected simple physical graph already has

[
e(G)ge n^{1+delta-o(1)}.
	ag{6}
]

This is the only injectivity needed at this stage.

---

## 3. Cross-transition-row cleanup is hereditary and subpower

Main commit `1dd03e88593183f27bfee70213761e0c50eea89c` proves that, in one
fixed nonzero ((p,t_*)) cell, the number of records containing a prescribed
physical root and a prescribed nonzero cross-transition row (ho) is
(M^{o(1)}).

Therefore the conflict graph joining two records when they

- share a physical root, and
- have equal nonzero (ho),

has maximum degree (M^{o(1)}).

Greedy thinning preserves

[
n^{1+delta-o(1)}
	ag{7}
]

records.

The already-paid (ho=0) sector may be removed before this step.  The
remaining family has the property that equality of (ho) is a forbidden
edge relation with local Janzer parameter (s=1).

Main commits

- `c31deb9d4a13f7a5709967558450fd9358c7fef1`,
- `38d91abfe029bcc064efb4e744f029b6ce77654a`

then allow (ho) to be added to the existing forbidden-relation palette.
Every extracted cycle is globally (ho)-rainbow, not merely properly
coloured at adjacent edges.

No row population (N_g) enters this conflict bound.

---

## 4. Exact exponent check at the critical scale

The heavy-fibre theorem requires (4).  Here

[
Masymp n^2.
]

Choose any fixed integer (k) with

[
rac1k<delta.
	ag{8}
]

Then choose a fixed (eta>0) so small that

[
2eta+rac1k<delta.
	ag{9}
]

At the critical scale,

[
M^eta n^{1+1/k}
=
n^{1+1/k+2eta+o(1)}
=
o!left(n^{1+delta-o(1)}ight).
	ag{10}
]

Hence the retained graph lies strictly above the Janzer threshold.

The theorem therefore gives a simple cycle of length exactly (2k) whose
(6k) physical roots (graph roots plus the two companion roots on each edge)
are pairwise distinct.

Because the theorem accepts arbitrary extra admissibility conditions, every
edge on the cycle still lies in the same fixed

[
(p,t_*,T,eta)
]

cell and retains all deletions already imposed.

---

## 5. Repeated extraction gives a full edge-disjoint packing

After extracting one (2k)-cycle, delete its (2k) graph edges and repeat.

The extraction can continue until the remaining edge count reaches at most

[
C_{k,eta}M^eta n^{1+1/k}
=
n^{1+1/k+2eta+o(1)}.
]

By (5), (9), the removed threshold is power-smaller than the starting edge
count.  Therefore the number of extracted cycles is

[
rac{
n^{1+delta-o(1)}
-
n^{1+1/k+2eta+o(1)}
}{2k}
=
oxed{n^{1+delta-o(1)}}.
	ag{11}
]

The cycles are graph-edge-disjoint.  Each individual cycle has all (6k)
physical roots distinct and is (ho)-rainbow.  Different cycles need not be
vertex-disjoint; no such claim is required.

This is the precise packing statement used by the current same-level
structural route.

---

## 6. What is and is not verified from C03 checkpoint 44

### Verified

The following implication is now independently checked:

[
A_{t_*}ge n^{1+delta-o(1)}
Longrightarrow
	ext{same-}t_*
	ext{ bounded-length endpoint-disjoint cycle packing}
	ag{12}
]

with (n^{1+delta-o(1)}) packed cycles after the stated subpower
refinements.

The old maximal-band tiny-row hypothesis is **not** needed once the
superlinear same-level record family has already been obtained.

The cross-transition (ho)-rainbow refinement is also compatible with the
same carrier at only subpower cost.

### Not inferred

This verification does not automatically promote every later A05/A07 label
to a globally rainbow coordinate unless its own rooted conflict estimate is
invoked.

More importantly, positive Janzer extraction does not retain a Fourier
character value as an edge label.  The physical B09/A03 character is a signed
frequency variable, not a positive combinatorial colour.

Therefore C08 checkpoint 16's remaining warning survives:

> the bounded genuine weighted-voltage + one-character joint fibre may only
> be used after the physical character has been retained in the operator /
> trace before positivity.

One cannot first forget the character, extract a positive cycle family, and
then impose the character holonomy for free.

---

## 7. Updated dependency verdict

The current critical arrows are now:

1. scalar power failure
   (Rightarrow) one hard exact level (t_*): **PROVED** (C08 checkpoint 13);
2. hard level
   (Rightarrow) superlinear active-row family: **PROVED**;
3. superlinear same-level family
   (Rightarrow) fixed-cell endpoint-disjoint (ho)-rainbow cycle packing:
   **PROVED, independently verified here**;
4. genuine weighted-voltage + one-character local target fibre:
   **PROVED** (C08 checkpoints 15--16);
5. positive cycle packing
   (Rightarrow) signed one-character global closure:
   **NOT YET PROVED**.

So the selector-provenance concern is closed.  The live gap is no longer
whether the C08 level reaches A05 geometry; it does.

The live gap is the signed proof order:

[
oxed{
	ext{retain the one physical character before the positive/common-boundary
collapse, or replace it by a genuinely positive non-coboundary invariant.}
}
	ag{13}
]

This is the highest-risk remaining arrow for C08.
