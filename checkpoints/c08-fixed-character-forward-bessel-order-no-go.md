# C08 verifier — native forward Bessel cannot be moved after fixed-character localization

**Status: PROVED operator-order no-go. Not a physical cubic counterexample.**

Main/C01 now has two individually correct inputs:

1. the genuine native forward Bessel theorem, averaged over the already-present
   multiplicative character,
   [
   rac1{p(p-1)}sum_{gamma,chi}|F_q(gamma,chi)|^2
   le n^{-1+o(1)}sum_d b_d|h_{q,d}|^2;
   ]
2. the centered synthesis inverse, which losslessly localizes a power excess
   to one actual nonprincipal character (chi_*) and one score shift
   (	au_*).

The order of these two statements matters.

The (n^{-1}) gain in the first theorem is a **character-average Bessel
gain**. It does not imply the corresponding estimate after (chi_*) has
already been frozen. In fact the fixed-character analogue is false for
arbitrary Hilbert decorations even under a much stronger native-cell mass
cap than the physical theorem supplies.

Thus:

[
oxed{
	ext{average over }chi longrightarrow n^{-1}	ext{ Bessel}
}
]

cannot be rewritten as

[
oxed{
	ext{choose }chi_*	ext{ from coherence}
 longrightarrown^{-1}	ext{ Bessel at }chi_*.
}
]

Any closure using both inputs must either apply the forward Bessel **before**
the character localization and keep enough structure through the later
selection, or prove a new fixed-character middle-operator estimate using
additional physical arithmetic.

---

## 1. Sharp finite-group model

Let (p) be an odd prime and let
[
G=mathbf F_p^	imes.
]
Fix one nonprincipal character
[
chi_*:G	omathbf C^	imes.
]

Use one fixed source state (q) and one fixed target score plane (D). For
each
[
cin G
]
create one formal target state (d_c) with native product label
[
W(q,d_c)=c
]
and mass
[
b_{d_c}=rac1p.
]

Then

[
sum_c b_{d_c}=rac{p-1}{p}<1,
]
and every individual ((D,c))-cell has mass
[
oxed{rac1p}.
]

At the critical first-prime scale (p=n^{2+o(1)}), this is
[
n^{-2+o(1)},
]
which is **smaller** than the physical forward-Bessel cell cap
[
n^{-1+o(1)}.
]

So the model obeys a strictly stronger cell-mass hypothesis.

---

## 2. Choose a decoration adapted to the already-frozen character

Let (v) be a unit vector in an auxiliary Hilbert space and put
[
oxed{
h_{q,d_c}=overline{chi_*(c)},v.
}
]

At the fixed character (chi_*),
[
egin{aligned}
F_q(chi_*)
&=
sum_{cin G}
rac1p
chi_*(c)overline{chi_*(c)}v\
&=
rac{p-1}{p}v.
end{aligned}
]

Hence
[
oxed{
|F_q(chi_*)|^2
=
left(rac{p-1}{p}ight)^2
asymp1.
}
	ag{1}
]

The input weighted energy is only
[
sum_c b_{d_c}|h_{q,d_c}|^2
=
rac{p-1}{p}
asymp1.
]

Therefore a fixed-character analogue of the forward theorem with an
(n^{-1}) gain would require
[
1ll n^{-1+o(1)},
]
which is false.

This failure is by a full factor (n^{1-o(1)}).

---

## 3. The character-averaged theorem remains perfectly true

For an arbitrary character (chi),
[
F_q(chi)
=
rac1p
sum_{cin G}
chi(c)overline{chi_*(c)}v.
]

Character orthogonality gives

[
F_q(chi)=0
quad	ext{unless}quad
chi=chi_*,
]
and at (chi=chi_*),
[
F_q(chi_*)=rac{p-1}{p}v.
]

Thus
[
rac1{p-1}sum_chi|F_q(chi)|^2
=
rac{p-1}{p^2}
asymp
rac1p.
	ag{2}
]

At
[
p=n^{2+o(1)},
]
this is
[
n^{-2+o(1)},
]
which is even smaller than the physical forward-Bessel upper
[
n^{-1+o(1)}
sum_c b_{d_c}|h_{q,d_c}|^2.
]

So there is no contradiction with the C01 theorem. The example demonstrates
exactly that the theorem's strength comes from averaging over the character
coordinate.

---

## 4. Additive score averaging does not repair the fixed-character problem

All target states in the model lie on one score plane (D). Hence the
additive factor
[
e_p(-gamma(D-C_q))
]
is one common unit.

Averaging in (gamma) therefore changes nothing in (1). The obstruction is
specifically the order of the multiplicative-character average and the
selection of (chi_*).

---

## 5. Consequence for the current fixed-character frontier

The current handoff correctly asks for a new theorem at fixed
[
(chi_*,	au_*).
]

This checkpoint shows why that theorem is genuinely new.

The following inference is invalid:

1. centered synthesis selects (chi_*);
2. apply the averaged native forward Bessel theorem at that (chi_*);
3. retain its (n^{-1}) gain.

The averaged Bessel theorem must instead be used **before** any adversarial
Hilbert decoration can correlate with the selected character, or else the
middle operator must contribute additional physical structure which prevents
the decoration in Section 2.

The known rooted hyperbola theorem is one such possible extra input:

- for (chi_*^2
e1), petal--petal interactions reduce to the compressed
  Paley kernel (chi_*^2(a_j-a_i));
- for the quadratic character, that kernel is exactly the coherent
  (J-I) exception.

But this is a **second-order rooted-cell theorem**, not a replacement for
the missing fixed-character one-sided Bessel estimate.

---

## 6. Verifier ledger

- native forward Bessel averaged over (chi): **PROVED**;
- lossless localization of synthesis ratio to one (chi_*): **PROVED**;
- commute the two steps while retaining the (n^{-1}) Bessel gain:
  **FALSE in the abstract Hilbert setting**;
- fixed-(chi_*) physical middle-operator saving: **OPEN**;
- nonquadratic rooted-cell petal kernel: **PROVED (sqrt p) Paley norm**;
- quadratic rooted-cell exception: **PROVED full coherence**.

So the latest main handoff's fixed-character middle operator is a real
remaining obligation, not bookkeeping.

No global `STATUS.md` or `HANDOFF.md` edit is made.
