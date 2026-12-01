# A06 checkpoint — anisotropic rank-three workstream closed

**PROVED within the standard A06 rank-three carrier setup.**

The sole remaining physical orientation was the shortest coefficient axis
being the global physical primary.

Write its span as (Y_u=n^{6-e_0}).  The residual face inequalities give
[
e_0le ele(3u-b)/4le1/3,
]
so the full coarse radial window is valid.

For an exposed weight-three auxiliary, the subcritical-span loss in the
quotient determinant is exactly (+e_0), while the coarse profile improves
by exactly (e_0); they cancel.  A fixed quotient weight (600) gives the
uniform rarity lower
[
hoge s-14/225.
]

For weight four the profile has additional positive margin and in fact
[
ho=s.
]

In both cases the fixed seven-step schedule
[
s_j=1/5+j/8,qquad 0le jle7,
]
stays below the good-bin clock and reaches the integer terminal.

Together with:

- genus two (Rightarrow) independent weight (le3);
- genus one (Rightarrow) independent weight (le4);
- the existing (u<1/2) short-face certificates;
- the already closed other physical orientations;

the canonical weight-16 residual disappears.

Thus A06's remaining anisotropic rank-three region is **CLOSED**.
The unrestricted scalar eighth remains OPEN because no inverse theorem forces an arbitrary
counterexample into this carrier.

Files:
- `notes/a06-genus-two-forces-weight-three-auxiliary.md`
- `notes/a06-elliptic-forces-low-weight-auxiliary.md`
- `notes/a06-weight-three-closes-below-half-axis.md`
- `notes/a06-weight-four-closes-below-half-axis.md`
- `notes/a06-short-primary-low-weight-endpoint-closure.md`
- `experiments/a06_short_primary_low_weight_endpoint.py`
