# Main integrator — bank-global bounded reuse for nonexact high-center base pairs

**Status: PROVED bank-multiplicity reduction. The unrestricted scalar eighth remains OPEN.**

This note sharpens the current supplier aggregation P0.

The existing cross-base derivative-resultant theorem proves that if one fixed
nonresonant ordered base pair is reused by polynomially many physical centers
at one root-scale prime (q), then all coefficients of one bounded-degree
target-side resultant vanish modulo (q).  Those coefficients depend only on
the four literal target chords of the base pair and the fixed cubic.

The simple observation here is that the coefficients are exact
polynomial-height integers.  Therefore one *fixed physical base pair* can be a
polynomial-reuse exceptional pair for only (O_P(1)) root-scale bank primes,
unless it already lies on the exact characteristic-zero resultant carrier.

This is a genuine aggregation statement: the exceptional-prime label is not
free to vary independently with the center.

---

## 1. Fixed physical base pair and its exact resultant vector

Work in the high-center supplier book of
`notes/five-root-cross-base-derivative-resultant.md`.

Fix one ordered nonresonant pair of horizontal bases
[
(R,T).
]
After the finite role refinement, the four target chords
[
mathbf d=(d_1,d_2,d_3,d_4)
]
are literal fixed physical chords.

For a center source chord (c=(x,y)), common heavy-base membership forces
[
mathcal D_{d_1,d_2}(c)=mathcal D_{d_3,d_4}(c).
]
After clearing the live denominators this is
[
F_{m add}(x,y;mathbf d,kappa)=0,
qquad
F_{m mult}(x,y;mathbf d,kappa)=0.
]

The cross-base theorem forms
[
operatorname{Res}_y(F_{m add},F_{m mult})
=
sum_{j=0}^{J}
mathcal R_j(mathbf d,kappa)x^j,
]
after one fixed integral normalization.

For the fixed integral cubic and fixed physical target chords,
[
oxed{
mathbf R(mathbf d)
=
(mathcal R_0,ldots,mathcal R_J)
inmathbf Z^{J+1}.
}
	ag{1}
]

All degrees are absolute and all physical roots have polynomial height, hence
there is a fixed (C_P) such that
[
oxed{
|mathcal R_j(mathbf d,kappa)|
le M^{C_P}
}
	ag{2}
]
for every (j).

The vector (1) is not the zero polynomial in the target data; this is already
certified symbolically in the cross-base checkpoint.

---

## 2. Polynomial center reuse at one q forces q to divide every coefficient

Let (q) be one good root-scale prime from the supplier bank.

Assume the fixed base pair ((R,T)) is reused by more than the absolute
Bézout bound of distinct live source-chord residues at this (q).

Global (q)-root injectivity and the fixed exact center level imply that
polynomially many physical centers give polynomially many distinct source
chord residue points.

Hence the two bounded-degree source curves
[
F_{m add}=0,qquad F_{m mult}=0
]
have a common positive-dimensional component over
(overline{mathbf F_q}).

Therefore their resultant vanishes identically modulo (q), so
[
oxed{
qmid mathcal R_j(mathbf d,kappa)
qquad(0le jle J).
}
	ag{3}
]

Equivalently, if
[
G(mathbf d)
=
gcd{mathcal R_j(mathbf d,kappa):
mathcal R_j(mathbf d,kappa)
e0},
]
then on the nonexact branch
[
oxed{qmid G(mathbf d).}
	ag{4}
]

No center variable appears in (G(mathbf d)).

---

## 3. One nonexact physical base pair has only O(1) exceptional bank primes

Assume now that
[
mathbf R(mathbf d)
e0
]
over the integers.

Then (G(mathbf d)
e0), and by (2)
[
|G(mathbf d)|le M^{C_P}.
	ag{5}
]

Let the live root-scale prime bank satisfy
[
qasymp Q,qquad Qge M^{	heta}
]
for one fixed (	heta>0).  In the critical application
(qasymp n) and (Masymp n^2), so (	heta=1/2+o(1)).

