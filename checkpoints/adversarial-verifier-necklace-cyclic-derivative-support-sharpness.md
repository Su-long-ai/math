# Adversarial verifier — cyclic hole-derivative compression is support-sharp at one saved menu factor

**Audited main:** `support-general-private-necklace-cyclic-hole-derivative-compression.md` through main `823fc141b350a15ed67943ef7cefe854b37d59fb`.

**Status:** the new cyclic reconstruction theorem survives.  The improvement from (K^ell) to (K^{ell-1}) is sharp at the level of an arbitrary exact derivative support.  No further power can come from the zero-sum identity alone.

---

## 1. The exact surviving theorem

For a genuine private (2ell)-necklace, (ellge3), main defines
[
delta_i
=
eta_i-eta_{i+1}
=
H_{i+1}-G_i
]
and proves the exact cyclic identity
[
sum_{i=0}^{ell-1}delta_i=0.
	ag{1}
]

After choosing the canonical first-shore actual root roster and
[
zin V,
]
the first (ell-1) derivatives determine the last one and reconstruct the
entire normalized second-shore score roster.

Hence for an exact derivative menu
[
mathcal D,qquad |mathcal D|=K,
]
the correct support parameter is
[
Z_ell(mathcal D)
=
#{
(delta_0,ldots,delta_{ell-1})inmathcal D^ell:
sum_idelta_i=0
},
]
and
[
mathcal I_{ell,mathcal D}^{m priv}
ll
M^{o(1)}n^{ell+2}Z_ell(mathcal D).
	ag{2}
]

This is correctly typed.

---

## 2. Interval support saturates (K^{ell-1})

Let
[
mathcal D_K
=
{-K,-K+1,ldots,K}.
]
Then
[
|mathcal D_K|=2K+1asymp K.
]

Choose the first (ell-1) coordinates independently in the smaller interval
[
I
=
left[
-leftlfloorrac{K}{ell-1}ightfloor,
leftlfloorrac{K}{ell-1}ightfloor
ight].
	ag{3}
]

For every such choice,
[
left|
delta_0+cdots+delta_{ell-2}
ight|
le K,
]
so
[
delta_{ell-1}
=
-sum_{i=0}^{ell-2}delta_i
inmathcal D_K.
]

Therefore
[
Z_ell(mathcal D_K)
ge
|I|^{ell-1}
gg_ell
K^{ell-1}.
	ag{4}
]

The trivial upper is
[
Z_ell(mathcal D_K)le|mathcal D_K|^{ell-1}ll K^{ell-1}.
	ag{5}
]

Thus
[
oxed{
Z_ell(mathcal D_K)
asymp_ell
K^{ell-1}.
}
	ag{6}
]

So the zero-sum condition saves exactly one free menu coordinate and no
fixed power beyond that for general integer supports.

---

## 3. The same sharpness survives adaptive prefix menus

The main theorem also permits the menu for (delta_i) to depend on the
already exposed first-shore roster, (z), and previous derivatives.

That flexibility cannot improve the universal count.

At each of the first (ell-1) steps choose the same interval (I) in (3).
Every prefix remains admissible, and the final derivative automatically lies
in (mathcal D_K).

Hence an adaptive argument using only

- one menu of size (O(K)) at each exposed derivative;
- and final cyclic zero-sum closure

still has
[
gg K^{ell-1}
]
possible derivative words.

---

## 4. Additive-energy reformulation is genuinely the next structure

The exact quantity
[
Z_ell(mathcal D)
]
is valuable because some broad supports have much smaller zero-sum count.

But (6) shows that no theorem of the form
[
Z_ell(mathcal D)
le
K^{ell-1-arepsilon}
]
can hold from support size alone.

A further saving must exploit that the actual derivatives are not arbitrary
integers:
[
oxed{
delta_i=H_{i+1}-G_i
}
	ag{7}
]
with

- (H_i,G_i) genuine cubic secants from two actual translated root rosters;
- both shore cycles lying in the high rooted-book residual;
- adjacent hole values (eta_i,eta_{i+1}) outside the full original
  difference support;
- represented bridge marks
  [
  G_i+eta_i=H_{i+1}+eta_{i+1}in V.
  ]

Those constraints are absent from the interval model.

---

## 5. Consequence for the corrected threshold

Main obtains the uniform-menu terminal
[
Kle U^2/n^3.
	ag{8}
]

Because (K^{ell-1}) is sharp in (6), the threshold (8) cannot be
polynomially enlarged by a purely cyclic/additive counting improvement that
uses only (|mathcal D|=K) and (sumdelta_i=0).

Any improvement of the long-necklace code budget beyond (8) must lower the
actual physical zero-sum count using the two-shore/hole constraints, or
replace support counting by a weighted operator estimate.

---

## 6. Verifier verdict

**SURVIVES**

- exact hole derivative identity;
- reconstruction from (ell-1) derivatives;
- (K^{ell-1}) uniform-menu upper;
- length-independent terminal (Kle U^2/n^3).

**SHARPNESS**

[
oxed{
Z_ell(mathcal D)asymp K^{ell-1}
}
]
is possible for honest integer supports.

**FALSE SUCCESSOR**

- seek another fixed-power gain from the cyclic zero-sum identity alone.

**LIVE LONG-NECKLACE P0**

Use the simultaneous high rooted-book products, cubic secant provenance and
the fact that the primitive (eta_i)'s are genuine holes in the full
difference set to beat the interval/additive-support model.

No scalar-eighth closure is claimed.
