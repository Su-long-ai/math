# Adversarial verifier — exact twisted edge-state trace for the alternating B09 closed-word character

**Status:** proved a copy-free exact trace representation of the alternating
one-chain B09 character on the same weighted physical edge-state space used by
the positive Schatten moment.

This is a positive successor to the overlapping-cycle normalization audit.

It does **not** yet convert the positive private simple-cycle lower into a
signed lower, because the trace sums all alternating closed walks and signed
terms may cancel.  What it does prove is that no additional record-to-chord
copy map is needed: after the simple-edge reduction, the complementary chord
label is a deterministic part of the physical edge state.

---

## 1. Physical edge state and complementary chord

Use the row-normalized simple graph from the weighted cycle extraction.

After slot colouring and the simple-edge reduction, every graph edge
[
ein E
]
carries one chosen physical four-root record.

The two graph-root roles are the endpoints
[
ell(e),r(e),
]
and the two complementary roots form one deterministically oriented physical
chord
[
c(e).
]

Thus a graph cycle
[
C=(e_0,ldots,e_{2k-1})
]
has a literal complementary chord stream
[
c_j=c(e_j).
]

On a true private cycle this is precisely the physical witness-chord stream
used by the long-necklace B09 placement.

---

## 2. Weighted right and left twisted transfers

Let
[
b_e=rac1{n^2N_{g(e)}}
]
or omit the common (n^{-2}) if working in the unscaled reciprocal-row
convention.

Fix one multiplicative character
[
chi:mathbf F_p^	imes	omathbf C^	imes.
]

On the cleaned B09 chart define
[
arphi(c,d)=d(c)	heta(c,d).
]

Define edge-state matrices
[
oxed{
T_R^chi(e,f)
=
mathbf1_{{r(e)=r(f)}}
sqrt{b_eb_f},
chi(arphi(c(e),c(f))),
}
	ag{1}
]
and
[
oxed{
T_L^{archi}(e,f)
=
mathbf1_{{ell(e)=ell(f)}}
sqrt{b_eb_f},
overline{chi(arphi(c(e),c(f)))}.
}
	ag{2}
]

If a B09 denominator/zero-phase lane has already been deleted, set the
corresponding entry to zero.

Every deterministic root/privacy/rainbow mask may likewise be inserted as a
zero-one subkernel.

---

## 3. Exact trace expansion

Expand
[
operatorname{tr}
left(
T_R^chi T_L^{archi}
ight)^k.
]

A contributing term is an ordered edge word
[
e_0,ldots,e_{2k-1}
]
with
[
r(e_{2j})=r(e_{2j+1}),
]
[
ell(e_{2j+1})=ell(e_{2j+2}),
]
cyclically.

As in the positive Schatten identity, every edge weight appears in two
adjacent square roots, so the scalar mass is exactly
[
prod_{j=0}^{2k-1}b_{e_j}.
	ag{3}
]

The character factor is
[
prod_{j=0}^{k-1}
chi(arphi(c_{2j},c_{2j+1}))
overline{chi(arphi(c_{2j+1},c_{2j+2}))}.
]

Therefore
[
oxed{
operatorname{tr}
(T_R^chi T_L^{archi})^k
=
sum_{	ext{alternating closed edge walks }C}
left(prod_{ein C}b_eight)
chi!left(
prod_{j=0}^{2k-1}
arphi(c_j,c_{j+1})^{(-1)^j}
ight).
}
	ag{4}
]

The expression inside (chi) is exactly the one-chain alternating B09
invariant
[
mathfrak h(C)
=
prod_jarphi(c_j,c_{j+1})^{(-1)^j}.
]

Hence
[
oxed{
operatorname{tr}
(T_R^chi T_L^{archi})^k
=
sum_C
B_C,chi(mathfrak h(C))
}
	ag{5}
]
over the complete cleaned alternating closed-walk family.

No cycle basis or prefix incidence map appears.

---

## 4. Orientation and antisymmetry

The matrix orientation in (1)--(2) is the ordered walk orientation.

If one uses the opposite repository convention on one bipartite shore, then
[
arphi(d,c)=-arphi(c,d).
]

This only contributes a fixed power of
[
chi(-1)
]
depending on the chosen role/orientation convention and the fixed length.
It can be absorbed into a global unit scalar.

Thus the trace identity is insensitive to the harmless orientation choice.

---

## 5. Relation to the positive Schatten trace

For the trivial character,
[
chi=1,
]
the twisted matrices reduce to the positive incidence Gram kernels
[
P_R,qquad P_L
]
on the cleaned support, and (5) becomes the positive closed-walk moment
[
operatorname{tr}(P_RP_L)^k.
]

So the positive and signed moments live on the **same edge-state trace
family**, not merely on isomorphic cycle spaces.

This is the exact proof-order advantage sought by the direct-trace route.

---

## 6. Elementary operator bound

Because the prepared graph is simple, a physical edge has at most (n)
neighbours through either graph-root endpoint.

Also
[
sqrt{b_eb_f}le n^{-2}.
]

Therefore the scalar Schur test gives, for every fixed (chi),
[
oxed{
|T_R^chi|, |T_L^chi|
ll n^{-1}.
}
	ag{6}
]

This bound uses only the native scalar atom cap and graph-root degree.

It should not be double-counted with the separate all-(delta) Schur gain;
the matrices here are the local graph-incidence/B09 transfers generating the
cycle moment itself.

Consequently
[
left|
operatorname{tr}
(T_R^chi T_L^{archi})^k
ight|
]
has a direct Schatten/operator upper, but the useful comparison with the
private-cycle lower still depends on the actual normalization ledger.

---

## 7. Exact remaining gap

The positive cycle theorem supplies a lower for a **simple induced private
subfamily**
[
sum_{Cinmathscr C_{m priv}}B_C.
]

Equation (5) is a signed sum over the complete alternating closed-walk family.

Because the nontrivial character terms can cancel, positivity does not give
[
left|
operatorname{tr}
(T_R^chi T_L^{archi})^k
ight|
gtrsim
sum_{Cinmathscr C_{m priv}}B_C
]
for any fixed nonprincipal (chi) without an additional
principal/nonprincipal excess theorem.

So the direct-trace route has now been typed as:

[
oxed{
	ext{private positive cycle source}
longrightarrow
	ext{character-preserving closed-walk trace lower}
longrightarrow
	ext{twisted trace upper}.
}
]

The second arrow remains the substantive one.

---

## 8. Interaction with all-delta Schur

The root-injective all-(delta) operator is a different physical relation
on the same record-edge Hilbert space.

A future closure may insert it as one distinguished closure block in a
larger trace, or derive the signed trace lower directly from the existing
character-preserving C04 amplification.

But one must not simply multiply the local graph-incidence
[
n^{-1}
]
from (6) with the all-(delta)
[
n^{-1}
]
as two independent savings.

They are different norm descriptions of a composite trace until an exact
intertwining identity is supplied.

---

## 9. Verifier verdict

**PROVED**

The literal alternating B09 one-chain character has an exact, copy-free,
same-moment-order edge-state trace representation:
[
operatorname{tr}(T_R^chi T_L^{archi})^k.
]

**STILL OPEN**

Convert the actual scalar/private-cycle excess into a lower for this twisted
trace (or for a finite sum with one all-(delta) closure block) without
positive collapse or a second projector count.
