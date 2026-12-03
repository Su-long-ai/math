# C04 checkpoint 37 — symmetric three-edge completion gives an (A_t^2J_t^3) weighted two-port trace

**Issue:** #25  
**Branch:** `research/c04-codegree-transfer`  
**Status:** PROVED weighted Loomis--Whitney upgrade of checkpoint 36. Scalar eighth remains OPEN.

Checkpoint 36 used checkpoint 33 in only one closing position.  That gave
[
mathbb E_chi|M_chi|_{HS}^2
ll
M^{o(1)}J_t^2A_t^3.
]

The common-boundary word has a dihedral role symmetry, and checkpoint 33
explicitly records the cyclic/reversed closing theorem.  Hence, after fixing
the two center records, **any three of the four outer-record transitions
determine the fourth up to (M^{o(1)})**.

That symmetric three-coordinate completion allows a weighted
Loomis--Whitney/entropy inequality.  It replaces one full (A_t) factor by
one (J_t) factor:
[
oxed{
mathbb E_chi|M_chi|_{HS}^2
ll
M^{o(1)}A_t^2J_t^3.
}
]

No extra projector or character is introduced.

## 1. Fix the two center records

Use the exact record masses
[
m_q=rac1{N_{g(q)}}.
]

Fix the two center records
[
r,ar r
]
of a genuine two-port common-boundary four-word.

Let the four outer records be
[
s_1,s_2,s_3,s_4.
]
The exact word weight is
[
m_r^2m_{ar r}^2
m_{s_1}m_{s_2}m_{s_3}m_{s_4}.
	ag{1}
]

Let
[
mathcal R_{r,ar r}
subset
X_1	imes X_2	imes X_3	imes X_4
]
be the set of clean outer quadruples which

- give the same ordered graph boundary;
- preserve the fixed original exact level (t);
- satisfy the physical one-character holonomy
  [
  H_
u=1;
  ]
- retain all exact provenance/support labels.

Endpoint-disjointness and every A02/B03 restriction only thin this relation.

## 2. Every three outer coordinates have subpower completion fibre

Fix any three of
[
(s_1,s_2,s_3,s_4).
]

Together with the already fixed centers (r,ar r), these three outer
records fix three decorated crossed transitions of the four-word.

Checkpoint 33 proves the missing decorated edge has (M^{o(1)}) physical
completions.  Its cyclic/reversed version gives the same statement no matter
which of the four edge positions is missing.

Therefore there is one
[
K=M^{o(1)}
]
such that for every (iin{1,2,3,4}),
[
oxed{
sup_{x_{hat i}}
#{x_i:(x_1,x_2,x_3,x_4)inmathcal R_{r,ar r}}
le K.
}
	ag{2}
]

This is stronger than a one-sided closing theorem: all four three-coordinate
projections have bounded fibres.

## 3. Weighted four-variable Loomis--Whitney lemma

We use the following elementary lemma.

> **Lemma.** Let
> [
> mathcal Rsubset X_1	imes X_2	imes X_3	imes X_4
> ]
> satisfy the fibre bound (2).  For nonnegative functions (f_i) on (X_i),
> [
> oxed{
> sum_{xinmathcal R}prod_{i=1}^4 f_i(x_i)
> le
> K
> prod_{i=1}^4
> left(sum_{x_i}f_i(x_i)^{4/3}ight)^{3/4}.
> }
> 	ag{3}
> ]

### Proof

If the left side is zero there is nothing to prove.  Otherwise put a
probability distribution on (mathcal R) proportional to
[
prod_i f_i(x_i).
]

Let (H) be the entropy of the full four-tuple and (H_i) the entropy of
its (i)-th marginal.

Because the missing (i)-th coordinate has at most (K) choices after the
other three are fixed,
[
H
le
H(X_{hat i})+log K
le
sum_{j
e i}H_j+log K.
]
Sum over the four missing coordinates:
[
4H
le
3sum_iH_i+4log K.
	ag{4}
]

For the Gibbs distribution,
[
log Z
=
H+sum_imathbf Elog f_i(X_i),
]
where (Z) is the left side of (3).  Insert (4):
[
log Z
le
log K
+
sum_i
left[
rac34H_i+mathbf Elog f_i(X_i)
ight].
]
For each (i), the variational formula for entropy gives
[
rac34H_i+mathbf Elog f_i(X_i)
le
rac34logsum_{x_i}f_i(x_i)^{4/3}.
]
Exponentiating proves (3).

No algebraic structure beyond the four bounded three-coordinate fibres is
used.

