# A04: the second-eliminant degeneracy is contained in the fixed-pair-sum locus

Status: **PROVED.**

This removes the unresolved algebraic-degeneracy branch in the
root-free second-eliminant transfer, up to (O(n^4)) outer triples.

Recall the rich three-row fan and the nonzero polynomial
[
mathcal K_{012}(D_1,D_2)
=operatorname{Res}_Y(mathcal H_{01}(Y,D_1),mathcal H_{02}(Y,D_2))
]
from `a04-second-eliminant-triple-fan.md`.  The pullback is
[
mathcal Q_{012}(y,z)
=mathcal K_{012}(D_{01}(y,z),D_{02}(y,z)).
]
The old dichotomy left open the case (mathcal Q_{012}equiv0).  We now
classify where that can happen.

## 1. Pair coordinates for the resultant difference

For an outer pair (U_i=(x_i,w_i)), write
[
s_i=x_i+w_i,qquad p_i=x_iw_i.
]
For an inner pair (V=(y,z)), write
[
u=y+z,qquad v=yz.
]
The four-root resultant is
[
R(U_i,V)
=p_i^2+v^2+p_i u^2+(s_i^2-s_i u-2p_i)v-s_ip_i u.
	ag{1}
]

Put
[
alpha_i=s_i-s_0,qquad eta_i=p_i-p_0,qquad i=1,2.
]
Then the achieved row-resultant differences have the exact form
[
oxed{
D_{0i}(u,v)
=-eta_i u^2+alpha_i uv
+A_i u+B_i v+C_i,
}
	ag{2}
]
where
[
A_i=s_0eta_i+alpha_i p_0+alpha_ieta_i,
]
[
B_i=-alpha_i(2s_0+alpha_i)+2eta_i,
qquad
C_i=-eta_i(2p_0+eta_i).
]

Thus the map
[
Phi:(u,v)longmapsto(D_{01}(u,v),D_{02}(u,v))
]
is a polynomial map from the inner-pair plane to the two resultant-difference
coordinates.

## 2. Non-collinear outer pair coordinates give dominance immediately

If
[
alpha_1eta_2-eta_1alpha_2
e0,
	ag{3}
]
the coefficient of (u^2) in the Jacobian determinant
[
J_Phi
=detrac{partial(D_{01},D_{02})}{partial(u,v)}
]
is exactly
[
oxed{2(alpha_1eta_2-eta_1alpha_2)
e0.}
	ag{4}
]
Hence (J_Phi
otequiv0), and (Phi) is dominant over
characteristic zero.

Condition (3) says precisely that the three outer coefficient points
[
(s_0,p_0), (s_1,p_1), (s_2,p_2)
]
are not collinear.

## 3. Collinear outer points still give dominance unless all sums coincide

Suppose the three coefficient points are collinear and pairwise distinct.
Write
[
(alpha_2,eta_2)=lambda(alpha_1,eta_1),
qquad lambda
e0,1.
]
Set (alpha=alpha_1, eta=eta_1).  The resultant (1), evaluated
along the outer line
[
(s(t),p(t))=(s_0+talpha,p_0+teta),
]
is quadratic in (t):
[
R(U(t),V)=R(U_0,V)+tL(u,v)+t^2Q(u,v),
]
where
[
L(u,v)
=eta u^2-alpha uv
 +(2s_0alpha-2eta)v
 -(s_0eta+alpha p_0)u+2p_0eta,
]
[
Q(u,v)=alpha^2v-alphaeta u+eta^2.
]
Consequently
[
D_{01}=-(L+Q),qquad
D_{02}=-(lambda L+lambda^2Q).
	ag{5}
]
The coefficient matrix in ((L,Q)) has determinant
(lambda(lambda-1)
e0).  It remains only to test whether
((u,v)mapsto(L,Q)) is dominant.

Its Jacobian is
[
oxed{
detrac{partial(L,Q)}{partial(u,v)}
=
alpha^2eta u-alpha^3v
+alpha^2s_0eta-alpha^3p_0-2alphaeta^2.
}
	ag{6}
]
If (alpha
e0), the coefficient of (v) is (-alpha^3
e0).
Thus the map is dominant, and by (5) so is (Phi).

