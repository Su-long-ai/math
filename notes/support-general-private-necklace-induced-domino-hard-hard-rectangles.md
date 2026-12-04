# General private necklaces: parallel three-transition blocks are six-direction hard-hard rectangles with four inherited holes

**Branch:** `research/main-general-induced-necklace-code-budget`  
**Date:** 2026-12-04  
**Status:** PROVED exact score-level multi-position reduction. The unrestricted code budget remains OPEN.

This note combines the true three-transition full-label block, parallel-chain
pairing, the hard-hard rectangle kernel, and the two genuine missing corners
of the long induced necklace.

The result is stronger than saying that the long and short branches are
"analogous":

> a pair of parallel true three-transition chains is simultaneously a
> hard-hard transition rectangle in every one of the six interval directions
> of the block, while four explicitly translated scores are absent from the
> full original difference support.

Thus the long residual lands inside a **six-direction labeled rectangle
intersection with an induced-domino hole mask**.  The bare Singer/perfect-
difference saturation of the short score kernel is unavailable on this
carrier because it has no holes.

No claim of the missing (n^{-1}) saving is made here.

## 1. One rainbow three-transition block

Use the actual witness score stream
[
d_j=P(u_j)-P(v_j)
]
on the private long necklace and write
[
A=D_0=d_1-d_0,qquad
B=D_1=d_2-d_1,qquad
C=D_2=d_3-d_2.
	ag{1}
]

After the true-edge-mark rainbow refinement, the four scores
[
d,quad d+A,quad d+A+B,quad d+A+B+C
	ag{2}
]
are pairwise distinct, where (d=d_0).

Put
[
P_{A,B,C}:={0,A,A+B,A+B+C}.
	ag{3}
]

Broad exact full-label support for this cubic increment word forces all six
nonzero interval differences
[
oxed{
A, B, C, A+B, B+C, A+B+C
}
	ag{4}
]
into the corresponding original high-(R) superlevel.

## 2. The two inherited holes are exact score translates

Take the canonical physical startup
[
X_0-Y_0-X_1-Y_1-X_2.
]
With the orientation in (1), the four represented cycle-edge scores are
exactly (2).

The two skipped cross edges of this length-four path have scores
[
d+B
	ag{5}
]
and
[
d+A+C.
	ag{6}
]

Because the long cycle is induced in the **full original** score graph,
[
oxed{
d+B
otin V,qquad d+A+C
otin V,
}
	ag{7}
]
and both are nonzero by the original cross-pair preparation.

Thus one three-transition chain is a score-level induced domino:
[
oxed{
d+P_{A,B,C}subset V,
qquad
d+{B,A+C}subset V^c.
}
	ag{8}
]

The statement is about the full original cubic difference support, not a
working-subgraph deletion.

## 3. Pair two parallel chains

Now fix the same cubic increment word ((A,B,C)) and take two canonical
true chains from distinct exact full-label words, with initial scores
[
d,qquad d'=d+Delta,
qquad Delta
e0.
	ag{9}
]

A good pair in the parallel-chain theorem is root-disjoint.  It therefore
produces four endpoint-disjoint same-level records at exact scalar
(Delta).

At score level, both translated dominoes survive:
[
d+P_{A,B,C}subset V,
qquad
d+Delta+P_{A,B,C}subset V,
	ag{10}
]
while
[
oxed{
d+{B,A+C}subset V^c,
qquad
d+Delta+{B,A+C}subset V^c.
}
	ag{11}
]

So the pair carries four genuine global holes.

## 4. Multi-position correlation

Let
[
L:=|r|_infty=M^{o(1)}
]
on nonzero cubic differences.

For a fixed cubic word, let (N(d)) be the number of selected canonical
chains with initial score (d).  Before any privacy or lower-moment
restriction,
[
N(d)
le
prod_{pin P_{A,B,C}} r(d+p).
	ag{12}
]

The induced holes give the sharper legal upper
[
oxed{
N(d)
le
mathbf 1_{V^c}(d+B)
mathbf 1_{V^c}(d+A+C)
prod_{pin P_{A,B,C}} r(d+p).
}
	ag{13}
]

