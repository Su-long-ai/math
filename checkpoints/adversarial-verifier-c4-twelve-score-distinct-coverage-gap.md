# Adversarial verifier — hereditary-private C4 need not admit a twelve-score-distinct hollow lift

**Audited branch:** `research/c4-l2-positive-closure-20261204`, especially the three-scalar recovery
[
(h,t_1,t_2)Longrightarrow M^{o(1)}
]
full twelve-root states.

**Status:** exact physical counterexample to the implicit coverage step from ordinary hereditary-private rectangles to the “canonical twelve-score-distinct hollow lift” used by the C4 branch.

The three-scalar recovery itself survives on its stated twelve-score-distinct carrier. What fails is treating that carrier as automatic for every hereditary-private short rectangle.

The original support note
`support-hereditary-private-rectangles-two-arc-blockers.md`
already distinguishes the stronger **fully anchor-private** gate: hereditary edge privacy gives disjoint witness classes across the four edges, while anchor/witness score collisions require additional deletions. The later C4 branch silently starts after that stronger deletion.

---

## 1. Exact cubic fixture

Take
[
P(x)=x^3-3x
]
and
[
A={2,3,ldots,14}.
]

The relevant score values are in
[
S=P(A).
]

Choose graph-anchor scores
[
oxed{
X_0=P(2)=2,quad
X_1=P(3)=18,quad
Y_0=P(4)=52,quad
Y_1=P(7)=322
}
	ag{1}
]
and scalar
[
oxed{t=162.}
	ag{2}
]

The four fixed-(t) cross marks are
[
d_{ij}=t-X_i+Y_j:
]
[
oxed{
d_{00}=212,quad
d_{01}=482,quad
d_{10}=196,quad
d_{11}=466.
}
	ag{3}
]

All are genuine nonzero differences in (S-S).

---

## 2. Each cross mark has a unique true witness pair

On this input the complete ordered score representations are
[
oxed{
212=322-110,
}
	ag{4}
]
[
oxed{
482=970-488,
}
	ag{5}
]
[
oxed{
196=198-2,
}
	ag{6}
]
[
oxed{
466=2158-1692.
}
	ag{7}
]

There are no other ordered representations of these four differences inside (S).

The corresponding actual roots are
[
(7,5),quad(10,8),quad(6,2),quad(13,12),
]
so the eight complementary witness roots are pairwise distinct.

Thus ordinary selected-witness privacy is perfect.

---

## 3. Hereditary witness privacy also holds

For the odd depressed cubic the exceptional score reflection is
[
sleftrightarrow -s.
]

Let (W(d)) denote the full set of reflection classes of all true scores occurring in an ordered representation of (d).

Because (4)--(7) are unique,
[
W(212)={[322],[110]},
]
[
W(482)={[970],[488]},
]
[
W(196)={[198],[2]},
]
[
W(466)={[2158],[1692]}.
]

These four sets are pairwise disjoint.

Therefore the rectangle is genuinely **hereditary-private** in the sense of the support theorem: every possible witness choice on different edges is reflection-class disjoint.

---

## 4. The associated four-position tetrahedron is genuinely hollow

Use the usual normalized positions
[
h=X_1-X_0=16,
]
[
z=t-X_0+Y_0=212,
]
[
g=Y_1-Y_0=270.
]

Hence
[
oxed{
(v_0,v_1,v_2,v_3)=(0,16,212,482).
}
	ag{8}
]

A direct exhaustive check over the full score set (S) shows that no three of these four positions lie in one translate of (S), and no three lie in one translate of (-S).

So the physical tetrahedron satisfies the genuine hollow condition used in the later C4 branch.

---

## 5. But no twelve-score-distinct lift exists

The twelve-score lift consists of

- the four graph anchor scores
  [
  X_0,X_1,Y_0,Y_1,
  ]
- and the eight complementary witness scores from the four cross marks.

But (4) uses
[
322=Y_1
]
as a complementary witness score, while (6) uses
[
2=X_0.
]

Therefore the twelve score slots have repetitions.

Since (4)--(7) are the **unique** witness pairs for the four cross marks, there is no alternative witness choice that removes these collisions.

Thus
[
oxed{
	ext{hereditary-private + hollow}

otLongrightarrow
	ext{existence of a twelve-score-distinct lift}.
}
	ag{9}
]

This is a real cubic fixture, not a support-level synthetic model.

---

## 6. Why the latest three-scalar recovery genuinely needs the stronger gate

The recovery theorem repeatedly uses nonzero exact differences such as
[
P(x_{13})-P(x_{02})=h-t_1
]
and asserts that the right side is nonzero because the two incidence **score slots** are distinct.

If those score slots can collide, the nonzero cubic-difference fibre theorem no longer applies.

At zero difference,
[
P(x)=P(y),
]
distinct roots can occur. For a depressed cubic,
[
P(x)-P(y)
=
(x-y)(x^2+xy+y^2+kappa),
]
so the off-diagonal zero-score pairs lie on
[
oxed{x^2+xy+y^2+kappa=0.}
	ag{10}
]

This has only (O(n)) actual pairs, but that is a full factor (n), not the (M^{o(1)}) fibre used by the three-scalar theorem.

Therefore the current proof cannot simply replace “twelve-score-distinct” by “twelve roots distinct”.

---

## 7. What the original support theorem actually proved

The historical support branch explicitly separates two notions.

### Hereditary-private

