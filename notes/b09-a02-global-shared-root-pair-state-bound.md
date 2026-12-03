# B09/A02 — global shared-root bound from dyadic weighted pair states

**Branch:** `research/b09-a02-moving-denominator-scalar-source-20261204-v2`  
**Status:** PROVED global one-character four-word upper
[
mathbb E_chi|M_chi|_{HS}^2
ll M^{o(1)}B_tJ_t^3.
]
The worst case is now an explicit shared-root saturation (B_tasymp nJ_t), not an untyped free companion root. Scalar eighth remains OPEN on that saturation branch.

This note globally sums the asymmetric dyadic theorem
`b09-a02-dyadic-weighted-pair-state.md`.

No denominator is frozen, no row is replaced, and all weights remain the
original (1/N_g).

---

## 1. Dyadic data

Fix one exact nonzero level (t).  For each dyadic row scale (G), write
[
mathcal R_G(t)
=
{R: N_{g(R)}asymp G},
]
[
A_G=sum_{Rinmathcal R_G(t)}m_R,
qquad
J_G=sum_{Rinmathcal R_G(t)}m_R^2,
qquad
m_R=rac1{N_{g(R)}}.
	ag{1}
]

For a physical root (a),
[
L_a^{(G)}
=
sum_{substack{Rinmathcal R_G(t)\ain V(R)}}m_R,
qquad
B_G=sum_aigl(L_a^{(G)}igr)^2.
	ag{2}
]

The global quantities are
[
J_t=sum_GJ_G,
	ag{3}
]
and
[
L_a=sum_GL_a^{(G)},
qquad
B_t=sum_aL_a^2.
	ag{4}
]

Since all (L_a^{(G)}ge0),
[
oxed{
sum_GB_G
=
sum_asum_Gigl(L_a^{(G)}igr)^2
le
sum_aleft(sum_GL_a^{(G)}ight)^2
=
B_t.
}
	ag{5}
]

Let (mathcal D) be the number of occupied row dyads.  Since all row
populations are polynomially bounded,
[
mathcal D=O(log M)=M^{o(1)}.
	ag{6}
]

---

## 2. Recall the asymmetric six-dyad theorem

Localize the two center records to dyads (K_1,K_2), and the four outer
records to (G_1,G_2,G_3,G_4).

The dyadic pair-state theorem gives
[
oxed{
mathcal E(K_1,K_2;G_1,G_2,G_3,G_4)
ll
M^{o(1)}
J_{K_1}J_{K_2}
rac{
mathcal C(G_1,G_3)mathcal C(G_2,G_4)
}{
sqrt{G_3G_4}
},
}
	ag{7}
]
where
[
mathcal C(G,H)
=
sum_aL_a^{(G)}sqrt{L_a^{(H)}}.
	ag{8}
]

Cauchy gives
[
mathcal C(G,H)^2
le
B_GA_H.
	ag{9}
]

On one (H)-dyad,
[
J_Hasymp rac{A_H}{H},
	ag{10}
]
up to the fixed dyadic factor.

Therefore
[
oxed{
rac{mathcal C(G,H)}{sqrt H}
ll
M^{o(1)}
sqrt{B_GJ_H}.
}
	ag{11}
]

Insert (11) twice into (7):
[
oxed{
mathcal E(K_1,K_2;G_1,G_2,G_3,G_4)
ll
M^{o(1)}
J_{K_1}J_{K_2}
sqrt{
B_{G_1}B_{G_2}J_{G_3}J_{G_4}
}.
}
	ag{12}
]

All endpoint-disjoint, cross-code, exact-lift, A02/B03 and one-character
conditions are still present; only positive supports were enlarged.

---

## 3. Sum all dyads

The character-averaged Hilbert--Schmidt square is a nonnegative sum of
physical four-word contributions, and the row dyads form a deterministic
partition.  Thus we may sum (12) over all six dyadic indices.

