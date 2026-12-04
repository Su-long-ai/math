# Adversarial verifier — score-balanced ladder upper has a copy-vs-weight placement gate

**Audited frontier:** `research/main-ladder-score-balanced-s4-20261204` and the current centered positive-to-balanced-trace program.

**Status:** the chord-level score-balanced (M^{o(1)}n^6) upper is correct. It does not by itself transfer the original positive/reciprocal-row mass, because the positive source is carried by decorated chain/outer contexts while the (n^6) proof counts each physical chord state only once. There is an exact copy-vs-weight dichotomy.

This sharpens the existing weighted parallel-chain gate. That checkpoint shows that unweighted (K^2) good chain pairs do not imply large original weighted pair mass. The present note identifies the complementary obstruction after one tries to retain those weights in the B09 trace.

---

## 1. The score-balanced theorem is a chord-level theorem

The latest upper works on a physical chord set
[
mathcal C,qquad |mathcal C|le n^2,
]
with edge coefficients
[
A_{cd},
qquad
|A_{cd}|le alpha.
]

The exact anti-diagonal
[
d(c_1)+d(c_2)=d(d_1)+d(d_2)
]
determines the score of the fourth **physical chord** after (c_1,c_2,d_1) are chosen.

The nonzero cubic-difference fibre gives only
[
M^{o(1)}
]
physical choices for that fourth chord.

Hence
[
oxed{
|mathfrak T_{m bal}|
le
M^{o(1)}alpha^4n^6.
}
	ag{1}
]

This proof is sound.

---

## 2. The original positive carrier is decorated

A selected long-necklace chain carries more information than one witness chord:

- the full transition word;
- the original hard scalar (t);
- the shore/root roster;
- holes and privacy data;
- reciprocal-row / positive atom weights;
- the chain position.

Write a decorated state as
[
widetilde c=(c,gamma),
]
where
[
pi(widetilde c)=c
]
is the underlying physical chord and (gamma) is the retained outer/chain context.

The positive source and the centered scalar factor
[
psi_t(alpha)
]
are naturally functions of (widetilde c) or of a whole chain, not merely of the bare chord (c).

Thus a legal positive-to-B09 placement must either:

1. keep the decorations in the operator state; or
2. collapse them into the chord-level coefficient (A_{cd}).

Neither operation is free.

---

## 3. Keeping decorations introduces a copy factor in the (n^6) support count

Suppose every physical chord has at most
[
L
]
decorated copies:
[
#pi^{-1}(c)le L.
	ag{2}
]

Then the decorated state space has size at most
[
Ln^2.
]

The score anti-diagonal still fixes only the **physical score** of the fourth chord. It does not determine its decoration.

Choose three decorated states freely. This costs at most
[
(Ln^2)^3=L^3n^6.
]

The fourth physical score has only (M^{o(1)}) chord lifts, but each chord can have (L) decorations.

Therefore the literal decorated support bound is only
[
oxed{
#{	ext{decorated balanced rectangles}}
le
M^{o(1)}L^4n^6.
}
	ag{3}
]

So the chord-level (n^6) count is stable under decoration only when
[
oxed{L=M^{o(1)}.}
	ag{4}
]

The exact score balance does not pay outer-context replication.

---

## 4. Collapsing decorations moves the same bill into the edge coefficient

Let one physical B09 edge ((c,d)) receive decorated contributions
[
a_gamma(c,d).
]

After collapsing contexts,
[
A_{cd}
=
sum_{gammainGamma(c,d)}
a_gamma(c,d).
	ag{5}
]

If every decorated atom obeys
[
|a_gamma(c,d)|lealpha_0
]
and
[
m_{cd}=|Gamma(c,d)|,
]
then without a cancellation theorem
[
oxed{
|A_{cd}|
le
m_{cd}alpha_0.
}
	ag{6}
]

Put
[
m_*=max_{c,d}m_{cd}.
]

Applying the chord-level theorem gives only
[
oxed{
|mathfrak T_{m bal}|
le
M^{o(1)}
(m_*alpha_0)^4n^6.
}
	ag{7}
]

Thus the copy factor has not disappeared; it has moved from support to the coefficient cap.

A Cauchy collapse gives the alternative
[
|A_{cd}|^2
le
m_{cd}
sum_{gamma}|a_gamma(c,d)|^2,
	ag{8}
]
but then one needs a genuine square-function theorem for the context loads. It is not implied by the support count (1).

---

## 5. Why canonical one-chain selection does not solve the weighted problem

The parallel full-label bridge canonically chooses one chain per exact label word.

On that selected family, current divisor/full-label results imply subpower fibres for a fixed initial score and hence subpower physical-state replication on a fixed bounded word.

So canonicalization is exactly what can make
[
L, m_*=M^{o(1)}.
]

However the existing weighted verifier checkpoint proves that this operation has no support-only lower for the original positive mass.

Even if the selected labels are pairwise root-disjoint and every off-diagonal pair is structurally good, the original weight can be concentrated on one discarded/overrepresented chain.

The exact weighted gate is of the form
[
Omega_{m good}
ge
Omega-
M^{o(1)}Kn,omega_{max},
	ag{9}
]
or, for factorized chain weights,
[
Omega_{m good}
ge
A^2-sum_dA_d^2-sum_xB_x^2.
	ag{10}
]

Therefore:

[
oxed{
	ext{canonicalize to pay copies}
quadLongrightarrowquad
	ext{must separately prove weighted mass survives}.
}
]

