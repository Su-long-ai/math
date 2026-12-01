# Checkpoint: generic first-prime marks are smooth nondegenerate secants

The one-prime heavy-mass inverse can be strengthened without exponent loss.

For each retained first prime (p), mark an output by the common score residue (r) of its two first chords. After shrinking only the fixed constant in the prime interval, equal ordinary-gap, ordinary-sum and square-gap chord pairs can all be deleted at conditioned base cost (O(p/n^2)). The finite-field fibres at fixed score have sizes at most (2,3,4), respectively.

Hence the forced heavy family may be required to satisfy
[
p
mid h,qquad p
mid q,qquad p
mid R,
]
and
[
p
mid Delta,qquad
Delta=(x-y)(z-w)igl((z+w)-(x+y)igr).
]
The common-score curve
[
a d^3+3ad s^2+4bds+4cd=4r
]
has at most two singular score residues; those classes have normalized mass (O(1/n)) and can also be deleted. Therefore every retained mark may be taken on a smooth projective plane cubic.

Modulo (p), the output also lies on the nonvanishing resultant surface
[
a h^4+3a q^2+4bhq+4ch^2=12aR.
]

This gives a clean interface between the first-prime signed-dispersion route and quartic-resultant incidence: the remaining high branch consists of generic secants on smooth finite-field score cubics, not singular/vertical degeneracies.

Main scalar eighth and generic fixed levels remain OPEN.

See `notes/generic-first-prime-smooth-secants.md` and `experiments/generic_first_prime_secant_checks.py`.

A further free cleanup is available: any bounded menu of secant slopes may be deleted at conditioned cost (O(Jp/n^2)), since a line of fixed slope meets a smooth score cubic in at most three points. Hence finite exceptional direction sets (for example (1+3m^2=0)) need not be carried by the residual.