The center factors give
[
sum_{K_1,K_2}J_{K_1}J_{K_2}
=
J_t^2.
	ag{13}
]

The first two outer factors give
[
sum_{G_1,G_2}
sqrt{B_{G_1}B_{G_2}}
=
left(sum_Gsqrt{B_G}ight)^2.
	ag{14}
]

By Cauchy and (5)--(6),
[
left(sum_Gsqrt{B_G}ight)^2
le
mathcal Dsum_GB_G
le
M^{o(1)}B_t.
	ag{15}
]

Similarly,
[
left(sum_Gsqrt{J_G}ight)^2
le
mathcal Dsum_GJ_G
=
M^{o(1)}J_t.
	ag{16}
]

Therefore the last two outer factors satisfy
[
sum_{G_3,G_4}sqrt{J_{G_3}J_{G_4}}
le
M^{o(1)}J_t.
	ag{17}
]

Combining (12)--(17),
[
oxed{
mathbb E_chi|M_chi|_{HS}^2
ll
M^{o(1)}
B_tJ_t^3.
}
	ag{18}
]

This is the global weighted pair-state theorem.

---

## 4. Scalar normalization

With the exact C05 scalar record mass
[
b_R=n^{-2}m_R,
]
every degree-eight four-word acquires the common factor (n^{-16}).  Hence
[
oxed{
mathbb E_chi|M_{chi,mathrm{sc}}|_{HS}^2
ll
M^{o(1)}
n^{-16}B_tJ_t^3.
}
	ag{19}
]

No additional (n^{-4}) may be inserted.

---

## 5. Comparison with the previous two global bounds

The existing character-retained bounds are
[
M^{o(1)}A_t^2J_t^3
	ag{20}
]
and
[
M^{o(1)}nJ_t^4.
	ag{21}
]

Together with (18),
[
oxed{
mathbb E_chi|M_chi|_{HS}^2
ll
M^{o(1)}
J_t^3
min{A_t^2, B_t, nJ_t}.
}
	ag{22}
]

Thus the old pair-state (n)-degree can be sharp only if
[
oxed{
B_t
ge
n^{1-o(1)}J_t.
}
	ag{23}
]

This is much more specific than saying that one companion root has an
(n)-sized menu.

The surviving branch must have near-maximal **weighted shared-root
multiplicity**.

---

## 6. The universal shared-root bound and its stability meaning

Let
[
d_a(t)
=
#{R: ain V(R)}
	ag{24}
]
be the unweighted exact-level rooted degree.

For each root,
[
L_a^2
=
left(sum_{R
i a}m_Right)^2
le
d_a(t)
sum_{R
i a}m_R^2.
	ag{25}
]

On the raw-injective old-prime clean chart, fixed root + original row +
exact (t) has only (M^{o(1)}) records.  As the original row varies,
the row congruence is parametrized by the opposite physical root, so
[
d_a(t)le nM^{o(1)}.
	ag{26}
]

Summing (25) over (a), and using that every record has only (O(1))
physical root roles,
[
oxed{
B_t
le
M^{o(1)}nJ_t.
}
	ag{27}
]

Thus (23) is essentially saturation of the natural rooted Cauchy bound.

A no-gain branch must satisfy simultaneously
[
oxed{
B_t=n^{1-o(1)}J_t
}
	ag{28}
]
up to subpower factors.

Consequently the weighted (m_R^2)-mass must concentrate on roots whose
exact-level rooted degree is itself (n^{1-o(1)}), and the weights of
records incident to those roots must be close to the equality regime of
(25).

This is a genuine shared-root inverse, not a denominator or character
obstruction.

---

## 7. Signed lower consequence

Checkpoint 35 gives
[
mathbb E_chi|M_chi|_{HS}^2
gg
Gamma^2/n^2.
	ag{29}
]

Combining with (18),
[
oxed{
Gamma_+^2
ll
M^{o(1)}
n^2B_tJ_t^3.
}
	ag{30}
]

