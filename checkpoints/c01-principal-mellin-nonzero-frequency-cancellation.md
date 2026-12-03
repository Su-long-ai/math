# C01 checkpoint — the principal Mellin mode is automatically fourth-scale in the nonzero-frequency A01 block

**Status: PROVED exact normalization consequence. Scalar eighth remains OPEN because coordinate-axis blocks are separate.**

Start from A01's exact nonzero-((r,s)) dual-hyperbola block
[
mathcal Q_{
eq0}
=
rac1{p^3}
sum_{gamma,kappa}S_{gamma,kappa}^2
-
rac{p+1}{p^5}
sum_gamma
left(sum_kappa S_{gamma,kappa}ight)^2,
	ag{1}
]
where
[
S_{gamma,kappa}
=
sum_{substack{r,s
e0\rs=kappa}}
|widehat f(gamma,r,s)|^2.
]

Apply multiplicative Parseval on (mathbf F_p^	imes).  For
[
M_gamma(chi)
=
sum_{kappa
e0}
S_{gamma,kappa}chi(kappa),
]
one has
[
sum_{kappa
e0}S_{gamma,kappa}^2
=
rac1{p-1}
sum_chi |M_gamma(chi)|^2.
	ag{2}
]

For the principal character (chi=1),
[
M_gamma(1)
=
T_gamma
:=
sum_{kappa}S_{gamma,kappa}
=
sum_{r,s
e0}
|widehat f(gamma,r,s)|^2.
	ag{3}
]

Substituting (2) into (1), the coefficient of the principal mode is
[
rac1{p^3(p-1)}
-
rac{p+1}{p^5}
=
oxed{rac1{p^5(p-1)}}.
	ag{4}
]

Thus the negative rank-one correction cancels the principal Mellin mode to
two additional powers of (p).

Using only
[
|f|_1le1,
qquad
|f|_2^2lerac{36p}{n^4},
]
the principal nonzero-frequency contribution obeys
[
oxed{
mathcal Q_{
eq0}^{m princ}
ll
n^{-4}.
}
	ag{5}
]

So if a later typing argument collapses a coherent scalar sum to the
principal Mellin character, the obstruction cannot remain inside the
nonzero-dual-frequency block (1).  Any surviving principal obstruction must
come from coordinate-axis / zero-mode placement or from a different
operator before (1) is reached.

---

## 1. Exact Mellin decomposition

Write
[
mathcal Q_{
eq0}
=
mathcal Q_{
eq0}^{m princ}
+
mathcal Q_{
eq0}^{m nonpr}.
]

From (2),
[
mathcal Q_{
eq0}^{m nonpr}
=
rac1{p^3(p-1)}
sum_gamma
sum_{chi
e1}
|M_gamma(chi)|^2.
	ag{6}
]

The principal part is exactly
[
oxed{
mathcal Q_{
eq0}^{m princ}
=
rac1{p^5(p-1)}
sum_gamma T_gamma^2.
}
	ag{7}
]

No inequality has been used to obtain (7).

---

## 2. Crude norm bound is already enough

Because the Fourier transform is unnormalised,
[
|widehat f(gamma,r,s)|
le
|f|_1
le1.
]
Hence
[
T_gamma
le
(p-1)^2
<
p^2.
	ag{8}
]

By three-dimensional Parseval,
[
sum_{gamma,r,s}
|widehat f(gamma,r,s)|^2
=
p^3|f|_2^2.
]
Restricting to (r,s
e0),
[
sum_gamma T_gamma
le
p^3|f|_2^2
le
rac{36p^4}{n^4}.
	ag{9}
]

Therefore
[
sum_gamma T_gamma^2
le
(max_gamma T_gamma)
sum_gamma T_gamma
le
rac{36p^6}{n^4}.
	ag{10}
]

Insert (10) into (7):
[
mathcal Q_{
eq0}^{m princ}
le
rac{36p}{p-1},n^{-4}
=
oxed{O(n^{-4})}.
	ag{11}
]

This is two powers of (n) below the target (n^{-2+o(1)}) energy scale.

---

## 3. Why this does not yet close the scalar theorem

A01 explicitly separates the coordinate-axis Fourier blocks
[
r=0
quad	ext{or}quad
s=0.
]

Equation (1) is only the block where all four dual (A,B) frequencies are
nonzero.

Therefore (11) proves:

- the principal character is harmless inside the genuine dual-hyperbola
  block;
- the live nonzero-frequency difficulty is entirely nonprincipal Mellin
  mass;
- if the newest product-character typing collapses a scalar expression to
  (chi=1), the surviving difficulty must be traced through the axis /
  zero-mode blocks or an earlier operator-ordering step.

It would be incorrect to infer full scalar closure from (11) without that
axis audit.

---

## 4. Immediate successor

For the hyperbola Fourier kernel
[
K_w(r,s)
=
sum_{u
e0}e_p(-ru-sw/u),
]
compute exactly the three axis cases:

[
K_w(0,s),qquad K_w(r,0),qquad K_w(0,0).
]

They are elementary and independent of the cubic geometry.  Insert those
values into the same joint-label Gram normalization and identify whether the
principal physical product character lives entirely in already-paid
coordinate-equality / zero-mode sectors.

No global `STATUS.md` or `HANDOFF.md` edit is made.
