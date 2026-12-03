# C4 / ℓ=2: switch-closed minimal bad dyads and the four-star factorization

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** proved reduction and exact counting identities.  The full (ell=2) positive count remains OPEN.

This note continues
[`c4-l2-six-rooted-proper-books-three-level-core.md`](c4-l2-six-rooted-proper-books-three-level-core.md).
The first new point is a minimal-counterexample use of the three genuine
rectangle orientations.  The second is an exact four-star parameterization of
a twelve-root hollow lift.  Together they replace the weak switched-level
threshold (U^2/n^3), on a fixed-power counterexample, by three simultaneously
high positive levels and give an (M^{o(1)}n^2) fixed-three-level fibre.

No signed prime is transported through the switch.

## 1. Switch-closed oriented hollow lifts

Start with every hereditary-private (C_4) code and choose one canonical
twelve-score-distinct hollow lift, for example the lexicographically first
ordered lift.  Forget which of the three opposite-edge matchings was the
original one and adjoin all three orientations of this same selected lift.

Call the resulting set of oriented objects (mathscr H).

This enlargement costs at most a factor three at the code level.  It is
important that we keep the **same selected twelve roots** under reorientation;
we do not re-run a canonical-lift rule after switching.

For an oriented lift (C), let
[
	au(C)
e0
]
be the scalar attached to its chosen opposite-edge matching and write
[
R(C):=R_{	au(C)}.
]
The two nontrivial switches are bijections of (mathscr H), each of order
three together with the identity.  A switched orientation need not be
hereditary-private in that orientation.  This does not matter: membership in
(mathscr H) is defined orbitwise, and the twelve-root hollowness is
unchanged.

For a dyadic (U), put
[
H(U)=#{Cinmathscr H: Ule R(C)<2U}.
	ag{1}
]
A bound
[
H(U)ll M^{o(1)}nU^2
	ag{2}
]
is stronger than the required bound for the original private orientations,
up to a harmless constant/subpower lift multiplicity.

## 2. Minimal bad dyad forces both switched levels to be at least (U)

Work in the standard fixed-power contradiction regime.  Suppose for some
fixed (delta>0) that (2) fails by (n^delta) after all subpower losses.
Choose the **least dyadic** (U) for which
[
H(U)> C n^{1+delta}U^2
	ag{3}
]
with (C) a fixed sufficiently large bookkeeping constant.

By minimality, for every dyadic (V<U),
[
H(V)le C n^{1+delta}V^2.
]
Hence
[
sum_{V<U}H(V)
 le C n^{1+delta}sum_{jge1}(U/2^j)^2
 < rac{C}{3}n^{1+delta}U^2
 < rac13 H(U).
	ag{4}
]

