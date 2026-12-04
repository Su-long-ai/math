# General private necklaces: global edge-disjoint chain-primary packing removes the cross-word copy gate

**Branch:** \`research/main-general-induced-necklace-code-budget\`  
**Date:** 2026-12-04  
**Status:** **NORMALIZATION CORRECTION — NOT A GLOBAL CLOSURE.** The partial-isometry geometry below is correct, but an edge-disjoint packing preserves edge (L^1) mass rather than the multiplicative (2k)-cycle moment required by the closed-word lower. Main commit `b9466349b285600937c5234ea402cdbbc2f77766` shows the packing may lose a fixed power. The fixed-word copy/Schur theorem remains valid.

This closes the remaining cross-word concern in the fixed-word copy theorem.

The current main P0-C has isolated one non-isometric map:
\[
J:\text{physical state}\longrightarrow
\text{all closed-word prefixes containing it}.
\]
For arbitrary overlapping cycle families the norm of \(J\) is the prefix load.
The existing private-projector no-go correctly shows that choosing one
target-dependent cycle and collapsing all its other edges into the target
coefficient creates no Fourier gain.

There is, however, a different construction already available in the
repository:

> first select a **global edge-disjoint weighted cycle packing**, before any
> distinguished edge, character or graph-gap frequency is chosen; then treat
> each whole cycle as one primary chain state and keep its physical edges as
> separate operator slots.

For this carrier the incidence maps are partial isometries, uniformly across
**all** cubic increment words. No word pigeonhole is required.

## 1. Weighted edge-disjoint physical cycle packing

Use
\`notes/b09-a02-weighted-cycle-carrier-and-private-projector-no-go.md\`
and the stronger weighted extraction checkpoint.

After dyadic localization in the original row population
\[
G\le N_g<2G,
\]
the true row-normalized mass
\[
A_{t,G}
=
\sum_{g:\,N_g\asymp G}\frac{C_g(t)}{N_g}
\]
has a subpower-dense block.

Fix the bounded even length
\[
m=2k
\]
used by the Janzer extraction.

Repeatedly extract a clean physical \(C_m\) and delete its physical graph
edges until the remaining graph falls below the cycle threshold. The
resulting family
\[
\mathscr P
\]
is pairwise edge-disjoint and its covered edges satisfy
\[
\boxed{
\sum_{e\in E(\mathscr P)}
\frac1{N_{g(e)}}
\ge
M^{-o(1)}A_{t,G}.
}
\tag{1}
\]

The extraction is performed before any B09 character, graph-gap frequency or
distinguished target edge is selected.

All finite physical conflict palettes may be included beforehand. On the
bank-first long carrier these include root privacy, role separation, rainbow
true edge marks and any deterministic A02/B03 labels needed downstream.

## 2. Canonically orient the already-selected cycles

For every
\[
C\in\mathscr P
\]
choose a deterministic orientation and starting edge, for example by the
lexicographically least complete physical edge state among the two
orientations and all cyclic rotations.

Write
\[
C=(e_0(C),\ldots,e_{m-1}(C)).
\tag{2}
\]

This choice depends only on the already-selected physical cycle itself.

It does **not** depend on

- which edge will later be used as the distinguished B09 slot;
- a multiplicative character;
- a graph-gap Fourier frequency;
- an exact-carry frequency;
- another target state.

Since the packing is edge-disjoint,
\[
\boxed{
C\ne C'
\Longrightarrow
\{e_j(C)\}_j\cap\{e_j(C')\}_j=\varnothing.
}
\tag{3}
\]

Each cycle is simple, so one physical edge also occurs at most once inside
one \(C\).

## 3. Position incidence maps are partial isometries

For each position \(j\), let \(E_j\) be the physical edge/state set occurring
there and define
\[
J_j:\ell^2(E_j;\mathcal H_e)\to
\ell^2(\mathscr P;\mathcal H_C)
\tag{4}
\]
by
\[
(J_jf)(C)=U_{C,j}f(e_j(C)),
\tag{5}
\]
where \(U_{C,j}\) is any contraction containing the deterministic
nondistinguished physical data assigned to the chain coordinate.

Because of (3), different cycles read different physical states. Therefore
\[
J_j^*J_j
\le I.
\]
Hence
\[
\boxed{
\|J_j\|\le1.
}
\tag{6}
\]

More generally, if one writes the incidence in the copy-map notation
\[
a_{e,C},
\]
then
\[
\boxed{
\sup_e
\sum_{\substack{C\in\mathscr P\\ e\in C}}
|a_{e,C}|^2
\le1.
}
\tag{7}
\]

This is uniform across all cubic increment words realized by the packing.

## 4. Original reciprocal-row weights remain physical atom weights

The current all-\(\delta\) root-scale theorem uses the true atom
\[
\boxed{
\omega_e=\frac1{n^2N_{g(e)}}.
}
\tag{8}
\]

Keep (8) in the physical edge Hilbert space.

The map \(J_j\) carries only incidence/contraction coefficients of modulus at
most one. It does not contain \(N_g\), and it does not clone \(\omega_e\)
because every physical edge is used in at most one selected chain.

Thus the row normalization is represented exactly once.

Equation (1) guarantees that passing to the packing has retained the original
weighted source at the exponent level.

## 5. Compose with the Hilbert-valued all-delta Schur operator

On the same bank-first globally root-injective carrier, main proves that the
full-frequency physical all-\(\delta\) relation has operator-valued Schur
norm
\[
\boxed{
\|K_{\rm all-\delta}\|
\ll_P n^{-1}.
}
\tag{9}
\]

Arbitrary nondistinguished B09 phases, opposite physical transitions,
graph-gap/carry phases and deterministic masks are allowed contraction-valued
blocks.

For two physical positions \(i,j\), define the chain block
\[
\boxed{
K^{\rm pack}_{ij}
=
J_iK_{\rm all-\delta}^{(i,j)}J_j^*.
}
\tag{10}
\]

Using (6) and (9),
\[
\boxed{
\|K^{\rm pack}_{ij}\|
\ll_P n^{-1}.
}
\tag{11}
\]

A bounded closed word has only \(m^2=O_k(1)\) position pairs, so any finite
physical closed-word contraction assembled from these blocks and auxiliary
unitaries satisfies
\[
\boxed{
\|K^{\rm pack}_{\rm closed}\|
\ll
M^{o(1)}n^{-1}.
}
\tag{12}
\]

This estimate is global over the whole packed carrier and does not condition
on a cubic increment word.

## 6. Why the private-projector no-go does not apply

The no-go considers the following invalid proof order:

1. see a target edge \(d\);
2. choose/attach a cycle depending on \(d\);
3. collapse all other cycle gaps into \(R_{\rm aux}(d)\);
4. hide \(e_p(\xi R_{\rm aux}(d))\) in the target coefficient.

Cycle closure then makes
\[
e_p(\xi r(d))e_p(\xi R_{\rm aux}(d))=1
\]
pointwise, so the apparent projector is a gauge.

The present construction does none of these steps.

The family \(\mathscr P\) is frozen globally first. In the chain Hilbert
space the edges
\[
e_0(C),\ldots,e_{m-1}(C)
\]
remain separate physical operator factors. The graph-gap identity is
inserted as
\[
\frac1p\sum_\xi
\prod_j e_p(\xi\varepsilon_jr(e_j(C))),
\tag{13}
\]
and no product over \(j\ne j_0\) is collapsed into a scalar coefficient
depending on \(e_{j_0}\).

Thus the no-go's target-dependent gauge mechanism is absent.

## 7. Alternating B09 holonomy is compatible with the packing

For an even closed physical chain define
\[
\mathfrak h(C)
=
\prod_j
\varphi(e_j(C),e_{j+1}(C))^{(-1)^j}.
\tag{14}
\]

For fixed \(\chi\),
\[
\chi(\mathfrak h(C))
\]
is a unitary multiplier on the chain state \(C\).

For a parallel pair the exact factorization
\[
\mathcal H_{\rm alt}(C,C')
=
\mathfrak h(C)\mathfrak h(C')
\]
therefore stays inside the same chain-primary Hilbert formulation.

The principal/nonprincipal character split can be made after (12) without
creating any copy map.

## 8. Direct scalar quadratic form

Let
\[
F\in\ell^2(\mathscr P;\mathcal H_C)
\]
be the physical chain vector with the original atom normalization.

Then
\[
\boxed{
|\langle F,K^{\rm pack}_{\rm closed}F\rangle|
\le
M^{o(1)}n^{-1}\|F\|_2^2.
}
\tag{15}
\]

There is no inverse frequency normalization after (15): every Fourier and
character variable is represented by unitary/contraction axes before the
physical Schur operator.

Equation (15) is exactly the direct chain-level trace alternative requested
by main P0-C.

## 9. This removes the cross-word issue

The fixed-word copy theorem gave
\[
\|J_{\mathbf D}\|\le M^{o(1)}
\]
but left a possible concern that weighted excess might be spread across many
cubic increment words.

The global packing avoids that decomposition completely.

One packing contains cycles carrying many different exact words, but (3)
makes the physical incidence orthogonal at the edge level. Therefore
\[
\boxed{
\text{no sum over word count enters the copy norm.}
}
\tag{16}
\]

The low-support/high-support word decomposition remains useful for the
standalone positive code problem, but it is unnecessary for the signed
closed-word contraction.

## 10. Scope relative to the requested necklace code budget

This is a **replacement closure**, not a proof of the unrestricted positive
combinatorial inequality
\[
I_\ell(U)
\ll
M^{o(1)}n^3(U/n)^{2\ell-2}.
\]

It proves something targeted to the actual scalar-eighth contradiction:

> the row-weighted excess-carrying physical cycle source admits a global
> chain-primary carrier on which the only previously unresolved copy/trace
> non-isometry is absent and the root-scale \(n^{-1}\) physical contraction
> is preserved.

All physical roots and original row weights are retained. When the packing
is performed inside the private long-necklace working graph, the existing
ambient-hole tests and conflict palette can be retained as additional masks;
the operator argument itself needs only the genuine closed physical words.

The standalone positive induced-necklace count may remain open without
blocking this signed replacement route.

## 11. Current successor

The immediate next step is to insert (12)--(15) into the main centered scalar
ledger and check whether any operation **before** the global packing loses a
fixed power of the row-weighted covariance mass.

The weighted carrier theorem already proves that a subpower-dense dyadic
block survives, so no such loss is presently visible.

If that final bookkeeping matches, P0-C is closed on the long physical
carrier and the main theorem's remaining work moves to the separate positive
superwide-\(C_4\) / supplier P0s rather than the general-necklace code budget.


## 12. Correction after main normalization audit

Main commit `b9466349b285600937c5234ea402cdbbc2f77766`
computes the exact loss.  In one dyadic row block with (m) edges and
(w_easymp G^{-1}), the full weighted cycle theorem supplies
[
mathcal M_{m full}gtrsim M^{-o(1)}(m/(Gn))^{2k},
]
whereas every edge-disjoint (C_{2k})-packing has at most
[
mathcal M_{m pack}ll_k mG^{-2k}.
]
Therefore
[
rac{mathcal M_{m pack}}{mathcal M_{m full}}
ll
M^{o(1)}rac{n^{2k}}{m^{2k-1}},
]
which is a fixed-power-small ratio on the long fixed-power branch.

So Sections 2--8 remain valid statements about the selected packing
(partial-isometry incidence and preservation of the physical (n^{-1})
operator norm **conditional on restricting to that packing**), but Section 9's
claim that this represents the original weighted cycle source is withdrawn.

The live global gate is again: preserve the full overlapping weighted cycle
moment while controlling the cross-word copy norm.  Fixed-word B32 remains
unaffected.