There is no free route from broad label support to a low-copy weighted balanced trace.

---

## 6. Conversely, retaining all original mass can force a high-copy inverse

Suppose the original positive mass is retained and a physical B09 edge has polynomial context load
[
m_{cd}ge n^eta.
	ag{11}
]

Then the correct response is not to insert the collapsed coefficient into (1) and lose (n^{4eta}).

The high copy itself is structure:

- many original hard levels / chain contexts reuse the same physical transition;
- the exact chord scores and B09 phase are fixed;
- only outer/roster data vary.

This is an **outer-record concentration inverse**.

It should be routed to one of:

1. a fixed physical transition carrying a large hard-level/roster load;
2. a short exact scalar/outer menu;
3. a bounded-degree carrier in the missing outer coordinate;
4. a direct Hilbert square-function in the context label.

Thus the placement problem has a clean dichotomy:

[
oxed{
egin{array}{c}
	ext{original positive decorated mass}\
Downarrow\
	ext{subpower physical-edge copy}
quad	ext{or}quad
	ext{high-copy outer inverse}\
Downarrowhspace{22mm}Downarrow\
	ext{score-balanced }n^6	ext{ upper}
quad
	ext{new structured carrier}.
end{array}
}
	ag{12}
]

---

## 7. Centered (mu)-factors do not remove the copy bill

The pointwise strengthening of the balanced theorem allows bounded factors
[
c_e(omega),
qquad
|c_e(omega)|le B,
]
including
[
psi_t(alpha)=e(-alpha t)-m_t.
]

This is a correct **upper after placement**.

But (psi_t) is indexed by the original hard scalar / chain context. If two decorated states have the same physical chord and different hard scalars, they carry different centered factors.

Therefore replacing them by one chord coefficient before controlling the copy load is exactly the collapse (5).

The bound
[
|psi_t|le2
]
does not imply
[
left|sum_{gamma}psi_{t_gamma}a_gammaight|
le O(1)alpha_0.
]

At worst it is (O(m_{cd}alpha_0)).

So centered normalization and the score-balanced upper commute **only after** the outer-context replication has been paid or square-summed.

---

## 8. Strongest legal composition theorem

The newest (n^6) upper may be inserted into the scalar proof once one proves either:

### A. Low-copy weighted placement

On a positive-mass dyadic block,
[
m_*=M^{o(1)}
]
and the original good-pair mass survives the canonical/role refinements.

Then (1) remains target-scale.

### B. Context square-function placement

For every physical edge,
[
sum_gamma |a_gamma(c,d)|^2
]
has a global bound strong enough that (8) can be propagated through the balanced rectangle form with no polynomial loss.

### C. High-copy inverse

Polynomial context load on one physical edge forces an already-paid outer/scalar carrier.

No other support-only argument bridges the two current theorems.

---

## 9. Verifier verdict

**SURVIVES**

- the score anti-diagonal;
- the physical (M^{o(1)}) nonzero score row;
- the (M^{o(1)}n^6) chord-level balanced rectangle count;
- its pointwise-in-character and bounded-centered-factor upper.

**NOT YET COMPOSED**

[
oxed{
	ext{original positive/centered chain mass}
Longrightarrow
	ext{chord-level balanced trace with the same atom cap}.
}
]

The exact missing normalization variable is the **outer/chain copy load over a physical B09 edge**.

This is the current placement gate.


---

## 10. Scope correction after the fixed-word chain-fibre audit

The generic copy warning above is real, but on the **specific canonical fixed-cubic-word carrier currently used by main**, the state-copy half of the gate is already paid.

Fix the bounded cubic increment word
[
mathbf D=(D_0,ldots,D_{m-1})
]
and the canonical one-chain representative for each realized full-label word.

At position (j), a physical witness chord (c_j) has exact score
[
d(c_j)=d_0+p_j,
qquad
p_j=sum_{a<j}D_a.
]
Therefore fixing (c_j) fixes the initial score
[
d_0=d(c_j)-p_j.
]

Main proves that one fixed initial score supports at most
[
L^{m+1}=M^{o(1)}
]
selected chains, because every position then has a prescribed nonzero cubic score and each such score row has only (L=M^{o(1)}) physical chord lifts.

Hence, after also paying the bounded position/orientation menu,
[
oxed{
#{	ext{canonical selected chain-context copies over one physical chord}}
le M^{o(1)}.
}
	ag{20}
]

Consequently the decorated version of the score-balanced support theorem remains
[
oxed{
M^{o(1)}n^6
}
]
on the canonical selected fixed-word carrier. There is no additional polynomial copy loss there.

So the current main placement problem is sharper than Sections 3--8 suggested:

[
oxed{
	ext{copy load on canonical selected support: PAID;}
qquad
	ext{original weighted mass surviving canonical selection: OPEN.}
}
	ag{21}
]

The unresolved issue is precisely the existing weighted gate:
broad unweighted full-label support and (K^{2-o(1)}) good canonical pairs do not imply that a power fraction of the original positive/reciprocal-row mass lands on those selected pairs.

If one avoids canonical selection in order to preserve all original multiplicity, then the generic copy-vs-weight warning from Sections 3--8 becomes active again.

Thus the exact dichotomy is:

1. **canonical selected carrier:** low copy is proved, but prove a weighted lower/transfer;
2. **uncollapsed original carrier:** weight is retained, but pay/square-sum the context copy before applying the chord-level (n^6) bound.

This scope correction should be used in place of any statement that copy multiplicity is still an independent obstruction on the canonical selected branch.
