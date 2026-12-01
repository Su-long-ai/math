# A07 — fixed-level side-potential fibres and large centered labels

**Status: PROVED.**  This is a pointwise theorem on one prescribed nonzero
scalar level.  It strengthens the current A07 generic-pair normal form and
uses no first-prime divisor of the level.

Let a fixed integral cubic be put in the usual integral depressed coordinate
[
z=3ax+b,qquad f(z)=z^3+kappa z,
]
so a balanced nonzero scalar level becomes
[
	au=f(u_1)-f(u_2)-f(u_3)+f(u_4)
e0.
]
Discarding the fixed (O_P(1)) initial physical roots, all transformed roots
have one sign and sufficiently large absolute value.  This costs only a
target-sized constant multiple and is used only to make the binary cubic-sum
factorization uniformly nonzero.

For one four-root record write
[
S_+=f(u_1)+f(u_4),qquad S_-=f(u_2)+f(u_3)=S_+-	au,
]
and define the two same-sign quadratic potentials
[
Q_+=u_1^2+u_4^2,qquad Q_-=u_2^2+u_3^2.
]

The A03 centered two-potential label, in this depressed normalization, is
[
W_square
=-(3Q_+'-3Q_+)(3Q_-'-3Q_-)
=-9,Delta Q_+,Delta Q_-.
	ag{1}
]

## 1. Binary same-sign cubic sums have divisor-sized fibres

For transformed roots (u,v) on the tail,
[
f(u)+f(v)
=(u+v)(u^2-uv+v^2+kappa).
	ag{2}
]
Both factors are nonzero there.  Therefore a prescribed integer value (S)
has only (M^{o(1)}) actual ordered lifts.

Indeed, for (S
e0), the signed divisor
[
s=u+vmid S
]
is chosen in (M^{o(1)}) ways, and then
[
uv=rac{s^2+kappa-S/s}{3}
]
is fixed.  The ordered roots are the roots of one quadratic.  For (S=0)
there are no tail solutions because neither factor in (2) can vanish.
Restoring the bounded initial set changes all statements only by (O_P(n))
records, already within the target scale.

Likewise, for every integer (Q),
[
#{(u,v):u^2+v^2=Q}ll_eta M^eta
	ag{3}
]
by the classical two-squares divisor bound.  These statements remain true
after restricting to the actual sparse transformed root set.

## 2. Three one-record coordinates are almost injective on a fixed level

Let (mathcal E_	au) be any marked family of four-distinct actual records
on the fixed nonzero level and put (m=|mathcal E_	au|).

### Fixed outer score

Fix (S_+=S).  The outer pair ((u_1,u_4)) has
(M^{o(1)}) possibilities by (2).  For each one, the inner pair must have
the fixed score
[
f(u_2)+f(u_3)=S-	au,
]
again with (M^{o(1)}) possibilities.  Hence
[
oxed{max_S m_{	au,S_+=S}ll M^eta.}
	ag{4}
]

### Fixed outer or inner quadratic potential

Fix (Q_+=Q).  Equation (3) gives (M^{o(1)}) outer pairs.  For each,
(S_+) is now known, so the inner score (S_+-	au) is fixed and (2)
gives (M^{o(1)}) inner pairs.  Therefore
[
oxed{max_Q m_{	au,Q_+=Q}ll M^eta.}
	ag{5}
]
The same argument with the two sides exchanged gives
[
oxed{max_Q m_{	au,Q_-=Q}ll M^eta.}
	ag{6}
]

The exponent (eta) absorbs the finite product of divisor losses by using
smaller intermediate epsilons.

Thus the fixed nonzero level is simultaneously near-injective in its
same-sign cubic-pair score and in both same-sign square potentials.  This is
stronger, for this particular purpose, than merely deleting the zero-shift
sector globally.

## 3. Pair separation in all three coordinates