Apply either one of the two switch bijections to the (H(U)) objects.
Its images are distinct oriented objects of (mathscr H).  Therefore fewer
than (H(U)/3) images can land in all lower dyads (V<U), by (4).  For each
switch, more than (2H(U)/3) objects have switched level with
[
R_{	au'}ge U.
]
Intersect the two subsets.  At least (H(U)/3) original orientations satisfy
simultaneously
[
oxed{
 R_{	au_0}asymp U,qquad
 R_{	au_1}ge U,qquad
 R_{	au_2}ge U .
}
	ag{5}
]

Thus on a fixed-power minimal bad core the old discard
(R_{	au_r}le U^2/n^3) is far from sharp: both companion positive levels
may be assumed no smaller than the original dyad.

This argument uses only positivity and the exact three-way switch.  It does
**not** assert that any prime dividing (	au_0) divides (	au_1) or
(	au_2).

The same minimal-bad core can be intersected with the six-rooted-book
pruning of the previous note.  Its (O(nU^2)) exceptional set is
(o(H(U))).  Hence every surviving selected edge pair also satisfies
[
|mathcal D_{a_{ij},b_{ij}}(v_j-v_i)|
  > cU/sqrt n
	ag{6}
]
for all six edges.

## 3. Block coordinates for a hollow lift

Let (S=P(A)) at the score-value level and write
[
r(d)=#{(s,s')in S^2:s-s'=d}.
]
The usual nonzero cubic chord divisor bound gives
[
r(d)le L=M^{o(1)}
qquad(d
e0),
	ag{7}
]
up to the bounded score multiplicities already present in the repository.

A hollow lift has four physical positions (v_0,ldots,v_3) and six block
offsets (b_{ij}=b_{ji}) such that
[
v_i-b_{ij}in S,qquad v_j-b_{ij}in S.
	ag{8}
]
At every physical vertex the three incident block offsets therefore have a
common translate into (S).

Subtract (b_{01}) from all six blocks and put
[
x=b_{02},qquad y=b_{03},
]
and define the three opposite-block differences by
[
t_0=b_{23}-b_{01},qquad
t_1=b_{13}-b_{02},qquad
t_2=b_{12}-b_{03}.
	ag{9}
]
Then
[
b_{01}=0,quad b_{02}=x,quad b_{03}=y,quad
b_{23}=t_0,quad b_{13}=x+t_1,quad b_{12}=y+t_2.
	ag{10}
]
These (t_r) are exactly the three genuine positive rectangle levels.

For integers (a,b), define the three-point translate count
[
T(a,b)
 =#{sin S:s, s-a, s-bin S}.
	ag{11}
]
The four physical vertices contribute respectively
[
egin{aligned}
&T(x,y),\
&T(y+t_2, x+t_1),\
&T(y+t_2-x, t_0-x),\
&T(x+t_1-y, t_0-y).
end{aligned}
	ag{12}
]
Conversely, choices in these four translate intersections reconstruct all
twelve incidence scores (v_i-b_{ij}).  Thus before the distinctness and
hollowness deletions, the exact number of score-level lifts with fixed
((t_0,t_1,t_2)) is
[
oxed{
sum_{x,y}
 T(x,y)T(y+t_2,x+t_1)
 T(y+t_2-x,t_0-x)
 T(x+t_1-y,t_0-y).
}
	ag{13}
]
The desired hollow twelve-distinct lifts form a subset of this count.

On the hollow domain all three blocks at one star are distinct.  Hence each
factor in (12) is at most (L).

## 4. Exact two-star correlation identity

The first two star factors have a useful exact convolution.  Expanding (11)
and changing variables gives
[
oxed{
sum_{x,y}T(x,y)T(y+t_2,x+t_1)
 =
sum_d r(d),r(d-t_1),r(d-t_2).
}
	ag{14}
]

Indeed write the first star as
[
s,quad A=s-x,quad B=s-yin S
]
and the second star base as (s+d).  Its other two scores become
[
A+d-t_1,qquad B+d-t_2.
]
For each fixed (d) the choices factor into the three pair counts on the
right of (14).

The possible zero arguments cause no loss.  Away from
(din{0,t_1,t_2}), use (7) on two factors and sum the third over all
(d).  Since
[
sum_d r(d)=|S|^2ll n^2,
]
and the at most three exceptional terms are also (M^{o(1)}n^2), (14)
implies
[
oxed{
sum_{x,y}T(x,y)T(y+t_2,x+t_1)
 ll M^{o(1)}n^2.
}
	ag{15}
]

## 5. Fixed three-level fibre is only (M^{o(1)}n^2)

On the hollow domain the last two factors in (13) are each at most (L).
Combining with (15),
[
oxed{
N_{m hollow}(t_0,t_1,t_2)
 ll M^{o(1)}n^2.
}
	ag{16}
]

This count is for actual twelve-score lifts, not merely normalized four
positions.  Root multiplicities over a score value are bounded and are
absorbed in (M^{o(1)}).

Thus the three switched levels are genuinely useful jointly: once all three
exact integers are fixed, the remaining hollow geometry has only quadratic
root-set scale.

This does **not** by itself close (2), because there may be too many occupied
triples of high levels.

## 6. Fixed two levels, summed over the third

A slightly weaker but sometimes more flexible consequence is
[
oxed{
sum_{t_0}
 N_{m hollow}(t_0,t_1,t_2)
 ll M^{o(1)}n^3.
}
	ag{17}
]

For fixed (x,y), put
[
A=y+t_2-x,qquad B=x+t_1-y.
]
The (t_0)-sum of the last two factors of (13) is a correlation of two rows
of (T).  Since
[
sum_q T(A,q)le n,r(A)ll Ln
]
on the nondegenerate row, while (Tle L), that correlation is
(O(L^2n)).  Summing the first two factors by (15) proves (17).
Degenerate rows contribute no more and are absent from the hollow subset.

The analogous estimate holds after permuting the three matchings.

## 7. Consequence for the true remaining (ell=2) core

If a fixed-power counterexample survives, we may now assume on a positive
fraction of its switch-closed minimal dyad that all of the following hold at
once:

1. the same twelve roots give three nonzero positive levels;
2. all three satisfy (R_{t_r}ge U), with (R_{t_0}asymp U);
3. all six selected actual secants have rooted proper books
   (>cU/sqrt n);
4. every exact triple ((t_0,t_1,t_2)) supports only
   (M^{o(1)}n^2) hollow lifts.

Therefore the next missing input is no longer a one-level switch or a
one-edge proper-secant estimate.  A bad family must occupy many **distinct
triples of simultaneously high scalar levels** while also using six broad
rooted books.

The most useful successor is a weighted bound for the support of the
three-level map
[
Clongmapsto(t_0,t_1,t_2),
]
using the four-star formula (13) together with the actual masses (R_{t_r}).
A bound that treats the three high-level sets independently loses too much:
the crude estimate (#{t:R_tge U}le n^4/U) does not close the target.

This identifies the precise place where new arithmetic correlation is
needed.
