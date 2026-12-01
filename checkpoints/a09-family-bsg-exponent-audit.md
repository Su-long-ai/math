# A09 checkpoint — optimal BSG is too weak on the surviving row sizes

**Status: PROVED exponent no-go.**

On a dyadic score-row layer (N_Gasymp s=n^alpha), a critical contribution
[
sum_{G,H}rac{E(G,H)}{N_GN_H}gtrsim n^3
]
forces only average pair energy
[
E(G,H)gtrsim s^4/n.
]
Relative to the (s^3) maximum this is the BSG parameter
[
Kasymp n/s=n^{1-alpha}.
]

Even the optimal Reiher--Schoen theorem then guarantees at best

- structured subset size (sK^{-1/2}=n^{(3alpha-1)/2+o(1)});
- difference-set ratio (K^4=n^{4(1-alpha)+o(1)}).

This ratio is subpower only for (alpha=1-o(1)), exactly the near-linear row regime that A01's orthogonal-projection pruning has already paid.

Therefore ordinary, asymmetric, and optimal BSG do **not** reduce the actual medium/small-row residual.

A08.17's critical-height example with (R_p(t_0)asymp n) is consistent with this conclusion: a single linear-size active-row carry contributes only (n^2) to the aggregate row-support energy, below the natural (n^3) threshold.  The hard case requires simultaneous coherence across many carries.

**Next:** only simultaneous/family inverse theorems are worth auditing; a useful theorem must produce a common model for many lift sets with substantially less than a (K^4) loss on each pair.
