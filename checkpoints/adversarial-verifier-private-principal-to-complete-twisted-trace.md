# Adversarial verifier — private principal-pair excess forces a nonprincipal complete twisted trace once it beats the full-walk baseline

**Status:** proved a quantitative bridge from a genuine private-cycle principal
pair lower to the complete edge-state twisted trace.

This addresses one part of the remaining long signed intertwining gate.
The only price for enlarging from the private simple-cycle subfamily to the
complete alternating closed-walk trace is the trivial-character baseline of
the **full** walk family.

No character-selection factor (p^{-1}) is lost.

---

## 1. Complete walk family and private subfamily

Let (mathscr W) be the complete cleaned alternating closed-walk family in
the edge-state trace, with nonnegative weights
[
B_C=prod_{ein C}b_e.
]

Put
[
W=sum_{Cinmathscr W}B_C.
	ag{1}
]

Let
[
mathscr Psubseteqmathscr W
]
be the true simple induced endpoint-private necklace subfamily supplied by the
positive extraction, and put
[
W_{m priv}
=
sum_{Cinmathscr P}B_C
=
ho W.
	ag{2}
]

No assumption that the private family equals the full walk family is made.

---

## 2. One-chain alternating invariant

For every clean closed walk define
[
mathfrak h(C)
=
prod_j
arphi(c_j,c_{j+1})^{(-1)^j}
inmathbf F_p^	imes.
]

For each multiplicative character (chi), put
[
S_chi
=
sum_{Cinmathscr W}
B_C,chi(mathfrak h(C)).
	ag{3}
]

By the exact twisted edge-state trace theorem,
[
oxed{
S_chi
=
operatorname{tr}
(T_R^chi T_L^{archi})^k.
}
	ag{4}
]

For the trivial character,
[
S_1=W.
]

---

## 3. Exact principal-pair Fourier identity on the complete family

Let
[
M_{m pr}
=
sum_{C,C'inmathscr W}
B_CB_{C'}
1_{{mathfrak h(C)mathfrak h(C')=1}}.
	ag{5}
]

Multiplicative character orthogonality gives
[
oxed{
M_{m pr}
=
rac1{p-1}
sum_{chi}S_chi^2.
}
	ag{6}
]

The square is literal rather than absolute because the principal condition is
on the product
[
mathfrak h(C)mathfrak h(C'),
]
not on a quotient.  The total expression is nevertheless real and
nonnegative.

Separating the trivial character,
[
oxed{
M_{m pr}-rac{W^2}{p-1}
=
rac1{p-1}
sum_{chi
e1}S_chi^2.
}
	ag{7}
]

---

## 4. Insert a private all-cell principal lower

Suppose the private source supplies all-cell principal pairs of total weight
at least
[
oxed{
M_{m priv}^{m all-pr}
ge
sigma W_{m priv}^2.
}
	ag{8}
]

Every all-cell principal pair satisfies the weaker global alternating
principal condition, so by positivity
[
M_{m pr}
ge
M_{m priv}^{m all-pr}
ge
sigmaho^2W^2.
	ag{9}
]

Therefore
[
oxed{
M_{m pr}-rac{W^2}{p-1}
ge
left(
sigmaho^2-rac1{p-1}
ight)W^2.
}
	ag{10}
]

Define
[
arepsilon
=
sigmaho^2-rac1{p-1}.
]

If
[
oxed{arepsilon>0,}
	ag{11}
]
the complete walk family has a genuine principal excess.

---

## 5. A nonprincipal twisted trace is large with no p-loss

From (7) and (10),
[
left|
sum_{chi
e1}S_chi^2
ight|
ge
(p-1)arepsilon W^2.
]

Hence
[
sum_{chi
e1}|S_chi|^2
ge
(p-1)arepsilon W^2.
	ag{12}
]

There are (p-2) nontrivial characters, so some (chi
e1) satisfies
[
oxed{
|S_chi|^2
ge
rac{p-1}{p-2},
arepsilon W^2.
}
	ag{13}
]

Thus
[
oxed{
left|
operatorname{tr}
(T_R^chi T_L^{archi})^k
ight|
ge
(1+o(1))sqrt{arepsilon},W.
}
	ag{14}
]

No factor (1/p) is paid in selecting the character.

The only threshold is beating the full-family trivial baseline.

---

## 6. Quantitative interpretation at root scale

At
[
pasymp n,
]
the baseline is
[
rac1{p-1}=n^{-1+o(1)}.
]

Therefore it is enough that
[
oxed{
sigmaho^2
gg
n^{-1+o(1)}.
}
	ag{15}
]

Examples:

- if the private extraction retains (n^{-o(1)}) of the complete weighted
  walk moment and the all-cell principal density is fixed-power larger than
  (n^{-1}), the bridge is automatic;
- if (ho) is only (n^{-eta}), the required principal density becomes
  [
  sigmagg n^{-1+2eta}.
  ]

So the private-to-complete leakage is now an explicit exponent comparison.

---

## 7. What this does not yet prove

The theorem does not supply (8).

That lower must come from the actual hypothetical scalar excess / B09
principal branch with original weights.

It also does not upper-bound the twisted trace by the all-(delta) operator.
The direct trace now has the correct signed lower; the remaining upper-side
task is to place the root-injective (n^{-1}) physical block as the genuine
non-isometric closure/twist of the same trace.

Thus the long trace program is reduced to two concrete checks:

1. verify (sigmaho^2>1/(p-1)) in the contradiction ledger;
2. identify/bound the selected nonprincipal twisted trace with the all-(delta)
   physical relation.

---

## 8. Verifier verdict

**PROVED**

A sufficiently dense private all-cell principal pair source cannot disappear
when enlarged to the complete closed-walk trace.  Once it beats the full
trivial baseline, some nonprincipal complete twisted edge-state trace is
large at the same moment order and with no character-selection loss.
