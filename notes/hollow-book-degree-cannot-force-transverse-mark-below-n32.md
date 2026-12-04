# Marked-completion guardrail: hollow-book degree cannot force the transverse prime below the already-paid (n^{3/2}) range

**Branch:** `research/global-secant-code-pricing`  
**Status:** sharp combinatorial threshold for the most direct attempt to use
high hollow rooted-book degree to recover the missing transverse
same-residue mark. It shows that book cardinality alone cannot solve the
live low-(U) short-C4 branch.

Use the physical score normalization of one hollow (C_4)
[
v_0=0,qquad
v_1=h,qquad
v_2=h+r,qquad
v_3=h+s.
	ag{1}
]
Then the opposite matching-0 physical edge score is
[
d_{23}=v_3-v_2=s-r.
	ag{2}
]

For the root-disjoint B09 pairing (02|13), the desired transverse native
mark is
[
qmid d_{23}-h.
	ag{3}
]

The surviving private-C4 core has, through every selected physical edge,
a large hollow rooted proper book
[
mathcal D^circ(h)
]
of physical marks.  For the edge (01), the other two physical vertices
of every hollow state satisfy
[
v_2,v_3inmathcal D^circ(h).
	ag{4}
]

## 1. The transverse mark is a fixed-difference relation inside the book

Combining (2)--(3),
[
qmid(v_3-v_2)-h.
]
Equivalently,
[
oxed{
v_3equiv v_2+hpmod q.
}
	ag{5}
]

Thus before any C4-completion issue is considered, the most optimistic
book-degree argument would have to force the residue set
[
D_h
=
mathcal D^circ(h)mod q
subsetmathbf F_q
]
to contain two points at the prescribed difference (h):
[
oxed{
D_hcap(D_h-h)
earnothing.
}
	ag{6}
]

This is only a **necessary** condition for a marked hollow C4.  Two book
marks satisfying (6) need not have the compatible missing edge witnesses
required for a full hollow completion.  Therefore any obstruction to (6)
is already an obstruction to the naive book argument.

## 2. Sharp cardinality threshold for a prescribed difference

Assume (h
e0pmod q), as on the root/score-injective transverse chart.

The directed translation graph
[
xlongmapsto x+h
]
is one (q)-cycle when (q) is prime.  A subset containing no pair at
difference (h) is an independent set in the underlying cycle.

Hence there exist sets
[
Dsubsetmathbf F_q
]
with
[
|D|=leftlfloorrac q2ightfloor
]
such that
[
Dcap(D-h)=arnothing.
	ag{7}
]

Conversely, if
[
|D|>rac q2,
]
then (D) and (D-h) both have more than half the field and must
intersect. Therefore the pure-cardinality threshold is exactly
[
oxed{
|D_h|>q/2.
}
	ag{8}
]

In particular, bounds such as
[
|D_h|gg q^{1/2+epsilon}
]
or even
[
|D_h|=q^{1-o(1)}
]
with a sufficiently small constant do not force one prescribed transverse
difference.

## 3. Compare with the actual hollow-book lower

The surviving hard private-C4 core only guarantees
[
oxed{
|mathcal D^circ(h)|
gtrsim
rac U{sqrt n}
}
	ag{9}
]
up to the standard subpower factor.

The transverse native bank is root-scale:
[
qasymp n.
	ag{10}
]

For (9) to cross the purely combinatorial threshold (8), one would need
[
rac U{sqrt n}
gtrsim n,
]
that is
[
oxed{
Ugtrsim n^{3/2}.
}
	ag{11}
]

But the bank-first finite-field crossed source-(mu) code already pays
the clean short-C4 sector throughout
[
Uge n^{3/2}
]
(up to subpower margins).

Therefore the hollow-book cardinality becomes strong enough to force even
the **necessary** residue relation only in a range that is already paid by
a different theorem.

## 4. Consequence for the live low-(U) branch

On the genuinely unresolved range
[
n^{1+delta-o(1)}
le U<n^{3/2},
]
the lower (9) permits
[
|mathcal D^circ(h)|<q/2.
]
There is no cardinality contradiction with complete avoidance of
[
v_3-v_2equiv hpmod q.
]

Thus the implication
[
oxed{
	ext{many induced hollow hexagons through every selected edge}
Longrightarrow
	ext{transverse }q	ext{-marked hollow completion}
}
]
cannot follow from book degree alone in the only range where it would be
needed.

This sharpens the general dense-graph marked-completion no-go:
even the stronger local high-book condition does not cross the elementary
fixed-difference threshold.

## 5. What a successful marked-completion theorem must use

A valid low-(U) proof must exploit more than
[
|mathcal D^circ(h)|.
]

Possible additional structure includes

1. distribution of the actual book marks over score residues;
2. correlations between the two rooted triangle witnesses attached to
   (v_2,v_3);
3. one of the other two switch/matching atlases on the same twelve roots;
4. a joint raw-curl or moment-plane relation;
5. a multi-record source in which the same-residue comparison is present
   before hollow completion.

And even after (6) is found, the two marks must still be shown compatible
with one full hollow C4.

So the remaining transverse-prime problem is genuinely a
**marked-completion / mixing theorem**, not a richness threshold.

**Main scalar eighth remains OPEN.**
