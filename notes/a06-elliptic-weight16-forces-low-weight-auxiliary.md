# A06 — elliptic weight-16 curves force an auxiliary of weight at most four

Status: **PROVED structural reduction.**

This continues `a06-genus-two-forces-weight-three-auxiliary.md`.
It treats the only genuinely primitive low-genus case left there: a
weight-16 subsidiary curve (C/mathbf Q) with
[
g(C)=1,qquad [mathbf Q(C):mathbf Q(x)]=2,
]
whose coefficient projection is birational of degree six.

Let (D_x=(x)_infty), so (deg D_x=2).  The coefficient hyperplane
divisor is (3D_x), hence every coefficient function (k_i) belongs to
(L(3D_x)).  The carrier equation is
[
P(x)=B+d_1k_1+d_2k_2+d_3k_3.                         	ag{1}
]

As throughout A06, a zero score stride is already a rank-at-most-two
presentation after freezing the irrelevant coordinate, and is excluded by
the rank-two theorem.  Thus on the genuinely rank-three hard branch
[
d_1d_2d_3
e0.                                        	ag{2}
]

## 1. The degree-two involution gives a 4+2 decomposition

Let (iota) be the deck involution of the degree-two map
(x:C	omathbf P^1).  It is defined over (mathbf Q).

Since (C) has genus one and (deg(3D_x)=6),
[
dim L(3D_x)=6.
]
The invariant subspace is exactly
[
L(3D_x)^+=langle1,x,x^2,x^3angle.                  	ag{3}
]
Indeed an invariant function belongs to (mathbf Q(x)); a denominator
would give a finite pole on (C), while the pole bound (3D_x) permits a
polynomial of degree at most three.

Likewise
[
dim L(2D_x)=4,qquad
L(2D_x)^+=langle1,x,x^2angle.
]
Choose a nonzero anti-invariant
[
psiin L(2D_x)^-.
]
Then (psi,xpsi) are linearly independent and exhaust the
two-dimensional anti-invariant part of (L(3D_x)).  Consequently
[
oxed{
 k_i=A_i(x)+(b_i+c_i x)psi,qquad
 deg A_ile3,quad i=1,2,3,
}                                                        	ag{4}
]
with rational vectors (b=(b_i)), (c=(c_i)).

Subtracting the (iota)-conjugate of (1) gives
[
oxed{dcdot b=dcdot c=0.}                            	ag{5}
]

## 2. Anti-invariant rank at most one gives weight <= 3

Suppose
[
dimlangle b,canglele1.
]
The common annihilator of (b,c) in (mathbf Q^3) then has dimension at
least two and contains (d).  Choose
[
ellcdot b=ellcdot c=0,qquad ell
otinmathbf Qd.
]
Then
[
Q(x):=ellcdot k=ellcdot A(x)
]
is a polynomial of degree at most three.

If (deg Qle2), the relation
[
ellcdot k=Q(x)
]
already has canonical weight at most three.  If (deg Q=3), write
(a=operatorname{lc}P), (q_3=operatorname{lc}Q), and put
[
m=aell-q_3d.
]
Then (m
otinmathbf Qd) and
[
oxed{mcdot k=R_2(x),qquad deg R_2le2.}             	ag{6}
]
Thus in either case (C) lies on an independent auxiliary surface of
canonical weight at most three.

This is the elliptic analogue of the genus-two anti-invariant-line
argument.

## 3. Full anti-invariant rank gives weight <= 4

Now suppose (b,c) are linearly independent.  By (5) their common
annihilator is the one-dimensional line (mathbf Qd).

Choose indices (i
e j) with
[
Delta_{ij}=b_ic_j-b_jc_i
e0.                           	ag{7}
]
Equation (4) eliminates the single anti-invariant value (psi):
[
oxed{
H_{ij}(x,k)=
 (b_j+c_jx)(k_i-A_i(x))
 -(b_i+c_ix)(k_j-A_j(x))=0.
}                                                         	ag{8}
]
Every term in (8) has canonical weight at most four for
[
operatorname{wt}(x)=1,qquad operatorname{wt}(k_
u)=3:
]
the only mixed terms are (k_
u) and (xk_
u), and the pure
(x)-part has degree at most four.  Hence
[
oxed{operatorname{wt}H_{ij}le4.}                     	ag{9}
]

The relation is genuinely independent of the carrier graph.  If it were a
multiple of
[
P(x)-B-dcdot k,
]
the weight bound would force a multiplier of weight at most one, hence a
linear polynomial in (x).  But the coefficient vector of (H_{ij}) in
the (k)-variables has zero component in the third coordinate
(ell
otin{i,j}), whereas a nonzero multiple of the carrier has
component proportional to (d_ell
e0) by (2).  Contradiction.

After canonical reduction modulo the cubic graph, (8) remains a nonzero
independent relation of weight at most four.

## 4. Consequence: weight 16 has no primitive genus-one branch

Every elliptic degree-six/root-degree-two weight-16 curve therefore lies
on an independent auxiliary of weight at most four:

* anti-invariant rank 0 or 1: weight at most 3;
* anti-invariant rank 2: weight at most 4.

Together with `a06-genus-two-forces-weight-three-auxiliary.md` and the
already-paid rational/parametric genus-zero curve exit, this yields
[
oxed{
	ext{every low-genus curve behind the common weight-16 obstruction
drops to an auxiliary of weight }le4.
}                                                        	ag{10}
]

Since the earlier field-degree audit already rules out genus at least three
for a genuinely primitive weight-16 curve, there is no remaining
positive-genus geometry at weight 16 itself.

The only unfinished item is quantitative bookkeeping: route these exposed
weight-(le4) surfaces through the anisotropic determinant staircase in
the sole short-physical-primary endpoint regime.  This must be checked with
the explicit radial pullback loss; the balanced statement that weights
1--7 have no surviving profile cannot simply be quoted without that audit.

## 5. Explicit profile of the weight-four relation

For later endpoint bookkeeping, (8) is substantially more special than an
arbitrary weight-four polynomial.  Before canonical reduction it consists
of

* a pure polynomial in (x) of degree at most four;
* coefficient-linear terms (k_i,k_j,xk_i,xk_j).

Reducing (x^3,x^4) with the carrier graph preserves coefficient degree
one and introduces no (x^2k) term.  Thus the canonical (x)-blocks have
coefficient degrees bounded by
[
(m_0,m_1,m_2)le(1,1,0).                                 	ag{11}
]
The extremal profile ((1,1,0)) is exactly the only profile that needs to
be retained in a worst-case weight-four endpoint audit.  Any missing block
only improves the one-dimensional jet lower.

For weight at most three, the only new extremal coefficient-linear profile
not already pointwise trivial is the constant-in-(x) coefficient
hyperplane.  It is the profile that should be included separately in the
same endpoint audit.

## 6. Next

Run one exact Fraction certificate for the short-physical-primary
residual, carrying

[
ele(3u-b)/4
]
and the radial pullback loss
[
lambda=max(0,2e+ell-u-2/3)
]
from `mixed-physical-axis-and-face-refunds.md`, for only:

1. weight 3 coefficient-hyperplane profile;
2. weight 4 profile ((1,1,0)).

If those two terminate with fixed margin, the common weight-16 obstruction
is closed and the full A06 anisotropic workstream can be handed to the
integrator for review.
