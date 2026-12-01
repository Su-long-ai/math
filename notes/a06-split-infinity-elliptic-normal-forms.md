# A06 — split rational-infinity elliptic normal form and exact congruence menu

Status: **PROVED structural reduction.**

This note treats the remaining elliptic, anti-invariant-rank-two,
rational-infinity branch after
`a06-elliptic-rankone-and-nonsplit-closure.md`.
It does not yet claim the final integer-point saving.

Let (C/mathbf Q) be a genus-one curve with degree-two root map
[
x:C	omathbf P^1
]
whose pole divisor splits over (mathbf Q):
[
D_x=P+Q,qquad P,Qin C(mathbf Q),quad P
e Q.
]
The weight-16 coefficient system lies in (L(3P+3Q)).

## 1. Split quartic model with a linear remainder

Choose an affine hyperelliptic model
[
psi^2=F_4(x),
]
with (F_4inmathbf Q[x]) squarefree of degree four.
Because the two points at infinity are rational, the leading coefficient of
(F_4) is a rational square.  Write it as (q^2), (q
e0).

There is a unique quadratic polynomial
[
G_2(x)=q x^2+g_1x+g_0
]
whose square agrees with (F_4) in degrees (4,3,2).  Explicitly, after
writing
[
F_4=q^2x^4+a_3x^3+a_2x^2+a_1x+a_0,
]
take
[
g_1=rac{a_3}{2q},qquad
g_0=rac{a_2-g_1^2}{2q}.
]
Hence
[
oxed{F_4(x)-G_2(x)^2=R_1(x),qquad deg R_1le1.}      	ag{1}
]

Set
[
u=psi-G_2(x),qquad v=psi+G_2(x).
]
Then
[
oxed{uv=R_1(x).}                                      	ag{2}
]
Since (F_4) is squarefree, (R_1
otequiv0); otherwise the quartic
would be a square and (C) reducible.

After interchanging (P,Q) if necessary, the Laurent expansions at
infinity give:
- (u) has its only pole at (P), of order (2);
- (v) has its only pole at (Q), of order (2);
- (xu) has its only pole at (P), of order (3);
- (xv) has its only pole at (Q), of order (3).

At the opposite point, (2) makes (u) or (v) regular; if (R_1) is
constant it actually has an extra zero, which only improves the statements
below.

## 2. Exact low-pole bases

Riemann--Roch on a genus-one curve gives
[
ell(D)=deg Dqquad(deg D>0).
]
The pole orders above therefore identify the following bases:
[
oxed{L(2P)=langle1,uangle,}                         	ag{3}
]
[
oxed{L(3P)=langle1,u,xuangle,}                      	ag{4}
]
and symmetrically
[
L(2Q)=langle1,vangle,qquad
L(3Q)=langle1,v,xvangle.                              	ag{5}
]

For the mixed degree-three divisors,
[
oxed{L(2P+Q)=langle1,x,uangle,}                     	ag{6}
]
[
oxed{L(P+2Q)=langle1,x,vangle.}                     	ag{7}
]
Indeed (1,x,u) have the required pole bounds and are independent:
(u
otinmathbf Q(x)).  The dimension is three.  The mirrored case is
identical.

Finally,
[
oxed{L(3P+3Q)=langle1,x,u,xu,v,xvangle.}            	ag{8}
]
The six functions have distinct one-sided principal parts after separating
the (P) and (Q) poles, hence are independent; the dimension is six.

Thus every A06 coefficient coordinate can be written uniquely as
[
k_i=A_i+B_i x+C_i u+D_i xu+E_i v+F_i xv.                 	ag{9}
]

## 3. Short-coordinate normal forms

Let (s=k_u) be the shortest coefficient coordinate.  The only
non-affine-in-(x) pole patterns left by the earlier closure are now
completely explicit.

### Degree two, one-place
If
[
(s)_infty=2P,
]
then by (3)
[
oxed{s=alpha u+eta,qquad alpha
e0.}              	ag{10}
]
The (2Q) case is the same with (v).

### Degree three, one-place
If
[
(s)_infty=3P,
]
then by (4)
[
oxed{s=alpha xu+eta u+gamma
      =(alpha x+eta)u+gamma,qquad alpha
e0.}       	ag{11}
]
If (alpha=0), the map degree would be at most two.
Again (3Q) is symmetric.

