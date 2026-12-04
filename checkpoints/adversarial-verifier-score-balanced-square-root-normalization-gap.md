# Adversarial verifier — score-balanced (n^6) support is correct, but the claimed (n^{-2}) scalar normalization reuses an over-normalized chord-leg amplitude

**Audited branch:** `research/main-ladder-score-balanced-s4-20261204`, commits
`e7ff36e` and `6b6048f`.

**Status:** the exact score anti-diagonal and the (M^{o(1)}n^6) physical rectangle support bound survive. The step
[
alphale n^{-2+o(1)}
Longrightarrow
|mathfrak T_{m bal}|le n^{-2+o(1)}
]
is not valid for the true square-root weighted scalar B09 operator unless an additional row-population theorem is supplied.

The repository already corrected this exact normalization issue in
`c04-shared-character-row-block-tensor-compression.md`.

---

## 1. What the balanced support theorem genuinely proves

For any physical chord matrix
[
M_chi(c,d)=A_{cd}chi(	heta(c,d)),
qquad
|A_{cd}|lealpha,
]
the score anti-diagonal
[
d(c_1)+d(c_2)=d(d_1)+d(d_2)
]
fixes the exact score of the fourth chord after three chords are chosen.

The nonzero cubic score fibre has size (M^{o(1)}), so
[
oxed{
#{	ext{score-balanced physical rectangles}}
le
M^{o(1)}n^6.
}
	ag{1}
]

Therefore
[
oxed{
|mathfrak T_{m bal}(chi)|
le
M^{o(1)}alpha^4n^6
}
	ag{2}
]
for every fixed character, and the same support upper survives bounded centered-(mu) decorations.

This part is correct.

---

## 2. The true scalar covariance atom