## 4. Apply the lemma to outer record masses

Take
[
f_i(s)=m_s.
]

For fixed centers (r,ar r), (3) yields
[
sum_{(s_1,dots,s_4)inmathcal R_{r,ar r}}
prod_{i=1}^4m_{s_i}
le
K
left(
sum_s m_s^{4/3}
ight)^3.
	ag{5}
]

Multiplying by the fixed center factor in (1) and summing the centers gives
[
mathbb E_chi|M_chi|_{HS}^2
ll
M^{o(1)}
left(sum_r m_r^2ight)^2
left(sum_s m_s^{4/3}ight)^3.
	ag{6}
]

Thus, with
[
J_t=sum_qm_q^2,
]
[
oxed{
mathbb E_chi|M_chi|_{HS}^2
ll
M^{o(1)}
J_t^2
left(sum_qm_q^{4/3}ight)^3.
}
	ag{7}
]

## 5. Interpolate the (4/3)-moment

Let
[
A_t=sum_qm_q.
]

Interpolation between (ell^1) and (ell^2) gives
[
|m|_{4/3}
le
|m|_1^{1/2}|m|_2^{1/2}.
]
Hence
[
sum_qm_q^{4/3}
=
|m|_{4/3}^{4/3}
le
A_t^{2/3}J_t^{1/3}.
	ag{8}
]

Cubing (8) in (7),
[
oxed{
mathbb E_chi|M_chi|_{HS}^2
ll
M^{o(1)}A_t^2J_t^3.
}
	ag{9}
]

This improves checkpoint 36's (J_t^2A_t^3) by the factor
[
rac{J_t}{A_t}le1.
]

## 6. Scalar-normalized form

C05's normalized record mass is
[
b_q=n^{-2}m_q.
]

A four-atom two-port word contains eight record-vertex factors, so the full
scalar normalization is (n^{-16}).  Therefore
[
oxed{
mathbb E_chi|M_{chi,m sc}|_{HS}^2
ll
M^{o(1)}n^{-16}A_t^2J_t^3.
}
	ag{10}
]

Equivalently, writing
[
mu_t=sum_qb_q=A_t/n^2,
qquad
jmath_t=sum_qb_q^2=J_t/n^4,
]
the bound is
[
oxed{
mathbb E_chi|M_{chi,m sc}|_{HS}^2
ll
M^{o(1)}mu_t^2jmath_t^3.
}
	ag{11}
]

This makes the degree-eight weight homogeneity explicit.

## 7. Combine with checkpoint 35

The signed lower amplification gives
[
mathbb E_chi|M_chi|_{HS}^2
gg
Gamma^2/n^2,
]
where
[
Gamma=
rac{mathbb E_chi|mathcal S_chi|^2}{D_0n^2}
-
K_0D_t
]
and (D_0,K_0=M^{o(1)}).

Combining with (9),
[
oxed{
Gamma_+^2
ll
M^{o(1)}n^2A_t^2J_t^3.
}
	ag{12}
]

Therefore
[
oxed{
mathbb E_chi|mathcal S_chi|^2
le
M^{o(1)}n^2
left(
D_t+nA_tJ_t^{3/2}
ight).
}
	ag{13}
]

On the jointly selected hard level,
[
J_tle D_tn^{-1-delta+o(1)},
]
so the second term is now the unique quantitative obstruction.

## 8. What this proves and what it does not

Checkpoint 37 uses **all four** versions of the CP33 completion theorem.  It
therefore extracts every saving available from bounded three-edge completion
alone.

The remaining loss is no longer a one-coordinate max-weight artefact.

To improve (9), one needs genuinely more structure than
[
	ext{any three outer edges determine the fourth}.
]

Examples of such extra structure are:

- a two-coordinate codegree bound after the two centers are fixed;
- a row/voltage label whose fibres are small for **pairs** of outer records;
- a direct ordinary vertex-mass trace before Cartesian squaring.

Without one of these, the (4/3)-moment in (7) is the natural endpoint of
the symmetric completion information.

## 9. Highest-value successor

Attack the two-coordinate projection of the same fixed-center four-word.

For fixed centers (r,ar r) and a fixed ordered pair of outer records on
one side, bound the weighted number of opposite outer pairs satisfying both

1. the common graph boundary;
2. the one-character holonomy.

A subpower or (J_t)-scale pair-codegree would upgrade the entropy exponent
and replace another (A_t) factor in (9).

This is now the shortest route to a stronger global exponent; no further
single-edge closing theorem can improve checkpoint 37.
