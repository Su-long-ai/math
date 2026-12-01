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
