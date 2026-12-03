# C08 checkpoint — weighted first-difference mass lives on only six active return orders, or five at fixed first voltage

**Status: PROVED exact weighted active-state decomposition and strengthened edge-disjoint return packing. Scalar eighth remains OPEN at the subsequent signed/operator treatment of the packed returns.**

C01's weighted first-difference checkpoint decomposes unequal full-jet pair
mass over every raw Laurent coordinate
[
m=2,ldots,17,
]
and therefore obtains a factor (1/16).

C08 has now classified the complete active return state on both cubic
branches.

- If (D_c
e0), the complete decoder state is
  [
  (C,E,Z,X,Y,T),
  ]
  with active orders
  [
  2,5,8,10,11,13.
  ]
- If (D_c=0), the complete decoder state is
  [
  (c_2,c_5,c_8,c_{11},c_{14},c_{17}),
  ]
  and every other Laurent coefficient through order 17 vanishes.

Thus the weighted pair-mass decomposition has only **six** possible first
differences, not sixteen.

Moreover, on an already-selected fixed-first-voltage carrier, the first
coordinate is constant, so there are only **five** possible first
differences.

Let
[
W=sum_i w_i,qquad Q=sum_i w_i^2
]
for arbitrary nonnegative physical theta-arm weights, and let
[
K=M^{o(1)}
]
be the fixed-source full-state physical fibre bound.

Then:

### Generic theta
Some active order (m) carries ordered physical pair mass
[
oxed{
P_mge rac16left(W^2-KQight).
}
	ag{1}
]

### Fixed-first-voltage theta
Some active order (m>2) carries
[
oxed{
P_mge rac15left(W^2-KQight).
}
	ag{2}
]

These are exact replacements for the old (1/16) routing.

Combining with C02's root-private fixed-edge star bound,
[
max_e L_{mathcal R}(e)le2Wsqrt Q,
]
a coherent branch
[
W^2ge n^arepsilon KQ
]
still gives
[
oxed{
rac{max_eL_{mathcal R_m}(e)}{P_m}
le n^{-arepsilon/2+o(1)},
}
	ag{3}
]
but now the selected return order is known to be one of the actual physical
normalized coordinates rather than an arbitrary raw Laurent order.

Consequently a root-private coherent theta contains
[
oxed{
n^{arepsilon/2-o(1)}
}
	ag{4}
]
pairwise physical-edge-disjoint return words all having the **same active
first-return order**.

No high fixed-edge book remains as an independent obstruction on this
branch.

---

## 1. Exact weighted decomposition in a six-coordinate state

Let every physical arm (F) carry one complete active state
[
S(F)=(s_1,ldots,s_6).
]

For (D_c
e0), take
[
(s_1,ldots,s_6)=(C,E,Z,X,Y,T).
]

For (D_c=0), take
[
(s_1,ldots,s_6)
=(c_2,c_5,c_8,c_{11},c_{14},c_{17}).
]

For a full state (s), let
[
W_s=sum_{F:S(F)=s}w_F.
]

At depth (r-1), let (v) be a prefix
[
(s_1,ldots,s_{r-1}),
]
put
[
W_v=sum_{S(F)supset v}w_F,
]
and for a child value (a=s_r), put
[
W_{v,a}
=
sum_{substack{S(F)supset v\ s_r(F)=a}}w_F.
]

Define the ordered pair mass whose first active difference occurs at this
node:
[
oxed{
P_v=W_v^2-sum_aW_{v,a}^2.
}
	ag{5}
]

Every ordered pair of **different complete active states** has one unique
first differing active coordinate and one unique common prefix.

Therefore
[
oxed{
W^2-sum_sW_s^2
=
sum_{r=1}^{6} sum_{v	ext{ at depth }r-1}P_v.
}
	ag{6}
]

This is an identity.

---

## 2. Full-state diagonal is paid by the arm square function

On either (D_c) branch, fixed source + fixed complete active state has at
most
[
K=M^{o(1)}
]
physical arms:

- (D_c
e0): active six-state is exactly equivalent to (J_{13});
- (D_c=0): (mu_3)-grading makes the six active coordinates exactly
  equivalent to (J_{17}).

Hence, by Cauchy inside each state cell,
[
W_s^2
le
Ksum_{F:S(F)=s}w_F^2.
]

Summing,
[
oxed{
sum_sW_s^2le KQ.
}
	ag{7}
]

Insert (7) into (6).  One of the six active coordinates satisfies
[
P_m
ge
rac16left(W^2-KQight).
]

This proves (1).

---

## 3. The selected coordinate is the exact first Laurent return order

The active-state classifications are triangular.

### (D_c
e0)

The six state coordinates occur exactly at
[
2,5,8,10,11,13.
]