The four edge witness-class sets (W(d(e))) are pairwise disjoint.

This is enough for the long-cycle extraction and for hollowness of the four-position tetrahedron.

### Fully anchor-private

In addition:

- the four graph anchor scores occupy distinct reflection classes;
- every edge witness-class set avoids every graph anchor class.

The support note states that these conditions together give twelve distinct actual scores for every witness choice.

It also proves that anchor-collision edges/rectangles can be discarded **inside the auxiliary dense-box extraction** at the local sparsity stage.

That is not the same as a global target-scale upper for all short (C_4) codes carrying anchor collisions.

So the later C4 branch has inherited a stronger short gate without yet paying its complement globally.

---

## 8. Correct scope of the current C4 recovery

The valid statement is

[
oxed{
	ext{fully anchor-private / twelve-score-distinct hollow C4}
+
(h,t_1,t_2)
Longrightarrow
M^{o(1)}
	ext{ full lifts}.
}
	ag{11}
]

It is not yet

[
oxed{
	ext{arbitrary hereditary-private hollow C4}
+
(h,t_1,t_2)
Longrightarrow
M^{o(1)}.
}
]

Accordingly the degree-square reduction
[
mathcal I_2^{m hp}(U)
le
M^{o(1)}
sum_{h:R_hge U/sqrt n}d_U(h)^2
]
is currently proved only for the twelve-score-distinct subfamily unless the anchor-collision sector is separately bounded.

---

## 9. Exact successor for the missing sector

The remaining short branch should be split before applying three-scalar recovery.

### A. Twelve-score-distinct sector

Use the current three-scalar / centered degree-square machinery unchanged.

### B. Anchor-score collision sector

At least one graph anchor score is a complementary witness score on a cross edge.

This gives an exact six-/seven-root algebraic identification. The support note already derives strong local incidence bounds for such edges inside dense boxes.

The missing theorem is a **global short-code upper** for this collision sector at scale
[
M^{o(1)}nU^2.
]

Potential routes:

1. exploit the exact anchor=witness equation to remove one root globally;
2. use the off-diagonal equal-score conic (10) when the collision produces a zero score-difference step;
3. combine the collision with one high rooted-book / switched-level condition;
4. show the collision sector is already a previously paid tangent/score-degeneracy lane.

Until one of these is proved, the three-scalar C4 reduction has a genuine coverage gap.

---

## 10. Verifier verdict

**SURVIVES**

- hollow translation tetrahedron for hereditary-private rectangles;
- fully anchor-private strengthening;
- three-scalar (M^{o(1)}) recovery on a twelve-score-distinct lift;
- subsequent centered degree-square reduction on that sector.

**COUNTERMODEL**

The fixture (1)--(8) is hereditary-private and hollow but has no twelve-score-distinct lift.

**LIVE**

Pay the anchor/witness score-collision short (C_4) sector globally before claiming the three-scalar reduction for all hereditary-private rectangles.


---

## 11. Global-proof repair: use the already-proved fully anchor-private short gate

The counterexample above invalidates the **notation-level** implication
[
mathcal I_2^{m hp}
Longrightarrow
	ext{twelve-score-distinct lift}.
]

It does **not** create a new unavoidable global short branch.

The historical support theorem
`support-hereditary-private-rectangles-two-arc-blockers.md`
proves a stronger branch split:

> the short-rectangle hypothesis used to trigger the long fully induced
> extraction may be strengthened to require fully anchor-private rectangles,
> with the same target-scale short budget.

Concretely, one may require simultaneously:

1. the four graph anchor scores lie in pairwise distinct reflection classes;
2. the full witness-class set (W(d(e))) of every edge avoids every anchor class;
3. the four edge witness-class sets are pairwise disjoint.

The support theorem proves that if this **stronger** short family is target-scale, the same long induced-necklace extraction still follows. It does not need a bound for the discarded anchor-collision rectangles.

On the complementary branch where the stronger short family is super-target, every witness choice has twelve distinct actual scores. Therefore the C4 machinery may legally choose a canonical twelve-score-distinct lift.

Hence the global proof can be repaired by changing the short branch definition:

[
oxed{
mathcal I_2^{m fa}(U)
:=
	ext{fully anchor-private short C4 count}
}
]
instead of using all hereditary-private
[
mathcal I_2^{m hp}(U).
]

Then the dichotomy is

[
oxed{
mathcal I_2^{m fa}(U)
lesssim nU^2
Rightarrow
	ext{long induced branch},
}
]

[
oxed{
mathcal I_2^{m fa}(U)
gg nU^2
Rightarrow
	ext{twelve-score-distinct C4 branch}.
}
]

So the anchor-collision complement need not be paid separately.

---

## 12. Corrected verdict

**COUNTERMODEL REMAINS VALID**

Hereditary-private/hollow does not imply twelve-score-distinct.

**BUT GLOBAL ROUTING SURVIVES**

The repository already has a stronger fully anchor-private rectangle gate sufficient for the long extraction.

Therefore the necessary repair is:

- restate every later three-scalar / hollow-twelve-root C4 theorem on
  (mathcal I_2^{m fa}), or explicitly import the fully anchor-private gate;
- do not claim it for all (mathcal I_2^{m hp}).

Under that scope correction, the three-scalar recovery remains a valid global contradiction branch and the anchor-collision fixture is routed to the alternate long-extraction side rather than becoming a new residual.
