# C06 checkpoint — clean global-holonomy rooted completion is false at scalar level (D=0)

**Issue:** #27  
**Branch:** `research/c06-counterexample-stress`  
**Status:** EXACT GROWING COUNTEREXAMPLE. The live nonzero-level scalar residual is not refuted.

The previous C06 checkpoint reduced the cross-((z,eta)) character problem to
the global endpoint kernel
[
W(q,r)
asymp
(X(r)-X(q))(Y(r)-Y(q)),
qquad
X=k+Tau,quad Y=k-Tau,
]
and suggested the strongest possible local successor:

> after three clean physical records are fixed, perhaps the holonomy equation
> (W(a,c)W(b,d)=W(b,c)W(a,d)) has only (M^{o(1)}) clean completions (d).

This statement is **false without a nonzero scalar-level hypothesis**.

For the pure cube, one can construct a growing exact-integer family at
(D=0) in which a fixed clean triple has linearly many pairwise
root-disjoint completions.

This is a useful control because the current main proof already keeps the
zero-level / identity lanes separate.  Any future global-holonomy completion
lemma must preserve that separation explicitly.

---

## 1. Pure-cube zero-level record grid

Take
[
P(x)=x^3.
]
For nonzero integers (u,v) with (u
e v), define the signed record
[
q_{u,v}
=
(u, v, -v, -u)
]
in the ((+,-,-,+)) convention.

Its exact scalar level is
[
egin{aligned}
D(q_{u,v})
&=
u^3-v^3-(-v)^3+(-u)^3\
&=0.
end{aligned}
	ag{1}
]

The natural square coordinates are
[
Tau=2u^2+2v^2,
qquad
k=2u^2-2v^2.
]
Hence
[
oxed{
X(q)=k+Tau=4u^2,
qquad
Y(q)=k-Tau=-4v^2.
}
	ag{2}
]

Thus the fixed-(D=0) record family is literally a Cartesian product in the
two global character coordinates.

---

## 2. Two fixed source records

Fix
[
a=q_{1,6},
qquad
b=q_{3,2}.
]
Their physical root sets are
[
{pm1,pm6},
qquad
{pm3,pm2},
]
so they are disjoint.

From (2),
[
(X_a,Y_a)=(4,-144),
qquad
(X_b,Y_b)=(36,-16).
	ag{3}
]

For an arbitrary record (d), the equality
[
W(b,d)=W(a,d)
	ag{4}
]
is the affine line
[
Y_d=-4X_d.
	ag{5}
]

Indeed the difference of the two rectangular-hyperbola kernels is linear in
((X_d,Y_d)), and substituting (3) gives exactly (5).

---

## 3. A linear family of clean completions

For every integer (u>6), set
[
d_u=q_{u,2u}.
]
Then
[
X(d_u)=4u^2,
qquad
Y(d_u)=-16u^2=-4X(d_u),
]
so by (5)
[
oxed{
W(b,d_u)=W(a,d_u).
}
	ag{6}
]

Explicitly,
[
W(a,d_u)
=
-64(u^2-1)(u^2-9)
=
W(b,d_u),
	ag{7}
]
up to the harmless global (9/4) factor in (W_square).
For (u>6) these values are nonzero.

Now fix an integer (mge7) and take
[
mathcal U_m={m+1,ldots,2m}.
]
For (uinmathcal U_m),
[
operatorname{roots}(d_u)={pm u,pm2u}.
]

The magnitude intervals
[
[m+1,2m]
quad	ext{and}quad
[2m+2,4m]
]
are disjoint. Therefore distinct records
[
d_u, d_{u'}
qquad(u
e u')
]
have disjoint physical root sets. They are also disjoint from (a,b).

Hence
[
oxed{
|mathcal U_m|=m
}
	ag{8}
]
gives (m) pairwise root-disjoint physical completions on the same exact
scalar level (D=0).

---

## 4. One fixed clean triple has linearly many fourth vertices

Fix any
[
c=d_{u_0},
qquad
u_0inmathcal U_m.
]
For every other
[
d=d_u,
qquad
uinmathcal U_msetminus{u_0},
]
equation (6) holds for both (c) and (d):
[
rac{W(b,c)}{W(a,c)}
=
1
=
rac{W(b,d)}{W(a,d)}.
]
Therefore
[
oxed{
W(a,c)W(b,d)
=
W(b,c)W(a,d).
}
	ag{9}
]

All four records
[
a,b,c,d
]
are pairwise root-disjoint.

Thus the fixed clean triple
[
(a,b,c)
]
has
[
oxed{
m-1
}
	ag{10}
]
clean holonomy-one completions.

The ambient physical root set needed for the construction has only
(O(m)) elements:
[
{pm1,pm2,pm3,pm6}
cup
{pm u,pm2u:uinmathcal U_m}.
]
So the completion multiplicity is genuinely linear in the physical-set
scale, not an artifact of an exponentially larger ambient set.

---

## 5. What exactly fails

The following proposed theorem is false:

> On a fixed scalar level, endpoint-disjointness plus the global
> multiplicative-character holonomy equation gives subpower rooted
> completion multiplicity.

It fails even for:

- (P(x)=x^3);
- exact integer records;
- four distinct roots in every record;
- pairwise root-disjoint (a,b,c,d);
- nonzero participating (W_square);
- a physical set of size (O(m)).

The obstruction is the exact pure-cube identity carrier at
[
oxed{D=0.}
]

This is stronger than a finite witness: it is a growing family.

---

## 6. Why this does not refute the current live residual

The current C01/B09/C04 main residual keeps zero-score / zero-level identity
pieces on their already-paid branches and works on the nonzero-level generic
sector.

The counterexample therefore does **not** reopen the paid (D=0) lane.

Its role is to prevent an invalid global lemma from silently dropping the
nonzero-level assumption.

The correct successor is now:

[
oxed{
D
e0
quad+quad
	ext{clean endpoint-disjointness}
quad+quad
mathcal H=1.
}
]

---

## 7. A first nonzero-level stress check

For centered pure-cube pairs
[
U=(c+u,c-u),
qquad
V=(d+v,d-v),
]
one has
[
T(U)=2c^3+6cu^2,
qquad
T(V)=2d^3+6dv^2.
	ag{11}
]

Hence a fixed nonzero level
[
T(U)-T(V)=D
]
forces the square parameters onto the affine relation
[
oxed{
c,u^2-d,v^2
=
rac{D-2(c^3-d^3)}6.
}
	ag{12}
]

At the same time the two global character potentials are affine in
(u^2,v^2).

So the simplest two-parameter Cartesian grid from Sections 1--4 collapses to
a one-dimensional affine carrier as soon as (D
e0) is fixed and the pair
centers are fixed.

On such a line, a rooted holonomy equation is generically a quadratic
intersection, not the linear family above.

This is not a proof for arbitrary records, because the pair centers may
vary.  It does explain why the zero-level grid cannot be transferred
verbatim to the live branch.

---

## 8. C06 successor

The next stress task is to attack the corrected nonzero-level statement:

> For (D
e0), how large can a clean rooted global-holonomy completion
> fibre actually be?

Two attacks are now justified:

1. exact search on structured integer sets, keeping (D
e0) and all four
   records pairwise root-disjoint;
2. algebraic elimination using
   [
   2T=s(Phi+2kappa-s^2)
   ]
   for each same-sign pair, so the fixed-level condition is retained while
   the holonomy conic is imposed.

A growing (D
e0) family would kill the strongest local closure route.
Failure to find one, together with a bounded-degree elimination, would give
a direct input to the global character fourth trace.

No global `STATUS.md` or `HANDOFF.md` edit is made.
