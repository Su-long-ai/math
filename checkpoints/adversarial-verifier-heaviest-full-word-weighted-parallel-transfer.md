# Adversarial verifier — heaviest representative preserves positive full-label mass up to subpower

**Status:** proved positive weighted refinement of the parallel full-label bridge. On a fixed bounded cubic-increment word, canonicalization itself is not a polynomial weight-loss obstruction: the fixed full-transition-word fibre is (M^{o(1)}), so choosing the heaviest physical representative of every label word preserves total nonnegative chain mass up to (M^{o(1)}). After dyadicization, every high-support block sends almost all of its factorized positive pair weight to root-disjoint nonzero-displacement parallel ladders.

This narrows the weighted placement frontier. The remaining difficulty starts only when this positive chain-pair measure is converted to the centered / reciprocal-row normalized B09 operator.

---

## 1. Weighted actual chains over one fixed cubic increment word

Fix a bounded cubic increment word
[
mathbf D=(D_0,ldots,D_{m-1}),
qquad D_j
e0.
]

Let (mathcal X) be the actual endpoint-private physical chains in the retained positive source realizing this cubic word.

Give each chain a nonnegative original weight
[
w(C)ge0.
]

Write
[
W=sum_{Cinmathcal X}w(C).
	ag{1}
]

Map each actual chain to its exact complete full-transition word
[
mathbf L(C)=(L_0,ldots,L_{m-1}).
]

---

## 2. One full word has only subpower many physical chains

The exact full-moment transition theorem proves that one prescribed complete word has only
[
oxed{
M^{o(1)}
}
	ag{2}
]
normalized physical realizations.

Equivalently, for every realized word (mathbf L),
[
|{Cinmathcal X:mathbf L(C)=mathbf L}|
le
L_*=M^{o(1)}.
	ag{3}
]

This is a physical fibre theorem, not a canonical-selection assumption.

---

## 3. Choose the heaviest representative of every word

For each realized word (mathbf L), choose
[
C_{mathbf L}
in
argmax_{mathbf L(C)=mathbf L} w(C).
]

Let
[
widetilde{mathcal X}
=
{C_{mathbf L}}.
]

For one word,
[
sum_{mathbf L(C)=mathbf L}w(C)
le
L_*,w(C_{mathbf L}).
]

Summing over words,
[
oxed{
sum_{Cinwidetilde{mathcal X}}w(C)
ge
L_*^{-1}W
=
M^{-o(1)}W.
}
	ag{4}
]

Thus the one-representative-per-word reduction can be made **weight preserving up to subpower** on the positive source.

This is stronger than an arbitrary canonical choice.

---

## 4. Dyadicize the retained positive weights

Assume the physical weights have the standard polynomial dynamic range after the repository's usual truncation; otherwise first discard the negligible tiny tail exactly as in the other dyadic positive extractions.

There are only
[
M^{o(1)}
]
dyadic weight classes.

Choose one class
[
mathcal Ysubsetwidetilde{mathcal X}
]
with
[
etale w(C)<2eta
	ag{5}
]
and total weight
[
A
=
sum_{Cinmathcal Y}w(C)
ge
M^{-o(1)}W.
	ag{6}
]

Put
[
K=|mathcal Y|.
]

Then
[
Aasymp Keta.
	ag{7}
]

---

## 5. Bad pair count on the selected class

Main proves for the one-chain-per-word family:

- fixed initial cubic score supports only (M^{o(1)}) selected chains;
- one physical root belongs to only (nM^{o(1)}) selected chains.

Therefore the number of ordered pairs in (mathcal Y^2) which either

1. share a physical root; or
2. have equal initial witness score

is
[
oxed{
O(KnM^{o(1)}).
}
	ag{8}
]

Every remaining ordered pair gives a genuine endpoint-disjoint parallel common-level bundle / ladder with nonzero displacement.

---

## 6. Almost all factorized positive pair mass survives at high support

On the dyadic block, every ordered pair has factorized positive weight
[
w(C)w(C')
asympeta^2.
]

Hence the total bad-pair weight is at most
[
O(KnM^{o(1)}eta^2).
	ag{9}
]

The total ordered pair weight is
[
A^2asymp K^2eta^2.
	ag{10}
]

Thus
[
oxed{
Omega_{m good}
ge
A^2
-
M^{o(1)}Kneta^2.
}
	ag{11}
]

If
[
oxed{
Kgg nM^{o(1)},
}
	ag{12}
]
then
[
oxed{
Omega_{m good}
=
(1-o(1))A^2.
}
	ag{13}
]

So on every genuinely broad dyadic full-label block, almost all factorized **positive chain-pair weight** lands on real root-disjoint nonzero-displacement ladders.

This is the weighted version of the unweighted (K^{2-o(1)}) bridge.

---

## 7. Interaction with the score-balanced copy audit

The previous verifier checkpoint proves that on the same fixed-word selected carrier, one physical witness chord has only (M^{o(1)}) chain-context copies.

Therefore both purely positive bookkeeping issues are now paid simultaneously:

[
oxed{
	ext{heaviest full-word representative}
Rightarrow
egin{cases}
	ext{positive mass loss only }M^{o(1)},\
	ext{physical chord copy only }M^{o(1)}.
end{cases}
}
	ag{14}
]

After dyadicization and (Kgg n), the pair carrier also keeps almost all factorized positive weight.

---

## 8. What this does not yet prove

The normalized B09 / common-frequency operator does not necessarily carry pair weight exactly equal to
[
w(C)w(C').
]

Its physical edge coefficients contain reciprocal-row / row-population normalization and, after principal subtraction, the centered scalar factors
[
psi_t(alpha).
]

These coefficients may depend on the two chain states through their actual record rows.

Therefore (13) does **not** by itself give a lower bound for the signed score-balanced trace.

The remaining conversion is now precisely:

[
oxed{
	ext{factorized positive chain-pair mass on genuine ladders}
Longrightarrow
	ext{centered normalized B09 edge/rectangle coefficients}
}
	ag{15}
]

with the original row weights retained.

This is a narrower problem than the earlier support-to-weight gate.

---

## 9. Verifier verdict

**PROVED**

On a fixed bounded cubic-increment word:

1. one full transition label word has (M^{o(1)}) actual physical chain realizations;
2. choosing the heaviest representative per word preserves total positive chain mass up to (M^{o(1)});
3. a dyadic high-support block (Kgg nM^{o(1)}) sends ((1-o(1))) of its factorized positive pair weight to genuine parallel ladders;
4. the selected carrier has only subpower chord-context replication.

**LIVE**

Only the normalized signed/centered transfer from (15), including the reciprocal-row coefficients and principal subtraction.

Canonical representative selection is no longer an independent polynomial obstruction.
