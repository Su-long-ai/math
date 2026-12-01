# Checkpoint: fixed-level curved center norm is almost injective off a target-sized zero sector

**A07 status: PROVED branch-local theorem; full generic fixed-level target remains OPEN.**

For a fixed nonzero depressed cubic level
\[
t=f(x)-f(y)+f(c)-f(d),
\]
put
\[
j=x-y,\quad S=x+y,\qquad
k=c-d,\quad T=c+d
\]
and define the actual curved center norm
\[
N=jS^2+kT^2.
\]

The exact identities are
\[
3N=4t-h^3+3Ah-4\kappa h,
\qquad
h=j+k,\quad A=jk,
\]
and
\[
hN-q^2=Ah^2-4R.
\]

By the existing curved-gap chord theorem, after reversing the second chord,
fixed \((t,N\ne0)\) is an exact nonzero two-label chord difference and has
only
\[
M^{o(1)}
\]
actual lifts.

The exceptional \(N=0\) sector is still target-sized:
\[
4t=h(h^2-3A+4\kappa),
\]
so \(h\mid4t\), hence only divisor-many \(h\)'s; \(A\) and the two chord
gaps are then fixed up to \(O(1)\), and the homogeneous center norm has at
most \(O(n)\) actual lifts.  Thus
\[
m_{t,N=0}\ll M^\eta n.
\]

Consequently a bad level of size \(m\ge n^{1+\delta}\), after deleting the
target-sized zero-norm sector, occupies
\[
\gg M^{-\eta}m
\]
distinct nonzero exact \(N\)'s and has
\[
\sum_{N\ne0}m_{t,N}^2\ll M^\eta m.
\]

This gives the all-integer/cycle route a physically meaningful global proper
edge color, not just another abstract algebraic code.

Proof:
\`notes/a07-fixed-level-curved-center-norm.md\`.

Regression:
\`experiments/a07_fixed_level_curved_center_norm_checks.py\`.

**NEXT:** test whether adding nonzero \(N\) as a global proper color and/or
finite voltage to the rooted-colored cycle extraction produces an exponent
gain beyond the already-known insufficient generic voltage-cycle bound.
