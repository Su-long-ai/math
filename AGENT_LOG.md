# A05 Agent Log

Issue: https://github.com/Su-long-ai/math/issues/6

Branch: `research/a05-deterministic-core`

Workstream: Deterministic hereditary good core

## CLAIM

**PROVED (partial A05 replacement).**

1. Same-side repeated physical roots in the weighted eighth are paid analytically by the binary cubic fourth moment; selector randomness is needed only for four-distinct records.
2. The square-root physical selector has a finite deterministic conditional-expectation version.
3. The whole ambient input admits a deterministic partition into (asympsqrt N) hereditary weighted-(Lambda(8)) good classes.
4. For rooted four-distinct completion exponents (B_j=N^{eta_j+o(1)}), the factorial-moment selector exponent is
   [
   alphalemin_j(1-eta_j/j).
   ]
   The current profile is ((eta_1,eta_2,eta_3,eta_4)=(0,0,1,2)), so this entire black-box family of methods stops at (alpha=1/2).
5. A generic near-linear hereditary core theorem is false: for (P(x)=x^3), (U=[1,N]subset[1,N^2]), every such core has size at most (N^{3/4+o(1)}).

A near-linear core **under the actual hypothetical-counterexample hypotheses** remains OPEN.

## IMPACT

This eliminates two misleading directions.

* Mixed-coefficient binary curves from same-side repeated roots are not a real A05 obstruction.
* Conditional expectation / iterative random sparsification / ordinary discrepancy / BSS-style splitting cannot enlarge the core merely by repackaging the existing completion budgets.

The exact missing interface is now rooted incidence on one scalar level: the total four-distinct count (B_4) and, after that improves, the one-root degree (B_3).

## PROOF / MECHANISM

For (F=sum w_xe(P(x)alpha)), the pair-sum divisor bound gives
[
|F|_4^4ll M^eta(sum|w_x|^2)^2.
]
With (D=sum w_x^2e(2P(x)alpha)), (|D|lesum|w_x|^2), hence
[
|Dar F^2|_2^2ll M^eta(sum|w_x|^2)^4.
]
This pays both same-side repeated patterns. Cross-side repeats use the previous cancellation argument.

For four-distinct records, appending a record with (j) new roots has completion bounds
[
B_4ll M^sN^2,quad B_3ll M^sN,quad B_2ll M^s,quad B_1ll1.
]
The factorial-moment potential can be kept below one deterministically by sequential conditional expectation with an exact remaining-cardinality quota.

## EXPONENT LEDGER

At density (ho=N^{alpha-1}), the exposure conditions are
[
ho^jB_jle N^{o(1)}.
]
Current:
[
B_4=N^{2+o(1)}Rightarrow alphale1/2,
]
[
B_3=N^{1+o(1)}Rightarrow alphale2/3,
]
while (B_2,B_1=N^{o(1)}) are inactive.

If A07 supplies (B_4=N^{1+o(1)}) with no rooted improvement, this mechanism reaches only (N^{2/3+o(1)}).  If also (B_3=N^{o(1)}), it reaches (N^{3/4+o(1)}).

Near-linear (N^{1-arepsilon}) by this mechanism would require
[
B_4le N^{4arepsilon+o(1)},qquad
B_3le N^{3arepsilon+o(1)}.
]

## OBSTRUCTIONS / FAILED CANDIDATES

**REFUTED:** “Every (N)-point input has a near-linear hereditary weighted diagonal core.”

Counterexample family: (P(x)=x^3), (U=[1,N]subset[1,N^2]).  Since (|4P(C)|ll N^3) for every (Csubset U), while a good core forces (|4P(C)|gg |C|^4/N^{o(1)}), one has (|C|le N^{3/4+o(1)}).

**BARRIER:** Heavy-level broadness in (h,(h,q),R) does not by itself improve (B_4) or (B_3); it is label support, not root-incidence control.

## DURABLE FILES

* `notes/deterministic-selector-derandomization-and-exponent-barrier.md`
* `checkpoints/a05-deterministic-selector-barrier.md`
* `experiments/a05_selector_exposure_checks.py`

## NEXT

Attack the rooted heavy-level hypergraphs directly.

Primary successor: prove a dichotomy for the trimmed genuine high branch.  Either a near-linear root set has low fixed-level vertex degrees/codegrees, allowing a larger deterministic selector, or high root degrees force an already-paid arithmetic structure.

The exact interface to seek is a bound for
[
d_t(x)=#{(x_2,x_3,x_4):P(x)+P(x_2)-P(x_3)-P(x_4)=t}
]
on a large physical subset, not another lower bound on the number of (h,q,R) labels.

## Integration rule

Do not edit global `STATUS.md` or `HANDOFF.md` from this branch. Mark the Issue ready for integrator review when a substantive result is committed.


## THIRD RESULT — shared endpoints self-absorb in the weighted eighth

