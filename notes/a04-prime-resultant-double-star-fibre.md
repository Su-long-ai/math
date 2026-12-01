# A04: first-prime plus row-resultant difference has a constant fibre

Status: **PROVED (joint arithmetic fibre and rich-double-star consequence).**

This combines the actual first-prime mark with A02's row/mixed-resultant
geometry.  Either input alone leaves an (O(n))-scale fibre; together the
generic fibre is bounded by an absolute constant.

## 1. Setup

Let
[
U_i=(x_i,w_i),qquad i=0,1,
]
be two distinct ordered outer pairs.  For an inner pair
[
V=(y,z)
]
put
[
T(U)=P(u_1)+P(u_2),
qquad
t(U,V)=T(U)-T(V),
]
and
[
R(U,V)=(u_1-y)(u_1-z)(u_2-y)(u_2-z).
]

Fix one of the genuine first primes (pasymp n^2/D) attached to the
marked edge ((U_0,V)), so
[
pmid t(U_0,V).
]
Use the strengthened heavy-prime selection in which the retained roots lie
in one (p)-core (A'_p) and
[
P:A'_p	omathbf F_p
]
is injective.  In particular the actual root residues are also injective:
(xequiv x'pmod pRightarrow P(x)equiv P(x')pmod p).

We exclude the fixed finite set of bad primes dividing (6a) for
(P(X)=aX^3+bX^2+cX+d).

Define the row-resultant difference
[
D_{01}(V)=R(U_0,V)-R(U_1,V).
]

## 2. The prime equation is an irreducible pair-sum cubic

The prime mark gives
[
P(y)+P(z)equiv T(U_0)pmod p.
	ag{1}
]

Put
[
u=3ay+b,qquad v=3az+b,
]
and
[
kappa=9ac-3b^2,qquad
lambda=27a^2d-9abc+2b^3.
]
Then
[
27a^2P(y)=u^3+kappa u+lambda.
]
Hence (1) becomes
[
u^3+v^3+kappa(u+v)=C_0
	ag{2}
]
for the fixed residue
[
C_0=27a^2T(U_0)-2lambda.
]

Writing (s=u+v), (m=uv), equation (2) is
[
s^3+kappa s-C_0-3sm=0.
]
As a polynomial in (mathbf F_p[s,m]), this is primitive and linear in
(m).  If
[
C_0
otequiv0pmod p,
	ag{3}
]
the two coefficients (-3s) and (s^3+kappa s-C_0) are coprime.
Therefore the pair-sum curve is absolutely irreducible.

If (C_0=0), the curve factors as
[
s(s^2+kappa-3m)=0.
]
This is the only reducible score.

On the standard one-sign tail, the integer (C_0(U_0)) is nonzero.  Thus
only (O_P(1)) primes in the first-prime range can violate (3) for one
fixed (U_0).

## 3. The row-resultant-difference curve has no common component

Write
[
s_i=x_i+w_i,qquad p_i=x_iw_i.
]
Since
[
R(U_i,V)
=
(y^2-s_i y+p_i)(z^2-s_i z+p_i),
]
the equation
[
D_{01}(V)=d_0
	ag{4}
]
is the polynomial
[
egin{aligned}
0={}&
-(s_0-s_1)(y^2z+yz^2)
+(p_0-p_1)(y^2+z^2)\
&+(s_0^2-s_1^2)yz
-(s_0p_0-s_1p_1)(y+z)
+(p_0^2-p_1^2)-d_0.
end{aligned}
	ag{5}
]
It has total degree at most three.

The degree-three homogeneous part, when present, is a multiple of
[
yz(y+z),
]
whereas the pair-sum cubic (1) has degree-three homogeneous part
[
a(y^3+z^3).
]
For (p
mid 6a) these are not proportional.  If the degree-three part of
(5) vanishes, (5) has degree at most two and cannot contain the irreducible
cubic (1).

Finally (5) is not the zero polynomial because (U_0,U_1) are distinct
unordered pairs; in the actual rectangle applications they are even
root-disjoint.

Thus under (3), the two curves have no common irreducible component.

## 4. Constant fibre

