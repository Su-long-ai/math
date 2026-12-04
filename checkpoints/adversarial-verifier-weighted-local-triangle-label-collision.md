# Adversarial verifier — high rooted books have (K^{-1}) weighted collision in the exact local triangle label

**Status:** proved the weighted form of the existing fixed-shore-chord local-label fibre theorem.

This is a genuine characteristic-zero dispersion statement on the long private branch. It does not introduce a Fourier projector and does not rely on prime scale.

Fix one actual physical shore chord
[
g
]
on one turn role.

For every actual adjacent witness-pair transition over (g), retain the exact local label
[
lambda=(alpha,eta)inmathbf Z^2
]
from the six-root degree-((1,2,3)) moment relation.

The repository already proves:

[
oxed{
g,lambda	ext{ fixed}
Longrightarrow
M^{o(1)}
	ext{ actual private transitions}.
}
	ag{1}
]

We convert this into a weighted collision theorem.

---

## 1. Arbitrary nonnegative transition weights

Let
[
mathcal T_g
]
be any physical family of valid adjacent-witness transitions over the fixed shore chord (g).

Give each transition (	au) a nonnegative weight
[
w_	auleeta.
]

Put
[
P=sum_{	auinmathcal T_g}w_	au.
	ag{2}
]

Define the exact-label mass
[
mu_g(lambda)
=
sum_{substack{	auinmathcal T_g\lambda(	au)=lambda}}
w_	au.
	ag{3}
]

---

## 2. One exact label cell has subpower mass

By (1), every exact label has at most
[
L=M^{o(1)}
]
physical transitions.

Therefore
[
oxed{
|mu_g|_infty
le
Leta.
}
	ag{4}
]

Hence
[
oxed{
sum_lambdamu_g(lambda)^2
le
|mu_g|_infty|mu_g|_1
le
M^{o(1)}eta P.
}
	ag{5}
]

This is exact weighted collision control.

---

## 3. Dyadic comparable-weight form

Suppose
[
etale w_	au<2eta
]
on a dyadic block with
[
K=|mathcal T_g|.
]

Then
[
Pasymp Keta.
]

Equation (5) becomes
[
oxed{
sum_lambdamu_g(lambda)^2
le
M^{o(1)}
K^{-1}P^2.
}
	ag{6}
]

Thus the local exact label has collision probability
[
oxed{
M^{o(1)}/K.
}
	ag{7}
]

No harmonic transform has been used.

---

## 4. Apply to the simultaneous high-book residual

The two-roster/two-mark pruning proves that on an escaping top-scale long necklace, essentially every physical rooted turn has large rooted proper-book size.

The local-label theorem also proves
[
B_g
ll
M^{o(1)}
#operatorname{supp}_g(lambda).
]

On any comparable-weight rooted transition block with
[
Kasymp B_g
]
up to subpower refinements, (6) yields
[
oxed{
	ext{local label collision}
le
M^{o(1)}B_g^{-1}.
}
	ag{8}
]

At the top hard scale, all but possibly one turn on each shore have
[
B_gge n^{3/2-o(1)}.
]

So each such turn is strongly dispersed in a literal exact characteristic-zero label.

---

## 5. This is not an independent Fourier power

The exact cyclic identity
[
sum_jlambda_j=0
]
is a coboundary/gauge.

Therefore one must **not** Fourier-transform the labels around the closed necklace and call (6) a spectral gain.

The lawful uses of (6) are:

1. a collision/square-function estimate before cycle synthesis;
2. an inverse: high repeated local label mass is impossible except on the already-paid subpower fibre;
3. a Bessel analysis map if the local turn is exposed before the target continuation;
4. a two-center TT* where two physically distinct turn labels are retained as output states.

Multiplying (B_g^{-1}) independently around all turns is not justified.

---

## 6. Pair-state interface

In the hole pair-state model, a local outgoing or incoming two-edge star is exactly one of these physical six-root transitions after subpower bridge decoration.

Thus (5)--(6) can be attached locally to the pair-state graph without copying the whole derivative word.

The remaining issue is whether the two-center operator can retain one or two such local label outputs before the row/column aggregation maps are synthesized.

If it can, (6) supplies a real square-function gain against the explicit hole-degree factors from the pair-state bridge factorization.

---

## 7. Verifier verdict

**PROVED**
[
oxed{
sum_lambdamu_g(lambda)^2
le
M^{o(1)}eta P.
}
]

On a (K)-atom dyadic turn:
[
oxed{
sum_lambdamu_g(lambda)^2
le
M^{o(1)}K^{-1}P^2.
}
]

**LIVE**

Insert this local characteristic-zero collision estimate into a genuine two-center / pair-state TT* before any closed-word (L^1) synthesis.
