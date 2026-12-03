# C01 checkpoint — the full principal product-character mode is already target-scale

**Status: PROVED exact physical-space bound, including all dual coordinate axes. Scalar eighth remains OPEN pending typing/integration of the remaining modes.**

Let
[
f(C,A,B)ge0
]
be the genuine A01 three-code measure, with
[
|f|_1le1.
]

Let
[
b=f*widetilde f
]
be its additive autocorrelation:
[
b(c,a,b)
=
sum_{C,A,B}
f(C,A,B)
f(C-c,A-a,B-b).
	ag{1}
]

For the completely nonzero product label
[
w=ab
e0,
]
define
[
B(c,w)
=
sum_{substack{a,b
e0\ab=w}}
b(c,a,b).
	ag{2}
]

The multiplicative Mellin decomposition in the physical product coordinate
(w) gives, for each switching difference (c),
[
sum_{w
e0}|B(c,w)|^2
=
rac1{p-1}
sum_{chi}
left|
sum_{w
e0}B(c,w)chi(w)
ight|^2.
	ag{3}
]

The principal character (chi=1) is therefore
[
mathcal E_{m princ}
=
rac1{p-1}
sum_c
|M_1(c)|^2,
	ag{4}
]
where
[
M_1(c)
=
sum_{w
e0}B(c,w)
=
sum_{a,b
e0}b(c,a,b).
	ag{5}
]

Then
[
oxed{
mathcal E_{m princ}
le
rac1{p-1}.
}
	ag{6}
]

At the active first-prime scale
[
p=n^{2-o(1)},
]
this is
[
oxed{
mathcal E_{m princ}
le
n^{-2+o(1)},
}
	ag{7}
]
exactly the target physical energy scale.

This bound includes all dual (A,B) coordinate-axis contributions.  No
separate axis Fourier audit is needed for the principal physical product
character.

Therefore, if the latest C01 typing result is used to show that a coherent
same-carry scalar expression annihilates every nonprincipal product
character and leaves only (chi=1), that surviving product-character mode
is already paid by (7).

This does **not** assert scalar-eighth closure: one must still verify that the
typed scalar expression is exactly the principal component of (2)--(4), with
no different affine-offset or pre-Mellin operator left outside this
decomposition.

---

## 1. Project to the pair-score coordinate only

Define the positive pair-score marginal
[
F(C)
=
sum_{A,B}f(C,A,B).
	ag{8}
]

Then
[
|F|_1
=
|f|_1
le1.
	ag{9}
]

Its additive autocorrelation is
[
m(c)
=
(F*widetilde F)(c)
=
sum_C F(C)F(C-c).
	ag{10}
]

Expanding (10) in the (A,B) coordinates gives
[
m(c)
=
sum_{a,binmathbf F_p}
b(c,a,b).
	ag{11}
]

Since (fge0), also (bge0).  The principal nonzero-product mass (5)
only deletes the coordinate axes (a=0) or (b=0).  Therefore
[
oxed{
0le M_1(c)le m(c)
}
	ag{12}
]
pointwise.

Any additional physical deletion such as

- (c=0);
- repeated roots;
- shared roots;
- exact-lift restrictions;
- endpoint-disjointness;

only decreases the principal positive mass.

---

## 2. Young closes the principal mode

By Young's convolution inequality,
[
|m|_2
=
|F*widetilde F|_2
le
|F|_1|F|_2.
	ag{13}
]

For a nonnegative vector,
[
|F|_2le|F|_1.
]
Hence
[
oxed{
|m|_2le1.
}
	ag{14}
]

Using (12),
[
sum_c|M_1(c)|^2
le
|m|_2^2
le1.
	ag{15}
]

Insert (15) into (4):
[
oxed{
mathcal E_{m princ}
le
rac1{p-1}.
}
	ag{16}
]

No row-size, score-plane occupancy, MPSS exponent, or character cancellation
is used.

---

## 3. Relation to the negative rank-one correction

On the all-nonzero dual-frequency block, the exact A01 formula is
[
rac1{p^3}sum_{gamma,kappa}S_{gamma,kappa}^2
-
rac{p+1}{p^5}
sum_gamma
left(sum_kappa S_{gamma,kappa}ight)^2.
]

The preceding C01 checkpoint decomposes this in Mellin characters of
(kappa) and proves that its principal component has the even stronger
bound
[
O(n^{-4}).
]

Equation (16) is the complementary **full physical-product** statement:
after the dual coordinate axes are restored, the principal character is
still at most target scale
[
O(p^{-1})=O(n^{-2+o(1)}).
]

So the axis blocks can enlarge the principal mode from fourth scale to the
natural second scale, but not beyond it.

---

## 4. Consequence for the newest character-typing audit

The newest C01 typing statement identifies

- the native physical product label
  [
  w=W_square=-Delta A,Delta B,
  ]
- the A03 inversion Mellin character,
- and the paired B09 product/cofactor character

as the **same multiplicative character variable**.

If a later coherent sum over all
[
w
e0
]
annihilates every nonprincipal character and leaves precisely
[
chi=1,
]
then one must not attempt to stack a second copy of the same character
saving.

But one also does not need a new saving for the surviving principal
product-character mode: (16) already pays it at the target scale.

Thus the correct next integration audit is:

> identify whether the remaining affine-offset / middle operator after
> character collapse is still part of the physical (B(c,w)) principal
> component bounded above, or whether it occurs **before** the
> (fmapsto bmapsto B) Mellin decomposition and hence is a genuinely
> different operator.

That is a typing question, not another finite-field incidence theorem.

No global `STATUS.md` or `HANDOFF.md` edit is made.
