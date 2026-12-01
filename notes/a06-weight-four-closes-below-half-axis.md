# A06 — exposed weight four also closes below the half-axis endpoint

Status: **PROVED finite-weight closure.**

This is the weight-four companion to
`a06-weight-three-closes-below-half-axis.md`.

Use the critical-face short-face staircase with
[
h_0=rac{4+u}{3},qquad
eta=rac{1-2u}{3},qquad
artheta=rac{2-u}{3},
]
and then invoke the already-proved monotonicity in the face-span deficit (e).

Assume
[
u<rac12.
]

## 1. Exact weight-four profiles

For canonical weight (d=4), the admissible profiles are
[
(-1,1,-1), (-1,1,0),(0,1,-1), (0,1,0),(1,1,-1), (1,1,0).
]

Their coarse deficits are bounded by
[
artheta-(2+b),quad
2artheta-4,quad
2artheta-(2+b),quad
3artheta-4,quad
3artheta-(2+b),quad
4artheta-4.
]

The largest possible value is still strictly negative.  In particular
[
3artheta-(2+b)
=
-u-b
le-1,
]
using (bge1-u), while the remaining five expressions are no larger than a fixed negative quantity on the ordered simplex.  Thus
[
oxed{Delta_4<0.} 	ag{1}
]

More than the exact numerical value is needed: for every fixed exponent shape there is a fixed margin
[
-Delta_4gg_{u,b,v}1.
]

## 2. Full rarity at every quotient stage

The canonical quotient-shell asymptotics give
[
inf_{wge4}f_4(s;w)=-4s
]
uniformly on compact (s)-intervals.

Choose one finite quotient weight so that
[
f_4(s;w)le-4s+epsilon
]
with (0<epsilon<-Delta_4/2).  Then
[
rac{-f_4(s;w)-Delta_4}{4}>s.
]
After the built-in cap,
[
oxed{ho=s.} 	ag{2}
]

Exactly as for weight three, unresolved bins may therefore advance from (s) to any
[
s_{m next}<s+eta.
]

Since (eta>0), finitely many fixed stages reach
[
s>1+u.
]
The integer terminal is then available, and this happens before the critical root-bin endpoint because
[
1+u<h_0
iff
u<1/2.
]

The face-gcd normalization and (e)-monotonicity transfer the certificate to every surviving high-face scale.

Hence
[
oxed{
u<1/2
quadLongrightarrowquad
	ext{every independent weight-4 auxiliary is power-saving.}
}
	ag{3}
]

## 3. A06 consequence

The genus-two reduction exposes weight at most three.
The elliptic reduction exposes weight at most four.

Therefore all genus-one/genus-two low-pole descendants of the weight-16 obstruction are paid for every fixed
[
u<1/2.
]

The only lower-weight endpoint still needing a new argument is
[
uge1/2.
]