For one displacement (Delta), let
[
Pi(Delta)
:=
#{(mathcal C,mathcal C'):
d_0(mathcal C')-d_0(mathcal C)=Delta}
	ag{14}
]
for ordered selected chain pairs.  Then
[
Pi(Delta)lesum_d N(d)N(d+Delta).
	ag{15}
]

Combining (13) on both chains,
[
oxed{
egin{aligned}
Pi(Delta)
le
sum_d&
prod_{pin P_{A,B,C}}
r(d+p)r(d+Delta+p)\
&	imes
mathbf 1_{V^c}(d+B)
mathbf 1_{V^c}(d+A+C)\
&	imes
mathbf 1_{V^c}(d+Delta+B)
mathbf 1_{V^c}(d+Delta+A+C).
end{aligned}
}
	ag{16}
]

This is the exact score projection of the parallel long-block carrier.

## 5. Every pair of block positions gives a hard-hard rectangle kernel

Take any two distinct
[
p,p'in P_{A,B,C}
]
and put
[
D=p'-p
e0.
	ag{17}
]

Discarding the other two represented positions in (16) by
(rle L), but retaining all four holes if desired, gives
[
Pi(Delta)
le
L^4
sum_d
r(d+p)r(d+p')
r(d+Delta+p)r(d+Delta+p').
	ag{18}
]

After translating (q=d+p), the sum is exactly the main short-branch
hard-hard rectangle kernel
[
mathcal R(D,Delta)
=
sum_q
r(q)r(q+D)r(q+Delta)r(q+D+Delta).
	ag{19}
]

Therefore
[
oxed{
Pi(Delta)
le
M^{o(1)}
min_{Dinmathcal D(A,B,C)}
mathcal R(D,Delta),
}
	ag{20}
]
where
[
oxed{
mathcal D(A,B,C)
=
{A,B,C,A+B,B+C,A+B+C}.
}
	ag{21}
]

So one parallel long-block pair belongs simultaneously to **six** exact
hard-hard rectangle directions.

## 6. Popular pair displacement is itself an original high-R scalar

The rectangle kernel is symmetric in its two directions:
[
mathcal R(D,Delta)=mathcal R(Delta,D).
]
Using (rle L),
[
mathcal R(D,Delta)
le
L^2 R_Delta
	ag{22}
]
and likewise
[
mathcal R(D,Delta)le L^2R_D.
]

Hence (20) implies
[
oxed{
R_Delta
ge
M^{-o(1)}Pi(Delta).
}
	ag{23}
]

Thus any displacement supporting polynomially many parallel chain pairs is
automatically a genuine popular original scalar.  This statement uses the
actual pair multiplicity, not merely the existence of a common-level bundle.

Likewise, if a fixed (Delta) supports (Pi(Delta)) pairs, then for every
one of the six interval directions,
[
oxed{
mathcal R(D,Delta)
ge
M^{-o(1)}Pi(Delta),
qquad
Dinmathcal D(A,B,C).
}
	ag{24}
]

## 7. Exact induced-domino rectangle kernel

It is useful to name the full right side of (16):
[
oxed{
egin{aligned}
mathcal R_{m dom}(A,B,C;Delta)
:=
sum_d&
prod_{pin P_{A,B,C}}
r(d+p)r(d+Delta+p)\
&	imes
prod_{epsilonin{0,Delta}}
mathbf 1_{V^c}(d+epsilon+B)
mathbf 1_{V^c}(d+epsilon+A+C).
end{aligned}
}
	ag{25}
]

Then
[
oxed{
Pi(Delta)le mathcal R_{m dom}(A,B,C;Delta).
}
	ag{26}
]

For each (Dinmathcal D(A,B,C)),
[
mathcal R_{m dom}(A,B,C;Delta)
le
M^{o(1)}mathcal R(D,Delta).
	ag{27}
]

The unrestricted hard-hard kernel forgets the four hole indicators in (25).
That loss is exactly where the perfect-difference/Singer score model enters.
On the present long carrier, those indicators are mandatory.

## 8. Sum over the pair displacement

Let
[
F_{A,B,C}(d)
:=
mathbf 1_{V^c}(d+B)
mathbf 1_{V^c}(d+A+C)
prod_{pin P_{A,B,C}}r(d+p).
	ag{28}
]

Then
[
mathcal R_{m dom}(A,B,C;Delta)
=
sum_dF_{A,B,C}(d)F_{A,B,C}(d+Delta).
	ag{29}
]

Consequently
[
oxed{
sum_Delta
mathcal R_{m dom}(A,B,C;Delta)
=
left(sum_dF_{A,B,C}(d)ight)^2.
}
	ag{30}
]

This identity is only a ledger; positivity alone gives no saving.  Its value
is that the long parallel-pair problem is now an autocorrelation of a
**physically induced, four-represented/two-missing cubic score pattern**,
rather than the unrestricted rectangle weight.

## 9. Relation to the current unified P0

The main short branch is the superwide labeled hard-hard rectangle sector.
The long top branch can now be inserted into the same object with three
additional restrictions:

1. the same (Delta) must work simultaneously for the six hard directions
   in (21);
2. the four missing translates in (11) are genuine holes in the full
   original support;
3. the physical realizations across the four represented positions form one
   shared endpoint-private witness chain and, on the bank-first carrier, use
   the same globally root-injective native-prime root set.

Therefore a future labeled hard-hard rectangle theorem need not treat the
long branch separately if it is stable under these restrictions.

Conversely, proving an unlabeled upper for (mathcal R(D,Delta)) and
discarding (11), (21), and the shared chain simply returns to the known
one-power obstruction.

## 10. Successor

The sharp next target on this branch is a **connector/label-preserving
induced-domino rectangle theorem**:

> on the superwide bank-first carrier, obtain a fixed-power saving for
> (mathcal R_{m dom}(A,B,C;Delta)) after resolving at least one genuine
> local moment / B09 / Cayley label, or force a bounded-degree
> characteristic-zero carrier.

The score-only Singer obstruction is no longer a model for (25); a remaining
countermodel must reproduce the real cubic labels while supporting the four
full-support holes.