### Degree three, mixed
If
[
(s)_infty=2P+Q,
]
then by (6)
[
oxed{s=alpha u+eta x+gamma,qquad alpha
e0.}     	ag{12}
]
The case (P+2Q) is obtained by replacing (u) with (v).

These are the only split rational-infinity short-coordinate models not
already affine in (x).

## 4. Integral normalization for the r=2 one-place branch

Take (10).  Write
[
alpha=A/D,qquad eta=B/D,
]
with integers (A,B,D), (D>0), and
[
gcd(A,B,D)=1.
]
For every actual integer (s), define
[
m=Ds-B.
]
Then
[
m=Au.                                                     	ag{13}
]
Using (u^2+2G_2(x)u-R_1(x)=0), we get
[
oxed{
m^2+2A,G_2(x)m-A^2R_1(x)=0.
}                                                        	ag{14}
]

After one fixed denominator clearing for the rational model
(G_2,R_1), (14) is an integral equation of bounded degree and
polynomial height.

Two exact congruences follow.

Modulo (A):
[
oxed{m^2equiv0pmod A.}                               	ag{15}
]
Modulo (D), since (mequiv-Bpmod D):
[
oxed{
B^2-2AB,G_2(x)-A^2R_1(x)equiv0pmod D.
}                                                        	ag{16}
]
The polynomial in (16) has degree at most two.

Equation (15) is the **numerator-square branch**; equation (16) is the
**denominator-quadratic branch**.  A final count must control the content of
the quadratic in (16), rather than silently treating the full (D) as an
effective modulus.

## 5. Integral normalization for the r=3 one-place branch

From (11),
[
s-gamma=(alpha x+eta)u.
]
Write
[
alpha x+eta=rac{L(x)}D,qquad
gamma=rac{C}{D}
]
after a common polynomial-height denominator, where (L(x)) is a rational
linear polynomial with integral numerator.  Put
[
m=Ds-C.
]
Then
[
m=L(x)u.                                                  	ag{17}
]
Multiplying the quadratic relation for (u) by (L(x)^2) gives
[
oxed{
m^2+2G_2(x)L(x)m-R_1(x)L(x)^2=0.
}                                                        	ag{18}
]
Modulo (m):
[
oxed{
mmid R_1(x)L(x)^2.
}                                                        	ag{19}
]
After primitive normalization, (18) has bidegree at most ((4,2)) in
((x,m)), but the top (x)-degree occurs through the explicitly factored
linear form (L) and the fixed quadratic polynomial part (G_2).

Independently, the coprime-map theorem
`a06-elliptic-r3-coprime-map-lopsided-cut.md`
already pays all of this (r=3) sector when
[
b>2u.
]
Thus (18)--(19) only need to be exploited in the residual
[
oxed{ble2u.}                                          	ag{20}
]

## 6. Mixed degree-three branch

For (12),
[
u=rac{s-eta x-gamma}{alpha}.
]
Substitute this into (u^2+2G_2u-R_1=0).  After clearing fixed rational
denominators one obtains an irreducible plane relation
[
oxed{
(s-eta x-gamma)^2
+2alpha G_2(x)(s-eta x-gamma)
-alpha^2R_1(x)=0.
}                                                        	ag{21}
]
It has bidegree at most ((3,2)); if the (x^3) coefficient is nonzero,
the same lopsided argument as the (r=3) coprime-map theorem gives
(M^eta n^{u/3}) points per root bin.  A vanishing (x^3) coefficient
is therefore the only algebraically exceptional mixed pattern requiring
separate treatment.

This exceptional cancellation is explicit: it is one polynomial equation
among the leading coefficient of (G_2), (alpha), and (eta).
It should be tested against the carrier score identity rather than hidden
inside a generic elliptic count.

## 7. Exact next arithmetic problem

The split rational-infinity elliptic residual is now reduced to three
concrete tasks.

1. **r=2 one-place:** combine (15) and (16).  Prove that either the
   numerator (A) gives a large square-pitch restriction on (s), or the
   primitive part of the quadratic congruence modulo (D) has a
   power-sized effective modulus.  If its content absorbs the modulus, use
   that divisibility as a genuine algebraic degeneration.
2. **r=3 one-place with (ble2u):** exploit the divisor identity (19)
   and the factored plane equation (18).
3. **mixed r=3:** the generic (x^3) case is already lopsided; classify the
   exact top-coefficient cancellation in (21).

No general elliptic integral-point theorem is required for these reductions.