If two states agree in all preceding active coordinates and differ in the
next one, then their raw Laurent germs agree at every lower order and first
differ exactly at that displayed order.

### (D_c=0)

All passive orders vanish identically and the active orders are exactly
[
2,5,8,11,14,17.
]

Thus every pair counted by one (P_m) in (6) has one genuine common first
Laurent return order (m), with no hidden passive coordinate between
active levels.

---

## 4. Fixed-first-voltage specialization gives five orders

Suppose the theta has already been localized to one genuine first path
voltage:
[
C(F)=C_*
]
for every arm.

This occurs, in particular, after the physical fixed-(H) selection in the
return route (and after subtracting any fixed closing-edge contribution).

Then no ordered pair can first differ in coordinate (C=c_2).

Equation (6) reduces to five levels.

Therefore
[
oxed{
P_m
ge
rac15left(W^2-sum_sW_s^2ight)
ge
rac15left(W^2-KQight).
}
	ag{8}
]

The possible selected orders are

### (D_c
e0)
[
oxed{min{5,8,10,11,13}.}
	ag{9}
]

### (D_c=0)
[
oxed{min{5,8,11,14,17}.}
	ag{10}
]

This proves (2).

---

## 5. Combine with the root-private fixed-edge star theorem

C02 proves for **any** selected ordered return-pair family (mathcal R)
inside a root-private theta:
[
oxed{
max_eL_{mathcal R}(e)
le
2Wsqrt Q.
}
	ag{11}
]

The theorem uses only that one physical edge lies in at most one theta arm,
so it is uniform in the selected active return order and in both
(D_c)-branches.

Assume the coherent branch
[
W^2ge n^arepsilon KQ.
	ag{12}
]

Then
[
sqrt Q
le
W,K^{-1/2}n^{-arepsilon/2}
=
Wn^{-arepsilon/2+o(1)}.
	ag{13}
]

For large (n),
[
W^2-KQ
ge
(1-n^{-arepsilon})W^2
ge
rac12W^2.
]

Thus the generic six-order bound gives
[
P_mgerac1{12}W^2,
]
and the fixed-voltage five-order bound gives
[
P_mgerac1{10}W^2.
]

In either case,
[
rac{max_eL_{mathcal R_m}(e)}{P_m}
le
O(1)rac{sqrt Q}{W}
le
oxed{
n^{-arepsilon/2+o(1)}.
}
	ag{14}
]

This is (3).

---

## 6. Edge-disjoint packing at one exact active return order

A return word formed from two fixed-length theta arms uses only (O(1))
physical edges.

Let
[
Lambda=max_eL_{mathcal R_m}(e).
]

Greedily select one remaining return word and delete every word sharing one
of its physical edges.

Each step deletes at most
[
O(1)Lambda
]
weighted pair mass.

Hence the number of selected pairwise physical-edge-disjoint return words is
[
N_{m pack}
gg
rac{P_m}{Lambda}.
]

Using (14),
[
oxed{
N_{m pack}
ge
n^{arepsilon/2-o(1)}.
}
	ag{15}
]

Every packed return has the same exact active first-return order (m).

This is stronger typing than the original C02 conclusion, which used the raw
(1/16) decomposition and only knew (min[2,17]).

---

## 7. Complementary arm-l2 branch

If (12) fails, then
[
Q
>
n^{-arepsilon}K^{-1}W^2.
	ag{16}
]

This is the existing full-state/arm-(ell^2) concentration branch.

The active-state compression makes its meaning sharper: the only
same-state multiplicity hidden in (16) is the (M^{o(1)}) physical fibre of

- one normalized six-state on (D_c
e0), or
- one six-coordinate (mu_3)-graded state on (D_c=0).

It is not a fixed-edge-book obstruction.

---

## 8. What is now closed

On a root-private weighted theta, after the physical state decoder:

- weighted fixed-order routing: **proved with (1/6)**;
- after fixed first voltage: **proved with (1/5)**;
- high fixed-edge return book as an independent branch: **eliminated** on
  the coherent branch;
- coherent branch produces polynomially many pairwise physical-edge-disjoint
  returns at one exact active order;
- complementary branch is explicit arm-(ell^2)/full-state concentration.

No raw 16-order prefix bookkeeping is needed.

---

## 9. Remaining task

The output packing is still only a deterministic physical family.

For the selected order (m), one must use an actually retained signed or
operator observable:

- (m=2): existing first voltage when not already fixed;
- (m=5): second voltage (E), edge-locally encoded by exact determinant;
- (m=8): central (Z);
- (m=10): additive (X);
- (m=11): central (Y);
- (m=13): central (T);
- (D_c=0): the corresponding (mu_3)-graded active coordinates.

No new Fourier projector is created by (15).

No global `STATUS.md` or `HANDOFF.md` edit is made.
