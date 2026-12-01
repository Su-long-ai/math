# A06 — every exposed weight-three auxiliary closes below the half-axis endpoint

Status: **PROVED finite-weight closure.**

Combine this note with
`a06-genus-two-forces-weight-three-auxiliary.md`.
It shows that the newly exposed genus-two sector is completely paid for every fixed anisotropic exponent
[
u<rac12.
]

We use the short-face determinant notation of
`a06-face-gcd-normalization-and-low-u-closure.md`.
At the critical face scale (e=0),

[
h_0=rac{4+u}{3},qquad
eta=rac{1-2u}{3},qquad
artheta=rac{2-u}{3}.
]

For (e>0), the cited face-normalization theorem proves that the determinant, good-bin allowance and radial data are monotone no worse than the (e=0) case.  It is therefore enough to close (e=0).

Assume throughout that
[
0<u<rac12,qquad ule ble vle1,qquad u+b+v=2.
]

Since (vle1),
[
bge1-u. 	ag{1}
]

## 1. The exact weight-three profile deficit is negative

For canonical weight (d=3), the only admissible profile triples are

[
(1,-1,-1),quad
(1,-1,0),quad
(1,0,-1),quad
(1,0,0).
]

Using the short-face coarse deficit
[
Delta(m)
=
arthetaBigl(sum_i(m_i+1)-1Bigr)
-
max_{i:m_ige0}(2i+b,m_i),
]
their values are bounded respectively by

[
artheta-b,qquad
2artheta-4,qquad
2artheta-2,qquad
3artheta-4.
]

Throughout the ordered exponent simplex the first is the largest, so

[
Delta_3leartheta-b.
]

By (1),

[
artheta-b
le
rac{2-u}{3}-(1-u)
=
-rac{1-2u}{3}
=
-eta.
]

Thus

[
oxed{Delta_3le-eta<0.} 	ag{2}
]

This is the extra margin that was not used in the old uniform
(ule7/20) certificate.

## 2. The quotient flatness can be made (-3s+o(1))

Let (f_3(s;w)) be the canonical quotient-determinant threshold obtained by comparing weight (w) and (w-3).

The monomial-shell asymptotics used throughout the finite staircase give, uniformly for (s) in a fixed compact interval,

[
inf_{wge3} f_3(s;w)=-3s.
]

Equivalently, for every fixed (epsilon>0) there is one finite weight
(w_epsilon) such that

[
f_3(s;w_epsilon)le-3s+epsilon 	ag{3}
]

throughout all scales used below.

Choose
[
0<epsilon<eta/4.
]
Then (2)--(3) imply

[
rac{-f_3(s;w_epsilon)-Delta_3}{3}
ge
s+rac{eta-epsilon}{3}
>s.
]

The rarity parameter in the short-face staircase is capped by (s), hence

[
oxed{ho=s.} 	ag{4}
]

So a bad weight-three bin always receives the maximal possible Remez rarity.

## 3. The staircase advances by a fixed amount and terminates

The next admissible fine scale only needs to satisfy

[
s_{m next}<eta+ho.
]

By (4), choose for example

[
s_{m next}=s+eta/2.
]

Thus each unresolved stage advances by a fixed positive amount depending only on the fixed exponent shape.

After finitely many stages,

[
s>1+u.
]

At that point the existing integer terminal in the short-face staircase applies because (ho=s>1+u).

This terminal is reached before the physical root-bin endpoint.  Indeed

[
1+u<rac{4+u}{3}=h_0
iff
u<rac12. 	ag{5}
]

All inequalities are strict.  Hence for every fixed margin
[
ulerac12-kappa
]
one may choose the quotient weight and number of stages uniformly in
(kappa>0).

The face-gcd normalization and the monotonicity in (e) from the cited A06 theorem then transfer the same conclusion to every surviving high-face scale (ege0).

Therefore

[
oxed{
	ext{every independent canonical weight-3 auxiliary is power-saving for every fixed }u<1/2.
}
	ag{6}
]

## 4. Consequence for genus two

The companion hyperelliptic-involution note proves that every genus-two weight-16 subsidiary curve supplies an independent weight-(le3) auxiliary.

Consequently

[
oxed{
g(C)=2, u<1/2
quadLongrightarrowquad
	ext{the A06 branch is paid with a fixed-power deficit.}
}
]

The only genus-two endpoint not covered by this argument is the limiting/high-short-axis sector

[
ugerac12.
]

The primitive weight-16 residual is already elliptic everywhere; this note additionally removes the special lower-weight genus-two sector below the half-axis threshold.
