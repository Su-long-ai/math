# Checkpoint: generic nonzero levels have no affine plane or parallel-line cylinder

**A07 status: PROVED local structural theorem; full generic fixed-level bound remains OPEN.**

For a fixed cubic, pass to the integral depressed coordinate \(z=3ax+b\), so a nonzero balanced scalar level is
\[
f(z_1)+f(z_2)-f(z_3)-f(z_4)=D\ne0,\qquad f(z)=z^3+\kappa z.
\]

Two affine-linear obstructions are now excluded without any commensurate-centre assumption.

1. **No rational affine two-plane.** Any two-dimensional direction space would be a rational line on the signed Fermat cubic. The only rational Fermat lines are the three pairings
   \[
   v_1=v_3,\ v_2=v_4;\quad
   v_1=v_4,\ v_2=v_3;\quad
   v_1=-v_2,\ v_3=-v_4.
   \]
   On every corresponding affine plane, constancy of the cubic level forces both transverse offsets to vanish, hence forces the scalar level to be zero.

2. **No parallel-line cylinder.** For a fixed all-nonzero rational direction \(v\), line classes satisfy one quadratic and one cubic equation after quotienting by \(v\). Unless
   \[
   v\sim(p,q,p,q),\quad(p,q,q,p),\quad(p,-p,q,-q),
   \]
   Bézout gives at most six line classes. In each exceptional paired-square family the class parameter \(A\) satisfies
   \[
   D=
   -\frac{A(p^2-q^2)}{4q^6}
   \left(A^2(p^4+p^2q^2+q^4)+4\kappa q^4\right),
   \]
   so a nonzero level has at most three lines in that direction. Zero-coordinate directions are the already-paid cancellation/reflection strata.

Therefore a hypothetical superlinear generic nonzero fibre cannot be supported by an affine plane or by a positive-dimensional family of parallel rational lines. The remaining obstruction is direction-dispersed/nonlinear.

Proof: notes/generic-fixed-level-linear-obstructions.md.

Regression: experiments/generic_fixed_level_linear_obstruction_checks.py.

**NEXT:** combine changing-direction rulings with the quartic resultant / chord determinant identities, while absorbing the latest main result generic-first-prime-smooth-secants.md.
