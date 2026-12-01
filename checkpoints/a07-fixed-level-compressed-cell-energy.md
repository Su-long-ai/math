# Checkpoint: fixed-level compressed cells have near-diagonal energy

**A07 status: PROVED branch-local theorem using the Jing--Wu surface theorem already audited by A09; full generic fixed-level target remains OPEN.**

On a prescribed depressed cubic level
[
	au=f(u_1)-f(u_2)-f(u_3)+f(u_4)
e0
]
the genuine compressed cells
[
(h,q,R)
]
lie on
[
Sigma_	au:
12R=h^4+4kappa h^2+3q^2-4	au h.
]

This irreducible quartic graph contains **no nonconstant affine line**:
along a putative line, the (t^4) coefficient forces the (h)-direction
to vanish, then the (t^2) coefficient forces the (q)-direction to
vanish, then the linear coefficient forces the (R)-direction to vanish.

Jing--Wu's surface-energy theorem therefore applies with line occupancy
factor (1).  Every finite cell set (CsubsetSigma_	au) satisfies
[
E_+(C)ll_arepsilon |C|^{2+arepsilon}.
]

Fixed ((	au,h,q,R)) cell multiplicity is (M^{o(1)}) by the existing
fixed-resultant theorem.  Thus for any marked fixed-level record family of
size (m), if
[
M_	au(d)
=
#{(r,r'): (h,q,R)(r)-(h,q,R)(r')=d},
]
then
[
oxed{
sum_d M_	au(d)^2
ll M^eta m^{2+arepsilon}.
}
]

Consequently
[
oxed{
#{(Delta h,Delta q,Delta R)}
gg M^{-eta}m^{2-arepsilon}.
}
]

For a bad level (mge n^{1+delta}), after deleting (o(m^2)) pairs one
may also require every surviving raw compressed shift to have multiplicity
at most (m^ho).

This gives a third near-Sidon exact pair code on one bad level, alongside:
- the A03 ((U,V)) code;
- outer same-sign moment shifts;
- inner same-sign moment shifts.

Proof:
`notes/a07-fixed-level-compressed-cell-energy.md`.

Regression:
`experiments/a07_fixed_level_compressed_cell_energy_checks.py`.

**NEXT:** one-code concentration has now been eliminated in several coordinate systems.  Attack compatibility between the near-Sidon codes, especially
[
Delta S_+=Delta S_-,
quad
W_square=-9Delta Q_+Delta Q_-,
quad
36Delta R=U+V.
]
