# A06 — uniform closure of the exposed weight-3/4 endpoint

Status: **PROVED finite-weight closure on the entire high-(u) residual.**

This strengthens the separate (u<1/2) notes.  Combine it with

* `a06-genus-two-forces-weight-three-auxiliary.md`;
* `a06-elliptic-weight16-forces-low-weight-auxiliary.md`.

It proves that every weight-(le4) auxiliary exposed by those structural
reductions is power-saving even in the sole remaining
**short-physical-primary** orientation.

We work in the residual polytope
[
u>7/20,qquad ule ble vle1,qquad u+b+v=2.
]
The opposite face has physical span
[
Y_2=n^{6-e+o(1)},qquad
0le ele(3u-b)/4,                                     	ag{1}
]
after the already-paid lower-span range is removed.  If the actual face span
is larger than (n^6), the large-stride cancellation in the established
determinant argument is monotone favourable, so (e=0) is conservative.

## 1. Uniform exponent box

The ordering and (vle1) imply
[
bgemax(u,1-u)ge1/2.
]
Also (ble v) gives
[
ble(2-u)/2<33/40.                                     	ag{2}
]
Thus throughout the entire high-(u) residual
[
oxed{1/2le b<33/40.}                                	ag{3}
]

Let (ellin{b,v}) be the side exponent of the face coordinate attaining
(Y_2).  The radial decoupling theorem gives radial scale
[
T_0=n^{ell+e+o(1)}
]
and, if necessary, a pullback loss
[
lambda=max(0,,2e+ell-u-2/3).                        	ag{4}
]

If (ell=b), the residual inequality (1) gives
[
2e+b-ule2/3,
]
so
[
lambda=0.                                               	ag{5}
]

If (ell=v), then from (1)
[
lambda
le
max!left(0,{4over3}-{uover2}-{3bover2}ight).
]
Since (u+bge1) and (bge1/2),
[
u+3bge2,
]
hence
[
oxed{0lelambdale1/3.}                              	ag{6}
]

## 2. Coarse deficit formula

For a canonical profile
[
m=(m_0,m_1,m_2),qquad
N=sum_{i:m_ige0}(m_i+1)-1,
]
the one-dimensional radial jet lower, with the pullback loss (4), has
coarse deficit
[
Delta(m)
=
(2/3+lambda)N
-
max_{i:m_ige0}{,2i+(ell+e)m_i,}.                 	ag{7}
]
This is exactly the balanced radial formula with (2/3) replaced by the
available root interval exponent (2/3+lambda) and with radial coefficient
scale (ell+e).  It is the formula already used in the mixed-axis
decoupling note.

### Weight three

The exposed genus-two/rank-one elliptic relation has weight at most three.
The worst weight-three profile is the coefficient hyperplane
[
(1,-1,-1).
]
All other weight-three profiles contain an additional root block and have a
smaller deficit.  For this profile
[
Delta_3=2/3+lambda-(ell+e).                           	ag{8}
]

If (ell=b), (5) and (bge1/2) give
[
Delta_3le1/6.
]
If (ell=v) and (lambda=0), then (vge2/3) gives
(Delta_3le0).  Finally if (ell=v) and (lambda>0), substituting
(4) into (8) gives
[
Delta_3=e-u<0.
]
Therefore
[
oxed{Delta_3le1/6.}                                 	ag{9}
]

### Weight four

After canonical reduction, the elliptic rank-two anti-invariant relation
has only the six possible exact weight-four subprofiles
[
(-1,1,-1), (-1,1,0), (0,1,-1), (0,1,0),(1,1,-1), (1,1,0).
]
The first four are immediately negative from (6).  For
((1,1,-1)),
[
Delta=3lambda-(ell+e).
]
This is negative when (ell=b) or when (ell=v,lambda=0).  In the
remaining case,
[
3lambda-(v+e)
le
2-rac{5u+13b}{4}<0,
]
because (u>7/20) and (bge1/2).

For the last profile ((1,1,0)), the pure (x^2) block gives
[
Delta
le
4(2/3+lambda)-4
=
-4/3+4lambda
le0.
]
Hence
[
oxed{Delta_4le0}                                    	ag{10}
]
for every weight-four auxiliary exposed by the elliptic reduction.

## 3. Uniform good-bin clock

The already-proved local true-curve exit in this endpoint charges a generic
curve by (n^{b/6+o(1)}), with the scaled-plane alternative retained.
With previous rarity (ho), the good-bin scale can therefore be any
[
s<
C_b(ho):=
min!left(
 {1over3}-{bover6}+ho,,
 {1over12}+{bover4}+{5hoover4}
ight).                                                 	ag{11}
]
Using (3),
[
C_b(ho)ge
oxed{
C_*(ho):=
min!left(
 {47over240}+ho,,
 {5over24}+{5hoover4}
ight).
}                                                        	ag{12}
]

Thus one single clock, independent of ((u,b,v,e)), suffices throughout
the high-(u) residual.

## 4. Exact finite certificate

The whole-space determinant volume is the same critical-volume expression
as in the established anisotropic staircase: the coefficient side product
is (n^{2+o(1)}), and the short physical primary is at least the critical
(n^{6-o(1)}) scale.  A larger primary only improves the determinant after
the standard denominator/radial cancellation.

The exact Fraction script

`experiments/verify_a06_low_weight_endpoint.py`

starts at
[
s_0=39/200<C_*(0)=47/240
]
with margin (1/1200), uses the finite quotient threshold over
weights at most (240), and inserts only the worst deficits
[
Delta_3=1/6,qquad Delta_4=0.
]

It certifies:

* **weight 3:** seven quotient/refinement stages, then the integer terminal
  at (s=11087/10000), with rarity
  (7562423/7200000>1);
* **weight 4:** three quotient/refinement stages, then a full determinant
  of lower weight at (s=7653/10000), with determinant exponent
  (-2959/5000).

Every clock margin is a positive exact rational number.  The full trace is
recorded in

`experiments/a06-low-weight-endpoint-verification.txt`.

Consequently
[
oxed{
	ext{every exposed independent canonical auxiliary of weight }le4
	ext{ is power-saving on the entire high-}u	ext{ short-primary residual.}
}                                                        	ag{13}
]

This removes the (uge1/2) gap left by the earlier separate weight-three
and weight-four notes.

## 5. Consequence for the common weight-16 obstruction

The genus-two involution theorem forces weight (le3).
The elliptic involution theorem forces weight (le4).
The rational/parametric genus-zero branch was already paid, and the
field-degree audit rules out genus at least three for a genuinely primitive
weight-16 curve.

Therefore the common weight-16 subsidiary-curve obstruction has no
remaining low-genus branch anywhere in the high-(u) residual:
[
oxed{	ext{the weight-16 obstruction is closed.}}      	ag{14}
]

What remains before Issue #7 can be declared proved is a global coverage
audit of the high-(u) exponent polytope: verify that the previously
reported isolated weight-15/18 near-diagonal cells are already terminated by
the existing whole-space/face staircases, or supply their analogous
finite-weight reduction.  No further genus-one/genus-two curve theorem is
needed.
