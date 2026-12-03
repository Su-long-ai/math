# Adversarial verifier — root-private richness on one bounded-degree modular chord curve is not a contradiction

**Status:** exact one-prime countermodel to a generic Bézout/root-privacy shortcut.

The current moving-denominator critical branch can force a bounded-degree modular
curve containing (K^{1-o(1)}) literal target chords from one synchronized
book.  The book is root-private, so the target chords may be taken with
pairwise disjoint physical endpoints.

That information alone does **not** pay the carrier.

A degree-one curve can contain linearly many root-private chords, even while
their genuine cubic pair scores occupy linearly many distinct score rows.

---

## 1. Exact finite-field family

Let (q>6m) be an odd prime and work in (mathbf F_q).

Take the root set
[
A
=
{0,1,ldots,m-1}
cup
{2m,2m+1,ldots,3m-1}.
	ag{1}
]

For every
[
0le x<m
]
form the target chord
[
d_x=(x,x+2m).
	ag{2}
]

All (2m) endpoints are distinct.  Hence the (m) chords are globally
root-private.

Every chord lies on the affine line
[
oxed{
Gamma: Y-X=2m.
}
	ag{3}
]

Thus one irreducible degree-one modular curve contains (masymp |A|)
root-private physical chords.

No incidence theorem depending only on

- bounded curve degree;
- distinct chord endpoints;
- or matching structure

can improve this to (o(m)).

---

## 2. Genuine cubic pair scores are still broad

Let
[
P(X)=X^3+kappa X
]
over (mathbf F_q), with (q
e2,3).

The literal pair score on (2) is
[
S(x)
=
P(x)+P(x+2m).
	ag{4}
]

This is a nonconstant cubic polynomial in (x); its leading coefficient is
(2).

Therefore every score value has at most three preimages:
[
#{x:S(x)=c}le3.
	ag{5}
]

Hence the (m) root-private chords occupy at least
[
oxed{
m/3
}
	ag{6}
]
distinct genuine pair-score residues.

Selecting one chord from each score fibre leaves
[
gg m
]
root-private chords on the same degree-one curve with **pairwise distinct**
score rows.

So even adding broad/distinct native score coordinates does not make a
generic rich chord curve impossible.

---

## 3. Why ordinary Bézout does not help

Bézout would give a constant bound if every target chord were constrained by
one additional fixed algebraic curve not sharing a component with (Gamma),
for example one fixed score row
[
P(X)+P(Y)=C.
	ag{7}
]

But the synchronized heavy book does not put all outer target chords in one
fixed pair-score row: the native score coordinate varies across the leaves.
The generic-rank theorem explicitly uses that varying score as the legal
third center coordinate.

Thus it is invalid to intersect the rich target-chord curve separately with
each varying score row and then keep the (O(1)) bound without paying the
number of score rows.

The family above saturates exactly that loss:
each fixed score row meets the line in (O(1)) points, while the union of
(asymp m) score rows contains (asymp m) chords.

---

## 4. Two-sided version

Take two disjoint copies of (1)--(3), or two affine lines with disjoint root
blocks.

Then both physical ports may carry linearly many root-private chords on
bounded-degree curves while their score coordinates are broad.

Therefore main's latest two-sided modular-factor conclusion is a genuine
lower-dimensional structural reduction, but it is not a contradiction from
degree/root privacy alone.

---

## 5. What a valid one-prime payment must use

At least one extra property specific to the **actual Jacobian component** is
needed.

Candidates include:

1. the explicit denominator-cleared Jacobian coefficient equations, not an
   arbitrary degree-(D) curve;
2. simultaneous fixed-center / fixed-outer divisibility relations on the
   same component;
3. the exact level (h) and two-port coupling between the two target curves;
4. the A02/B09 quotient/voltage labels restricted to the rich component;
5. an exact resultant showing that the rich component would have to coincide
   with a separately paid physical curve.

A theorem stated only as
[
	ext{bounded-degree curve}
+
	ext{root-private target matching}
+
	ext{broad score rows}
]
cannot give a power saving.

---

## 6. Verifier verdict

**FALSE SHORTCUT**

[
oxed{
	ext{above-square-root bounded-degree modular target curve}
+
	ext{root privacy}
Longrightarrow
	ext{target-scale payment}.
}
]

**LIVE ONE-PRIME P0**

Use the special algebra of the actual Jacobian/critical component and the
same fixed-level two-port provenance, or return to an independent cross-prime
probe.

No scalar-eighth closure is claimed.