Bézout now gives at most
[
3cdot3=9
]
intersection points over (overline{mathbf F}_p).  Therefore there are
at most nine residue pairs ((y,z)inmathbf F_p^2) satisfying both the
prime mark and a prescribed value (D_{01}(V)=d_0).

Because the retained (p)-core has injective root residues, each residue
pair has at most one actual ordered lift from ((A'_p)^2).  Hence
[
oxed{
#{V: (U_0,V)	ext{ carries }p, D_{01}(V)=d_0}le9
}
	ag{6}
]
on the nonexceptional branch.

If one works before the injective-core deletion, the same argument gives
(O((1+M/p)^2)=M^{o(1)}) actual lifts, still divisor scale at
(pasymp n^2/D).

## 5. Exceptional pair-sum primes cost only (O(n)) neighbors

For fixed (U_0), only (O_P(1)) first-range primes divide the nonzero
integer (C_0(U_0)).  For one such prime, injectivity of
(P(A'_p)) implies that the congruence
[
P(y)+P(z)equiv T(U_0)pmod p
]
has at most (n) ordered pairs: choose (y), and the score of (z) is
then fixed and has at most one root in (A'_p).

Hence all exceptional first primes together account for only
[
O_P(n)
	ag{7}
]
inner pair vertices for fixed (U_0).

## 6. Rich double stars forced by the marked root-pair graph

Let (Nle n^2) be the number of possible pair vertices on either side and
let the retained marked graph have
[
|E|=n^{4-o(1)}=N^{2-o(1)}.
]
Its ordered (C_4) count is (n^{8-o(1)}).

Writing
[
c(U_0,U_1)=|N(U_0)cap N(U_1)|,
]
we have
[
sum_{U_0,U_1}c(U_0,U_1)^2=n^{8-o(1)}.
]
A dyadic pigeonhole therefore yields
[
oxed{
n^{4-o(1)}
	ext{ ordered outer-pair pairs with }
c(U_0,U_1)=n^{2-o(1)}.
}
	ag{8}
]
Root coincidences and equal unordered outer pairs are lower-order and may
be deleted.

Fix one such rich pair.  For every common neighbor (V), choose the
attached first prime (p_0(V)) on the edge ((U_0,V)).  By (7), only
(O(n^{1+o(1)})) neighbors use an exceptional pair-sum prime.  On all
others, the code
[
Vlongmapstoigl(p_0(V),D_{01}(V)igr)
]
has fibre at most nine by (6).  Consequently
[
oxed{
#{(p_0(V),D_{01}(V)):Vin N(U_0)cap N(U_1)}
=n^{2-o(1)}.
}
	ag{9}
]

Separately:
- one fixed first prime supports at most (n) such (V)'s, so the prime
  support is (n^{1-o(1)});
- A02's fixed row/mixed-resultant-difference bound gives at most (2n)
  completions, so the (D_{01})-support is (n^{1-o(1)});
- the joint ((p,D_{01})) support is almost the full (n^2) scale.

Thus a rich double star is forced to disperse in **both** the genuine
first-prime coordinate and the achieved resultant-difference coordinate.

## 7. Relation to A02's nondegenerate rectangles

Choose any base common neighbor (V_0).  Every other common neighbor
(V_1) gives a marked root-pair rectangle.  A02 proves that, after the
three pair vertices (U_0,U_1,V_0) are fixed, only (M^{o(1)}) choices of
(V_1) lie on the intrinsic determinant-zero branch.

Therefore a rich double star contains
[
n^{2-o(1)}
]
nondegenerate fourth-pair completions from each generic base neighbor, and
[
n^{4-o(1)}
]
nondegenerate ordered rectangles altogether.

This is the surviving A04 object: not merely a dense graph, but a dense
two-row fan with an almost-injective genuine
[
(	ext{first prime}, 	ext{row resultant difference})
]
code.

## 8. What is still missing

Equation (6) is **not** a modulus transfer: it does not assert
[
pmid D_{01}(V).
]
Thus it does not by itself activate A09's sparse-moduli large sieve with the
resultant difference as denominator.

The next target is to exploit the joint code globally: either
- prove cancellation/large-sieve saving for many almost-injective
  ((p,D)) codes attached to the same two outer pairs; or
- construct a genuine cubic obstruction showing that such two-dimensional
  dispersion can coexist with the fixed-power eighth excess.
