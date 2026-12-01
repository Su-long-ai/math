# A06 — the split one-place elliptic r=3 equation has an x^3 s gain

Status: **PROVED curve-level sector improvement.**

This sharpens the general coprime-map estimate in
`a06-elliptic-r3-coprime-map-lopsided-cut.md`
for the split one-place pole pattern
[
(s)_infty=3P.
]

Use the exact normal form from
`a06-split-infinity-elliptic-normal-forms.md`:
[
s-gamma=(alpha x+eta)u,
qquad
u^2+2G_2(x)u-R_1(x)=0,
]
where
[
deg G_2=2,qquad deg R_1le1,qquad alpha
e0.
]

After clearing a common polynomial-height denominator write
[
m=Ds-C,qquad L(x)=L_1x+L_0,quad L_1
e0.
]
Then the plane equation is
[
oxed{
F(x,s)=
m^2+2G_2(x)L(x)m-R_1(x)L(x)^2=0.
}                                                        	ag{1}
]

## 1. A forced mixed top monomial

Let (g_2
e0) be the leading coefficient of (G_2).
The coefficient of (x^3s) in (1) is exactly
[
oxed{2g_2L_1D
e0.}                                   	ag{2}
]
No other term in (1) contains (x^3s), so this coefficient cannot cancel.

Thus, on a root bin of width
[
U=n^{h+o(1)}
]
and the short-coordinate interval of width
[
L_u=n^{u+o(1)},
]
the Browning--Heath-Brown unequal-box monomial height satisfies
[
oxed{Tge U^3L_u.}                                    	ag{3}
]

The plane curve is non-rational only in the current elliptic branch, but
the determinant estimate itself does not need that fact.

## 2. Improved per-bin point count

The rectangular plane-curve theorem gives
[
N_C(U,L_u)
ll_eta
M^eta
exp!left(
 rac{log U,log L_u}{log T}
ight).
]
Using (3),
[
oxed{
N_C(U,L_u)
ll
M^eta n^{,	heta(h,u)+o(1)},
qquad
	heta(h,u)=rac{hu}{3h+u}.
}                                                        	ag{4}
]

This strictly improves the generic (u/3) bound because (h,u>0):
[
	heta(h,u)<u/3.
]

At the representative hard point
[
(u,b,v)=(0.41,0.77,0.82)
]
and first useful A06 root-bin exponent (happrox4/3-0.195),
(4) is approximately (0.122), below
[
b/6approx0.1283.
]
So the formerly representative weight-16 curve is no longer hard in this
split one-place (r=3) subcase.

## 3. Exact comparison with the old b/6 charge

The new count beats (b/6) precisely when
[
rac{hu}{3h+u}<rac b6.
]
Equivalently,
[
oxed{
b>rac{6hu}{3h+u}.
}                                                        	ag{5}
]

If (bge2u), (5) is automatic, recovering and strengthening the earlier
coprime-map cut.  When (b<2u), (5) is equivalent to
[
oxed{
h<rac{bu}{3(2u-b)}.
}                                                        	ag{6}
]

Since the determinant staircase refines by increasing its scale parameter
(s_{m bin}), hence decreasing
[
h=4/3-s_{m bin},
]
a cell can enter the improved regime at a later rarity stage even when it
fails (5) at the first scale.  This is important for the final exact
weight-16 audit: the curve cost is now scale-dependent and should be fed to
the staircase as (	heta(4/3-s,u)), not replaced by the constant (b/6).

## 4. Scope

The forced (x^3s) monomial is specific to the split **one-place**
degree-three map
[
s-gamma=(alpha x+eta)u.
]

It is not present with the same weight in:

* the ramified Weierstrass (3O) model
  [
  (Ds-B_1x-B_0)^2=A^2(x^3+cdots),
  ]
* the split mixed (2P+Q) model
  [
  (s-eta x-gamma)^2
  +2alpha G_2(x)(s-eta x-gamma)
  -alpha^2R_1(x)=0.
  ]

Those retain the general (u/3) lopsided charge unless another arithmetic
input is used.

## 5. Next

Re-run the high-(u) weight-16 staircase with the scale-dependent cost
[
	heta(4/3-s,u)
=
rac{(4/3-s)u}{3(4/3-s)+u}
]
for the split one-place (r=3) branch.

Do not use this gain for the ramified or mixed pole patterns.
