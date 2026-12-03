# C4 / ℓ=2: the six-scalar clique behind a fixed three-level hollow fibre

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** proved exact identities and a scoped Lai--Wu boundary.  The unrestricted (ell=2) count remains OPEN.

Continue from
[`c4-l2-switch-closed-minimal-bad-and-four-star-factorization.md`](c4-l2-switch-closed-minimal-bad-and-four-star-factorization.md).

The four-star factorization has a sharper consequence than the
(M^{o(1)}n^2) fixed-three-level bound.  A fixed hollow fibre over
((t_0,t_1,t_2)) is controlled by the scalar representation mass not only at
the three levels themselves, but also at their three pairwise differences.

## 1. Scalar mass is a chord autocorrelation

At score-value level put
[
r(d)=#{(s,s')in S^2:s-s'=d}.
]
Then the positive scalar representation count is exactly
[
oxed{
R_t=sum_d r(d)r(d-t)
}
	ag{1}
]
up to the repository's bounded score multiplicities/orientation convention.

Indeed a scalar record is
[
t=X-Y+C-D,
]
so after (d=X-Y), the second chord has value (d-t), up to reversal.

For every nonzero chord value,
[
r(d)le L=M^{o(1)}.
	ag{2}
]

## 2. The first two stars are a three-chord common-source count

With the notation
[
b_{01}=0, b_{02}=x, b_{03}=y,quad
b_{23}=t_0, b_{13}=x+t_1, b_{12}=y+t_2
]
from the previous note, the exact two-star identity is
[
sum_{x,y}T(x,y)T(y+t_2,x+t_1)
 =
sum_d r(d)r(d-t_1)r(d-t_2).
	ag{3}
]

For a **twelve-score-distinct hollow lift**, the three chord values occurring
on the right are all nonzero:
[
d
e0,qquad d-t_1
e0,qquad d-t_2
e0.
	ag{4}
]
Here (d) is the selected physical edge value on block (01); the other two
differences join distinct incidence scores at the two adjacent stars.

Therefore on the hollow subfamily any one of the three factors in (3) may
be bounded by (L).  Using (1),
[
oxed{
C_{01}(t_1,t_2)
 le
 Lmin{R_{t_1},R_{t_2},R_{t_1-t_2}}.
}
	ag{5}
]

The last two star factors in the four-star formula are each at most (L).
Hence
[
oxed{
N_{m hollow}(t_0,t_1,t_2)
 le
 L^3min{R_{t_1},R_{t_2},R_{t_1-t_2}}.
}
	ag{6}
]

## 3. Rotate the shared physical edge

Equation (6) used the star pair at the endpoints of block (01).  Repeating
the same argument at block (02) and block (03), or equivalently
reorienting the tetrahedron, gives the other level pairs.  Consequently
[
oxed{
N_{m hollow}(t_0,t_1,t_2)
 le
 M^{o(1)}
 min_{substack{0le i<jle3}}
 R_{u_i-u_j},
qquad
(u_0,u_1,u_2,u_3)=(0,t_0,t_1,t_2).
}
	ag{7}
]

Thus the six scalar values
[
t_0,quad t_1,quad t_2,quad
t_0-t_1,quad t_0-t_2,quad t_1-t_2
	ag{8}
]
all control the same exact three-level hollow fibre.

In particular, if
[
N_{m hollow}(t_0,t_1,t_2)ge K,
]
then every one of the six masses in (8) satisfies
[
oxed{
R_{Delta}ge M^{-o(1)}K.
}
	ag{9}
]

So a high-multiplicity three-level fibre creates a genuine scalar
(K_4): the four scalar vertices
[
{0,t_0,t_1,t_2}
]
have all six pairwise differences in a common high-(R) level set.

This is stronger than merely saying the three switched levels are large.

It is not yet enough for the full target, because a bad family may spread
over very many three-level fibres of small individual multiplicity.

## 4. Relation to the six rooted proper books

