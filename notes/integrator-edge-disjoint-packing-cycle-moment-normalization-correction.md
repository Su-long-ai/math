# Main integrator — correction: edge-disjoint edge mass does not preserve the weighted cycle moment

**Status: normalization correction.**  The fixed-word copy/Schur theorem survives.  The proposed global word-free closure via an edge-disjoint cycle packing is **not yet justified** because the packing preserves edge (L^1) mass, not the multiplicative (2k)-cycle moment required by the closed-word lower.  The unrestricted scalar eighth remains OPEN.

This note audits

- `support-general-private-necklace-global-edge-disjoint-chain-trace.md`;
- `support-general-private-necklace-weighted-edge-disjoint-private-packing.md`.

Their geometric statements about edge-disjoint true private necklaces and partial-isometry incidence maps are correct.  The missing step is quantitative: the selected packing can carry only a fixed-power-small fraction of the weighted cycle product mass.

---

## 1. One dyadic row block

Work in one row-population block
[
Gle N_{g(e)}<2G.
]
Write
[
w_e=N_{g(e)}^{-1}asymp G^{-1}
]
and let
[
m=|E|
]
be the number of retained physical edges.

The row-normalized edge mass is
[
Aasymp rac{m}{G}.
	ag{1}
]

On the fixed-power long branch,
[
mge n^{1+delta-o(1)}
	ag{2}
]
for some fixed (delta>0).

The private induced-cycle theorem takes a fixed
[
k>1+rac{32}{delta}
	ag{3}
]
and produces genuine (2k)-cycles.

---

## 2. What the full weighted cycle theorem supplies

The already-proved weighted cycle extraction gives
[
oxed{
sum_{C_{2k}}
prod_{ein C}w_e
ge
M^{-o(1)}
left(rac{A}{n}ight)^{2k}.
}
	ag{4}
]

Using (1),
[
oxed{
mathcal M_{m full}
gtrsim
M^{-o(1)}
left(rac{m}{Gn}ight)^{2k}.
}
	ag{5}
]

This is the multiplicative chain mass which is naturally compatible with a (2k)-edge closed-word coefficient.

---

## 3. What an edge-disjoint packing can carry

A pairwise edge-disjoint family of (2k)-cycles contains at most
[
rac{m}{2k}
	ag{6}
]
cycles.

Every such cycle in the dyadic block has
[
prod_{ein C}w_e
asymp
G^{-2k}.
	ag{7}
]

Therefore **any** edge-disjoint packing satisfies
[
oxed{
mathcal M_{m pack}
:=
sum_{Cinmathscr P}
prod_{ein C}w_e
ll_k
mG^{-2k}.
}
	ag{8}
]

The greedy construction covering (m-o(m)) edges reaches this order, so (8) is the correct scale.

---

## 4. Exact loss relative to the required cycle moment

Divide (8) by (5):
[
rac{mathcal M_{m pack}}{mathcal M_{m full}}
ll
M^{o(1)}
rac{mG^{-2k}}
{(m/(Gn))^{2k}}.
]

The row scale (G) cancels:
[
oxed{
rac{mathcal M_{m pack}}{mathcal M_{m full}}
ll
M^{o(1)}
rac{n^{2k}}{m^{2k-1}}.
}
	ag{9}
]

On (2),
[
rac{n^{2k}}{m^{2k-1}}
le
n^{,1-(2k-1)delta+o(1)}.
	ag{10}
]

With (3),
[
(2k-1)delta>64+O(delta),
]
so (10) is a large negative fixed power:
[
oxed{
mathcal M_{m pack}
le
n^{-c(delta)}
mathcal M_{m full}
}
	ag{11}
]
for a fixed (c(delta)>0).

Thus preserving a constant/subpower fraction of the **edge** mass
[
sum_e w_e
]
does not preserve a subpower fraction of the **cycle-product** mass
[
sum_Cprod_{ein C}w_e.
]

---

