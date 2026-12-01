# A09 — family-BSG exponent audit on the lifted score rows

Status: **PROVED exponent no-go.**  The optimal Reiher--Schoen Balog--Szemerédi--Gowers theorem does not reduce the remaining medium/small-row zero mode.  The obstruction is quantitative and occurs before any downstream algebraic cut.

Fix one genuine first prime (p).  For a score row (G), let
[
N_G=|mathcal R_G|
]
and let (K_G) denote the multiset of exact integer score lifts
[
k(c)=rac{omega(c)-G}{p}.
]
Exact score multiplicity is (M^{o(1)}), so multiset/set distinctions below cost only (n^{o(1)}).

For two rows define the exact cross-energy
[
E(G,H)
=
sum_{u
e0} C_G(pu)C_H(pu).
]
The unnormalized cross-row endpoint is
[
mathcal Q_p
=
sum_{G,H}rac{E(G,H)}{N_GN_H}.
	ag{1}
]
The desired per-prime bound is
[
mathcal Q_pll n^{3+o(1)},
	ag{2}
]
which becomes (n^{-1+o(1)}) after the genuine (n^{-4}) normalization.

## 1. Dyadic row regularization

Restrict to one row-size layer
[
N_Gasymp s=n^alpha,qquad 0<alpha<1.
	ag{3}
]
Since the total number of physical chords is (n^{2+o(1)}), the number (m) of rows in this layer satisfies
[
mll n^{2+o(1)}/s.
	ag{4}
]

Suppose, in the most favorable case for an inverse theorem, that this layer alone contributes at the critical scale
[
mathcal Q_{p,s}gtrsim n^{3-o(1)}.
	ag{5}
]
Then
[
sum_{G,H}E(G,H)
gtrsim
n^{3-o(1)}s^2.
	ag{6}
]
Using (4), the average cross-energy of a row pair is therefore at least
[
rac{n^{3-o(1)}s^2}{m^2}
gtrsim
n^{-1-o(1)}s^4.
	ag{7}
]

The maximal additive cross-energy at row size (s) is (s^3) up to subpower multiplicity.  Thus (7) corresponds to the BSG parameter
[
oxed{
Klesssim rac ns=n^{1-alpha+o(1)}.
}
	ag{8}
]

If the endpoint exceeds (2) by (n^delta), this only improves (8) to
[
Klesssim n^{1-alpha-delta+o(1)}.
	ag{9}
]

## 2. Even the optimal BSG output is too weak in the surviving range

Reiher--Schoen proves that energy (ge |A|^3/K) yields a subset of size essentially
[
K^{-1/2}|A|
]
with difference-set ratio (O_arepsilon(K^4)).

Grant the most favorable reduction from a large cross-energy pair to a single set of size (asymp s).  Substituting (8), the largest guaranteed structured subset has size
[
sK^{-1/2}
=
n^{(3alpha-1)/2+o(1)},
	ag{10}
]
while its difference-set ratio can still be
[
oxed{
K^4
=
n^{4(1-alpha)+o(1)}.
}
	ag{11}
]

Hence BSG produces subpower doubling only when
[
alpha=1-o(1).
	ag{12}
]

But A01's orthogonal-projection pruning has already paid the entire large-row sector
[
N_Gge n^{1-o(1)}
]
at the target (n^{-1+o(1)}) scale.

Therefore the only regime in which the optimal BSG theorem returns a sufficiently strong additive model is a regime that is no longer present.

For every genuinely surviving medium/small row layer
[
N_Gle n^{1-arepsilon},
]
the theorem permits a polynomial doubling loss at least
[
n^{4arepsilon-o(1)}.
]
That is not a residual reduction: it is far weaker than the algebraic/physical restrictions already available on the exact row family.

## 3. A supercritical violation does not repair the endpoint uniformly

If one assumes an excess (n^delta), (9) changes the doubling exponent to
[
4(1-alpha-delta).
]
This becomes subpower only for
[
alphage1-delta-o(1).
]
Thus BSG could at most delete a narrow near-linear row band depending on the hypothetical excess.  A01 already deletes near-linear rows uniformly, and the endpoint requires a bound with no fixed (delta) reserve.

So this does not close the endpoint by an (arepsilon)-removal argument.

## 4. Relation to the latest A08 sharpness example

A08.17 constructs a critical-height physical family with
[
R_p(t_0)gg n
]
at one exact carry.  This shows the linear pointwise active-row scale is genuinely sharp.

It does **not** saturate the aggregate target: one carry with (R_p(t_0)asymp n) contributes only (n^2) to
[
sum_tR_p(t)^2,
]
where the natural sufficient aggregate threshold is (n^{3+o(1)}).

Thus the remaining obstruction is not one popular carry.  It is simultaneous coherence across polynomially many exact carries, exactly the phenomenon measured by (1).

This is also why a family inverse theorem would need a simultaneous/common-model conclusion, not an ordinary one-set BSG conclusion.

## 5. External-theorem consequence

The following routes are rejected for the current endpoint:

- ordinary BSG;
- optimal Reiher--Schoen BSG applied row-by-row;
- asymmetric BSG applied to one pair of lift sets.

They can only recover useful small doubling in the near-linear row range that is already paid.

A potentially useful external inverse theorem would have to be substantially stronger in a different direction:

> from large **aggregate cross-energy across many row pairs**, extract a common additive model shared by many different (K_G)'s, with a loss depending on the aggregate family energy rather than (K^4) for each individual pair.

No standard BSG theorem found in the audit provides this simultaneous family conclusion at the required endpoint.

## NEXT

Search for simultaneous/family inverse theorems, additive almost-periodicity, or spectral statements that exploit many sets sharing the same popular differences.  A candidate is useful only if, at row size (sle n^{1-arepsilon}), its structural loss is subpower or can be paid by the existing mutual-Sidon / physical-row geometry.
