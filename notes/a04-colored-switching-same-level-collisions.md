# A04: colored switching of same-level collisions

Status: **PROVED.**

This note converts every genuine same-level eight-root collision into a real
root-pair rectangle.  Unlike the global rectangle supersaturation theorem,
this switching needs no density hypothesis at all.

## 1. Pair-score notation

For an ordered pair (U=(u_1,u_2)), put
[
Sigma_P(U)=P(u_1)+P(u_2),qquad
Sigma_1(U)=u_1+u_2,qquad
Sigma_2(U)=u_1^2+u_2^2.
]

Let
[
U_0=(x_0,w_0),quad U_1=(x_1,w_1),
]
[
V_0=(y_0,z_0),quad V_1=(y_1,z_1).
]
Assume the two diagonal records lie on the same scalar level:
[
Sigma_P(U_0)-Sigma_P(V_0)
=
Sigma_P(U_1)-Sigma_P(V_1)
=t.
	ag{1}
]

Define the switching pitch
[
Delta
=
Sigma_P(U_0)-Sigma_P(U_1).
]
Equation (1) gives the same value on the inner side:
[
Delta
=
Sigma_P(V_0)-Sigma_P(V_1).
	ag{2}
]

## 2. Cross-switching produces symmetric real levels

The two crossed records
[
(U_0,V_1),qquad (U_1,V_0)
]
use only the original eight roots.  Their scalar levels are exactly
[
oxed{t_+=t+Delta,qquad t_-=t-Delta.}
	ag{3}
]

Hence
[
oxed{t_-+t_+=2t,qquad t_+-t_-=2Delta.}
	ag{4}
]

If the original eight roots are all distinct, then both crossed four-root
records are also four-distinct.

Thus every genuine eight-distinct same-level collision gives an actual
three-term scalar progression
[
t-Delta,quad t,quad t+Delta
]
inside the full four-root record set.  The crossed levels need not themselves
be heavy or prime-marked.

## 3. Simultaneous switching of the lower labels

Write (h_{ij},q_{ij}) for the ordinary and square labels of edge
((U_i,V_j)).  Because these labels are pair-potential differences,
[
oxed{
h_{00}-h_{01}-h_{10}+h_{11}=0,
}
	ag{5}
]
[
oxed{
q_{00}-q_{01}-q_{10}+q_{11}=0.
}
	ag{6}
]
The same identity for (t) is (4).

The four resultants satisfy the exact rank-four rectangle identity from
`a04-rank-four-resultant-rectangle.md`:
[
R_{00}-R_{01}-R_{10}+R_{11}
=
(A(U_0)-A(U_1))cdot(B(V_0)-B(V_1)).
	ag{7}
]

So a same-level collision is not merely a pair of isolated points on one
quartic surface: it canonically comes with two real crossed records and a
low-rank resultant relation.

## 4. Zero-pitch and zero-cross-level branches are fourth-moment size

Let
[
E_4(P,A)
=
#{(a,b,c,d)in A^4:
P(a)+P(b)=P(c)+P(d)}.
]
The standard cubic binary-divisor/fourth-moment bound already used in the
repository gives
[
E_4(P,A)ll_{P,eta}M^eta n^2.
	ag{8}
]

### Zero switching pitch

If (Delta=0), then
[
Sigma_P(U_0)=Sigma_P(U_1),
qquad
Sigma_P(V_0)=Sigma_P(V_1).
]
Therefore the total number of such eight-root configurations is at most
[
E_4(P,A)^2
ll_{P,eta}M^eta n^4.
	ag{9}
]

### A crossed level is zero

If (t_+=0), then
[
Sigma_P(U_0)=Sigma_P(V_1).
]
Using the diagonal equality gives also
[
Sigma_P(U_1)=Sigma_P(V_0).
]
Again the number of configurations is at most (E_4(P,A)^2).
The same argument applies to (t_-=0).

Consequently, inside any genuine fixed-power scalar excess
[
Tge n^{5+delta},
]
all three branches
[
Delta=0,qquad t_+=0,qquad t_-=0
]
are negligible after taking the harmless (M^eta) loss much smaller than
the fixed power.

On the surviving switched family one may impose
[
oxed{
t
e0,quad Delta
e0,quad t_-
e0,quad t_+
e0,
}
	ag{10}
]
and the three scalar levels are pairwise distinct.

## 5. Transfer of the heavy prime mark

Suppose the original heavy level carries the prime mark (pmid t) from the
fixed-ratio heavy-mass inverse.  Equation (4) gives the exact crossed
congruence
[
oxed{
t_+equiv -t_-pmod p.
}
	ag{11}
]
Thus the prime mark survives switching as a signed relation between two
actual crossed four-root scores, even though those crossed records were not
part of the original prime-marked subfamily.

This is a useful interface with the signed-dispersion workstream: the
switching does not manufacture a resultant modulus, but it does turn one
marked heavy level into a genuine opposite-score pair modulo the same prime.

## 6. Impact and next discriminator

The A04 residual can now be phrased as a colored rectangle problem.

Every surviving eight-root collision provides:
- one heavy diagonal color (t);
- one nonzero switching pitch (Delta);
- two actual nonzero crossed colors (tpmDelta);
- simultaneous parallelogram identities in (t,h,q);
- the exact rank-four resultant bilinear identity;
- and, on the prime-marked branch, (t_+equiv-t_-pmod p).

The next question is quantitative rather than existential: can the switched
family be regularized so that either

1. the determinant-zero quadratic branch of the resultant bilinear form
   carries a power-scale fraction and is paid geometrically; or
2. the nondegenerate branch yields a signed/incidence saving using the
   opposite-score congruence modulo the heavy prime?

No claim is made here that a generic three-term progression of four-root
scalar levels is already covered by `cubic-scalar-progression-cuts.md`;
that note concerns supplied progressions in actual cubic chord values, so
using it here without an additional transfer would be invalid.
