# Main integrator — operator-valued all-delta Schur and the exact closed-word copy-map gate

**Status: PROVED Hilbert-valued composition theorem + exact remaining non-isometry. The unrestricted scalar eighth remains OPEN.**

The bank-first root-injective theorem and
`notes/integrator-root-injective-all-delta-root-scale.md`
give, on the actual root-scale excess carrier,
[
deg^pm_{m all-delta}ll_P n
]
for the full-frequency C01 Gram relation and hence the scalar weighted Schur
bound
[
|K_{m all-delta}|_{2	o2}ll_P n^{-1}.
]

Separately, the closed-word B09 placement theorems show that every
nondistinguished B09 character, graph-gap phase, exact carry and deterministic
physical selector is a diagonal unitary/projection on a genuine Hilbert axis.

The point of this note is to compose those two facts with no scalarization.

The result is:

> the all-(delta) (n^{-1}) bound is stable under arbitrary
> contraction-valued Hilbert decorations of the physical Gram states.

Therefore the current centered literal-B09 obstruction is **not** character
placement, opposite-phase placement, carry placement, or cross-(delta)
aggregation.

The only remaining non-isometric operation is the map that copies one
physical state into all closed-word / cycle prefixes containing it.

---

## 1. Abstract block-Schur lemma

Let (E) be a finite physical state set with positive atom weights
[
0<omega_ele n^{-2}.
]

Let
[
mathcal Rsubset E	imes E
]
be a relation satisfying
[
oxed{
sup_e #{e':emathcal R e'}le Cn,
qquad
sup_{e'} #{e:emathcal R e'}le Cn.
}
	ag{1}
]

