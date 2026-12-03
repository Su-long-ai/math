# C08 checkpoint — the nominal exceptional exact pair-score fibre is actually O_P(1) on the physical positive interval

**Status: PROVED cleanup strengthening of the binary cubic two-sum theorem. Scalar eighth remains OPEN, but the repeated-T fixed-target star has no exceptional exact-score bucket.**

Several C02 checkpoints use the affine depression

[
X=3au+b,qquad Y=3av+b
]

for the fixed integral cubic

[
P(t)=at^3+bt^2+ct+d,qquad a
e0,
]

and write the exact pair-score equation

[
P(u)+P(v)=S
]

as

[
X^3+kappa X+Y^3+kappa Y=Lambda(S),
	ag{1}
]

where (kappa,Lambda(S)inmathbf Z) depend only on the fixed cubic and the exact score.

For (Lambda(S)
e0), the standard divisor argument gives

[
r(S):=
#{(u,v)in A^2:P(u)+P(v)=S}
le M^{o(1)}.
	ag{2}
]

The existing ledger conservatively leaves the unique possible score (S_0)
with

[
Lambda(S_0)=0
]

at the trivial (n^{1+o(1)}) scale.

On the actual physical domain

[
Asubset[1,M]capmathbf Z
]

and for fixed (P), this exceptional fibre is in fact bounded absolutely
in terms of (P).

Therefore

[
oxed{
sup_S r(S)le M^{o(1)}
}
	ag{3}
]

with **no exceptional exact score**.

---

## 1. Factor the zero transformed score

Put

[
s=X+Y,qquad q=XY.
]

The standard identity is

[
X^3+kappa X+Y^3+kappa Y
=
s(s^2-3q+kappa).
]

Thus at (Lambda(S_0)=0),

[
oxed{
(X+Y)(X^2-XY+Y^2+kappa)=0.
}
	ag{4}
]

There are two components.

---

## 2. The reflection line has only O_P(1) positive integer pairs

On

[
X+Y=0,
]

substitute the physical affine coordinates:

[
(3au+b)+(3av+b)=0.
]

Hence

[
oxed{
u+v=-rac{2b}{3a}.
}
	ag{5}
]

The right side is one fixed rational number depending only on the cubic.

If it is not an integer, there are no physical integer pairs.

If it is an integer (C_P), the number of ordered pairs

[
u,vin[1,M]capmathbf Z,
qquad u+v=C_P
]

is at most

[
max(0,|C_P|+1)=O_P(1).
	ag{6}
]

No signed-root-injectivity cleanup is needed.

---

## 3. The quadratic component is a fixed positive-definite norm equation

On the second component,

[
X^2-XY+Y^2+kappa=0.
]

Equivalently,

[
oxed{
(2X-Y)^2+3Y^2=-4kappa.
}
	ag{7}
]

The left side is nonnegative.

If (kappa>0), there are no solutions.

If (kappa=0), then

[
X=Y=0,
]

so there is at most one transformed ordered pair and hence (O_P(1))
physical pairs.

If (kappa<0), equation (7) gives

[
|Y|le sqrt{rac{-4kappa}{3}},
qquad
|2X-Y|lesqrt{-4kappa}.
]

Since (kappa) is fixed with (P), both (X) and (Y) lie in one fixed
finite interval.  Therefore the number of integer ((X,Y)) solutions is

[
O_P(1).
	ag{8}
]

The affine equations

[
X=3au+b,qquad Y=3av+b
]

recover at most one integer ((u,v)) from each transformed pair.

Hence the quadratic component also contributes only (O_P(1)) physical
pairs.

Combining (6) and (8),

[
oxed{
r(S_0)=O_P(1).
}
	ag{9}
]

---

## 4. Uniform exact pair-score theorem

For every exact integer (S):

- if (Lambda(S)
e0), use the usual divisor argument;
- if (Lambda(S)=0), use (9).

Thus

[
oxed{
#{(u,v)in A^2:P(u)+P(v)=S}
le M^{o(1)}
quad	ext{uniformly in }S.
}
	ag{10}
]

This is stronger than the conservative split in
`c02-fixed-level-state-plane-dominated-by-pair-score.md`.

The improvement uses only:

- fixed integral cubic coefficients;
- physical integer roots in ([1,M]).

It does not use a prime, a row, a character, a target chord, or any
pseudorandomness.

---

## 5. Consequence for one fixed exact-level center record

Let one center record (r) have exact nonzero level (h), with upper pair
score (S).  Its lower pair score is (S-h).

Therefore

[
#{r:S(r)=S, t(r)=h}
le
r(S),r(S-h)
le
M^{o(1)}.
	ag{11}
]

There is now **no exceptional value of (S)**.

Any fixed p-row, q-column, root-private, role, target or word-label
restriction only thins this set.

---

## 6. Consequence for the repeated-T fixed-target star

On C04 checkpoints 79/83/84, let

[
f=(r,r')
]

be a partner center-pair with

[
S(r')-S(r)=T_*
e0.
]

Fix the base exact score

[
S=S(r).
]

By (11),

[
#{r:S(r)=S,t(r)=h}le M^{o(1)}
]

and

[
#{r':S(r')=S+T_*,t(r')=h}le M^{o(1)}.
]

Hence

[
oxed{
#{f:
S(r)=S, S(r')=S+T_*,t(r)=t(r')=h
}
le M^{o(1)}.
}
	ag{12}
]

So a repeated-(T_*) terminal star with

[
K^{1-eta-o(1)}
]

partner center-pairs necessarily uses

[
oxed{
K^{1-eta-o(1)}
}
	ag{13}
]

distinct exact base scores (S), up to the standard subpower loss.

There is no finite exceptional-score branch.

---

## 7. Corrected absolute-state frontier

CP84 proves that fixed relative data leave an algebraic three-dimensional
absolute base state

[
(S,Z,Q).
]

Equation (12) shows that on the physical integer-root carrier the exact
score (S) alone already indexes that base state with subpower
multiplicity.

Therefore the terminal arithmetic problem is exactly:

[
oxed{
	ext{a polynomial exact-score set } mathcal S
quad	ext{versus}quad
	ext{the partner-dependent absolute shift }a_f.
}
	ag{14}
]

There is no residual need to classify an exceptional zero-score pair plane,
and no need to prove a separate physical fibre theorem for ((Z,Q)) once
(S) is fixed.

Useful next outcomes are now even sharper:

1. fixed (a_f) supports only (M^{o(1)}) exact scores (S);
2. a broad ((S,a_f)) graph lies on a bounded-degree characteristic-zero
   carrier already covered by the genus/isogeny ledger;
3. construct a genuine synchronized counterfamily in which (S) and
   (a_f) vary independently.

No global `STATUS.md` or `HANDOFF.md` edit is made.
