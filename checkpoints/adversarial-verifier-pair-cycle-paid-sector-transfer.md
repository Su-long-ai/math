# Adversarial verifier — paid covariance bad sectors remain paid after the complete pair-cycle lift

**Audited main:** `e993f6ec1a6463bb4123cfacfc0a8f028e36e8ca`.

**Status:** proved a general clean-projection transfer lemma.  Any bad covariance
sector whose original row-normalized mass is already target-scale remains
target-scale after lifting to the complete overlapping pair-cycle space.
The lift costs exactly the nondistinguished-cycle atom factor already present
in the pair-cycle normalization and no new positive power.

This sharply reduces the remaining P0-C lower/coherence gate.

---

## 1. Rooted weighted cycle load

At one exact nonzero level (t), let physical record edges have native scalar
weights
[
b_e=rac1{n^2N_{g(e)}}.
]

For a retained weighted (2k)-cycle
[
C=(e_0(C),ldots,e_{2k-1}(C))
]
put
[
B_C=prod_{a=0}^{2k-1}b_{e_a(C)}.
]

Fix a cycle position (j) and define the rooted cycle mass
[
oxed{
R_j(e)
:=
sum_{C:e_j(C)=e}B_C.
}
	ag{1}
]

The weighted overlapping-incidence theorem gives
[
oxed{
L_j(e):=rac{R_j(e)}{b_e}
le
M^{o(1)}n^{-2k}
}
	ag{2}
]
uniformly in the physical edge (e).

No cycle disjointness is used.

---

## 2. Lift an arbitrary covariance sector

Let
[
mathcal Bsubseteq E	imes E
]
be any deterministic set of ordered covariance states at level (t).

Its original positive scalar mass is
[
oxed{
S_{mathcal B}
:=
sum_{(e,f)inmathcal B}b_eb_f.
}
	ag{3}
]

The complete pair-cycle mass whose position-(j) covariance state lands in
(mathcal B) is
[
egin{aligned}
M_{mathcal B,j}^{m pair}
&=
sum_{C,C'}
B_CB_{C'}
1_{{(e_j(C),e_j(C'))inmathcal B}}\
&=
sum_{(e,f)inmathcal B}
R_j(e)R_j(f).
end{aligned}
	ag{4}
]

Using (2),
[
R_j(e)le
M^{o(1)}n^{-2k}b_e.
]

Therefore
[
oxed{
M_{mathcal B,j}^{m pair}
le
M^{o(1)}n^{-4k}
S_{mathcal B}.
}
	ag{5}
]

This is the exact transfer formula.

---

## 3. Finite union over cycle positions

If a pair of cycles is called globally clean only when its covariance state
is outside (mathcal B) at every one of the (2k) positions, then by the
union bound
[
oxed{
M_{m bad}^{m pair}
le
M^{o(1)}n^{-4k}
sum_{j=0}^{2k-1}
S_{mathcal B_j}.
}
	ag{6}
]

Since (k) is fixed, the position count costs only a constant.

Thus no new long-range pair-cycle codegree theorem is required merely to
delete a finite list of already-paid local covariance sectors.

---

## 4. Shared-root covariance

Main A05 proves directly in the original reciprocal-row normalization that
the endpoint-sharing cross-row covariance has target mass
[
oxed{
S_{m sh}ll n^{-1+o(1)}
}
	ag{7}
]
after the common (n^{-4}) scalar normalization.

Apply (5):
[
oxed{
M_{m sh,j}^{m pair}
ll
M^{o(1)}n^{-4k-1}.
}
	ag{8}
]

So requiring eight distinct endpoints at the distinguished covariance
position does not reopen the shared-root obstruction.

If the closed-word form needs this endpoint-disjointness at all boundedly many
positions, (6) preserves the same scale.

---

## 5. Same-row / row-diagonal sector

The live A01 covariance problem is already reduced to
[
g(e)
e g(f).
]

Same-row pieces belong to the previously separated row-diagonal/principal
part rather than the remaining cross-row covariance.

The pair-cycle lift should therefore be applied **after** that scalar
decomposition.

Equivalently, take (mathcal B_{m row}) to be the paid same-row sector
from the original ledger and use (5).

The verifier does not manufacture a new same-row estimate here; it proves
that whatever original same-row payment main uses is stable under the
pair-cycle lift.

---

## 6. B09 zero/denominator lanes

The existing C01/C03/C04 analysis separates the physical lanes where

- (alpha=1);
- the first B09 phase vanishes;
- the switched phase vanishes;
- a standard B09 denominator is zero.

Those lanes are paid by positive Schur / bounded-degree fibre estimates before
the generic one-character operator is invoked.

Let their original covariance mass be (S_{m sing}).

Then
[
oxed{
M_{m sing,j}^{m pair}
le
M^{o(1)}n^{-4k}S_{m sing}.
}
	ag{9}
]

So the clean B09 projection cannot turn a previously target-scale singular
lane into a new long-necklace loss.

---

## 7. Bank-first root injectivity

This item is different from the previous three.

The root-injective mask is not a posterior deletion of an arbitrary pair-cycle
source.  The bank-first theorem freezes the globally root/signed-score
injective physical support **before** the later record/cycle extraction while
retaining the original positive lower up to subpower loss.

Therefore the long cycle family used in the all-(delta) branch should be
constructed inside that already-frozen support.

No pair-cycle projection loss is then incurred for root injectivity.

If a proof instead constructs cycles first and intersects them with the mask
afterward, it must reprove the corresponding positive source comparison; the
present lemma does not authorize that reversed order.

---

## 8. Exact consequence for the e993 clean-pair gate

The pair-cycle state-space theorem requires covariance states which are:

1. in different original rows;
2. endpoint-disjoint;
3. on the live B09 chart;
4. on the bank-first root-injective carrier.

Items 1--3 are precisely sectors already separated/paid in the original
scalar covariance ledger.  By (5)--(9), lifting them to a bounded number of
cycle positions preserves their paid scale.

Item 4 is supplied before cycle extraction.

Hence the clean pair-cycle lower/coherence problem does **not** require a new
generic estimate merely to remove those local bad states.

What can still remain is only a genuinely signed/coherent lower question:
does the original excess place sufficient two-cycle mass in the same
character/projector block after the principal scalar component is removed?

That is a narrower question than the raw clean-sector concentration problem.

---

## 9. Guardrail

Equation (5) transfers an **existing original covariance mass bound**.

It does not prove a bad sector is small if the original scalar ledger has not
already paid it.

In particular, do not use (5) to invent a same-row or singular-phase bound
which does not exist at record level.

---

## 10. Verifier verdict

**PROVED**
[
oxed{
S_{mathcal B}
	ext{ paid at record-covariance level}
Longrightarrow
M_{mathcal B,j}^{m pair}
le
M^{o(1)}n^{-4k}S_{mathcal B}.
}
]

The complete overlapping pair-cycle lift does not resurrect local covariance
sectors already eliminated in the original scalar proof.
