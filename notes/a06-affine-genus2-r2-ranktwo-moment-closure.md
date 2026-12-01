# A06 — the affine genus-two r=2 branch collapses to a rank-two moment bound

Status: **PROVED curve-level closure.**

This closes the remaining affine branch in
`a06-low-pole-hyperelliptic-reduction.md`.  It does **not** use a
uniform theorem for integral points on moving genus-two curves.

Throughout, (Masymp n^2) is the physical root height and
[
0<ule ble vle1,qquad u+b+v=2.
]
The coefficient box has side lengths
(L_u=n^{u+o(1)},L_b=n^{b+o(1)},L_v=n^{v+o(1)}).

## 1. A coefficient-uniform eighth moment for polynomial-height cubics

Let
[
phi(X)=A_3X^3+A_2X^2+A_1X+A_0inmathbb Z[X],qquad A_3
e0,
]
and suppose all coefficients have height at most (M^C), where (C)
is fixed.  Let (mathcal A) be any finite set of integers in an interval
of length (Nle M^{O(1)}), and put (m=|mathcal A|).  Then for every
(eta>0)
[
oxed{
E_8(phi,mathcal A)
:=
#{phi(x_1)+cdots+phi(x_4)
   =phi(y_1)+cdots+phi(y_4)}
ll_{C,eta} N,M^eta m^4 .
}                                                        	ag{1}
]

For fixed (phi), this is Hughes--Wooley, Theorem 4.1,
[
|E_phi a|_8^8ll N^{1+arepsilon}|a|_2^8.
]
The needed coefficient-uniformity follows directly from their proof rather
than from the fixed-coefficient statement.

Indeed their equations (4.4)--(4.5) give
[
E_8le(8N+1)
left(c_2(0)c_2'(0)+m^4max_{ell
e0}c_2(ell)ight).   	ag{2}
]
All three ingredients are uniform for polynomial-height coefficients.

* The simultaneous zero fibre (c_2(0)) is (O(m^2)) by the fixed-degree
  polynomial zero lemma used in their equation (3.7).  The constant depends
  only on the degree.
* The scalar fourth moment
  (c_2'(0)ll M^eta m^2) follows from
  [
  phi(x)-phi(y)=(x-y)Psi(x,y).
  ]
  At a nonzero difference, the two integer factors divide an integer of
  height (M^{O_C(1)}); the divisor bound is (M^eta).  At zero, the
  bounded-degree equation has (O(m)) ordered roots.
* For (ell
e0), the exact factorization in Hughes--Wooley (3.9) gives
  [
  (x_1-y_1)(x_2-y_1)Psi(x_1,y_1,x_2)=ell.
  ]
  The second-order difference polynomial in the remaining variable is
  nonconstant because (degphi=3).  Hence
  [
  c_2(ell)ll
  	au_3(|ell|)ll M^eta
  ]
  uniformly for
  (|ell|le M^{O_C(1)}).

Substitution into (2) proves (1).  Thus allowing the lower coefficients of
the cubic to vary with the A06 curve does not spend a fixed power.  The
source is:

Kevin Hughes and Trevor D. Wooley,
*Discrete Restriction for ((x,x^3)) and Related Topics*,
Theorem 4.1 and equations (3.7), (3.9), (4.4);
the proof, not merely the theorem statement, is used for uniformity.

## 2. Eliminate the affine shortest coordinate

On the genus-two (r=2) branch already reduced in
`a06-low-pole-hyperelliptic-reduction.md`, the only survivor is
[
s=k_u=alpha x+eta,qquad alpha
e0,                  	ag{3}
]
with rational coefficients of polynomial height.

Write (3) primitively as
[
s=rac{a x+b}{d}.
]
The integer pairs ((x,s)) lie in either no points or one complete
arithmetic progression
[
x=x_0+h t,qquad s=s_0+ell t                            	ag{4}
]
(up to a fixed harmless decomposition if common factors were not removed).
If (h>M), there is at most one actual root and the branch is already paid.
Otherwise (hle M), and all coefficients below remain of uniformly
polynomial height.

Substitute (4) into the carrier equation:
[
P(x)-B-d_us=d_bk_b+d_vk_v.
]
Define the integral cubic
[
phi(t)
=
P(x_0+ht)-d_u(s_0+ell t)-B.                             	ag{5}
]
Its leading coefficient is nonzero and its coefficients have polynomial
height by the standard A06 full-rank height reduction.

Every actual point of the genus-two curve now satisfies
[
oxed{
phi(t)in d_b I_b+d_v I_v,
}                                                        	ag{6}
]
a rank-at-most-two integer progression with at most
[
Vll L_bL_v=n^{,2-u+o(1)}                               	ag{7}
]
possible coefficient labels.  No properness is required.

The key point is that the hyperelliptic coordinate has disappeared from
(6): the affine relation (3) converts the **whole curve**, not one fibre,
into a two-coordinate score carrier.

## 3. Energy contradiction

Let (mathcal T) be the set of (t)'s from actual points of this curve
and (m=|mathcal T|).  Distinct actual roots give distinct (t)'s in
(4).  Four-fold sums of (6) occupy (O(V)) possible values, so Cauchy gives
[
E_8(phi,mathcal T)gg rac{m^8}{V}.                   	ag{8}
]

The (t)-interval has length at most (O(M)).  Apply (1):
[
E_8(phi,mathcal T)ll M^{1+eta}m^4.                   	ag{9}
]
Combining (7)--(9), with (M=n^{2+o(1)}),
[
m^4
ll
M^{1+eta}V
ll
n^{,4-u+o(1)}.
]
Therefore
[
oxed{
mll n^{,1-u/4+o(1)}.
}                                                        	ag{10}
]

Since every A06 anisotropic residual has (uge1/4), this is a uniform
fixed-power deficit.  In particular the affine genus-two (r=2) branch is
strictly cheaper than the weight-16 curve budget.

## 4. Consequence for the weight-16 frontier

The non-affine genus-two (r=2) branch was already divisor-thin by the
Möbius identity
[
(cs-a)(cx+d)=bc-ad.
]
Equation (10) now closes the affine branch too.

Thus the genus-two part of the common weight-16 obstruction is reduced to
the **(r=3) triangular branch only**:
[
s^2-T_3(x)s+N_3(x)=0,qquad
deg T_3,deg N_3le3.                                  	ag{11}
]
The elliptic (rle3) branches remain separate.

The next curve-level target should exploit (11) before returning to any
generic sextic point count.  In particular, do not spend further time on
the genus-two (r=2) hyperelliptic square-value problem: the carrier energy
argument has removed it completely.
