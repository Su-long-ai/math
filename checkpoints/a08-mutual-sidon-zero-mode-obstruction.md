# A08 checkpoint: mutual-Sidon is not enough; real critical model has n^-2 zero-mode energy

**Status: PROVED abstract obstruction + exact physical audit.**

Main's pairwise mutual-Sidon theorem cannot by itself control the A01 zero
mode.

An abstract family of (m=n^2/2) rows of size two,
[
{omega_g,omega_g+T},
]
has exact score multiplicity one and automatically satisfies pairwise
mutual-Sidon / mixed-fourth-moment bounds at the correct scale, but
[
W(T)=1/4,qquad
sum_{t
e0}W(t)^2ge1/8.
]
Thus pairwise Hilbert information and reciprocal row normalization alone are
insufficient.  A successful theorem must use genuinely multirow physical
cubic provenance.

In contrast, the explicit A08.17 critical-height affine family is harmless
for the zero mode.  At (p=10007,n=352), using all 123552 ordered physical
chords,
[
sum_{t
e0}W_p(t)^2
=
2.38102239234	imes10^{-6}
=
0.2950181985,n^{-2}.
]
All nonzero score rows have size 2--26.

So the first real (Masymp n^2) active-row-sharp model gains an extra full
factor (n) beyond the required (n^{-1}) energy target.

**Strongest replacement:** the live saving must exploit the common physical
cubic-difference/root provenance across many rows. Pairwise mutual-Sidon,
row sizes and Hilbert norms do not suffice, but the actual provenance is
already visibly effective in the first critical model.

Proof/audit:
[notes/a08-mutual-sidon-zero-mode-obstruction.md](../notes/a08-mutual-sidon-zero-mode-obstruction.md)

Regression:
[experiments/a08_zero_mode_mutual_sidon_audit.py](../experiments/a08_zero_mode_mutual_sidon_audit.py)
