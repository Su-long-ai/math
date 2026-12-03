# B09/A02 — dyadic signed scalar localization before common-boundary amplification

**Branch:** `research/b09-a02-moving-denominator-scalar-source-20261204-v2`  
**Status:** PROVED type-safe dyadic localization of the original signed scalar covariance and its composition with the new weighted pair-state upper. This removes the previous (A_t)-versus-(J_t) measure mismatch at the amplification interface. Scalar eighth remains OPEN at the resulting dyadic exponent ledger.

The global signed lower amplification first forms a scalar covariance and only
later squares into two-port/common-boundary words.  If row dyads are imposed
**after** that squaring, the large positive (A_t)-mass and the quadratic
(J_t)-mass can live on unrelated row scales.

The correct order is:

[
oxed{
	ext{original signed covariance}
	o
(G,H)	ext{ row-dyad block}
	o
	ext{character-preserving amplification}
	o
	ext{weighted pair-state upper}.
}
]

All selectors below are deterministic and independent of the Mellin
character.

---

## 1. Dyadic blocks of the original scalar covariance

Fix one exact nonzero level (t).

For a record (r), write
[
m_r=rac1{N_{g(r)}}.
]

Let
[
mathcal R_G(t)
=
{r: N_{g(r)}asymp G}.
]

For the genuine physical one-character same-(t) covariance, define
[
oxed{
mathcal S_{chi;G,H}
=
sum_{rinmathcal R_G(t)}
m_r
sum_{substack{
sinmathcal R_H(t)\
scap r=arnothing
}}
m_s,phi_chi(r,s).
}
	ag{1}
]

The full scalar covariance is
[
mathcal S_chi
=
sum_{G,H}mathcal S_{chi;G,H}.
	ag{2}
]

There are
[
mathcal D=O(log M)
]
row dyads, hence only
[
mathcal D^2=M^{o(1)}
]
ordered dyad pairs.

Minkowski in (L^2(chi)) gives
[
left(
mathbb E_chi|mathcal S_chi|^2
ight)^{1/2}
le
sum_{G,H}
left(
mathbb E_chi|mathcal S_{chi;G,H}|^2
ight)^{1/2}.
	ag{3}
]

Therefore one deterministic dyad pair satisfies
[
oxed{
mathbb E_chi|mathcal S_{chi;G,H}|^2
ge
M^{-o(1)}
mathbb E_chi|mathcal S_chi|^2.
}
	ag{4}
]

The dyad pair is chosen from the character-averaged energies, not separately
for each (chi).

---

## 2. Local center count

Let
[
C_G^{m rec}(t)
=
|mathcal R_G(t)|.
	ag{5}
]

The fixed-translation partner theorem gives, row by row,
[
C_g(t)le M^{o(1)}N_g.
]
Hence if
[
P_G
=
sum_{substack{g\N_gasymp G}}N_g
	ag{6}
]
is the physical chord population in the (G)-dyad,
[
oxed{
C_G^{m rec}(t)
le
M^{o(1)}P_G
le
M^{o(1)}n^2.
}
	ag{7}
]

No global (n^2) has to be inserted until this local quantity is actually
estimated.

Also
[
J_G
=
sum_{rinmathcal R_G(t)}m_r^2
asymp
rac{C_G^{m rec}(t)}{G^2}.
	ag{8}
]

---

## 3. First signed Cauchy remains inside ((G,H))

For a center record (rinmathcal R_G(t)), put
[
L_{chi;H}(r)
=
sum_{substack{
sinmathcal R_H(t)\
scap r=arnothing
}}
m_sphi_chi(r,s).
	ag{9}
]

Then
[
mathcal S_{chi;G,H}
=
sum_{rinmathcal R_G(t)}
m_rL_{chi;H}(r).
]

Define
[
mathcal P_{chi;G,H}
=
sum_{rinmathcal R_G(t)}
m_r^2|L_{chi;H}(r)|^2.
	ag{10}
]