On the minimal bad orbit core of the preceding notes, every selected
physical edge pair has
[
|mathcal D_{a_{ij},b_{ij}}|>cU/sqrt n.
	ag{10}
]
For a fixed edge position, two book marks determine the normalized
tetrahedron, so
[
#{	ext{surviving hollow codes}}
 le
 sum_{a
e b}|mathcal D_{a,b}|^2
	ag{11}
]
up to fixed orientation factors.

Thus the remaining problem may also be viewed as a **rooted proper-book
quadratic energy**.  Equation (7) supplies an independent scalar-side
constraint on each fibre of that energy.

The next useful estimate should couple (11) to the six-scalar clique (8);
a pointwise cap on one rooted book is exactly the shifted cubic-sixth
barrier already isolated elsewhere in the repository.

## 5. What the November 2026 Lai--Wu theorem does give

Lai and Wu, *An improved estimate for discrete (L^8) restriction on the
cubic curve* (arXiv:2611.32210), prove
[
I_8(b)
 ll_arepsilon
 M^{1/2-1/47500+arepsilon}
 Bigl(sum |b_m|^2Bigr)^4
	ag{12}
]
for the two-dimensional curve
[
mlongmapsto(m,m^3).
]

Their chord machinery keeps the **horizontal chord increment** together with
the cubic increment.  In particular their vertical-difference lemma says
that, after normalization by a fixed divisor (p), two chord points with
the same horizontal coordinate and one prescribed nonzero vertical
difference have only divisor-many realizations.

That statement is compatible with the present private-C4 bookkeeping and
can be used whenever the corresponding ordinary chord displacement has
already been localized.

## 6. Why it does not directly bound a rooted proper book

Fix a selected root pair ((a,b)), and put
[
h=P(a)-P(b),qquad j=a-b.
]
A mark in its rooted proper book supplies two further chords
[
C_1=(ell_1,d),qquad
C_2=(ell_2,d-h),
]
where the coordinates mean
[
ell_1=c_1-c_2,qquad
ell_2=c_3-c_4
]
and the vertical coordinates are the corresponding cubic differences.

Their difference is
[
C_1-C_2=(ell_1-ell_2,h).
	ag{13}
]
The vertical displacement (h) is fixed, but the horizontal displacement
[
ell_1-ell_2
	ag{14}
]
is not.

Equivalently, the ordinary defect of the six-root triangle is
[
J=j-(ell_1-ell_2).
	ag{15}
]
So fixing or short-listing the horizontal displacement in (13) is exactly a
fixed/short-list ordinary-defect input of the type already treated by
`primitive-rectangle-packing-and-planar-cut.md`.

The Lai--Wu same-column divisor lemma corresponds to the special case
[
ell_1=ell_2,
]
i.e. (J=j).  Their full (L^8) theorem controls collisions after the
ordinary coordinate is retained in the Fourier moment.  Summing that
coordinate out returns the shifted cubic-sixth obstruction.

Therefore one must **not** infer from (12) a pointwise estimate
[
|mathcal D_{a,b}|ll n^{1+o(1)}
]
or a target bound for
[
sum_{a,b}|mathcal D_{a,b}|^2.
]
That deduction would silently discard the horizontal coordinate on which the
new restriction theorem depends.

## 7. Precise successor

There are now two genuinely new, nonredundant interfaces.

1. **Six-scalar clique route.**  Bound the weighted number of scalar
   tetrahedra
   [
   {0,t_0,t_1,t_2}
   ]
   whose six differences have large (R), using (7) before summing exact
   levels.

2. **Variable-horizontal Lai--Wu route.**  Adapt the chord finite-difference
   expansion to the rooted-book matching (13), retaining the actual
   distribution of (ell_1-ell_2) rather than forcing it into one column.
   Any gain here must be stated as a weighted estimate in that horizontal
   displacement.  A bounded-menu hypothesis is already an old closed
   branch, not a new theorem.

Until one of these weighted statements is proved, the high proper-secant
(ell=2) core remains open.
