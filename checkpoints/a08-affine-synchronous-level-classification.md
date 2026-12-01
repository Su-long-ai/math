# A08 checkpoint: the critical affine line has one synchronous nonzero level

**Status: PROVED exact role classification.**

For the A08.17 direction
[
(289,78,2809,2808),
]
the only nontrivial equality between unordered pair-sums of direction cubes is
[
289^3+2808^3=78^3+2809^3.
]

Therefore any same-parameter four-role expression
[
X_i(r)^3-X_j(r)^3-X_k(r)^3+X_ell(r)^3
]
that is constant in (r) is either identically zero by role cancellation,
or is one of the eight ordered permutations/sign reversals of the taxicab
partition.  Every nonzero one has level
[
pm p^3C_0.
]

So the critical affine family has exactly one nonzero synchronous fixed level
up to sign.

At (p=10007), the full physical scan is consistent with this rigidity:
only (pm p^3C_0) have row support at least 16 (support 350); every other
carry has support at most 8.

**Replacement:** any attempt to make the zero mode sharp must use a genuinely
asynchronous/multi-parameter mechanism or a different root architecture.
Re-pairing the same affine line cannot create many heavy exact levels.

Proof:
[notes/a08-affine-synchronous-level-classification.md](../notes/a08-affine-synchronous-level-classification.md)

Regression:
[experiments/a08_affine_synchronous_level_classification.py](../experiments/a08_affine_synchronous_level_classification.py)
