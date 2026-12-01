# A09 — generic family inverse theorems cannot close the multirow zero mode

Status: **PROVED structural no-go.**  Absorbing A08.18--A08.19, the remaining zero mode cannot be closed by any inverse theorem which treats the lifted score rows merely as an abstract family of finite additive sets satisfying the known pairwise energy bounds.

## 1. Abstract extremizer with all currently generic row axioms

A08.18 gives the following model.  Take
[
m=n^2/2
]
rows, each with
[
N_G=2,qquad K_G={a_G,a_G+T}
]
for one common nonzero exact carry (T), with all exact scores globally distinct.

Then:

- exact score multiplicity is one;
- every row is in the surviving medium/small sector;
- any two two-point potential sets satisfy the mutual-Sidon / pairwise fourth-moment scale automatically;
- reciprocal row normalization is exact.

Nevertheless the normalized zero mode satisfies
[
W(T)=1/4,qquad
sum_{t
e0}W(t)^2ge1/8.
	ag{1}
]
This is enormously larger than the required (n^{-1+o(1)}).

Thus the package
[
{	ext{row sizes}, 	ext{exact multiplicity}, 	ext{pairwise mutual-Sidon},	ext{pairwise Hilbert bounds}}
]
is logically insufficient.

## 2. Why simultaneous BSG / Croot--Sisask cannot repair this

The abstract model already has a perfect simultaneous additive explanation: every row contains the same difference (T).

A generic family inverse theorem is therefore not expected to contradict the model.  It will simply recover the common additive structure which is visibly present.

The strongest standard almost-periodicity tools also start after a small-doubling input.  For example the multi-convolution Croot--Sisask corollary gives an almost-period set of size with a loss depending polynomially/exponentially on the seed doubling parameter (K).  By the checkpoint-18 exponent audit, on a row layer (N_G=n^alpha) the best BSG seed still has
[
Kasymp n^{1-alpha}
]
at the endpoint.  Hence in every genuinely surviving layer (alphale1-arepsilon) the almost-period set loses a fixed power.

More importantly, even an ideal lossless simultaneous inverse theorem would only announce the common difference (T) in the model above.  Without root provenance there is no contradiction.

Therefore the obstruction is no longer quantitative BSG technology.  It is the absence of a theorem saying that **many physical cubic score rows cannot share many exact carries in this way**.

## 3. The first physical critical-height model behaves one full power better

A08.17 supplies a genuine critical-height affine fixed-level family with
[
Masymp pasymp n^2
]
and a sharp pointwise active-row count
[
R_p(t_0)asymp n.
]
Yet the complete physical chord decomposition at (p=10007,n=352) gives
[
sum_{t
e0}W_p(t)^2
=
2.38102239234cdot10^{-6}
=
0.2950181985,n^{-2}.
	ag{2}
]
This is one full power below the (n^{-1}) target.

A08.19 explains the mechanism inside this affine architecture: among all synchronous four-role re-pairings, only the taxicab partition produces a nonzero constant level.  Consequently only
[
pm p^3C_0
]
have large row support; every other exact carry in the complete scan has support at most (8).

So the physical cubic family can realize one sharp popular carry but does not realize the many-carry coherence needed for (1).

## 4. Search-space consequence

The following external classes are now rejected as direct endpoint tools:

- ordinary or asymmetric BSG;
- optimal Reiher--Schoen BSG;
- generic many-set/family BSG;
- Croot--Sisask almost-periodicity applied after a generic additive inverse;
- any spectral theorem whose hypotheses are only the pairwise mutual-Sidon/Hilbert data.

A useful theorem must distinguish the abstract two-point common-gap model from the actual polynomial row family.

The next external target is therefore algebraic:

> a Cartesian-product / polynomial-family incidence theorem showing that if polynomially many distinct physical score rows share polynomially many exact lifted carries, then the underlying cubic relation has a low-dimensional additive/multiplicative composition or another classified exceptional architecture.

The known affine taxicab architecture should appear as an exceptional component, not as a counterexample; its contribution is already below the aggregate endpoint because it supports only (O(1)) popular synchronous carries.

## 5. Concrete theorem interface to test

For each row (G), let
[
D_G={t
e0:C_G(t)>0}.
]
The aggregate support statistic is
[
mathcal I
=
sum_t R_p(t)^2
=
sum_{G,H}|D_Gcap D_H|,
qquad
R_p(t)=#{G:tin D_G}.
	ag{3}
]
A support theorem
[
mathcal Ill n^{3+o(1)}
	ag{4}
]
would imply the normalized target up to the existing subpower exact-score multiplicity.

A08.18 shows (4) is false for abstract set families satisfying all current pairwise axioms.  Hence any proof of (4) must use the polynomial representation
[
t=
P(x_1)-P(y_1)-P(x_2)+P(y_2),
qquad
P(x_1)-P(y_1)equiv P(x_2)-P(y_2)equiv Gpmod p,
	ag{5}
]
simultaneously for many different (G).

This is the exact form in which higher-dimensional Elekes--Szabó, semi-algebraic incidence, or determinant-method theorems should be audited next.

## NEXT

Audit higher-dimensional Elekes--Szabó / Cartesian-product incidence theorems and polynomial-family rigidity results directly against (5).  Reject any theorem which sees only an abstract additive family or only one fixed carry.
