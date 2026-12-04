# General private necklaces: two book marks plus alternating local labels propagate both true rosters

**Branch:** `research/main-general-induced-necklace-code-budget`  
**Date:** 2026-12-04  
**Status:** PROVED exact multi-center encoding. The unrestricted code budget remains OPEN only on a stronger adjacent-high-book / broad-label residual.

This note combines two already-proved pieces without changing their order of
exposure:

1. two adjacent rooted-book marks determine the first true root pair on the
   opposite translated roster; and
2. a fixed source witness chord together with one exact local triangle label
   has only (M^{o(1)}) physical continuations.

The combination removes the remaining free-root-roster factor after startup.
After three initial roots on one shore and two adjacent rooted-book marks are
fixed, the two true rosters propagate alternately from exact local labels.

No residue model, surrogate root, deleted-working-graph hole, or new weight is
introduced.

## 1. Exact orientation

Write
[
X_i=P(a_i),qquad Y_i=P(b_i),qquad iinmathbf Z/ellmathbf Z,
]
and
[
d_{2i}=t-X_i+Y_i,qquad
d_{2i+1}=t-X_{i+1}+Y_i .
]
Put
[
H_i=X_{i+1}-X_i.
]
Thus the rooted proper book on the (X)-shore pair
((a_{i+1},a_i)) contains the diagonal mark
[
m_i:=d_{2i},
]
and its companion mark is
[
d_{2i+1}=m_i-H_i.
]

Let
[
e_j=(v_j,u_j)
]
be the selected actual endpoint-private witness chord on (d_j), with
[
J_j=u_j-v_j,qquad Q_j=u_j^2-v_j^2.
]
For the physical shore chord (g_j), use the convention of
`support-general-private-necklace-local-triangle-label-word.md`, so
[
d_{j+1}=d_j+d(g_j).
]
The exact local label is
[
lambda_j=(alpha_j,eta_j),
]
where
[
alpha_j=J_{j+1}-J_j-J(g_j),qquad
eta_j=Q_{j+1}-Q_j-Q(g_j).
]

On the private branch, fixing (e_j) and (lambda_j) leaves only
(M^{o(1)}) possibilities for the pair
[
(e_{j+1},g_j).
	ag{1}
]

## 2. Two adjacent (X)-book marks determine the opposite-roster base

Fix three consecutive actual (X)-roots
[
(a_0,a_1,a_2)
]
and two adjacent rooted-book marks
[
m_0inmathcal B(a_1,a_0),qquad
m_1inmathcal B(a_2,a_1).
]

Normalize
[
h_i=X_i-X_0,qquad g_i=Y_i-Y_0.
]
Since
[
m_i=z-h_i+g_i,
]
we have
[
Y_1-Y_0
=
g_1-g_0
=
(m_1-m_0)+(h_1-h_0).
	ag{2}
]
The right side is nonzero because the true (Y)-roster is simple. Hence the
ordered physical pair ((b_1,b_0)) has at most
[
r(Y_1-Y_0)le M^{o(1)}
	ag{3}
]
possible lifts.

After one such lift is chosen,
[
t=m_0+X_0-Y_0
	ag{4}
]
is the genuine original scalar.

The two book marks also fix the four cycle scores
[
d_0=m_0,quad d_1=m_0-H_0,quad
d_2=m_1,quad d_3=m_1-H_1.
]
Every one of these nonzero scores has only (M^{o(1)}) actual witness lifts.
Thus, after the startup data
[
(a_0,a_1,a_2;m_0,m_1)
	ag{5}
]
are fixed, the physical prefix
[
b_0,b_1,quad e_0,e_1,e_2,e_3,quad t
	ag{6}
]
is determined with only (M^{o(1)}) ambiguity.

## 3. One odd label gives the next (Y)-root

Suppose for some (ige1) that
[
a_0,ldots,a_{i+1},qquad
b_0,ldots,b_i,qquad
e_0,ldots,e_{2i+1}
]
have already been exposed.

The transition
[
j=2i+1
]
goes from (e_{2i+1}) to the next diagonal witness (e_{2i+2}), and its
physical shore chord is
[
g_{2i+1}=(b_i,b_{i+1}).
]
Fixing the exact label
[
lambda_{2i+1}
]
and applying (1) determines
[
(e_{2i+2},g_{2i+1})
]
with only (M^{o(1)}) ambiguity. Therefore it determines the next actual
root
[
b_{i+1}
	ag{7}
]
and the next diagonal score
[
m_{i+1}=d_{2i+2}.
	ag{8}
]

The required membership
[
m_{i+1}inmathcal B(a_{i+2},a_{i+1})
]
when (a_{i+2}) is already known is only a filter. Its companion witness on
[
d_{2i+3}=m_{i+1}-H_{i+1}
]
has at most (M^{o(1)}) possible lifts.

## 4. The following even label gives the next (X)-root

Now suppose (a_{i+2}) has not yet been exposed. The even transition
[
j=2i+2
]
has physical shore chord
[
g_{2i+2}=(a_{i+2},a_{i+1})
]
with the fixed role convention.

