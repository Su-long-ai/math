# A04 checkpoint: A01 cross-row covariance is a paired opposite-residue switch

**PROVED.**

For two chord transitions in rows (g,h) with the same nonzero quotient
lift (K),
[
k(c)-k(c')=k(d)-k(d')=K,
]
the A01 covariance atom is
[
z_coverline{z_{c'}}overline{z_d}z_{d'}.
]

Let (delta=ho_p(g-h)).  Cross-switching to ((c,d)) and
((d',c')) gives opposite residue rows (delta,-delta), quotient lifts
(k_+,k_-) with
[
k_++k_-=0,
]
and exact coefficient product
[
(z_coverline{z_d})(z_{d'}overline{z_{c'}})
=
z_coverline{z_{c'}}overline{z_d}z_{d'}.
]

Thus the off-diagonal A01 covariance is exactly a paired
opposite-residue / zero-sum-lift transition family, with its original
(1/(N_gN_h)) normalization.  The normalization must not be replaced by
the sizes of the crossed residue rows.

The same-orientation A04 collision switch instead gives lift sum (2K);
the covariance version uses the conjugated second transition and gives
lift sum zero.

Proof:
[notes/a04-switching-row-covariance-midpoint.md](../notes/a04-switching-row-covariance-midpoint.md).
Exact regression:
[experiments/a04_switching_row_covariance.py](../experiments/a04_switching_row_covariance.py).
