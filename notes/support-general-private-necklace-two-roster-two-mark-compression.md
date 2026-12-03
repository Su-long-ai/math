# General private necklaces: two book marks determine the opposite translated-roster base

**Branch:** `research/main-general-induced-necklace-code-budget`  
**Date:** 2026-12-04  
**Status:** PROVED two-roster compression. The unrestricted code budget remains OPEN.

The rooted-book trace encodes a private necklace by one actual (X)-root
roster and one rooted-book mark in every column.  That encoding is exact but
does not yet use the fact that the reconstructed (g)-roster must itself be
one common translate of the **same true cubic root set**.

Keeping that second translated roster gives a simple but useful compression:

> after the (X)-root roster is fixed, any two distinct rooted-book marks
> determine the base of the (Y)-roster with only (M^{o(1)}) ambiguity;
> every remaining column then costs at most one actual (Y)-root, hence at
> most (n), rather than its full rooted-book size.

No residue model, surrogate root, or deleted-working-graph hole is used.

## 1. Exact setup

Use the exact private necklace orientation
[
X_i=P(a_i),qquad Y_i=P(b_i),qquad iinmathbf Z/ellmathbf Z,
]
with all (a_i)'s distinct and all (b_i)'s distinct.  Normalize
[
h_i=X_i-X_0,qquad g_i=Y_i-Y_0,qquad h_0=g_0=0,
]
and
[
z=t-X_0+Y_0.
]
The represented diagonal cycle mark is
[
d_i=z-h_i+g_i.
	ag{1}
]
Endpoint privacy gives the rooted proper-book membership
[
d_iinmathcal B(a_{i+1},a_i),
qquad
B_i:=B_{a_{i+1},a_i}.
	ag{2}
]

The original hard-(U) condition, every full-support missing corner, the
private witness roots and the (Y)-shore rooted-book conditions remain
filters below.

## 2. Two marks determine one genuine nonzero (Y)-secant

Fix the complete ordered (X)-root roster
[
(a_0,ldots,a_{ell-1})
]
and choose two distinct column indices (p
e q).

From (1),
[
g_q-g_p
=
(d_q-d_p)+(h_q-h_p).
	ag{3}
]
But physically
[
g_q-g_p
=
Y_q-Y_p
=
P(b_q)-P(b_p).
	ag{4}
]
Since the (Y)-root roster is simple,
[
b_q
e b_p,
]
so the integer in (3) is nonzero.

Therefore, after the two exact marks (d_p,d_q) are fixed, the ordered
physical pair
[
(b_q,b_p)
]
has at most
[
r(g_q-g_p)le L=M^{o(1)}
	ag{5}
]
possible lifts.

This is the only place where the opposite translated-roster base is paid.

## 3. Every remaining column costs at most one actual (Y)-root

Fix one of the lifts ((b_q,b_p)).  For every remaining index
[
i
otin{p,q},
]
choose the actual root (b_iin A).  Once (b_i) is chosen,
[
g_i-g_p=P(b_i)-P(b_p)
]
is fixed, hence (1) determines the corresponding mark uniquely:
[
oxed{
d_i
=
d_p-(h_i-h_p)+P(b_i)-P(b_p).
}
	ag{6}
]

For the resulting tuple to be a private necklace one still has to check:

- (d_iinmathcal B(a_{i+1},a_i));
- all selected witnesses are endpoint-private;
- the (b_i)'s are distinct;
- the entire off-cycle grid has the genuine full-support holes;
- the reconstructed scalar lies in the original (U)-dyad;
- all (Y)-shore rooted-book constraints hold.

Every item only deletes choices from (6).  Thus each remaining column costs
at most (n), not (B_i).

Consequently, for the fixed (X)-root roster and fixed pair of indices
(p
e q),
[
oxed{
#{	ext{private codes on this roster}}
ll
M^{o(1)},n^{ell-2}B_pB_q.
}
	ag{7}
]

Since the pair (p,q) may be chosen after the (X)-roster is known,
[
oxed{
#{	ext{private codes on this roster}}
ll
M^{o(1)},n^{ell-2}
min_{p
e q}B_pB_q.
}
	ag{8}
]

This is an actual two-roster improvement over the one-roster product
(prod_iB_i).

## 4. Global row-load-square interface

