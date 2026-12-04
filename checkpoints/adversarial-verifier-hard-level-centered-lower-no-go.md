# Adversarial verifier — hard-level positivity alone does not force centered two-center mass

**Audited object:** the centered hard-level kernel
[
K^circ(t,t')
=
R_{t'-t}-rac{R_tR_{t'}}{R_0}.
]

**Status:** exact abstract countermodel to any normalization-only lower from “many hard levels” to a polynomial fraction of centered covariance.

This does not model cubic differences. Its purpose is to show that the missing centered lower must use the real cubic/full-label/hole/B09 geometry; it cannot follow from the scalar autocorrelation axioms alone.

---

## 1. Interval multiplicity model

Take the nonnegative integer sequence
[
oxed{
r(s)=1_{{1,ldots,N}}(s).
}
	ag{1}
]

Then
[
R_Delta
=
sum_sr(s)r(s-Delta)
=
oxed{
(N-|Delta|)_+.
}
	ag{2}
]

In particular
[
R_0=N.
]

Choose the hard-level set
[
mathcal T={1,ldots,T},
qquad
1le Tll N.
	ag{3}
]

For every (tinmathcal T),
[
R_t=N-t=N(1-o(1)).
	ag{4}
]

So all selected levels are maximally hard at the scalar normalization scale.

---

## 2. Bare positive two-center mass is (NT^2)

The uncentered correlation is
[
mathcal C
=
sum_{t,t'=1}^T
R_{t'-t}.
]

Since
[
|t'-t|le Tll N,
]
equation (2) gives
[
mathcal C
=
sum_{t,t'}
(N-|t'-t|).
]

Hence
[
oxed{
mathcal C
=
NT^2-rac{T(T^2-1)}3
=
NT^2+O(T^3).
}
	ag{5}
]

The dominant mass is the normalization-forced rank-one direction.

---

## 3. Exact centered kernel

For (t,t'>0),
[
K^circ(t,t')
=
N-|t'-t|
-
rac{(N-t)(N-t')}{N}.
]

Simplifying,
[
oxed{
K^circ(t,t')
=
2min(t,t')
-
rac{tt'}N.
}
	ag{6}
]

This is positive semidefinite, as expected from the general Gram theorem.

---

## 4. Centered total is only cubic in (T)

Sum (6):
[
mathcal C^circ
=
sum_{t,t'=1}^T
K^circ(t,t').
]

The exact identity
[
sum_{t,t'=1}^Tmin(t,t')
=
rac{T(T+1)(2T+1)}6
]
gives
[
oxed{
mathcal C^circ
=
rac{T(T+1)(2T+1)}3
-
rac1N
left(rac{T(T+1)}2ight)^2.
}
	ag{7}
]

For (T=o(N)),
[
oxed{
mathcal C^circ
=
rac23T^3+O(T^2+T^4/N).
}
	ag{8}
]

Therefore
[
oxed{
rac{mathcal C^circ}{mathcal C}
asymp
rac TN
	o0.
}
	ag{9}
]

So arbitrarily many levels may have
[
R_t=(1-o(1))R_0
]
while the centered two-center mass is an arbitrarily small fraction of the positive two-center mass.

---

## 5. Hilbert interpretation

The translated vectors
[
v_t(s)=r(s-t)
]
are nearly parallel to
[
r=v_0
]
when (tll N).

The principal projection
[
rac{R_t}{R_0}r
]
captures almost all of (v_t).

The residual vectors
[
v_t^circ
]
only record the two short interval boundaries created by the shift.

Thus the centered problem is genuinely a **translation-stability inverse**:
large hard autocorrelation can mean “almost the same vector”, not “large nonprincipal direction”.

---

## 6. Consequence for the current fixed-(D) ladder upper

The verifier now has a normalization-correct fixed-(D) B09 upper
[
n^{-2+o(1)}
]
on the signed/centered ladder trace.

This countermodel shows there is no formal reverse inequality of the shape
[
	ext{positive hard-level excess}
Longrightarrow
	ext{comparable centered ladder mass}
]
from the scalar autocorrelation data alone.

The lower must retain at least one specifically physical source of non-principal variation:

- exact full-transition labels;
- two genuine startup holes;
- ordinary-gap/private-divisor data;
- nonlinear B09 holonomy;
- or a characteristic-zero translation-stability inverse special to cubic differences.

---

## 7. Verdict

**FALSE as a normalization-only principle**
[
oxed{
R_tasymp R_0	ext{ on many }t
Longrightarrow
mathcal C^circ
gtrsim
mathcal C,n^{-o(1)}.
}
]

The interval model gives ratio (T/N).

**LIVE**

Prove that the actual cubic-difference multiplicity sequence cannot realize the dangerous near-translation-invariant regime on the same full-label/hole carrier, or exploit the physical labels before the principal projection is collapsed.