If distinct bank primes
[
q_1,ldots,q_m
]
all support polynomial center reuse of this *same* physical base pair, then
by (4)
[
q_1cdots q_mmid G(mathbf d).
]
Hence
[
Q^mle |G(mathbf d)|le M^{C_P}.
]
Therefore
[
oxed{
mle C_P/	heta+O(1).
}
	ag{6}
]

So:

> **Nonexact bank-reuse theorem.**
> One fixed physical nonresonant base pair whose target resultant vector is
> nonzero over (mathbf Z) can be polynomially center-reused for only
> (O_P(1)) root-scale bank primes.

The bound is absolute for the fixed cubic.  A subpower divisor estimate is
not needed.

---

## 4. The only bank-uniform high-reuse escape is the exact target carrier

If a fixed base pair is polynomially center-reused for more than the
(O_P(1)) primes allowed by (6), then necessarily
[
oxed{
mathcal R_j(mathbf d,kappa)=0
quad	ext{for every }j
}
	ag{7}
]
as exact integers.

Thus the bank-uniform escape is the characteristic-zero target carrier
already isolated in the cross-base theorem.

This is a genuine exact branch.  It is not a modular-to-integer promotion.

After pulling (7) through the eight-divisor reconstruction, the existing
private-prime boundary test applies: any near-full exact carrier must be
fully coupled at every private divisor boundary.

---

## 5. Weighted bank-incidence consequence

Let (mathcal Q) be the root-scale bank and let
[
m_q(R,T)
]
denote the number, or any nonnegative weighted mass, of retained centers that
reuse the fixed ordered base pair at prime (q).

Split base pairs into:

1. **generic/light pairs**, for which the center fibre is below the absolute
   Bézout threshold;
2. **nonexact high-reuse pairs**, for which (4) holds with
   (G(mathbf d)
e0);
3. **exact-carrier pairs**, satisfying (7).

For every fixed nonexact pair,
[
oxed{
#{qinmathcal Q:m_q(R,T)	ext{ is high}}
=O_P(1).
}
	ag{8}
]

Therefore a bank average cannot repeatedly charge the same nonexact physical
base pair at polynomially many distinct (q)'s.

Any bank-level positive mass that remains polynomially large after the usual
prime equalization must consequently do one of two things:

- spread over polynomially many **different physical base pairs**; or
- concentrate on the exact carrier (7).

This removes the false possibility that one small corpus of derived/base
pairs is recycled across an entire prime bank.

---

## 6. Interaction with the q-gap / q-lambda five-root terminal

The derivative-boundary theorem proves that on the generic nonsplit/simple
boundary branch, a q-exceptional base-pair edge already satisfies a literal
q-gap or q-(lambda) five-root terminal.

The present note addresses the aggregation issue left after that local
payment:

- the paid projected pair may forget the center;
- however the same *physical base pair* cannot be a high-reuse exceptional
  object for many bank primes unless (7) holds exactly.

Thus prime-bank entropy is now bounded on every nonexact base pair.

What is **not** yet proved is that this alone matches the original
reciprocal-row weighted lower.  A single exceptional prime can still carry a
large center book, and the exact-carrier branch still requires its own
weighted treatment.

---

## 7. Correct remaining supplier aggregation P0

After this reduction, the live aggregation problem is narrower:

[
oxed{
egin{array}{l}
	ext{(A) one/finitely many exceptional q's carrying a large center reuse}\
qquad	ext{for one nonexact physical base pair,}\[1mm]
	ext{or}\[1mm]
	ext{(B) the exact target-resultant carrier }mathbf R(mathbf d)=0.
end{array}
}
	ag{9}
]

The next useful theorem should therefore retain either

- one absolute center-score / second-port coordinate on the finitely many
  exceptional-q books, so the existing two-outer-state generic rank theorem
  makes the center fibre subpower; or
- the exact carrier (7) together with the private eight-divisor boundaries
  and classify/pay the fully coupled components.

Do **not** search for another local five-root decoder.  On the nonexact branch
the bank multiplicity of high reuse is already (O_P(1)).

**Main scalar eighth remains OPEN.**
