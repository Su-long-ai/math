# Adversarial verifier — weighted gate for parallel full-label common-level bundles

**Audited main:** `notes/integrator-parallel-full-label-common-level-bundles.md`.

**Status:** the unweighted structural bridge is correct. A support size
[
Kgg nM^{o(1)}
]
does produce (K^{2-o(1)}) root-disjoint, nonzero-level parallel-chain pairs.

What does **not** follow from support breadth alone is that those good pairs carry a polynomial fraction of the reciprocal-row / signed operator weight.

This note gives the exact weighted replacement.

---

## 1. Unweighted bridge survives

Let
[
mathcal C
]
be the canonically selected one-chain-per-full-label family,
[
|mathcal C|=K.
]

For each chain (C), let
[
d(C)
]
be its initial cubic score and
[
operatorname{roots}(C)
]
its (O_m(1)) endpoint-private root set.

Main proves
[
#{C:d(C)=d}le M^{o(1)}
	ag{1}
]
for every (d), and
[
#{C:xinoperatorname{roots}(C)}
le
nM^{o(1)}
	ag{2}
]
for every physical root (x).

Hence the number of ordered bad pairs
[
(C,C')
]
which either have equal initial score or share a root is
[
oxed{
O_m(KnM^{o(1)}).
}
	ag{3}
]

Thus the unweighted conclusion
[
Kgg nM^{o(1)}
Longrightarrow
#{	ext{good pairs}}=K^{2-o(1)}
]
is valid.

---

## 2. Arbitrary pair weights: the exact atom-cap gate

Let
[
omega(C,C')ge0
]
be any physical weight assigned to the ordered chain pair.

This may include the original reciprocal-row weights of the common-level records produced by the pair; no factorization in (C,C') is assumed.

Put
[
Omega
=
sum_{C,C'}omega(C,C'),
qquad
omega_{max}
=
max_{C,C'}omega(C,C').
	ag{4}
]

By (3), the total bad-pair weight satisfies
[
oxed{
Omega_{m bad}
le
M^{o(1)}Kn,omega_{max}.
}
	ag{5}
]

Therefore
[
oxed{
Omega_{m good}
ge
Omega-
M^{o(1)}Kn,omega_{max}.
}
	ag{6}
]

This is the exact normalization gate for an arbitrary original pair measure.

A positive fraction of the weight survives whenever
[
oxed{
rac{Omega}{omega_{max}}
gg
KnM^{o(1)}.
}
	ag{7}
]

The quantity
[
Omega/omega_{max}
]
is the effective weighted pair support.

The unweighted theorem is the special case
[
omegaequiv1,
qquad
Omega=K^2,
qquad
omega_{max}=1.
]

---

## 3. Factorized chain weights: exact collision energies

If the pair measure factors
[
omega(C,C')=a_Ca_{C'},
qquad
a_Cge0,
]
put
[
A=sum_Ca_C.
]

For each initial score (d), define
[
A_d
=
sum_{C:d(C)=d}a_C.
	ag{8}
]

For each physical root (x), define the root load
[
B_x
=
sum_{C:xinoperatorname{roots}(C)}a_C.
	ag{9}
]

Then the equal-initial-score pair mass is exactly
[
oxed{
E_{m score}
=
sum_dA_d^2.
}
	ag{10}
]

By the union bound over shared roots, the root-conflicting pair mass is at most
[
oxed{
E_{m root}
le
sum_xB_x^2.
}
	ag{11}
]

Thus
[
oxed{
Omega_{m good}
ge
A^2
-
sum_dA_d^2
-
sum_xB_x^2.
}
	ag{12}
]

This is the weighted analogue of the support-count argument.

It shows that the exact sufficient condition is not “many labels” but
[
sum_dA_d^2+sum_xB_x^2=o(A^2).
	ag{13}
]

---

## 4. Atom cap plus the known combinatorial degrees

Suppose
[
a_Cle a_{max}.
]

From (1),
[
A_dle M^{o(1)}a_{max}.
]
Hence
[
sum_dA_d^2
le
M^{o(1)}a_{max}A.
	ag{14}
]

From (2),
[
B_x
le
nM^{o(1)}a_{max}.
]
Also every chain has only (O_m(1)) roots, so
[
sum_xB_x=O_m(A).
]
Therefore
[
sum_xB_x^2
le
nM^{o(1)}a_{max}A.
	ag{15}
]

Combining,
[
oxed{
Omega_{m good}
ge
A^2
-
nM^{o(1)}a_{max}A.
}
	ag{16}
]

So a factorized physical measure has almost all its pair mass on good bundles whenever
[
oxed{
A/a_{max}
gg
nM^{o(1)}.
}
	ag{17}
]

This is precisely the weighted effective-support version of
[
Kgg n.
]

---

## 5. Why support breadth alone cannot imply weighted mass

Take (K) selected chains which are pairwise root-disjoint and have distinct initial scores.

Thus **every** off-diagonal pair is structurally good.

Give one chain weight
[
a_1=1
]
and all remaining chains weight
[
a_j=arepsilon.
]

Then
[
A=1+(K-1)arepsilon.
]

If the diagonal pair is not an admissible nonzero-level bundle, the total good factorized pair mass is
[
Omega_{m good}
=
A^2-sum_ja_j^2
=
2(K-1)arepsilon
+
(K-1)(K-2)arepsilon^2.
	ag{18}
]

For fixed (K), this tends to zero with (arepsilon), while the unweighted good pair count remains
[
K(K-1).
]

Thus no support-only lower bound for the weighted signed carrier exists.

---

## 6. Interface with the actual signed operators

The historical true-root / B09 fourth estimates use physical record atoms with reciprocal-row normalization; typical forms have atom caps such as
[
b_qle n^{-2+o(1)}
]
after the relevant normalization.

But a common-level bundle contains records
[
q_j(C,C')
]
whose row labels depend on **both** chains.

Therefore the natural bundle weight need not factor as
[
a_Ca_{C'}.
]

For this reason the safe general interface is (6)--(7), not automatically the factorized formula (12).

A legal A2-to-signed closure must show one of:

1. the original bundle pair measure has effective pair support
   [
   Omega/omega_{max}gg KnM^{o(1)};
   ]
2. after a deterministic dyadic refinement, the pair measure factors or is comparable to a factorized chain measure satisfying (13);
3. a direct signed/operator lower is proved before the canonical one-chain selection discards the original multiplicities.

---

## 7. What the structural bridge is already good for

Even without (7), the unweighted bridge is valuable.

It proves that broad full-label support cannot avoid genuine endpoint-disjoint common-level bundles.

Therefore any later obstruction may be studied on actual fixed-level record geometry rather than on abstract necklace labels.

What remains unproved is the **weighted mass transfer** from the positive necklace reservoir into the specific normalized signed operator.

This is the same fibre-to-global distinction that repeatedly separated correct local geometry from false scalar closures elsewhere in the project.

---

## 8. Verdict

**SURVIVES**

- one-chain-per-label selection;
- root-degree bound (nM^{o(1)});
- initial-score fibre (M^{o(1)});
- (K^{2-o(1)}) unweighted good pair count for (Kgg nM^{o(1)});
- construction of genuine common-exact-level record bundles.

**NOT IMPLIED**

[
oxed{
K^{2-o(1)}	ext{ good pairs}
Longrightarrow
	ext{large reciprocal-row weighted signed carrier}.
}
]

**LIVE WEIGHTED GATE**

[
oxed{
Omega_{m good}
ge
Omega-M^{o(1)}Kn,omega_{max}.
}
]

Prove the corresponding effective weighted pair support on the original positive mass, or retain the pair weights before canonical chain selection.