## 5. Decorated (n^{-2}) atom normalization does not repair the loss

If each physical edge atom is
[
b(e)=rac{1}{n^2N_{g(e)}}=n^{-2}w_e,
]
then every (2k)-cycle product acquires the same factor
[
n^{-4k}.
]

Hence the ratio (9) is unchanged.

The missing factor is not an omitted global (n^{-2}) normalization.

---

## 6. What remains correct from the packing notes

The following statements survive:

1. true private induced necklaces can be greedily chosen edge-disjoint while preserving almost all dyadic **edge count / edge (L^1) weight**;
2. on that selected packing, every position-incidence map is a partial isometry;
3. the root-scale all-(delta) block therefore retains its (n^{-1}) operator norm on the selected chain family;
4. all roots, holes, translated rosters and deterministic physical labels remain valid.

What does **not** follow is that the selected chain family has enough multiplicative weight to represent the original weighted (2k)-cycle lower (4).

Accordingly, the implication
[
	ext{edge-dense packing}
Longrightarrow
	ext{P0-C closed globally}
]
is withdrawn pending an additional cycle-moment comparison.

---

## 7. Fixed-word copy/Schur theorem remains valid

The correction does **not** affect
[
	exttt{support-general-private-necklace-fixed-word-copy-load.md}
]
or
[
	exttt{support-general-private-necklace-fixed-word-chain-schur.md}.
]

For one fixed exact cubic increment word (mathbf D), the complete overlapping physical chain family is retained, and a fixed physical state belongs to only
[
M^{o(1)}
]
chains with that word.

Therefore the copy map satisfies
[
|J_{mathbf D}|le M^{o(1)}
	ag{12}
]
without deleting almost all cycles, and the chain-level all-(delta) contraction is
[
oxed{
|K_{mathbf D}^{m ch}|
le
M^{o(1)}n^{-1}.
}
	ag{13}
]

No cycle-product mass is discarded in deriving (12)--(13).

So P0-C is **target-safe after fixing the cubic word**.

---

## 8. Exact remaining cross-word gate

The correct global question is now:

> Can the full weighted cycle moment (4) be decomposed into chain-primary Hilbert pieces with total copy norm (M^{o(1)}), **without replacing it by an edge-disjoint subfamily**?

Equivalent useful exits include:

### A. Word concentration

Show that a subpower number of exact cubic increment words carries a subpower fraction of the weighted cycle moment.  Then (13) may be summed harmlessly.

### B. Orthogonal word colouring

Give every physical state/chain a word coordinate such that the direct-sum embedding satisfies
[
sup_e
sum_{mathbf D}
#{	ext{chains of word }mathbf D	ext{ containing }e}
le M^{o(1)}
	ag{14}
]
in the weighted (ell^2) sense.

### C. Overlapping-cycle trace

Prove the desired closed-chain trace/Schatten bound directly on the complete overlapping weighted cycle family, using its actual multiplicities instead of forcing edge disjointness.

### D. Weighted fractional packing

Construct a fractional cycle packing (a_C) with
[
sup_esum_{C
i e}|a_C|^2le M^{o(1)}
]
while retaining
[
sum_C |a_C|^2prod_{ein C}w_e
ge
M^{-o(1)}mathcal M_{m full}.
	ag{15}
]

This is the precise version of the copy-map problem compatible with the cycle moment.

---

## 9. Updated P0-C verdict

**PROVED**

- root-injective root-scale all-(delta) (n^{-1}) Schur;
- Hilbert-valued B09/carry/voltage placement;
- fixed-word copy load (M^{o(1)});
- fixed-word chain-level (n^{-1+o(1)}) contraction;
- existence of edge-disjoint true private induced packings preserving edge (L^1) mass.

**NOT YET PROVED**

- a global word-free chain-primary reduction preserving the weighted (2k)-cycle product mass.

So the long signed branch is narrower than before, but the cross-word synthesis is still live.

**Main scalar eighth remains OPEN.**