Ordinary Cauchy gives
[
oxed{
mathcal P_{chi;G,H}
ge
rac{
|mathcal S_{chi;G,H}|^2
}{
C_G^{m rec}(t)
}.
}
	ag{11}
]

This is the dyadic version of checkpoint 35's first amplification.

Crucially, after expanding the square in (10), **both outer records**
[
s,u
]
belong to the same original (H)-dyad.

---

## 4. The same-code diagonal localizes too

Resolve every covariance edge by the same exact C02 code used in checkpoint
35.

The fixed-center fixed-code fibre is (M^{o(1)}), so the same proof gives
the local diagonal estimate
[
oxed{
mathcal D_{chi;G,H}
le
M^{o(1)}
D_{G,H},
}
	ag{12}
]
where
[
D_{G,H}
=
sum_{substack{
rinmathcal R_G(t),,
sinmathcal R_H(t)\
rcap s=arnothing
}}
m_rm_s
	ag{13}
]
is the positive endpoint-disjoint atom mass in this exact dyad block.

Define
[
oxed{
Gamma_{G,H}
=
rac{
mathbb E_chi|mathcal S_{chi;G,H}|^2
}{
C_G^{m rec}(t)
}
-
M^{o(1)}D_{G,H}.
}
	ag{14}
]

Whenever (Gamma_{G,H}>0), a positive signed cross-code correlation remains
inside the fixed ((G,H)) block.

---

## 5. Random port split does not change row dyads

The checkpoint-35 random port assignment acts on the two distinct
(H)-dyad neighbors of one (G)-dyad center.

The random split is independent of row labels and of (chi).

Therefore the deterministic port assignment selected after averaging still
has:

- every center record in the (G)-dyad;
- both outer records of every two-port walk in the (H)-dyad.

No (Gleftrightarrow H) copy is introduced.

---

## 6. Common-boundary amplification now has exact dyadic roles

Group the retained two-port walks by their ordered physical boundary
[
(a,b).
]

The character-preserving common-boundary Cauchy is unchanged:
[
oxed{
mathbb E_chi
|M_{chi;G,H}|_{HS}^2
gg
rac{
(Gamma_{G,H})_+^2
}{
n^2
}.
}
	ag{15}
]

But the row typing is now exact.

A pair of two-port walks in the Hilbert--Schmidt square has:

- first center (rinmathcal R_G(t));
- second center (ar rinmathcal R_G(t));
- four outer records
  [
  s,u,ar s,ar uinmathcal R_H(t).
  ]

Thus checkpoint 38's pair-state graph is localized precisely to

[
oxed{
	ext{center dyad }G,
qquad
	ext{outer dyad }H.
}
	ag{16}
]

This is the alignment missing from a posteriori dyadic cuts.

---

## 7. Insert the new symmetric outer-dyad upper

The dyadic weighted pair-state theorem gives, with both centers in (G) and
all four outers in (H),
[
mathbb E_chi
|M_{chi;G,H}|_{HS}^2
ll
M^{o(1)}
J_G^2
rac{
R_{3/2,H}^2
}{
H
},
	ag{17}
]
where
[
R_{3/2,H}
=
sum_a
igl(L_a^{(H)}igr)^{3/2}.
]

Since
[
R_{3/2,H}^2
le
B_HA_H
]
and
[
A_H/Hasymp J_H,
]
we obtain the cleaner form
[
oxed{
mathbb E_chi
|M_{chi;G,H}|_{HS}^2
ll
M^{o(1)}
J_G^2B_HJ_H.
}
	ag{18}
]

Combine (15) and (18):
[
oxed{
(Gamma_{G,H})_+^2
ll
M^{o(1)}
n^2J_G^2B_HJ_H.
}
	ag{19}
]

Equivalently,
[
oxed{
mathbb E_chi|mathcal S_{chi;G,H}|^2
le
M^{o(1)}
C_G^{m rec}(t)
left(
D_{G,H}
+
nJ_Gsqrt{B_HJ_H}
ight).
}
	ag{20}
]