Once (e_{2i+2}) is known, fixing
[
lambda_{2i+2}
]
again invokes (1) and determines
[
(e_{2i+3},g_{2i+2})
]
with only (M^{o(1)}) ambiguity. Hence it determines the next actual
(X)-root
[
a_{i+2}.
	ag{9}
]

Thus, after the startup (5), the two physical rosters are generated
alternately by the exact local labels:
[
lambda_3ightsquigarrow b_2,qquad
lambda_4ightsquigarrow a_3,qquad
lambda_5ightsquigarrow b_3,qquad
lambda_6ightsquigarrow a_4, ldots
	ag{10}
]

The final two transitions are closure tests against the already exposed
roots (a_0,b_0); they introduce no new free root.

## 5. Exact adaptive-menu theorem

Let the startup indices be (0,1). After fixing
[
(a_0,a_1,a_2;m_0,m_1),
]
the genuinely free continuation labels are
[
lambda_3,lambda_4,ldots,lambda_{2ell-3},
]
a total of
[
2ell-5
]
labels.

If at the moment it is exposed the exact label (lambda_j) belongs to a
genuinely supplied prefix-measurable menu of size (K_j), then
[
oxed{
#{	ext{private normalized codes over the fixed startup}}
ll
M^{o(1)}
prod_{j=3}^{2ell-3}K_j .
}
	ag{11}
]

Consequently, if
[
B_{10}:=B_{a_1,a_0},qquad
B_{21}:=B_{a_2,a_1},
]
then after summing the two startup marks,
[
oxed{
#{	ext{private codes over fixed }(a_0,a_1,a_2)}
ll
M^{o(1)}
B_{10}B_{21}
prod_{j=3}^{2ell-3}K_j .
}
	ag{12}
]

Cyclically the same statement holds starting from any three consecutive
roots on either physical shore.

All original conditions remain filters throughout:

- the scalar must satisfy (R_tasymp U);
- all selected witnesses remain endpoint-private;
- the two root rosters remain simple;
- every off-cycle corner is missing from the full original difference set;
- and all rooted-book conditions on both shores are retained.

## 6. Natural-degree consequence

Write
[
d=U/n.
]
Suppose on a retained almost-regular physical carrier, after startup, every
prefix-measurable local-label menu has size
[
K_jle M^{o(1)}d.
	ag{13}
]
Then (12) gives
[
#{	ext{codes over fixed }(a_0,a_1,a_2)}
ll
M^{o(1)}
B_{10}B_{21}d^{2ell-5}.
	ag{14}
]

Summing the initial triple over at most (n^3) choices, the target
[
M^{o(1)}n^3d^{2ell-2}
]
is reached whenever
[
oxed{
B_{a_1,a_0}B_{a_2,a_1}
le
M^{o(1)}d^3.
}
	ag{15}
]

Thus, on any carrier for which the post-startup menus are genuinely at the
physical degree scale, the only unclosed sector may be assumed to satisfy
[
oxed{
B_{a_{i+1},a_i}B_{a_{i+2},a_{i+1}}
>
M^{-o(1)}d^3
}
	ag{16}
]
for every adjacent pair after cyclic re-rooting, and similarly on the
opposite shore.

This is stronger than the earlier two-book-light threshold in the lower and
middle hard ranges whenever (13) is available.

## 7. Why (13) is a physical statement, not a formal label bound

After (4), the scalar (t) and the current physical graph anchor are known.
On an actual degree-bucket / almost-regular piece, choosing the next physical
cycle edge gives at most the true bucket degree many possibilities. Each
nonzero edge score has only (M^{o(1)}) witness lifts, and the exact local
label is then determined.

Hence on such a retained carrier
[
K_jle M^{o(1)}Delta_j,
	ag{17}
]
where (Delta_j) is the relevant **physical** row/column degree bound of
that same piece. If the piece has (Delta_jll M^{o(1)}d), then (13)
follows.

For arbitrary codes in the full hard graph, one may not replace
(Delta_j) by the average (d). The theorem is therefore a legal
replacement closure for the almost-regular extracted long branch, and a
degree-sensitive interface for the unrestricted code tally.

## 8. New residual

After this insertion, the long branch is no longer allowed to spend one free
root at each remaining column.

A surviving counterfamily on an almost-regular degree-(d) carrier must be
simultaneously:

1. adjacent-high-book on both translated rosters, with the pair threshold
   (16);
2. broad in the exact local triangle labels after startup;
3. compatible with one shared witness chain;
4. full-support hollow at every turn; and
5. supported on the original (R_tasymp U) scalar weights.

The next useful estimate is therefore a **three-center adjacent-high-book
inverse**: prove that (16) on every adjacent pair forces either a paid private
(C_4), a switched scalar family controlled by the original (R_	au)
weights, or a bounded-degree characteristic-zero carrier.

A proof that returns to (n) choices for every unexposed opposite-roster
root has discarded the new propagation.
