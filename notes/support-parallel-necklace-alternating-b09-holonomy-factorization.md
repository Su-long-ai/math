# Parallel private necklaces: alternating B09 ladder holonomy factorizes into two one-chain invariants

**Branch:** `research/main-general-induced-necklace-code-budget`  
**Date:** 2026-12-04  
**Status:** PROVED exact global holonomy factorization and weighted Fourier placement. No scalar power saving is claimed by orthogonality alone.

This note continues from the gauge-free antisymmetric B09 kernel
[
arphi(c,d)=d(c)	heta(c,d),
qquad
arphi(d,c)=-arphi(c,d),
]
on the clean nonzero B09 chart.

For one checkerboard ladder cell with chord states
[
a,b,a',b'
]
the literal local holonomy is
[
mathcal H(a,b;a',b')
=
rac{
arphi(a,b)arphi(a',b')
}{
arphi(a,a')arphi(b,b')
}.
	ag{1}
]

The new observation is global:

> on an even closed parallel ladder, the alternating product of the local
> holonomies has **no cross-chain factors at all**.  It is the product of one
> invariant of the first physical chain and one invariant of the second.

Therefore the global principal closed-word selector can be Fourier-expanded
on one-chain objects before any outer-anchor square or pairwise Cauchy.

## 1. Two closed physical chains

Let
[
mathcal C=(e_0,e_1,ldots,e_{m-1}),
qquad
mathcal C'=(e'_0,e'_1,ldots,e'_{m-1}),
	ag{2}
]
be two parallel true physical witness chains of the same even length
[
m=2ell,
]
with cyclic conventions
[
e_m=e_0,qquad e'_m=e'_0.
]

Assume all B09 factors below lie on the already-retained clean chart, so
every displayed (arphi)-value is in the chosen
(mathbf F_p^	imes).