Equation (20) is a direct signed-scalar estimate on one original row-dyad
block.

No global (A_t)-to-(J_t) comparison is used.

---

## 8. Fixed-power global excess produces a live deterministic dyad block

Suppose the global signed covariance has a fixed-power excess over the
same-code positive threshold, in the checkpoint-35 sense:
[
rac{
mathbb E_chi|mathcal S_chi|^2
}{
n^2
}
ge
n^epsilon M^{o(1)}D_t
	ag{21}
]
for some fixed (epsilon>0).

Choose ((G,H)) by (4).

Using
[
C_G^{m rec}(t)le M^{o(1)}n^2,
qquad
D_{G,H}le D_t,
]
equation (4) implies, after absorbing the logarithmic dyad count,
[
rac{
mathbb E_chi|mathcal S_{chi;G,H}|^2
}{
C_G^{m rec}(t)
}
ge
n^{epsilon-o(1)}M^{o(1)}D_t.
	ag{22}
]

Hence
[
oxed{
Gamma_{G,H}>0
}
	ag{23}
]
for all sufficiently large (n).

Thus a fixed-power global signed excess really does enter one deterministic
dyadic pair-state block before any positivity is taken.

This is the required measure bridge.

---

## 9. What this fixes

Previously two different facts lived on the same exact level but in
different measures:

- the scalar/positive inverse controlled (A_t) and active row count;
- the pair-state upper controlled (J_t), (B_t), and record-square mass.

A posteriori statements such as “they use the same (t), so the theta and
the high-(J) stars intersect” were invalid.

Equation (20) avoids that inference completely.

The signed source itself chooses a dyad block ((G,H)); all later
amplification and all later upper bounds stay on that same block.

So the next exponent analysis can be performed with the genuinely aligned
quantities
[
oxed{
C_G^{m rec},
quad
D_{G,H},
quad
J_G,
quad
J_H,
quad
B_H.
}
	ag{24}
]

---

## 10. Remaining dyadic obstruction

The only way a live block can keep a large signed covariance in (20) is for
at least one of the following to be large:

1. the local positive diagonal mass
   [
   D_{G,H};
   ]
2. the aligned pair-state term
   [
   nJ_Gsqrt{B_HJ_H}.
   ]

The second term has the exact outer shared-root obstruction.

Using
[
B_Hle M^{o(1)}nJ_H,
]
it reduces in the worst case to
[
n^{3/2}J_GJ_H,
]
but any failure of that worst case forces the same near-linear effective
(H)-dyad rooted stars already classified in
`b09-a02-shared-root-saturation-stability.md`.

Now those stars are on the **same outer dyad (H)** selected by the scalar
signed source.

This is the key improvement over the global theorem.

---

## 11. Exact successor

On the live dyad block from (23), use the scalar hard-level row ledger to
compare
[
D_{G,H}
quad	ext{and}quad
nJ_Gsqrt{B_HJ_H}
]
with the lower in (22).

If the second term dominates and is near its universal maximum, then
[
B_H=n^{1-o(1)}J_H
]
inside the same scalar-selected (H)-dyad, hence the high effective rooted
stars are now measure-aligned with the original signed source.

The next physical step is then a **single-dyad star-to-two-boundary
conversion**, not a global (A_t/J_t) matching problem.

---

## 12. Verdict

**PROVED**
The original signed scalar covariance may be dyadically localized before
amplification at only subpower cost.

**PROVED**
The full character-preserving two-port/common-boundary construction preserves
the exact roles
[
	ext{centers}in G,qquad 	ext{outers}in H.
]

**PROVED ALIGNED UPPER**
[
oxed{
(Gamma_{G,H})_+^2
ll
M^{o(1)}
n^2J_G^2B_HJ_H.
}
]

**MAIN INTERFACE RESOLVED**
The signed scalar source and the weighted pair-state obstruction can now be
studied on the same deterministic original row-dyad block without freezing
the denominator, replacing variables, or dropping row weights.
