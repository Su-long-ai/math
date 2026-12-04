# Adversarial verifier v3 — fixed-word long-necklace contractions globalize by orthogonal direct sum

**Status:** proved the remaining cross-word aggregation step for the signed long-necklace replacement. No polynomial number-of-words factor is introduced.

Main already proves, for every fixed true cubic increment word
[
mathbf D=(D_0,ldots,D_{m-1}),
]
a chain-level centered physical contraction
[
oxed{
|mathcal K_{mathbf D}^{m ch}|
le
M^{o(1)}n^{-1}.
}
	ag{1}
]

The only stated residual was whether summing over the polynomially many possible words reintroduces a word-count loss.

It does not, because the physical chain family is canonically partitioned by its exact increment word, and the parallel/common-level source pairs chains **inside the same word**.

---

## 1. Every physical chain has one unique exact cubic word

For a retained private chain
[
mathcal C=(c_0,ldots,c_{m-1}),
]
define
[
D_j=d(c_{j+1})-d(c_j)
]
with cyclic indexing.

These are literal exact integers determined by the physical chain.

Therefore
[
oxed{
mathscr C
=
igsqcup_{mathbf D}
mathscr C_{mathbf D}
}
	ag{2}
]
is a disjoint partition of the complete physical chain family.

A chain cannot belong to two different cubic-word blocks.

All roots, translated rosters, holes, row weights and outer provenance remain attached to the chain inside its unique block.

---

## 2. The positive parallel carrier is same-word by construction

The broad full-label bridge fixes one cubic word (mathbf D) and pairs two full-label chains
[
mathcal C,mathcal C'inmathscr C_{mathbf D}.
]

Their witness score streams are
[
d_j=d_0+p_j,
qquad
d_j'=d_0'+p_j
]
for the same partial sums (p_j).

Hence the common exact displacement
[
Delta=d_j'-d_j=d_0'-d_0
]
is position-independent.

This is exactly why the pair gives a common-level multi-record bundle.

If the two chains had different cubic words, the positionwise displacement would not be constant in general, and that pair is **not** part of the parallel common-level carrier to which the fixed-word signed theorem is applied.

Thus the relevant positive source is
[
oxed{
sum_{mathbf D}
{	ext{same-}mathbf D	ext{ chain pairs}},
}
	ag{3}
]
not the complete square of all words mixed together.

---

## 3. Global chain Hilbert space is an orthogonal direct sum

Let
[
mathcal H_{mathbf D}
=
ell^2(mathscr C_{mathbf D})
otimesmathcal H_{m aux}.
]

Because the basis chains in different word blocks are disjoint,
[
oxed{
mathcal H_{m ch}
=
igoplus_{mathbf D}mathcal H_{mathbf D}.
}
	ag{4}
]

For a global chain vector
[
F=igoplus_{mathbf D}F_{mathbf D},
]
one has
[
oxed{
|F|_2^2
=
sum_{mathbf D}|F_{mathbf D}|_2^2.
}
	ag{5}
]

This identity retains the original reciprocal-row weights because those weights are already inside the physical block norms.

No Cauchy over the word set is needed.

---

## 4. The signed operator is block diagonal on this source

Define
[
oxed{
mathcal K^{m ch}
=
igoplus_{mathbf D}
mathcal K_{mathbf D}^{m ch}.
}
	ag{6}
]

Then
[
oxed{
|mathcal K^{m ch}|
=
sup_{mathbf D}
|mathcal K_{mathbf D}^{m ch}|
le
M^{o(1)}n^{-1}.
}
	ag{7}
]

The number of realized words does not appear.

For the full scalar quadratic form,
[
egin{aligned}
left|
langle F,mathcal K^{m ch}Fangle
ight|
&=
left|
sum_{mathbf D}
langle F_{mathbf D},
mathcal K_{mathbf D}^{m ch}
F_{mathbf D}
angle
ight|\
&le
M^{o(1)}n^{-1}
sum_{mathbf D}|F_{mathbf D}|_2^2\
&=
oxed{
M^{o(1)}n^{-1}|F|_2^2.
}
end{aligned}
	ag{8}
]

So neither (n^5) possible cubic words nor any smaller polynomial word count is paid multiplicatively.

---

## 5. Why this is not hiding cross-word covariance

The fixed-word theorem is a replacement for the **parallel same-word carrier** produced by the positive long-necklace extraction.

It does not claim that an arbitrary covariance between two chains of different words is zero in the full scalar eighth.

Rather, the proof tree has already split the positive source:

1. low-support word sectors are paid directly by the positive startup budget;
2. high-support sectors are routed word-by-word into the parallel common-level carrier;
3. the signed replacement acts on exactly those same-word sectors.

Thus cross-word chain pairs are not discarded from a source which required them. They never enter the parallel-carrier lower being upper-bounded by (8).

If a future proof introduces a TT* **before** the word partition and thereby creates cross-word pairs, it must either retain the word as an orthogonal state coordinate or re-audit that new object. That is a different proof order.

---

## 6. Top-dyad aggregation

At the top dyad, main proves the low-support estimate
[
sum_{mathbf D:K(mathbf D)le nM^{o(1)}}
mathfrak S_U(mathbf D)
le
M^{o(1)},(	ext{target}).
]

Every unclosed high-support block has
[
K(mathbf D)gg nM^{-o(1)}
]
and is therefore eligible for the fixed-word parallel/signed route.

Applying (8) to the orthogonal direct sum of all such high-support words gives one global (n^{-1}) contraction.

There is no need to pigeonhole a single word carrying a fixed-power fraction of the entire source.

This is stronger than the wording “whenever fixed-power excess is localized to one word”.

---

## 7. Lower and middle dyads

The operator direct-sum statement (7)--(8) is scale-independent.

What may remain at lower/middle dyads is **positive coverage**: the existing support threshold can leave a medium-support word range that has not yet been routed into the same-word parallel carrier.

That is a positive extraction/code-budget issue, not a cross-word operator aggregation loss.

So the signed word-summation gate is globally closed wherever the same-word carrier has been supplied.

---

## 8. Verifier verdict

**PROVED**

[
oxed{
	ext{fixed-word }M^{o(1)}n^{-1}	ext{ contraction}
Longrightarrow
	ext{same bound after summing all supplied word blocks}.
}
]

The correct operation is orthogonal direct sum, not triangle inequality over the word count.

**CONSEQUENCE**

Remove “cross-word direct-sum audit” from the signed long-necklace P0 list.

The remaining long-branch obligations, if any, are positive **coverage** of lower/middle-dyad medium-support words, not signed normalization, character placement, prefix copy, or word aggregation.