For one exact nonzero level (t), an original record
[
q=(c,c')inmathcal E_g(t)
]
in row (g) has physical scalar weight
[
oxed{
b(q)=rac1{n^2N_g}.
}
	ag{3}
]

For a second record
[
d_{m rec}inmathcal E_h(t),
]
the positive covariance atom is
[
b(q)b(d_{m rec})
=
rac1{n^4N_gN_h}.
	ag{4}
]

To scalarize this covariance as a matrix coefficient, the record operator must use the **square root**
[
oxed{
sqrt{b(q)b(d_{m rec})}
=
rac1{n^2sqrt{N_gN_h}}.
}
	ag{5}
]

This is the corrected C04 normalization.

---

## 3. Tensoring into the two crossed B09 chord legs

The record phase splits into two crossed physical chord transitions.

If each chord leg carries amplitude (alpha_{g,h}), then their tensor product must equal (5):
[
alpha_{g,h}^2
=
rac1{n^2sqrt{N_gN_h}}.
]

Hence
[
oxed{
alpha_{g,h}
=
rac1{n(N_gN_h)^{1/4}}.
}
	ag{6}
]

This is exactly the formula already proved in the corrected C04 checkpoint.

It factorizes rowwise as
[
alpha_{g,h}
=
n^{-1}N_g^{-1/4}N_h^{-1/4},
]
but it is not uniformly (n^{-2}).

---

## 4. The (n^{-2}) edge cap only holds at maximal row size

The balanced branch states that the “genuine atom scale” has
[
alphale n^{-2+o(1)}.
	ag{7}
]

For the true scalar chord leg (6), condition (7) would require
[
rac1{n(N_gN_h)^{1/4}}
le
n^{-2+o(1)},
]
equivalently
[
oxed{
N_gN_h
ge
n^{4-o(1)}.
}
	ag{8}
]

Since every row has
[
N_gle n^2,
]
this means **both rows must be essentially maximal**.

No such row-population hypothesis is present in the balanced ladder theorem or in the current long-necklace carrier.

For medium/thin rows the edge coefficient is polynomially larger.

---

## 5. Uniform-row exponent stress

Take a dyadic row block
[
N_gasymp N_hasymp N.
]

Then the true leg amplitude is
[
alpha_N
asymp
rac1{nsqrt N}.
	ag{9}
]

Insert this into the valid support upper (2):
[
|mathfrak T_{m bal}|
le
M^{o(1)}
rac{n^6}{n^4N^2}
=
oxed{
M^{o(1)}rac{n^2}{N^2}.
}
	ag{10}
]

Examples:

- (Nasymp n^2): (10) is (n^{-2+o(1)});
- (Nasymp n^{3/2}): (10) is (n^{-1+o(1)});
- (Nasymp n): (10) is only (n^{o(1)});
- (Nasymp1): (10) can be (n^{2+o(1)}).

Thus the (n^6) geometric gain is real, but it does **not** by itself supply a uniform (n^{-2}) scalar trace.

---

## 6. Why using the full atom (n^{-2}N_g^{-1}) on each chord leg is not a repair

One could force
[
|A_{cd}|le n^{-2}
]
by assigning the full record weight
[
b(q)=rac1{n^2N_g}
]
(or an equally strong downweight) to every B09 chord leg.

But then two tensor legs carry the covariance atom twice.

This is the exact over-normalization withdrawn in the first version of C04 checkpoint 28.

Such a trace is a valid, more strongly downweighted operator, but it is not the operator whose matrix coefficient equals the original scalar covariance.

Therefore the dichotomy is unavoidable:

1. use the true square-root scalar normalization (6), and keep the row-size factors;
2. use the (n^{-2}) cap, but then prove a separate lower comparing the over-normalized trace back to the scalar source.

No such comparison is currently supplied.

---

## 7. Pointwise character / centered-(mu) strengthening does not fix normalization

The branch's Section 9.1 correctly observes that bounded factors
[
c_e(omega),
qquad |c_e|le B,
]
do not change the support exponent.

This statement is orthogonal to the row-normalization issue.

Multiplying the true amplitude (6) by
[
|psi_t(alpha)|le2
]
still leaves
[
|A_{cd}psi_t|
asymp
rac1{n(N_gN_h)^{1/4}},
]
not (n^{-2}).

So the centered hard-level measure commutes with the **support upper**, but it does not repair the missing square-root row factors.

---

## 8. Correct row-sensitive balanced target

The useful surviving theorem should be stated with the true edge weights:
[
oxed{
A_{cd}
=
rac{widetilde A_{cd}}
{n(N_{g(c)}N_{g(d)})^{1/4}},
qquad
|widetilde A_{cd}|le M^{o(1)}.
}
	ag{11}
]

The target is then a row-sensitive score-balanced fourth trace:
[
oxed{
sum_{m balanced}
prod_{m four edges}
rac1{n(N_{g_s}N_{g_t})^{1/4}}
	imes
(	ext{B09/centered phases})
ll
n^{-2+o(1)}.
}
	ag{12}
]

Because every chord vertex occurs in two rectangle edges, the absolute row weight in one rectangle is
[
oxed{
n^{-4}
prod_{vin{c_1,c_2,d_1,d_2}}
N_{g(v)}^{-1/2}.
}
	ag{13}
]

The score anti-diagonal can still be exploited inside this weighted sum, but the row factors must remain.

This is the normalization-correct successor.

---

## 9. Relation to existing row-block theorems

The repository already has exactly the machinery relevant to (12):

- row-normalized weighted cycle extraction;
- fixed-row-pair all-score energy;
- shared-character row-block tensor compression;
- the corrected square-root record operator;
- dyadic original-row population decompositions.

So the balanced (n^6) support theorem remains valuable: it supplies a new exact score constraint that can be inserted **inside** those row-sensitive ledgers.

What is not legal is replacing the whole row ledger by the uniform cap (n^{-2}).

---

## 10. Verifier verdict

**SURVIVES**

- exact score anti-diagonal;
- pair-Hilbert placement of that anti-diagonal;
- (M^{o(1)}n^6) physical balanced rectangle support;
- pointwise-in-character support upper;
- bounded centered-(mu) decorations after correct placement.

**REFUTED AS A SCALAR NORMALIZATION STEP**

[
oxed{
	ext{true scalar B09 chord leg}
Longrightarrow
|A_{cd}|le n^{-2+o(1)}
}
]
without a maximal-row hypothesis.

The true chord-leg amplitude is (6).

**LIVE**

Prove the row-sensitive balanced trace (12), or prove a row-population inverse showing that all exponent-relevant ladder mass lies on near-maximal rows.

Until then the branch does not yet provide the claimed uniform (n^{-2}) normalized scalar upper.


---

## 11. Scope correction: fixed exact (D) repairs the upper at true normalization

The normalization objection above remains valid against the **stated proof**
which inserts a uniform
[
alphale n^{-2+o(1)}
]
into the chord-level support theorem.

However, the actual parallel-chain carrier has an additional exact datum:
on one fixed cubic increment word and one local ladder position,
[
d(b)-d(a)=d(b')-d(a')=D
]
for one fixed nonzero integer (D).

The separate verifier checkpoint
`adversarial-verifier-fixed-D-row-normalized-ladder-upper.md`
proves directly, with the true square-root chord-leg weights,
[
mathfrak T_D^{m abs}
le
M^{o(1)}p^2n^{-4}.
]
At the current root-scale prime (p=n^{1+o(1)}),
[
oxed{
mathfrak T_D^{m abs}
le n^{-2+o(1)}.
}
]

Thus the **upper exponent survives on the real fixed-word carrier**, but for a different reason:

- not a uniform (n^{-2}) edge atom;
- rather the row-normalized fixed-(D) transition sum
  [
  sum_g C_g(D)/sqrt{N_gN_{g+ar D}}
  le M^{o(1)}p.
  ]

Accordingly, the current verifier verdict is:

[
oxed{
	ext{original normalization derivation: invalid;}
qquad
	ext{fixed-}D	ext{ normalized upper: repaired/proved.}
}
]

The live obstruction moves entirely to lower/placement and any later aggregation over (D).
