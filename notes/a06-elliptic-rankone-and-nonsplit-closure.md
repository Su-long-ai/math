# A06 — elliptic easy sectors collapse to rank-two cubic carriers

Status: **PROVED curve-level closure.**

This note continues
`a06-elliptic-weight16-forces-low-weight-auxiliary.md`
and the coefficient-uniform cubic eighth-moment argument in
`a06-affine-genus2-r2-ranktwo-moment-closure.md`.

Let (C/mathbf Q) be an elliptic subsidiary curve behind the common
weight-16 obstruction.  The root map has degree two and the coefficient
projection is birational of degree six.  Put
[
D_x=(x)_infty,qquad deg D_x=2.
]
Every coefficient function lies in (L(3D_x)), and the degree-two deck
involution (iota) gives
[
k_i=A_i(x)+(b_i+c_i x)psi,qquad deg A_ile3,           	ag{1}
]
for one anti-invariant generator (psi), with
[
dcdot b=dcdot c=0,qquad
dcdot A(x)=P(x)-B.                                      	ag{2}
]
All coefficients have uniformly polynomial height.

We use the already proved uniform cubic moment:
for every integral cubic (phi) of polynomial coefficient height and every
finite root set (mathcal Xsubset[1,M]),
[
E_8(phi,mathcal X)ll M^{1+eta}|mathcal X|^4.        	ag{3}
]

## 1. Anti-invariant rank at most one

Assume
[
dim_{mathbf Q}langle b,canglele1.
]
If both are zero, choose any nonzero rational vector below; otherwise let
(w
e0) span their common line.  Then (din w^perp).

Write (A_3inmathbf Q^3) for the vector of cubic coefficients of
(A_1,A_2,A_3).  From (2),
[
dcdot A_3=operatorname{lc}P
e0.                       	ag{4}
]

The three pair-supported vectors
[
m^{(1)}=(0,w_3,-w_2),quad
m^{(2)}=(-w_3,0,w_1),quad
m^{(3)}=(w_2,-w_1,0)                                    	ag{5}
]
span (w^perp).  If every (m^{(j)}cdot A_3) vanished, then
(A_3in(w^perp)^perp=mathbf Qw), contradicting (4) because
(dperp w).

Hence for at least one (j),
[
m=m^{(j)},qquad mcdot A_3
e0.                         	ag{6}
]
Since (mcdot b=mcdot c=0), (1) gives
[
mcdot k=mcdot A(x),                                    	ag{7}
]
and the right side is a genuine cubic by (6).

Clear the bounded-dimensional rational denominators:
[
phi(x)=D,mcdot A(x)inmathbf Z[x],qquad
phi(x)=sum_{i
e j} M_i k_i,                           	ag{8}
]
where the omitted coefficient axis is (j).  The integer coefficients in
(8) may be polynomially large; the cardinality of the displayed rank-two
progression is nevertheless at most
[
V_jllprod_{i
e j}L_i
     =n^{,2-ell_j+o(1)},                               	ag{9}
]
where (ell_jin{u,b,v}) is the omitted side exponent.

If (m_C) distinct actual roots lie on (C), Cauchy and (8) give
[
E_8(phi,C)gg m_C^8/V_j.
]
Together with (3),
[
m_C^4ll M^{1+eta}V_j,
]
so at critical height (M=n^{2+o(1)}),
[
oxed{
m_Cll n^{,1-ell_j/4+o(1)}.
}                                                        	ag{10}
]
Every side exponent is bounded below by (u>7/20) in the current high-(u)
residual, hence this is a fixed-power deficit.

Thus **all elliptic curves with anti-invariant rank at most one are closed
at the curve level.**

## 2. Anti-invariant rank two with nonsplit infinity

Now assume (b,c) are linearly independent, so the anti-invariant rank is
two.

Suppose the degree-two pole divisor of (x) is a nonsplit rational divisor
[
D_x=Q+Q^sigma
]
with (Q) and (Q^sigma) distinct nonrational conjugate points.

Let (s=k_u) be the shortest coefficient coordinate and let
[
r=[mathbf Q(C):mathbf Q(s)]
]
when (s) is nonconstant.  The earlier short-coordinate projection leaves
only (rle3).

Because (s) is defined over (mathbf Q), its pole divisor is Galois
invariant.  It is supported on (Q,Q^sigma), since (sin L(3D_x)).
Therefore the pole orders at (Q,Q^sigma) are equal.  Consequently
[
r=deg(s)_infty
]
is even.  Nonconstant (rle3) forces
[
oxed{r=2,qquad (s)_infty=D_x.}                       	ag{11}
]

On a genus-one curve,
[
ell(D_x)=deg D_x=2.
]
The functions (1,x) are linearly independent elements of (L(D_x)), so
they form a basis.  Hence
[
oxed{s=alpha x+eta,qquad alpha
e0.}              	ag{12}
]

As in the genus-two affine (r=2) proof, split the simultaneous integrality
condition into divisor-many complete arithmetic progressions
[
x=x_0+h t,qquad s=s_0+ell t.
]
Substitution into the carrier gives an integral polynomial-height cubic
[
phi(t)=P(x_0+ht)-d_u(s_0+ell t)-B
]
whose actual values lie in the two-axis progression
[
d_bI_b+d_vI_v
]
of size at most
[
Vll L_bL_v=n^{2-u+o(1)}.
]
Applying (3) and Cauchy gives
[
oxed{
m_Cll n^{,1-u/4+o(1)}.
}                                                        	ag{13}
]

If (s) is constant, the curve lies in one short-coordinate face and is
already covered by the established short-face curve analysis.

Thus **the entire nonsplit-infinity anti-rank-two elliptic sector is
closed at the curve level.**

## 3. Exact elliptic residual

After (10)--(13), an unresolved elliptic weight-16 curve must satisfy all of:

1. the anti-invariant vectors (b,c) are linearly independent;
2. the degree-two pole divisor (D_x) splits over (mathbf Q), or is a
   ramified rational double point (2O);
3. the shortest coordinate has pole divisor of degree (r=2) or (3) not
   equal to the full split divisor (D_x) (if it were (D_x), the same
   (L(D_x)=langle1,xangle) argument would again make it affine in (x));
4. equivalently, only the rational-infinity low-pole patterns remain:
   [
   2P, 2Q, 3P, 3Q, 2P+Q, P+2Q
   ]
   in the split case, together with the corresponding one-place
   (2O/3O) patterns in the ramified case.

No generic elliptic integral-point theorem is needed outside this finite
pole-pattern menu.

## 4. Next

For these rational-infinity patterns, choose a Weierstrass origin at a
rational pole and exploit the explicit pole basis in (L(3D_x)).
The highest-value target is to show that either

* one rational linear combination of the three coefficient functions is a
  genuine cubic in one degree-(le3) parameter, reducing again to (3); or
* the curve belongs to a one-place/ramified elliptic incidence stratum with
  a genuine native divisor or pitch.

Do not return to arbitrary elliptic curves or to the low-weight surface
routing: all other elliptic sectors have now been removed by direct
curve-level moment bounds.