For a concrete global upper, take the adjacent columns (p=0,q=1).
Then
[
B_0=B_{a_1,a_0},
qquad
B_1=B_{a_2,a_1}.
]
Sum (7) over all ordered (X)-root rosters.  The unused
(a_3,ldots,a_{ell-1}) cost at most (n^{ell-3}).  Hence for every
(ellge3),
[
mathcal I_ell^{m priv}(U)
ll
M^{o(1)}n^{2ell-5}
sum_{a_0,a_1,a_2in A}
B_{a_1,a_0}B_{a_2,a_1}.
	ag{9}
]
The rooted-book matrix is symmetric, so with
[
S(a):=sum_{bin A}B_{a,b}
	ag{10}
]
we obtain
[
oxed{
mathcal I_ell^{m priv}(U)
ll
M^{o(1)}n^{2ell-5}
sum_{ain A}S(a)^2.
}
	ag{11}
]

Equation (11) is only an interface, not a claimed terminal: the global
row-load square has no (U)-dependence and can be large.  Its value is that
the entire long two-roster geometry has now been reduced to one concrete
rooted six-root load if that route is pursued.

## 5. A target-scale two-book-light sector

The pointwise form (8) yields a dyad-sensitive pruning without summing the
global row loads.

Put
[
d:=U/n
]
and define
[
oxed{
T_ell(U)
:=
n^{5-2ell}d^{2ell-2}.
}
	ag{12}
]

Call a private code **two-book-light on the (X)-roster** when its canonical
(X)-lift satisfies
[
min_{p
e q}B_pB_qle T_ell(U).
	ag{13}
]

There are at most (n^ell) ordered (X)-root rosters.  Applying (8),
[
egin{aligned}
#{	ext{two-book-light private codes}}
&ll
M^{o(1)}n^ell n^{ell-2}T_ell(U)\
&=
oxed{
M^{o(1)}n^3d^{2ell-2}.
}
end{aligned}
	ag{14}
]

Thus this entire sector is exactly at the requested code-budget scale.

After removing it, every unresolved private necklace may be assumed to obey
[
oxed{
B_pB_q>T_ell(U)
qquad
	ext{for every distinct pair }p,q
}
	ag{15}
]
on its canonical (X)-root roster.

The identical statement holds after interchanging the two shores.

## 6. What (15) means at high (U)

At the top hard scale
[
Uasymp n^2,qquad dasymp n,
]
the threshold becomes
[
oxed{
T_ell(U)asymp n^3
}
	ag{16}
]
for **every** (ellge3).

Hence a top-scale escaping long necklace has
[
B_pB_qgg M^{-o(1)}n^3
]
for every two different physical (X)-shore turns, and likewise on the
(Y)-shore.

In particular, if the rooted book sizes on one shore are ordered
[
B_{(1)}le B_{(2)}lecdotsle B_{(ell)},
]
then
[
B_{(1)}B_{(2)}>T_ell(U).
	ag{17}
]
Since trivially (B_{(2)}le n^2),
[
B_{(1)}>T_ell(U)/n^2,
	ag{18}
]
while
[
B_{(2)}>sqrt{T_ell(U)}.
	ag{19}
]

At (Uasymp n^2), every turn has (Bgg n^{1-o(1)}), and all but
possibly the smallest turn have
[
Bgg n^{3/2-o(1)}.
	ag{20}
]

So the genuine residual is not merely high in cyclic product: it is
simultaneously high at essentially every physical rooted turn on both
translated rosters.

## 7. Why the global row-load square alone is not a closure

The domination
[
B_{a,b}le R_{P(a)-P(b)}
]
gives
[
sum_aS(a)
le
sum_{a,b}R_{P(a)-P(b)}
ll
M^{o(1)}n^4,
	ag{21}
]
but this does not force a sufficiently small square sum.  In particular,
a regular high-load model can keep the one-center normalization loss already
isolated by the one-center startup no-go.

Therefore (11) must not be combined with a fictitious
(sum_aS(a)^2ll n^6) estimate.  Any useful improvement has to use at
least one of:

1. the original hard-(U) selection;
2. a second physical center/turn;
3. the full transition label ((Delta J,Delta Q,Delta P));
4. the genuine missing-corner condition;
5. switched scalar levels carrying their original (R_	au) weights.

## 8. Updated successor

The two-roster compression makes the high-(U) successor more rigid.

After paying the two-book-light sector, choose any two turns on one shore.
Their book marks already determine the opposite translated-roster base.
Therefore a further independent turn is a **true multi-center constraint**,
not another free book choice.

The next useful theorem should exploit three surviving high turns, for
example:

- prove a two-/three-center operator bound for their full transition labels;
- show that three large rooted books force a paid private (C_4) or
  characteristic-zero carrier;
- or switch one of the now-determined opposite-roster roots to a genuine
  alternate scalar and sum the resulting original (R_	au) weights.

This is strictly beyond the one-center normalization obstruction and retains
both actual translated rosters throughout.