At position (j), put
[
h_j=arphi(e_j,e_{j+1}),
qquad
h'_j=arphi(e'_j,e'_{j+1}),
	ag{3}
]
and the cross-chain factor
[
v_j=arphi(e_j,e'_j).
	ag{4}
]

The gauge-free local ladder holonomy is
[
oxed{
mathcal H_j
=
rac{h_jh'_j}{v_jv_{j+1}}.
}
	ag{5}
]

No assumption that (mathcal H_j=1) is made.

## 2. Alternating product cancels every vertical factor

Let
[
arepsilon_j=(-1)^j.
]

Take the alternating product of (5):
[
prod_{j=0}^{m-1}mathcal H_j^{arepsilon_j}.
	ag{6}
]

A fixed vertical factor (v_k) occurs in the denominators of the cells
(k) and (k-1).  Its total exponent is
[
-arepsilon_k-arepsilon_{k-1}=0
	ag{7}
]
because (m) is even and the indices are cyclic.

Hence all cross-chain factors cancel **exactly**:
[
oxed{
prod_{j=0}^{m-1}mathcal H_j^{(-1)^j}
=
left(
prod_{j=0}^{m-1}h_j^{(-1)^j}
ight)
left(
prod_{j=0}^{m-1}(h'_j)^{(-1)^j}
ight).
}
	ag{8}
]

Define the one-chain alternating B09 invariant
[
oxed{
mathfrak h(mathcal C)
:=
prod_{j=0}^{m-1}
arphi(e_j,e_{j+1})^{(-1)^j}
inmathbf F_p^	imes.
}
	ag{9}
]

Then
[
oxed{
mathcal H_{m alt}(mathcal C,mathcal C')
:=
prod_jmathcal H_j^{(-1)^j}
=
mathfrak h(mathcal C),
mathfrak h(mathcal C').
}
	ag{10}
]

This identity does not require any local cell to be principal.

## 3. Global principal closed word is an inverse-class relation

The alternating global principal condition
[
mathcal H_{m alt}(mathcal C,mathcal C')=1
	ag{11}
]
is therefore exactly
[
oxed{
mathfrak h(mathcal C')
=
mathfrak h(mathcal C)^{-1}.
}
	ag{12}
]

If every local ladder cell is individually principal, then (11) follows
automatically, but the converse is not asserted.

Thus any all-cell-principal population is contained in the inverse-class
pairing (12), while the natural global alternating principal projector is
**equal** to that pairing.

This is a one-chain classification, not a local two-reference codegree
statement.

## 4. Weighted exact Fourier expansion

Let (mathscr C_L,mathscr C_R) be any two families of retained physical
closed chains and attach arbitrary nonnegative weights
[
w_L(mathcal C),qquad w_R(mathcal C').
]
These weights may include the original reciprocal row factors, exact scalar
weights, role masks, or any deterministic positive thinning.

For (zinmathbf F_p^	imes), put
[
W_L(z)
=
sum_{substack{mathcal Cinmathscr C_L\
mathfrak h(mathcal C)=z}}
w_L(mathcal C),
	ag{13}
]
[
W_R(z)
=
sum_{substack{mathcal C'inmathscr C_R\
mathfrak h(mathcal C')=z}}
w_R(mathcal C').
	ag{14}
]

The weighted global-principal pairing is
[
mathcal P
=
sum_z
W_L(z)W_R(z^{-1}).
	ag{15}
]

Character orthogonality gives the exact identity
[
oxed{
mathcal P
=
rac1{p-1}
sum_{chiinwidehat{mathbf F_p^	imes}}
S_L(chi),S_R(chi),
}
	ag{16}
]
with
[
S_L(chi)
=
sum_{mathcal Cinmathscr C_L}
w_L(mathcal C),
chi(mathfrak h(mathcal C)),
	ag{17}
]
[
S_R(chi)
=
sum_{mathcal C'inmathscr C_R}
w_R(mathcal C'),
chi(mathfrak h(mathcal C')).
	ag{18}
]

The precise conjugation convention can equivalently be moved to the right
family by replacing (chi) with (archi); no mathematical content
changes.

The trivial character contributes exactly
[
oxed{
rac{
left(sum_{mathcal C}w_L(mathcal C)ight)
left(sum_{mathcal C'}w_R(mathcal C')ight)
}{p-1}.
}
	ag{19}
]

Thus the expected root-scale (p^{-1}) principal baseline is explicit before
any Cauchy.

## 5. Exact nonprincipal excess identity

Subtract the trivial term:
[
oxed{
mathcal P
-
rac{W_LW_R}{p-1}
=
rac1{p-1}
sum_{chi
e1}
S_L(chi)S_R(chi),
}
	ag{20}
]
where
[
W_L=sum_{mathcal C}w_L(mathcal C),
qquad
W_R=sum_{mathcal C'}w_R(mathcal C').
]

Consequently a principal-pair excess is not merely evidence of "structure".
It is literally a nonprincipal bilinear multiplicative Fourier component of
the **same weighted closed physical chains**.

By Cauchy,
[
oxed{
left|
mathcal P-rac{W_LW_R}{p-1}
ight|
le
rac1{p-1}
left(sum_{chi
e1}|S_L(chi)|^2ight)^{1/2}
left(sum_{chi
e1}|S_R(chi)|^2ight)^{1/2}.
}
	ag{21}
]

This is the lawful route from principal population to a signed
nonprincipal closed-word quantity.  No claim is inferred from graph
sparsity alone.

## 6. The one-chain character is the literal closed-word B09 character up to a diagonal score gauge

From
[
arphi(c,d)=d(c)	heta(c,d),
]
equation (9) gives
[
chi(mathfrak h(mathcal C))
=
prod_j
chi(	heta(e_j,e_{j+1}))^{(-1)^j}
;
prod_j
chi(d(e_j))^{(-1)^j}.
	ag{22}
]

The second product depends only on the physical chain state.  It is therefore
a diagonal unitary in exactly the sense of
`b09-a02-closed-word-hilbert-placement-and-projector-barrier.md`.

Hence
[
oxed{
S_L(chi), S_R(chi)
}
]
are genuine literal B09 closed-word character sums with the original physical
weights, modulo a harmless diagonal score gauge.

No frozen denominator, surrogate scalar, or copied row population appears.

## 7. Compatibility with full transition labels and the induced holes

All constructions in (9)--(22) are deterministic decorations of the already
selected physical witness chains.

Therefore one may simultaneously retain

- the exact full ((1,2,3)) transition word;
- both true translated root rosters;
- the four inherited holes of a parallel three-transition pair;
- the six-direction hard-hard rectangle restrictions;
- bank-first global root/score injectivity;
- exact scalar and row provenance;
- endpoint privacy and root-disjointness.

These are simply masks on the same chain families in (13)--(18).

## 8. What this resolves

This removes one logical gap in the current centered B09 proof order.

A statement such as

> "the principal ladder population is sparse, therefore a nonprincipal mode
> is large"

is not valid by itself.

For the alternating global closed-word selector, the correct implication is
instead the exact identity (20).  Principal excess and nonprincipal
closed-word Fourier mass are two sides of the same weighted formula.

So no separate probabilistic or graph-theoretic conversion from principal
pairs to a signed mode is needed **once the physical quantity being projected
is the alternating global holonomy (10)**.

## 9. What it does not resolve

Orthogonality alone still gives no scalar power.

Equation (21) is a shared-projector bilinear estimate.  Applying separate
Plancherel to both ports is normalization-sharp, exactly as in the existing
closed-word projector barrier.

Thus this note does **not** claim
[
mathcal Pll p^{-1}W_LW_R
]
without further information.

The remaining theorem must use the already-proved one-port B09 fibre gain
together with a genuinely nonseparable two-port / multi-center property of
the same chain families.

The gain is conceptual but concrete: the two ports now carry the same
explicit one-chain invariant (mathfrak h), so the missing contraction can
be attacked after the exact principal/nonprincipal split (20), rather than by
local principal-cell counting.

## 10. Successor

On the bank-first long carrier, combine (20) with the
induced-domino/hard-hard restriction:

1. the trivial character term has the desired (p^{-1}) scale before physical
   synthesis;
2. every nonprincipal (S_{L/R}(chi)) is a literal weighted B09 closed-word
   sum;
3. the same chains lie in six simultaneous hard-hard rectangle directions
   and carry four genuine holes.

A sufficient next theorem is a **two-port closed-word contraction** showing
that, after the trivial character is removed, the six-direction
hard-hard/induced-domino masks reduce the complementary synthesis energy by a
fixed power.

A proof that discards the multi-position rectangle or the holes before
applying (21) returns to the shared-projector no-go.
