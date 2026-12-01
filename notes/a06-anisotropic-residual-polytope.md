# A06 — exact reduction of the anisotropic rank-three residual

Workstream: Issue #7, branch `research/a06-anisotropic-rank3`.

This note only reduces the genuinely unbalanced rank-three region. It does not
reprove the balanced theorem and does not assert an inverse from arbitrary
high scalar energy to a rank-three carrier.

Write the three coefficient side lengths as
[
L_{min}=n^{u+o(1)},qquad L_{m mid}=n^{b+o(1)},qquad
L_{max}=n^{v+o(1)},
]
with
[
0<ule ble vle1,qquad u+b+v=2.
]
Work on the high monotone root shell (xasymp n^2), after the standard
low-root, total-gcd and polynomial-height reductions already used in the
balanced and short-axis notes.

## 1. The open exponent simplex starts at u = 1/4

The proved short-axis theorem
`unbalanced-short-axis-two-dimensional-slices.md` excludes
[
v+4u<2.
]
Since (v=2-u-b), this is exactly
[
b>3u.
]
Hence a shape not already covered by that theorem must satisfy
[
ble3u. 	ag{1}
]
Because (vle1),
[
2=u+b+vle4u+1,
]
so every such remaining shape has
[
oxed{uge1/4.} 	ag{2}
]
The balanced theorem separately removes a fixed neighbourhood of
(v=2/3). Thus the truly anisotropic residual is contained in
[
uge1/4,qquad ble3u,qquad v>2/3+epsilon_0.
]

This explains why the independent short-face staircase naturally starts at
(u=1/4): no smaller (u) can survive the already proved short-axis exit.

## 2. A necessary lower bound for the physical span of the long face

Let
[
Y_2=max(|d_b|L_b,|d_v|L_v)=n^{y_2+o(1)}
]
be the physical score span of the two-coordinate face obtained by fixing the
short coordinate.

On the high shell (P'(x)asymp n^4). In one fixed short-coordinate
slice, all scores vary by (O(Y_2)), so all actual roots in that slice
lie in an ordinary interval of length
[
O(1+n^{(y_2-4)_++o(1)}).
]
There are only (n^{u+o(1)}) short-coordinate slices. Therefore
near-linear total occupancy (n^{1-o(1)}) forces
[
oxed{y_2ge5-u-o(1).} 	ag{3}
]
This uses only monotonicity of the true cubic on the retained high shell; no
modulus or determinant is involved.

The stronger proved mixed-face argument in
`mixed-physical-axis-and-face-refunds.md` already pays the whole range
(4le y_2le5+kappa) for fixed small (kappa>0).

## 3. The remaining face span is forced extremely close to n^6

For (y_2>5+kappa), put
[
e=(6-y_2)_+.
]
The same mixed-face note proves the direct refund criterion
[
v+4u-4e<2.
]
Using (v=2-u-b), this is exactly
[
3u-b<4e. 	ag{4}
]
Consequently every still-surviving anisotropic shape must satisfy
[
oxed{ele {3u-bover4}+o(1),qquad
       y_2ge6-{3u-bover4}-o(1).} 	ag{5}
]
Thus once the pure exponent exits are removed, the ((b,v))-face cannot
have an arbitrary physical scale: it is forced into a narrow neighbourhood
below (or above) the (n^6) critical physical scale.

Let
[
q=gcd(d_b,d_v)=n^{gamma+o(1)}.
]
The interval-plus-residue argument from the same note gives, on a
near-linear branch,
[
oxed{gamma+ele2u+o(1).} 	ag{6}
]
Equations (5) and (6) are the exact two-parameter residual for the
nonprimitive short-face problem. In particular a large face gcd and a
physical-span deficit cannot both be maximal.

## 4. New automatic radial-decoupling inequality for a middle-primary face

Suppose the face physical maximum (Y_2) is attained by the middle
coordinate. The radial-decoupling lemma in
`mixed-physical-axis-and-face-refunds.md` can use that coordinate with
the full coarse root interval provided
[
2e+b-ule2/3. 	ag{7}
]
In the residual polytope this condition is automatic.

Indeed (5) gives
[
2e+b-ule {3u-bover2}+b-u={u+bover2}.
]
Since (u+b=2-v) and every genuinely unbalanced residual has
(vge2/3),
[
{u+bover2}=1-{vover2}le2/3.
]
Therefore
[
oxed{	ext{middle-primary }Y_2quadLongrightarrowquad
       2e+b-ule2/3} 	ag{8}
]
throughout the only exponent region that remains after (4).

This is useful because the coarse radial scale is then
(T_0=n^{b+e+o(1)}), not (n^u), without any pullback loss. So a
whole-space determinant may keep the physical primary coordinate for its
evaluation volume while using the middle coordinate solely for the coarse
jet lower bound.

## 5. What is genuinely left

After the existing theorems and the reductions above, a counterexample must
simultaneously satisfy:

* (uge1/4), (ble3u), (v=2-u-b>2/3+epsilon_0);
* the long face has (y_2=6-e+o(1)) with
  (0le ele(3u-b)/4);
* its pair gcd exponent obeys (gamma+ele2u);
* if the face maximum is the middle coordinate, the full radial
  decoupling is automatically available by (8);
* if the face maximum is the long coordinate, the only missing radial
  case is where
  [
  2e+v-u>2/3,
  ]
  for which the existing note prescribes an explicit coarse-jet loss;
* if the global physical maximum is the short coordinate, (3)--(5) force
  a second physical axis to remain within a fixed small exponent of
  (n^6); the unresolved issue is therefore not a one-axis spike with a
  tiny face.

The next falsifiable step is to run the exact finite whole-space staircase
with the radial exponent (b+e) in the automatic middle-primary sector,
and with the explicit long-primary pullback loss in the complementary
sector. If the only failures are the known high-weight profiles, switch
those profiles to the already proved short-face quotient determinant.
The face-gcd (q) must be carried using (6), not silently set to
(n^{o(1)}).
