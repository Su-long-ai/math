# A06 — coprime-map lopsided cut for the elliptic r=3 branch

Status: **PROVED curve-level sector closure.**

This treats the remaining elliptic short-coordinate branch when the physical
root map has degree two and the short coefficient coordinate has degree
three.  It is independent of the pole splitting/ramification pattern.

Let (C/mathbf Q) be an absolutely irreducible genus-one subsidiary curve
in the A06 high-(u) residual.  Assume

[
[mathbf Q(C):mathbf Q(x)]=2,qquad
[mathbf Q(C):mathbf Q(s)]=3,
]

where (s=k_u) is the shortest coefficient coordinate.  Write the local
root-bin width as (U) and the short coefficient width as
[
L_u=n^{u+o(1)}.
]

## 1. The (x,s)-map is birational

Let
[
K=mathbf Q(C),qquad K_0=mathbf Q(x,s).
]
Then
[
[K:mathbf Q(x)]
=
[K:K_0],[K_0:mathbf Q(x)],
]
so ([K:K_0]) divides (2).  The same argument using (s) shows that it
divides (3).  Therefore
[
oxed{[K:K_0]=1.}
]

Thus ((x,s)) is birational onto its plane image.

The irreducible relation
[
F(x,s)=0
]
has
[
oxed{deg_xF=3,qquad deg_sF=2.}
]
Indeed the generic fibre over (x) has three (s)-values and the generic
fibre over (s) has two (x)-values.

All coefficients have polynomial height by the standard bounded-degree A06
elimination/minor argument.

## 2. Lopsided integer-point bound

Translate the actual (U	imes L_u) rectangle to the origin.  Translation
does not change the bidegrees.  Since (deg_xF=3), some monomial with
(x)-degree three remains nonzero, and therefore in the
Browning--Heath-Brown lopsided affine-plane-curve bound
[
T=max{U^iL_u^j:x^is^j	ext{ occurs in }F}
]
one has
[
Tge U^3.
]

Their bound gives
[
#{(x,s)	ext{ in the rectangle}:F(x,s)=0}
ll_{eta}M^eta
exp!left(rac{log Ulog L_u}{log T}ight)
ll
M^eta L_u^{1/3}.
]

The birational map has only boundedly many exceptional points, hence
[
oxed{
#C(mathbf Z)_{m actual bin}
ll M^eta n^{u/3}.
}
	ag{1}
]

No elliptic rank, integral-point theorem, pole rationality, or supplied
modulus is used.

## 3. Comparison with the hard A06 curve charge

The old generic degree-six projection used the conservative charge
[
n^{b/6+o(1)}.
]

Whenever
[
oxed{b>2u,}
]
equation (1) is a strict fixed-power improvement:
[
rac u3<rac b6.
]

Therefore every elliptic (r=3) residual point in the sector (b>2u) is
paid at the curve level.  The only elliptic degree-three short-coordinate
sector that can remain is

[
oxed{ble2u.}
]

This cut is complementary to the old short-axis theorem (b>3u): it
continues strictly inside the previously open simplex.

## 4. Scope

The theorem does not treat a degree-two short coordinate.  In that case the
((x,s))-image has bidegree ((2,2)), and the same lopsided estimate gives
only (L_u^{1/2}), which does not improve the old (b/6) charge in the
surviving (ble3u) region.

It also does not claim that the remaining (ble2u) elliptic (r=3)
sector is nonempty after the full determinant staircase.  That is the next
coverage audit.
