# General private necklaces: rainbow true edge scores remove every proper partial-sum return

**Branch:** `research/main-general-induced-necklace-code-budget`  
**Date:** 2026-12-04  
**Status:** PROVED refinement of the paid-(C_4) exact-length private-cycle extraction. The unrestricted code budget remains OPEN.

The exact-length private long-cycle theorem already uses a local edge-conflict
lemma to make the chosen complementary witnesses root-disjoint and, if
desired, to separate ordinary defects.  One more conflict can be inserted at
no exponent cost:

[
oxed{	ext{two working edges conflict when their true cubic edge marks are equal.}}
]

At one fixed scalar (t) this conflict is matching-like on both shores.
Consequently the selected (2k)-cycles may be required to have all
(2k) actual represented edge marks pairwise distinct.

For the full transition word this has an immediate consequence: every proper
partial cubic sum is nonzero.  Hence the new three-transition
full-label/high-(R)-clique bridge has **no short-return branch** on the
private long-necklace carrier.

## 1. True mark of one physical edge

At fixed nonzero scalar (t), a physical edge of the original bipartite
score graph is

[
e=(X,Y),qquad c(e):=t-X+Yin V.
	ag{1}
]

This is the actual cubic difference mark of the edge.  A selected
complementary witness pair ((u,v)) satisfies

[
c(e)=P(u)-P(v).
	ag{2}
]

No auxiliary colour is introduced.

## 2. Equal-mark edges have local conflict parameter one

Fix a left vertex (X) and an integer mark (c).  Equation (1) determines

[
Y=c-t+X
	ag{3}
]

uniquely.  Thus at most one edge incident to (X) has mark (c).

Likewise, for fixed right vertex (Y) and mark (c),

[
X=t+Y-c
	ag{4}
]

is unique.  Hence at most one edge incident to (Y) has mark (c).

Therefore, if two working edges are declared conflicting exactly when

[
c(e)=c(e'),
	ag{5}
]

then for any fixed edge (e), fixed opposite graph vertex and either
orientation there is at most one incident edge (e') conflicting with (e).

So this extra symmetric edge-edge conflict has the same Janzer local
parameter

[
oxed{D_{m mark}=1}
	ag{6}
]

in both orientations.

## 3. Insert it into the existing private-cycle extraction

The proof of
`support-few-rectangles-private-long-induced-necklaces.md` applies the
Janzer conflict estimate on each almost-regular piece with an existing local
parameter

[
D_{m conf}
le
M^{o(1)}(1+|mathcal D_t|)
	ag{7}
]

coming from witness-root intersection and the optional ordinary-defect menu.

Adjoining the equal-mark conflict changes this only to

[
D_{m conf}'
le
D_{m conf}+1
=
M^{o(1)}(1+|mathcal D_t|).
	ag{8}
]

All density inequalities and the bad-homomorphism estimate are therefore
unchanged at exponent level.  In particular, on the same paid-(C_4)
fixed-power branch and with the same choice of sufficiently large fixed
(k), a positive proportion of the previously retained homomorphism mass
still yields cycles which are simultaneously

- injective;
- induced in the full original (Gamma_t);
- endpoint-private in their actual witness roots;
- compatible with the optional ordinary-defect conflict menu; and
- **rainbow in the true integer edge mark (c(e))**.

Thus the selected cycle may be required to satisfy

[
oxed{
c(e_0),c(e_1),ldots,c(e_{2k-1})
	ext{ pairwise distinct.}
}
	ag{9}
]

All full-support holes, both common translated rosters and the original
(R_t)-dyad are unchanged.

## 4. Full-transition partial sums are automatically distinct

Write the actual witness score on cycle edge (j) as

[
d_j=c(e_j),
	ag{10}
]

and the full transition label as

[
L_j=Xi_{j+1}-Xi_j,qquad
D_j=[L_j]_3=d_{j+1}-d_j.
	ag{11}
]

For a consecutive block starting at edge (s), put

[
p_0=0,qquad
p_r=sum_{a=0}^{r-1}D_{s+a}
quad(1le rle m).
	ag{12}
]

Then exactly

[
d_{s+r}=d_s+p_r.
	ag{13}
]

If (0le r<r'le m<2k) and (p_r=p_{r'}), equation (13) gives

[
d_{s+r}=d_{s+r'},
]

contradicting the rainbow property (9).  Hence

[
oxed{
p_0,p_1,ldots,p_m
	ext{ are pairwise distinct for every proper block }m<2k.
}
	ag{14}
]

The only forced collision is the full cyclic closure
(p_{2k}=p_0=0), which is not used as a proper local block.

## 5. The three-transition high-(R) bridge becomes unconditional on this carrier

For (m=3), the partial sums are

[
0,quad D_0,quad D_0+D_1,quad D_0+D_1+D_2.
	ag{15}
]

The main-integrator block theorem
`integrator-full-label-block-high-r-clique.md` states that broad exact
full-label support at fixed cubic increment word either has a collision among
(15), or makes the distinct partial sums an original scalar high-(R)
(K_4).

Equation (14) removes the collision alternative on the present private
long-cycle carrier.  Therefore, if a three-transition block has exact
full-label support (K), then

[
oxed{
R_{q-q'}ge M^{-o(1)}K
quad
	ext{for all six distinct pairs }
q,q'in
{0,D_0,D_0+D_1,D_0+D_1+D_2}.
}
	ag{16}
]

There is no separate backtrack/reflection/short-return lane to pay for these
extracted long cycles.

## 6. Startup holes give an additional exact six-offset pattern

For the canonical four-edge startup

[
X_0-Y_0-X_1-Y_1-X_2
]

put

[
A=D_0=-H_0,qquad
B=D_1=G_1,qquad
C=D_2=-H_1.
	ag{17}
]

The four represented witness scores are

[
d_0+{0,A,A+B,A+B+C}.
	ag{18}
]

Because the long cycle is induced in the **full original** graph, the two
cross edges skipped by this length-four path are genuinely absent.  Their
scores are

[
t-X_0+Y_1=d_0+B,
	ag{19}
]

and

[
t-X_2+Y_0=d_0+A+C.
	ag{20}
]

Hence every true startup simultaneously satisfies the six-offset pattern

[
oxed{
egin{aligned}
&d_0, d_0+A, d_0+A+B, d_0+A+B+Cin V,\
&d_0+B, d_0+A+C
otin V .
end{aligned}
}
	ag{21}
]

The two missing scores are nonzero by the original cross-pair preparation.

Together with (16), the surviving broad startup is therefore not merely an
abstract scalar (K_4): it is an original high-(R) (K_4) carried by
four true represented translates while the two complementary cross
translates in (21) are genuine global holes.

## 7. Updated successor

The long private branch may now be handed to the short positive machinery in
a stricter form:

[
oxed{
	ext{broad three-transition full labels}
Longrightarrow
	ext{high-}R K_4
+
	ext{two inherited full-support holes}.
}
	ag{22}
]

In parallel, the main-integrator parallel-chain theorem turns the same broad
support into many endpoint-disjoint four-record common-level bundles.

Thus the next useful theorem should exploit one of the two inherited pieces
that an abstract high-(R) clique does not remember:

1. the two exact hole translates (19)--(20); or
2. the common-level four-record bundle produced by a parallel pair.

A proof that drops both features returns to the already-known one-power
(C_4) / PGL2 gap.
