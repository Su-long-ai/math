# Adversarial verifier — cyclic-integrability selector properness certificate

**Audited main:** `9eb19f2551326e2665dc979eb4d0a7eae052cc03`,
`notes/support-parallel-necklace-cyclic-integrability-prefix-selector.md`.

**Status:** main's prefix-selector strategy is repairable, but effective elimination alone does not prove that the selector polynomials are nonzero. This checkpoint supplies the missing properness witness: over one good field there are two clean, root-disjoint reference transitions with the same increment for which the two-reference common-principal candidate set is empty.

Therefore the cyclic-integrable reference-parameter locus is not the whole universal parameter space. At least one bounded-degree elimination condition is genuinely nonzero.

---

## 1. Why a properness witness is needed

The main selector argument considers the universal saturated family
[
mathscr Zsubset mathbb A_{mathbf R}	imes mathbb A_{mathbf X}
]
of candidate closed chains principal to two exposed reference chains in every cell.

It then invokes elimination/fibre-dimension theory to obtain parameter polynomials
[
E_
u(mathbf R)
]
whose simultaneous vanishing is necessary for a two-dimensional cyclic-integrable component.

The algebraicity part is standard.

What does **not** follow from elimination alone is
[
E_
u
otequiv0.
]

If every reference parameter admitted a two-dimensional integrable component, the relevant elimination/rank-drop ideal could be the zero ideal.

So one must exhibit at least one legal reference specialization outside the integrable locus.

---

## 2. Exact finite-field witness

Work over
[
mathbf F_{17},
qquad
P(x)=x^3.
]

Take the first reference transition
[
oxed{
T^{(1)}
=
igl((7,15),(4,1)igr).
}
	ag{1}
]

Its source and target chord scores are
[
d(7,15)=11,
qquad
d(4,1)=12,
]
so its transition increment is
[
oxed{D=1.}
	ag{2}
]

Take the second reference transition
[
oxed{
T^{(2)}
=
igl((8,13),(16,0)igr).
}
	ag{3}
]

Its scores are
[
d(8,13)=15,
qquad
d(16,0)=16,
]
hence it has the **same**
[
D=1.
	ag{4}
]

Moreover the two score rows differ by the constant translation
[
15-11=16-12=4.
	ag{5}
]

The eight displayed root residues
[
7,15,4,1,8,13,16,0
]
are pairwise distinct.

Both reference B09 transitions are clean, with
[
arphi(T^{(1)})=6,
qquad
arphi(T^{(2)})=12
qquad(mod17).
	ag{6}
]

---

## 3. Enumerate every clean candidate at the same increment

Let
[
T=(c,d)
]
range over all clean oriented chord transitions satisfying
[
d(d)-d(c)=1
qquad(mod17).
	ag{7}
]

Use exactly the corrected native principal relation
[
Tsim_{m prin}T^{(r)}
iff
arphi(a_r,b_r)arphi(c,d)
=
arphi(a_r,c)arphi(b_r,d)
qquad(mod17),
	ag{8}
]
where
[
T^{(r)}=(a_r,b_r).
]

Direct exhaustive enumeration gives
[
oxed{
#{T:Tsim T^{(1)}}=174,
}
	ag{9}
]
[
oxed{
#{T:Tsim T^{(2)}}=160.
}
	ag{10}
]

So neither reference is a degenerate empty-principal object.

But their intersection is
[
oxed{
#{T:Tsim T^{(1)}, Tsim T^{(2)}}=0.
}
	ag{11}
]

Thus the two-reference common-principal fibre is empty already in one cell.

---

## 4. Consequence for the universal cyclic family

A cyclic all-cell common-principal chain must, in particular, supply a common-principal transition at every position.

Hence any reference-chain specialization containing the pair
[
(T^{(1)},T^{(2)})
]
at one position has empty candidate fibre, and therefore cannot lie on a cyclic-integrable component.

The same-increment condition needed to embed this cell into a common increment word is already satisfied by (2)--(5).

For any fixed bounded even length (m), the remaining reference chord states may be chosen generically over the algebraic closure with a score word extending
[
11	o12
]
and its translate
[
15	o16,
]
with the total increment sum zero. The cubic chord-score map is dominant, so the remaining score rows have nonempty one-dimensional chord fibres; the finitely many B09 denominator/root-collision conditions can be avoided on a nonempty Zariski-open set.

Therefore the universal reference-parameter family contains a specialization outside the cyclic-integrable locus for every fixed bounded length.

So that locus is proper.

---

## 5. What this repairs in the main elimination argument

Once properness is known, fixed-degree elimination/fibre-dimension theory may indeed produce a finite list
[
E_1(mathbf R),ldots,E_J(mathbf R)inmathbf Z[mathbf R]
]
not all zero, of bounded degree and polynomial coefficient height, whose vanishing contains the cyclic-integrable parameter locus after the fixed bad-prime set is removed.

Evaluating them on actual integer reference chains then yields the intended dichotomy:

- all relevant selectors vanish exactly: characteristic-zero exceptional carrier;
- otherwise one nonzero polynomial-height integer selector is divisible by the native prime.

The verifier objection was only the missing proof that the elimination ideal is nontrivial. Equation (11) supplies it.

---

## 6. Scope

This finite-field witness is used only as a **properness certificate** for the universal algebraic family.

It is not claimed to be a physical integer long necklace, nor does it carry the original positive row weights.

Those features are unnecessary for proving that the universal cyclic-integrability condition is not an identity in the reference parameters.

---

## 7. Regression

`experiments/adversarial_verifier_cyclic_integrability_properness_f17.py`
exhaustively enumerates all clean same-(D) transitions over (mathbf F_{17}) and verifies (9)--(11).

**Verifier verdict:** the latest prefix-selector theorem survives after adding this nonidentity certificate.
