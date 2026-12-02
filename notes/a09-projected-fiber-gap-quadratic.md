# A09 — projected scalar-fiber codegree reduces to horizontal-gap support

**Status: PROVED exact algebraic reduction. No scalar eighth closure is claimed.**

This is the exact analogue of Lai--Wu's same-column common-neighbor lemma for two triple-label vertices lying in one **scalar projected fiber** rather than one horizontal column.

The conclusion is sharp enough to isolate the new freedom: after the horizontal gap is fixed, the projected-fiber common-neighbor multiplicity is divisor-thin, apart from at most two explicit split-resonant gap values. The only uncontrolled quantity is therefore the number of distinct horizontal gaps attained by the common neighbors.

## 1. Scalar projection of the cubic triple-label graph

After the standard integral depression, work with
[
f(x)=x^3+kappa x
]
on the retained positive monotone tail.

Let
[
P_0=(s,v),qquad P_1=(s+d,v-kappa d),
qquad d
e0.
	ag{1}
]
Then
[
v+kappa s=(v-kappa d)+kappa(s+d),
]
so the two vertices lie in one scalar projected fiber.

As in Lai--Wu, join two triple-label vertices when their difference is a genuine cubic chord vector
[
(a-b, a^3-b^3)
]
with physical endpoints in the root set.  A common neighbor (Q) of (P_0,P_1) gives two physical chords.

On the monotone positive tail, (Q) cannot lie strictly between the two horizontal coordinates (s,s+d): after orienting both chords with positive horizontal gap, their scalar (f)-differences would have opposite signs although both are positive.

Thus (Q) lies on one side.  Reversing both chords if necessary, write their positive gaps as
[
h,qquad h-d
]
with (h(h-d)>0).  Their scalar chord scores are equal:
[
f(a)-f(b)=f(c)-f(e).
	ag{2}
]

## 2. Pair-sum coordinates

Put
[
h=a-b,qquad h-d=c-e,
]
and
[
S=a+b,qquad T=c+e.
	ag{3}
]
For a depressed cubic,
[
4(f(a)-f(b))
=
higl(3S^2+h^2+4kappaigr),
	ag{4}
]
and similarly for the second chord.

Equality (2) is therefore exactly
[
oxed{
3hS^2-3(h-d)T^2
=
digl(-3h^2+3dh-d^2-4kappaigr).
}
	ag{5}
]

Equivalently, regarding (h) as the unknown,
[
oxed{
3dh^2
+3(S^2-T^2-d^2)h
+d(3T^2+d^2+4kappa)=0.
}
	ag{6}
]

Two immediate consequences are useful.

### Fixed pair sums

For fixed (d,S,T), equation (6) is a genuine quadratic because (d
e0). Hence there are at most two possible gap values (h), and the four endpoints are then determined up to the parity/order checks.

### Fixed gap

For fixed (d,h), equation (5) is a binary quadratic norm equation in (S,T).

## 3. Nonresonant fixed-gap fibre is divisor-thin

Set
[
C_{d,h}
=
digl(-3h^2+3dh-d^2-4kappaigr).
	ag{7}
]
If
[
C_{d,h}
e0,
]
then the uniform binary quadratic norm bound already used in
`notes/pair-sum-norm-bands.md` gives
[
oxed{
#{(S,T):eqref{5}}
le M^{o(1)}.
}
	ag{8}
]
The coefficients and right side have polynomial height.  Once (S,T,h) are fixed,
[
a=(S+h)/2,quad b=(S-h)/2,quad
c=(T+h-d)/2,quad e=(T-h+d)/2,
]
so physical membership only reduces the count.

Thus one prescribed common-neighbor horizontal gap contributes only (M^{o(1)}) actual common neighbors.

## 4. There are at most two resonant gap values

The norm becomes homogeneous only if
[
C_{d,h}=0,
]
i.e.
[
oxed{
3h^2-3dh+d^2+4kappa=0.
}
	ag{9}
]
For fixed (d
e0), this quadratic has at most two values of (h).

At such a value, (5) becomes
[
hS^2=(h-d)T^2.
	ag{10}
]
If the ratio ((h-d)/h) is not a rational square, there is no nonzero physical solution.  If it is a square, (10) is a union of at most two rational lines.  For fixed (h), choosing one physical endpoint of the first chord determines its mate, so a line contributes at most (O(n)) physical chord pairs.

Consequently the entire split-resonant contribution for fixed (P_0,P_1) is
[
oxed{O(n)}
	ag{11}
]
up to subpower factors.

For (kappage0) and the same-side orientation (h>h-d>0),
[
3h(h-d)+d^2+4kappa>0,
]
so (9) has no physical solution at all. In particular the pure cubic (kappa=0) has no same-side homogeneous resonance.

## 5. Exact projected-fiber codegree statement

Let
[
mathcal H(P_0,P_1)
]
be the set of distinct positive first-chord gaps (h) realized by common neighbors of (P_0,P_1), after the two outside orientations are identified in the obvious way.

Then
[
oxed{
operatorname{codeg}(P_0,P_1)
ll
M^{o(1)}|mathcal H(P_0,P_1)|
+
nM^{o(1)}.
}
	ag{12}
]

This is the projected-fiber replacement for Lai--Wu's same-column divisor lemma.

In the same-column case (d=0) with nonzero vertical displacement, Lai--Wu obtains the additional divisibility (hmid t), so (|mathcal H|=M^{o(1)}).  In the scalar projected fiber, the linear term (kappa d) cancels the vertical displacement exactly; there is no analogous nonzero integer forcing (h) into a divisor menu.  Equation (12) identifies this loss precisely.

## 6. Interface with the current Goldbach branches

The remaining quantity is not a mysterious algebraic multiplicity. It is the **horizontal-gap support**
[
|mathcal H(P_0,P_1)|.
]

This is exactly where the existing controls apply:

- B01: primitive direction / exact lift ((k,m,U,V)) and phase-or-lift spread;
- B03: rooted fixed-coordinate fibres and exact turn-vector decoding;
- B08: fixed-low-height and fixed-lift families show that one direction or one lift can each carry linear matching mass;
- A05: the bad alternative is superlinear and cycle-rich, so only an aggregate gap-support/codegree theorem can improve (12).

The next target can now be stated cleanly:

> On the A05 endpoint-disjoint row-normalized residual, show that the weighted average of
> (|mathcal H(P_0,P_1)|) over distinct vertices (P_0,P_1) in one scalar projected fiber is below the linear matching scale by a fixed power, or force one of the already-classified B01/B08 obstructions.

A pointwise subpower codegree is not required and is likely false at the matching boundary.

## 7. Regression

The accompanying exact regression checks:
- the pair-sum identity (5);
- the quadratic-in-(h) form (6);
- the equivalence of the homogeneous resonance (9);
- the absence of positive same-side resonance for (kappage0).

This checkpoint uses Lai--Wu only for the graph template and the comparison with their same-column lemma.  Their published theorem remains a two-dimensional restriction theorem and is not imported as a scalar bound.