Attach arbitrary Hilbert spaces
[
mathcal H_e
]
to the states.  For every related pair let
[
U_{e,e'}:mathcal H_{e'}	omathcal H_e
]
be a contraction:
[
|U_{e,e'}|le1.
]

Define the block operator on
[
mathcal H=igoplus_{ein E}mathcal H_e
]
by
[
oxed{
(mathbb K f)_e
=
sum_{e':emathcal R e'}
sqrt{omega_eomega_{e'}},
U_{e,e'}f_{e'}.
}
	ag{2}
]

For each row,
[
sum_{e'}left|
sqrt{omega_eomega_{e'}}U_{e,e'}
ight|
le
Cncdot n^{-2}
=
Cn^{-1}.
	ag{3}
]

The same bound holds for every column.

The operator-valued Schur test therefore gives
[
oxed{
|mathbb K|_{mathcal H	omathcal H}
le Cn^{-1}.
}
	ag{4}
]

No commutativity between the blocks is required.

---

## 2. Apply to the root-injective full-frequency Gram

On the bank-first globally (p)-root-injective carrier, the physical
full-frequency Gram relation satisfies (1) by the root-scale extension:
[
C=O_P(1).
]

The atom is the true conditional state with
[
omega_e=rac1{n^2N_{g(e)}}
le n^{-2}.
]

Hence equation (4) yields
[
oxed{
|mathbb K_{m all-delta}|
ll_P n^{-1}
}
	ag{5}
]
for **any** contraction-valued decoration of each physical related pair.

Thus the all-row union theorem was never intrinsically scalar.

---

## 3. Literal B09 phases are admissible blocks

Use the actual one physical multiplicative character (chi).

On a genuine closed physical word, the existing placement theorems show that

- every nondistinguished literal B09 phase;
- every nondistinguished graph-gap Fourier phase;
- every exact-carry phase;
- A02/B03 role/code selectors;
- endpoint/rainbow/root-private masks;

act on the retained physical complement as diagonal unitaries or
projections.

The distinguished edge may carry its literal phase
[
chi(	heta(c,d))
]
inside the scalar block coefficient.

Therefore, after putting all remaining physical word data into
(mathcal H_e), every related-pair block has norm at most one.

Equation (5) survives unchanged.

The same is true after the alternating closed-ladder factorization
[
mathfrak h(mathcal C)
=
prod_j
ararphi(e_j,e_{j+1})^{(-1)^j},
]
because for fixed (chi)
[
chi(mathfrak h(mathcal C))
]
is a product of literal B09 edge phases times a diagonal score gauge.

So:

[
oxed{
	ext{root-scale all-}delta	ext{ aggregation}
+
	ext{literal one-character B09 decorations}
Longrightarrow
	ext{the same }n^{-1}	ext{ block-Schur bound},
}
	ag{6}
]
provided each physical Gram state is embedded **once**.

---

## 4. This does not multiply two copies of the same saving

The shared-character voltage theorem gives a local normalized energy gain
[
12/p
]
on a distinguished B09 transition once the genuine voltage Fourier variable
is available.

Equation (5) gives an (n^{-1}) operator bound for the full-frequency
all-row union.

At root scale
[
pasymp n.
]

One must **not** automatically multiply these two numerical factors and
declare an (n^{-2}) gain.

They arise from two different norm descriptions of a composition only if
the physical map between their state spaces is an isometry/contraction.

The dangerous intermediate map is exactly the closed-word incidence copy
described below.

Thus (6) should first be used as a placement theorem:

> cross-row aggregation does not cost back the one-power B09 gain.

It is not, by itself, a second independent projector.

---

## 5. The unique remaining non-isometry: physical state to closed-word prefixes

Let
[
Pi(e)
]
be the family of retained closed-word prefixes/cycles in which a physical
Gram state (e) is used in the distinguished role.

The naive Hilbert embedding is
[
oxed{
J:
f_e
longmapsto
(f_e)_{piinPi(e)}.
}
	ag{7}
]

Its norm is
[
oxed{
|J|^2
=
sup_e |Pi(e)|
}
	ag{8}
]
in the unweighted model.

More generally, if a physical state is copied with prefix weights
(a_{e,pi}), then
[
oxed{
|J|^2
=
sup_e
sum_{piinPi(e)}
|a_{e,pi}|^2.
}
	ag{9}
]

This is precisely the weighted prefix load isolated in the voltage-carrier
checkpoint.

All B09/voltage/carry operations *after* (J) are contractions or unitaries.
All-(delta) Schur *after* (J) is bounded by (n^{-1}).

Therefore the only place a positive power can still enter is
[
oxed{|J|.}
	ag{10}
]

No phase-slice, row-difference, Mellin-scaling or residue-lift multiplicity
remains hidden elsewhere.

---

## 6. Why the edge-disjoint cycle packing does not by itself remove J

The repository also has an edge-disjoint bounded-cycle packing retaining a
subpower fraction of the row-normalized mass.

Assigning one private cycle to every distinguished edge would indeed make
the set-theoretic copy load at most one.

But the attached-cycle projector no-go proves that this destroys the
Fourier gain: the complementary cycle phase becomes a function of the
distinguished target and cancels its Fourier phase pointwise.

Thus one cannot solve (10) by choosing one target-dependent cycle per edge.

The successful object must keep the multiple physical edges of a closed word
as **separate operator factors** until contraction, or use a chain-level
Fourier factorization that never creates the copy map (7).

---

## 7. A2 alternating holonomy gives the second lawful formulation

The newly integrated alternating ladder theorem gives
[
mathcal H_{m alt}(mathcal C,mathcal C')
=
mathfrak h(mathcal C)mathfrak h(mathcal C').
]

Hence the global principal pairing is exactly
[
mathfrak h(mathcal C')
=
mathfrak h(mathcal C)^{-1}.
]

For weighted chain families,
[
mathcal P-rac{W_LW_R}{p-1}
=
rac1{p-1}
sum_{chi
e1}
S_L(chi)S_R(chi).
	ag{11}
]

This formulation avoids inferring a signed mode from graph sparsity.

It also suggests a way to bypass (J): treat the complete physical chain as
the primary state and contract several edge operators cyclically, rather
than selecting a distinguished edge and copying it over prefixes.

In that formulation, (5) can be applied edgewise/blockwise only through an
actual trace/Schatten composition.  It cannot be replaced by independent
absolute values on each edge.

---

## 8. Exact current P0-C

The signed/root-scale branch is therefore sharpened to one concrete theorem.

Either prove a weighted prefix-load bound
[
oxed{
sup_e
sum_{pi
i e}|a_{e,pi}|^2
le M^{o(1)}
}
	ag{12}
]
for a non-target-dependent common-boundary prefix family carrying a
polynomial fraction of the bad mass,

or prove a direct closed-chain trace inequality which uses

- the row-normalized weighted cycle source;
- the alternating one-chain B09 invariant;
- the globally root-injective all-(delta) block-Schur relation;

without ever forming the copy map (J).

Everything else in P0-C is now typed and target-safe.

---

## 9. Updated no-double-count rule

Do not claim a product
[
(1/p)	imes(1/n)
]
merely because both local voltage-B09 Plancherel and all-(delta) Schur are
available.

A product is legal only after the intermediate physical map is proved
contractive.

At present that statement is equivalent to controlling (9), or replacing the
prefix representation by a trace formulation.

Conversely, once (12) or its trace analogue is proved, there is no remaining
root-scale row-aggregation or character-placement loss to recover.

**Main scalar eighth remains OPEN.**
