# General private necklaces: supplied bounded-degree transition curves are thin on every true shore secant

**Branch:** `research/main-general-induced-necklace-code-budget`  
**Date:** 2026-12-04  
**Status:** PROVED local carrier cut; the unrestricted necklace budget remains OPEN.

This note imports the already-proved fixed-score ordinary--square curve theorem
into the full transition-word encoding of the long private necklace.

For one physical shore secant the cubic coordinate of the full transition
label is fixed and nonzero.  Therefore any bounded-degree curve in its two
remaining raw coordinates contains only (M^{o(1)}n) actual transition
blocks.  This removes every short curve-menu explanation of a sufficiently
large rooted transition book.

No score-only surrogate is used: all four transition roots and the physical
shore anchor are actual integer roots.

## 1. Rooted full-transition books

For two adjacent complementary witness pairs write
[
Xi=(u-v, u^2-v^2, P(u)-P(v)),
qquad
Xi'=(u'-v', u'^2-v'^2, P(u')-P(v')).
]
Put
[
L=Xi'-Xi=(A,B,D).
	ag{1}
]

On an even turn of the genuine necklace,
[
D=-H,qquad H=P(a')-P(a)
e0,
	ag{2}
]
where ((a',a)) is the actual ordered root pair on the (X)-shore secant.
On an odd turn,
[
D=G,qquad G=P(b')-P(b)
e0.
	ag{3}
]
Endpoint privacy gives four distinct transition roots
[
u,v,u',v'.
]

Fix one actual ordered shore anchor pair (e), and let
(mathcal T_e) be the multiset of admissible private transition blocks over
that anchor, retaining any desired hard-(U), hole, translated-roster and
witness-disjointness masks.

## 2. Any supplied bounded-degree raw curve has only (M^{o(1)}n) transition lifts

Fix the nonzero cubic coordinate (D=D(e)).  The transition roots satisfy
the signed moment equations
[
u'-v'-u+v=A,
]
[
u'^2-v'^2-u^2+v^2=B,
]
[
P(u')-P(v')-P(u)+P(v)=D.
	ag{4}
]

After the fixed integral depression of (P), this is exactly the
four-distinct-root fixed-score setting of
`notes/ordinary-square-curve-cuts-at-fixed-cubic-level.md`.

Therefore, for every supplied nonzero polynomial
[
F_e(A,B)
]
of bounded degree and polynomial height,
[
oxed{
#{	ext{actual private transition blocks over }e:
F_e(A,B)=0}
ll M^{o(1)}n.
}
	ag{5}
]
The curve may depend on the already exposed physical anchor (e), its exact
cubic score (D(e)), the hard dyad and any earlier physical data.  It may not
be fitted after the unread four transition roots are exposed.

The theorem is uniform for a bounded-degree real curve as well: the occupied
integer labels recover a rational defining relation by bounded minors, exactly
as in the fixed-score curve theorem.

For a list of (J) such supplied curves,
[
oxed{
#{	ext{transition blocks captured by the list}}
ll M^{o(1)}Jn.
}
	ag{6}
]

## 3. Consequence for the surviving high rooted books

The private long-cycle reduction can retain rooted proper books of size
[
B_egg M^{-o(1)},rac U{sqrt n}
	ag{7}
]
on the unresolved high-book sector (and the analogous stronger book
conditions inherited from the current checkpoint).

Since one full transition label has only (M^{o(1)}) four-root lifts, (7)
also forces the corresponding rooted transition book to occupy that many
genuine raw labels up to subpower loss.

Combining (6) and (7), a (J)-curve list cannot cover a surviving rooted
transition book once
[
rac U{sqrt n}gg M^{o(1)}Jn,
]
i.e.
[
oxed{
Ugg M^{o(1)}J,n^{3/2}.
}
	ag{8}
]

Thus, on every hard dyad above the (n^{3/2}) threshold, the long-necklace
residual may be required to be **curve-poor in the true
((Delta J,Delta Q)) transition plane at every retained high rooted
shore secant**.

This is an actual root statement, not a support-level incidence heuristic.

## 4. Why this does not yet close the code budget

A single curve cut saves only one (n)-scale inside one rooted transition
book.  Globally there remains the startup choice of the physical translated
center / hard scalar.  Counting

- the actual shore anchor;
- one curve-supported transition;
- the opposite translated anchor;

still leaves the familiar global factor unless the hard-(R_t) condition or
another turn is used jointly.

Therefore (5) must not be advertised as the missing global (n^{-1}) by
itself.

Its lawful role is a residual reduction:

> any super-budget high-(U) family must either spread across more than a
> short bounded-degree curve list in the raw transition plane, or live below
> the (n^{3/2}) dyad threshold.

For the lower hard dyads the useful successor remains genuinely multi-turn:
a restricted convolution / carrier-extraction theorem coupling two or more
rooted transition books while retaining the full missing-corner masks.

## 5. Successor

The full transition word and the fixed-score curve theorem together leave a
sharply typed object:

1. first two full labels recover the real hard scalar (t) and the first
   physical anchors up to (M^{o(1)});
2. every later step is a true transition over one physical shore secant;
3. at high (U), each surviving transition book is broad and curve-poor in
   ((Delta J,Delta Q));
4. all off-cycle cells remain genuine full-support holes.

A useful next theorem is therefore a **two-turn curve extraction**:
if two consecutive rooted transition books have super-target joint mass,
either their joint label relation has expansion, or a bounded-degree exact
characteristic-zero carrier is forced.  Power-rich bounded-degree carriers
are already paid by the existing cross-prime incidence machinery.