For arbitrary complex weights, define (D_{\rm disj}(w)) as the absolute contribution of same-level pairs of four-distinct records with eight distinct physical endpoints.  Then
[
\int|F|^8\ll_{P,\eta}D_{\rm disj}(w)+M^\eta\|w\|_2^8.
]
A specified shared endpoint contributes at most
[
\|w\|_2^2\int|F|^6.
]
The binary weighted fourth moment and (L^4)-(L^8) interpolation absorb this into the left side.

**Impact:** the rooted-star obstruction is only an obstruction to the old over-strong max-fixed-level selector criterion.  It is not a genuine weighted \(\Lambda(8)\) barrier.  A05 now reduces exactly to sparsifying the eight-distinct collision form.

## FOURTH RESULT — deterministic unweighted core reaches the natural 3/4 scale

For an ambient (U), let (E_{\rm disj}(U)) be its eight-distinct collision count.  An exact-size conditional-expectation selector of density
[
p\asymp\min\{1,(M^\eta N^4/E_{\rm disj}(U))^{1/4}\}
]
has
[
E_8(P,C)\ll M^\eta|C|^4.
]
Hence if (E_{\rm disj}(U)\le N^{5+\delta+o(1)}),
[
|C|\ge N^{(3-\delta)/4-o(1)}.
]
At fifth scale the exponent is (3/4), exactly matching the generic low-height obstruction already recorded.

This statement is unweighted and not hereditary; the remaining gap is spectral/hereditary control of the eight-distinct form.

## CROSS-WORKSTREAM INPUTS ABSORBED

A01 now supplies subpower multiplicity in exact ((t,j,j')) cells and removes first-prime slope degeneracy.

A04 supplies an (n^{8-o(1)}) eight-root-distinct rectangle reservoir in the actual root-pair graph with an exact rank-four resultant kernel.

A02 removes the rank-four determinant-zero branch and the near-tangent quartic region.

A09 removes the zero mixed-resultant branch and forces (n^{8/5-o(1)}) distinct nonzero mixed-resultant values.

These are all inputs about the **same eight-distinct object** left by the A05 weighted reduction, so they supersede further pointwise rooted-degree work.

## CURRENT NEXT

Try a spectral/paving formulation on the actual root-pair graph for the endpoint-disjoint form.  Preserve A01's ((t,j,j')) almost-injective labels and A04's root provenance; do not collapse back to the abstract ((t,h,q,R)) graph, whose label-only inverse A04 has refuted.


## FIFTH RESULT — (3/4) obstruction survives maximal physical expansion

For the pure cube,
[
A=[1,P]cup(P+1)[1,P],qquad M=P(P+1),qquad |A|=2P,
]
has
[
|2A-2A|ge P^2asymp |A|^2,
]
yet any hereditary diagonal core (Csubset A) satisfies
[
|C|le |A|^{3/4+o(1)}.
]
Indeed heredity applies to each of the two blocks separately, and each block has only (O(P^3)) four-cube sums.

Thus large physical additive expansion alone cannot produce a near-linear A05 core.

Durable proof:
`notes/a05-three-quarter-obstruction-with-large-expansion.md`.

## SIXTH RESULT — matching-number criterion; the hereditary selector has no (B_3) barrier

For each scalar level (t), let (
u_t) be the matching number of the four-distinct record hypergraph.  If
[
sup_t
u_tle K,
]
then
[
int|F|^8ll M^eta(1+K^2)|w|_2^8
]
for all complex weights.

Mechanism: a maximal level matching gives a vertex cover of at most (4K) physical roots.  Group the level coefficient by one assigned cover root, apply Cauchy, reduce to a shared-root sixth moment, then self-absorb by the binary fourth moment and (L^4)-(L^8) interpolation.

Consequently, if every ambient fixed level has at most (B) four-distinct records, an exact-size selector with
[
p^4Ble1/4
]
and (L=Clog M) avoids every (L)-matching with positive probability: an (L)-matching uses exactly (4L) distinct roots, and the union over (O(M^3)) levels costs
[
O(M^3(p^4B)^L)<1.
]
Conditional expectation derandomizes the exact-cardinality choice.

Therefore A05 obtains a hereditary weighted core
[
oxed{|C|gg N B^{-1/4}.}
]

If (B=N^{eta+o(1)}), the core exponent is
[
1-eta/4.
]

Current (B=N^{2+o(1)}) recovers (N^{1/2-o(1)}).  If A07 proves the generic nonzero fixed-level target (B=N^{1+o(1)}), A05 immediately upgrades to
[
N^{3/4-o(1)},
]
not the earlier (2/3).  The old rooted (B_3) exposure barrier was entirely an artifact of controlling raw level multiplicity instead of endpoint-disjoint matching number.

Durable proof:
`notes/a05-matching-selector-hereditary-weighted.md`.

## REFINED NEXT

The genuinely relevant fixed-level question is now:

> can the counterexample residual support a polynomially large same-level matching of genuine four-distinct records after the already-paid affine-line / resultant / first-prime cuts?

Generic affine-line families can have large same-level matchings, but their constant cross-gaps fall into the existing factor-divides-resultant cut.  A residual large matching with all local cuts survived is the correct obstruction to search for.

A05 should coordinate with A07/A08 on this exact matching question; do not spend further effort on rooted degree.
