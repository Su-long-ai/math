# Checkpoint: one bad fixed level has quadratic exact outer/inner shift support

**A07 status: PROVED branch-local strengthening; full generic fixed-level target remains OPEN.**

On one prescribed nonzero depressed cubic level
[
	au=f(u_1)-f(u_2)-f(u_3)+f(u_4)
e0,
]
put for the outer same-sign pair
[
Phi_+(r)=
igl(
u_1+u_4,;
u_1^2+u_4^2,;
f(u_1)+f(u_4)
igr).
]

For two records define the exact outer shift
[
sigma_+=Phi_+(r_1)-Phi_+(r_0)
=(alpha,eta,delta).
]

If (delta
e0), then
[
oxed{
N_{	au,sigma_+}(alpha,eta,delta)ll M^eta.
}
]

Reason: ((alpha,eta,delta)) fixes the ordinary, square and scalar
defects of the four outer endpoints, hence fixes their resultant by
[
12R=alpha^4+4kappaalpha^2+3eta^2-4alphadelta.
]
The nonzero-resultant branch is divisor-sized by the fixed-resultant
theorem; the zero-resultant cross-equality branch is (O(1)) when
(delta
e0).  Each resulting outer pair-pair has only (M^{o(1)})
compatible inner pair-pairs because the two inner same-sign cubic sums are
then prescribed exactly.

The same statement holds for the inner moment shift.

The zero-(delta) branch on a fixed level has only
[
O(M^eta m)
]
ordered pairs because the outer pair score itself has (M^{o(1)}) fixed
fibres.

Hence if a bad level has (mge n^{1+delta_0}) records, then
[
oxed{
#operatorname{supp}(sigma_+)gg M^{-eta}m^2,
qquad
sum_{sigma_+}N(sigma_+)^2ll M^eta m^2,
}
]
after deleting the negligible zero-score-shift sector.  Identically for
(sigma_-).

Thus a bad fixed level has essentially maximal exact three-coordinate
difference support on each same-sign side separately.

Proof:
`notes/a07-fixed-level-moment-shift-code.md`.

Regression:
`experiments/a07_fixed_level_moment_shift_checks.py`.

**NEXT:** exploit that the outer and inner near-Sidon shift families share
the same nonzero score-shift coordinate (delta), while A03 supplies a
large centered product in their square-potential increments and the
((U,V)) pair code is already almost simple.
