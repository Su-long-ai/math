# A08 checkpoint: known general four-cube polynomial identities cannot create broad defect support

**Status: PROVED toolkit barrier.**

For Choudhry's two general four-cube polynomial identities:

1. level
   \[
   t=P^3+Q^3
   \]
   has signed ordinary defect
   \[
   h_-=P+Q,
   \]
   so \(h_-\mid t\);

2. level
   \[
   t=2(P^6-Q^6)
   \]
   has
   \[
   h_-=2(P^2-Q^2),
   \]
   so again \(h_-\mid t\).

Therefore stacking arbitrarily many such polynomial curves at one exact
nonzero level produces at most
\[
O(\tau(|t|))=M^{o(1)}
\]
different ordinary-defect layers.

The same paper's special variable-defect identities have levels \(1\) or
\(2\), hence no usable large odd first prime.  Cube-scaling them makes every
root vanish modulo each new prime divisor of the scale, destroying generic
root-score injectivity.

So the currently known general four-cube polynomial-identity toolkit cannot
reach the main branch's positive-power \(h_-\)-dispersion.

Proof:
[notes/a08-known-polynomial-identity-defect-barrier.md](../notes/a08-known-polynomial-identity-defect-barrier.md)

Regression:
[experiments/a08_known_polynomial_identity_defect_barrier.py](../experiments/a08_known_polynomial_identity_defect_barrier.py)

**NEXT:** search outside binary-sum / sixth-power / known Choudhry families
for the first fixed-level, large-prime, generic construction with
polynomially many distinct \(h_-\) values.
