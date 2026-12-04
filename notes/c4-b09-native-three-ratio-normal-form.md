# C4 / B09 principal: native lambda cross-ratio is a quadratic three-ratio normal form

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** PROVED exact native ratio reduction. On (pmid D), the decomposable lambda side of a principal ladder is determined by the two vertical transition lambda-ratios and one horizontal source ratio. The two vertical ratios are two-valued rational functions of the exact Kummer cells ((A,C)); after prescribing the mu cross-ratio, the horizontal ratio satisfies one explicit quadratic. Thus the decomposable lambda geometry contributes no hidden two-dimensional fibre.

This continues
`c4-l2-curved-kummer-lambda-bridge.md`,
`c4-l2-b09-lambda-mu-crossratio.md`, and
`c4-b09-unit-mu-crossratio-crossed-lambda-terminal.md`.

---

## 1. Four lambda values and three ratios

Let
[
E=(a,b),qquad F=(a',b')
]
be two clean root-disjoint transitions with common exact increment
[
d(b)-d(a)=d(b')-d(a')=D.
]

At the bank-first good prime
[
pmid D,
]
write the four nonzero one-chord lambda values as
[
lambda_a,lambda_b,lambda_{a'},lambda_{b'}.
]

Define the two vertical transition ratios
[
oxed{
Lambda_E=rac{lambda_b}{lambda_a},
qquad
Lambda_F=rac{lambda_{b'}}{lambda_{a'}}
}
	ag{1}
]
and the horizontal source ratio
[
oxed{
R=rac{lambda_{a'}}{lambda_a}.
}
	ag{2}
]

Then
[
lambda_b=Lambda_Elambda_a,
qquad
lambda_{a'}=Rlambda_a,
qquad
lambda_{b'}=Lambda_FRlambda_a.
	ag{3}
]

Thus the common scalar factor (lambda_a) is projectively irrelevant.

---

## 2. Exact three-ratio formula for the lambda cross-ratio

The principal lambda factor is
[
operatorname{CR}_lambda
=
rac{
(lambda_b-lambda_a)
(lambda_{b'}-lambda_{a'})
}{
(lambda_{a'}-lambda_a)
(lambda_{b'}-lambda_b)
}.
	ag{4}
]

Substitute (3).  Every factor of (lambda_a) cancels, giving
[
oxed{
operatorname{CR}_lambda
=
rac{
R(Lambda_E-1)(Lambda_F-1)
}{
(R-1)(Lambda_FR-Lambda_E)
}.
}
	ag{5}
]

No root variable remains in the decomposable part except through the three ratios
[
(Lambda_E,Lambda_F,R).
]

The six lambda-collision factors are now transparent:

- vertical:
  [
  Lambda_E=1,qquad Lambda_F=1;
  ]
- horizontal side:
  [
  R=1,qquad Lambda_FR=Lambda_E;
  ]
- crossed:
  [
  R=Lambda_E,qquad Lambda_FR=1.
  ]

All six are q-side five-root terminals on the current clean carrier.

---

## 3. The vertical ratios are exact Kummer functions modulo inversion

For one transition with ordinary gap defect
[
A=v-u
]
and curved defect
[
C=L_1-L_0,
]
the exact Kummer identity gives
[
3A(u+v)^2
=
16D-12C-A^3-16kappa A.
	ag{6}
]

On
[
pmid D,
]
the vertical lambda ratio is
[
Lambda=(u/v)^2.
]

Put
[
z=rac{(u+v)^2}{A^2}.
]
Modulo (p),
[
oxed{
z
=
-rac{12C+A^3+16kappa A}{3A^3}.
}
	ag{7}
]

As in the curved-Kummer bridge,
[
oxed{
Lambda+Lambda^{-1}
=
2rac{z^2+6z+1}{(z-1)^2}.
}
	ag{8}
]

Therefore every live Kummer cell ((A,C)) determines the unordered pair
[
oxed{
{Lambda,Lambda^{-1}}
}
	ag{9}
]
by a fixed rational function over (mathbf F_p).

No value of the exact original increment (D) remains in (7)--(9) after reduction modulo the native prime.

Thus on the bank-first fixed-(p) corpus the vertical decomposable B09 data are genuinely **D-free Kummer labels**.

---

## 4. Prescribing the mu cross-ratio leaves a quadratic for (R)

Let
[
M
=
operatorname{CR}_mu
=
rac{
mu(a,b)mu(a',b')
}{
mu(a,a')mu(b,b')
}
inmathbf F_p^	imes.
	ag{10}
]

On a principal ladder,
[
operatorname{CR}_lambda=M.
]

Using (5),
[
M(R-1)(Lambda_FR-Lambda_E)
=
R(Lambda_E-1)(Lambda_F-1).
]

Hence (R) satisfies
[
oxed{
MLambda_FR^2
-
Bigl(
M(Lambda_E+Lambda_F)
+
(Lambda_E-1)(Lambda_F-1)
Bigr)R
+
MLambda_E
=
0.
}
	ag{11}
]

On the live chart
[
M
e0,qquad Lambda_F
e0,
]
so (11) is a genuine quadratic.

Therefore
[
oxed{
(Lambda_E,Lambda_F,M)
Longrightarrow
O(1)
	ext{ possible horizontal source ratios }R.
}
	ag{12}
]

Combining with (9):
[
oxed{
(A_E,C_E,A_F,C_F,M)
Longrightarrow
O_P(1)
	ext{ possible }R.
}
	ag{13}
]

The bounded ambiguity includes the two inversion choices in (9).

---

## 5. The unit-mu case recovers the crossed collision factorization

Set
[
M=1.
]
Equation (11) factors:
[
oxed{
(Lambda_FR-1)(R-Lambda_E)=0.
}
	ag{14}
]

These are precisely
[
lambda(a)=lambda(b')
quad	ext{or}quad
lambda(b)=lambda(a'),
]
the crossed lambda terminals proved in the preceding checkpoint.

So the unit-mu deletion is the exact reducible specialization of the general quadratic normal form.

---

## 6. Consequence for the dimension-two principal escape

A fixed-(D) transition is generically parametrized by
[
(A,C,mu).
]
The modular principal escape was previously a dimension-two correspondence in two transition states.

The present reduction shows that its decomposable lambda part has the following structure:

1. each vertex Kummer cell ((A,C)) supplies only a two-valued vertical ratio (Lambda);
2. after the pair-dependent scalar (M=operatorname{CR}_mu) is known, the remaining horizontal lambda ratio is only quadratic.

Therefore no two-dimensional escape can be hidden in unconstrained lambda projective geometry.

Any surviving dimension-two principal correspondence must carry its genuine freedom in the pair-dependent symmetric (mu)-cross-ratio itself.

Equivalently:
[
oxed{
	ext{after Kummer compression, the exceptional dimension is a mu-geometry problem.}
}
	ag{15}
]

This sharpens the qualitative statement that “the nonlinear freedom lives in (mu)” into the explicit quadratic normal form (11).

---

## 7. Successor

For the two root-disjoint pairings of one hollow C4, attach their two nonunit mu cross-ratios
[
M_1,qquad M_2.
]

All lambda-side ratios in both principal equations are finite algebraic covers of

- the exact Kummer cells of the four transitions;
- (M_1,M_2).

Thus the remaining crossed-principal component classification may be carried out entirely on the two (mu)-cross-ratios and the exact Kummer cells; no four independent lambda coordinates need be retained.

A one-dimensional joint image of ((M_1,M_2)) gives the desired bounded-degree carrier.  A genuinely two-dimensional image should make the two crossed principal equations independent and drop the modular escape dimension.

**Main scalar theorem remains OPEN.**