For any one of
[
Zin{S_+,Q_+,Q_-}
]
and any (Lge1), (4)--(6) imply
[
#{(r,r')inmathcal E_	au^2:
|Z(r)-Z(r')|le L}
ll M^eta m(1+L).
	ag{7}
]

Suppose now that this is a genuinely bad level,
[
mge n^{1+delta}.
	ag{8}
]
Fix (ho>0), put
[
L=m^{1-ho},
	ag{9}
]
and choose the harmless (eta) sufficiently small relative to
(delta,ho).  Then the right side of (7) is (o(m^2)).

Consequently a ((1-o(1))m^2) family of ordered record pairs satisfies
simultaneously
[
oxed{
|Delta S_+|,
|Delta Q_+|,
|Delta Q_-|
>
m^{1-ho}.
}
	ag{10}
]

In particular the A03 pair-shift parameter (Delta S_+) is not merely
nonzero: it is polynomially large on almost every pair from a bad fixed
level.

## 4. The centered A03 label is automatically very large

By (1) and (10),
[
oxed{
|W_square|
>
9m^{2-2ho}
}
	ag{11}
]
on the same ((1-o(1))m^2) pair family.

Thus A03's centered zero branch and every bounded/short centered-value menu
are negligible **pointwise on the bad level**, with no prime marking and no
global scalar-eighth averaging.

There is also a uniform fixed-value fibre statement.

Let
[
Omega(r,r')=Delta Q_+,Delta Q_-,
qquad W_square=-9Omega.
]
For (w
e0), fix the first record (r).  Every partner with
(Omega=w) gives a signed factorization
[
d=Delta Q_+mid w,qquad Delta Q_-=w/d.
]
For each signed divisor (d), the partner value (Q_+'=Q_+(r)+d) is fixed,
and (5) leaves only (M^{o(1)}) partner records.  Summing the divisor choices
gives (M^{o(1)}) partners.

For (w=0), either (Delta Q_+=0) or (Delta Q_-=0), and (5)--(6)
give the same conclusion.

Therefore, uniformly for every integer (w),
[
oxed{
N_{	au,Omega}(w)
:=
#{(r,r')inmathcal E_	au^2:Omega(r,r')=w}
ll M^eta m.
}
	ag{12}
]

Equivalently,
[
oxed{
N_{	au,W}(W)ll M^eta m
}
	ag{13}
]
for the normalized A03 centered label.

Hence
[
sum_W N_{	au,W}(W)^2
ll M^eta m^3,
	ag{14}
]
and
[
oxed{
#{W_square	ext{ attained on }mathcal E_	au^2}
gg M^{-eta}m.
}
	ag{15}
]

The support statement (15) is weaker than the nearly quadratic
two-coordinate A03 ((U,V)) code from the previous A07 checkpoint, but it
is in the **specific multiplicative centered coordinate** that survives in
the assigned-prime interface.

## 5. Integration into the current A07 generic-pair normal form

The existing note
`a07-bad-level-generic-pair-extraction.md` already leaves
((1-o(1))m^2) pairs that are eight-root-distinct, far apart in
(A,B,C,R), off the corrected tangent region, and nondegenerate in the A03
((U,V)) pair code.

Intersect that reservoir with (10).  The result still has
((1-o(1))m^2) pairs and additionally satisfies
[
|Delta S_+|,
|Delta Q_+|,
|Delta Q_-|>m^{1-ho},
qquad
|W_square|>9m^{2-2ho}.
	ag{16}
]

This closes a fixed-level gap in A03 checkpoint 8: on one bad level, the
outer cubic pair shift and both quadratic-potential increments can all be
taken polynomially large, rather than merely nonzero after a global
fourth-scale deletion.

## 6. What remains open

This theorem does not control (W_squaremod p) for a prime assigned to
a record, and it cannot help levels such as (	au=pm1) by prime
divisibility.  Its value is precisely that it is an integer, pointwise,
all-level statement.

The next useful question is therefore sharper:

> given a bad fixed level with the enlarged generic pair reservoir (16), can
> many large exact products
> (-9Delta Q_+Delta Q_-) collapse on one low-complexity residue or
> incidence class while the A03 ((U,V)) code is nearly simple?

A negative answer would connect the fixed-level route directly to the same
assigned-prime modular-correlation bottleneck now isolated by A01/A02/A03,
while still retaining an integer route for levels with no useful large prime.