Equivalently, with the existing normalization constants suppressed into
(M^{o(1)}),
[
oxed{
mathbb E_chi|mathcal S_chi|^2
ll
M^{o(1)}
n^2
left(
D_t
+
nsqrt{B_tJ_t^3}
ight).
}
	ag{31}
]

On the jointly selected hard level,
[
B_tle D_tn^{-delta+o(1)},
qquad
J_tle D_tn^{-1-delta+o(1)}.
	ag{32}
]
Hence
[
nsqrt{B_tJ_t^3}
le
D_t^2n^{-1/2-2delta+o(1)}.
	ag{33}
]

The worst exponent is the same as checkpoint 38 because the hard-level
ledger still permits the extremal relation
[
B_tasymp nJ_t.
	ag{34}
]

So (18) is not yet a scalar closure.  It identifies the only branch on
which the old worst exponent survives.

---

## 8. A08 matching does not saturate the new obstruction

The finite A08 matching stress on the complete 68-root exact-level family
has
[
B_t=rac{1978}{9},
qquad
J_t=rac{509}{36},
qquad
n=68.
]

Thus
[
rac{B_t}{nJ_t}
=
rac{1978/9}{68cdot509/36}
approx0.2286.
	ag{35}
]

The fixture nearly saturates the earlier
(R_{3/2}^2le(sum L)B_t) interpolation, but it is far from saturating
the new rooted-degree bound (B_tle nJ_t).

This cleanly separates two phenomena:

- **uniform rooted loads** can occur on a matching;
- **near-maximal weighted rooted degree** (B_tasymp nJ_t) requires much
  stronger shared-root reuse.

Therefore the new residual is genuinely closer to the superlinear
reuse/cycle side forced by scalar failure.

---

## 9. Interaction with the existing shared-root ledger

C03 checkpoint 43 already treats
[
B_t=sum_aL_a(t)^2
]
as the exact same-level shared-root square.

C08's jointly selected hard level keeps a shared-root-light inequality
[
B_tle D_tn^{-delta+o(1)}.
]

The new theorem shows that a surviving pair-state worst case must also obey
[
B_tge n^{1-o(1)}J_t.
]

Thus the remaining branch is the intersection
[
oxed{
nJ_t
le
n^{o(1)}B_t
le
D_tn^{-delta+o(1)}.
}
	ag{36}
]

Any further gain must exploit the equality/stability structure in the
shared-root estimate (27), or combine (36) with the already-selected
endpoint-disjoint/harmonic graph.

---

## 10. Exact successor

Do not seek another marginal B09/A02 denominator theorem.

The next falsifiable target is:

> classify near equality in
> [
> B_tle M^{o(1)}nJ_t
> ]
> on the same scalar-selected exact level.

A useful stability statement should show that (28) forces a large family of
physical roots (a) for which:

1. (d_a(t)=n^{1-o(1)});
2. the incident record weights (m_R) are nearly constant in the
   Cauchy equality sense;
3. these high-root-degree stars overlap the endpoint-disjoint
   superlinear row graph forced by the harmonic inverse.

If such stars survive simultaneously, they produce a much denser physical
multi-edge carrier than the A08 matching boundary.  That is the correct
place to use B03/A05 theta or a full B09/A02 return invariant.

---

## 11. Verdict

**PROVED**
[
oxed{
mathbb E_chi|M_chi|_{HS}^2
ll M^{o(1)}B_tJ_t^3.
}
]

**COMBINED FRONTIER**
[
oxed{
mathbb E_chi|M_chi|_{HS}^2
ll
M^{o(1)}J_t^3
min{A_t^2,B_t,nJ_t}.
}
]

**ONLY WORST-CASE PAIR-STATE RESIDUAL**
[
oxed{
B_t=n^{1-o(1)}J_t.
}
]

The moving denominator, raw companion-root count, and dyadic row weights
are no longer the source of the worst exponent.