The only remaining case is
[
alpha=0.
]
Then collinearity forces (alpha_1=alpha_2=0), i.e.
[
oxed{s_0=s_1=s_2.}
	ag{7}
]
In this case (2) simplifies to
[
D_{0i}(u,v)
=eta_iigl(W(u,v)-eta_iigr),
qquad
W(u,v)=-u^2+s_0u+2v-2p_0.
	ag{8}
]
So the image of (Phi) lies on a line and is not dominant.

We have proved the exact criterion, for three distinct outer pairs:
[
oxed{
Phi	ext{ is non-dominant}
quadLongleftrightarrowquad
s_0=s_1=s_2.
}
	ag{9}
]

## 4. The second-eliminant degeneracy is therefore paid by a fixed-sum cut

The polynomial (mathcal K_{012}) is nonzero by the previous
second-eliminant theorem.

If the outer sums are not all equal, (Phi) is dominant by (9).
A nonzero polynomial cannot vanish identically on a dominant image.
Therefore
[
oxed{
mathcal Q_{012}equiv0
quadLongrightarrowquad
s_0=s_1=s_2.
}
	ag{10}
]

It remains to count such outer triples.  For each integer (s), let
[
m_s=#{(x,w)in A^2:x+w=s}.
]
Then (m_sle n) and (sum_s m_s=n^2).  Hence the number of ordered
outer triples with a common pair sum is
[
sum_s m_s^3
le (max_s m_s)^2sum_s m_s
le n^4.
	ag{11}
]

But the marked root-pair graph forces (n^{6-o(1)}) rich ordered
three-row fans.  Thus the degenerate fans account for only
[
O(n^4)=o(n^{6-o(1)}).
]
After deleting them, there remain
[
oxed{n^{6-o(1)}}
]
generic rich fans on which the second eliminant is a **nonzero**
bounded-degree polynomial in the two achieved resultant differences.

## 5. A03 saturation audit: nonvanishing is not an independent modulus

A03 subsequently proved that the pullback has an unavoidable square
factor:
[
G(Y,Z)^2mid
mathcal Q_{012}(Y,Z)
=mathcal K_{012}(D_{01}(Y,Z),D_{02}(Y,Z)),
]
where (G(Y,Z)=P(Y)+P(Z)-T_0) and the marked scalar score is (t=-G(y,z)).
Thus
[
mathcal Q_{012}=G^2 L_{012}
]
for a polynomial quotient (L_{012}).

The assigned prime (pmid t) therefore automatically divides
(mathcal K_{012}(D_{01},D_{02})); in fact (p^2) divides the raw
pullback up to the fixed coefficient denominator.  A03 also gives a
generic fixture where
[
v_p(mathcal K)=2v_p(t),qquad p
mid L_{012}(y,z).
]
So the raw (pmidmathcal K) relation is **not** an independent
polynomial-modulus condition.  Do not feed it into a sparse-moduli large
sieve as a second prime constraint.

The result proved in this note remains useful but has a narrower meaning:
the *unsaturated pullback* is nonzero for all but (O(n^4)) outer triples.
Equivalently, after deleting the fixed-sum locus, the saturated quotient
(L_{012}) is a nonzero bounded-degree polynomial.  This rules out
identical algebraic collapse, but it does not show (pmid L_{012}).

See A03's exact audit:
`notes/a03-a04-eliminant-saturation-audit.md`.

**Correct impact.**  The fixed-sum classification closes the algebraic
non-dominance branch of the eliminant construction.  It does not close the
prime-modulus transfer.  The live A04/A01 interface is instead the
opposite-residue, zero-sum-lift switching identity in
`notes/a04-switching-row-covariance-midpoint.md`, which retains the
original row weights and physical rank-one coefficient product.

This is stronger than merely saying the degeneracy locus is proper: it
identifies the entire non-dominant locus and proves that it is negligible
at the forced rich-fan scale.
