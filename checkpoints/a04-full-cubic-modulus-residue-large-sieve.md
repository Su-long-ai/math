# A04 checkpoint: full exact residue-class projector over cubic cores has square-root sparse-modulus loss

**PROVED.**

Let
[
mathcal M={r^3:rinmathcal R}
]
be one dyadic cubic-core modulus set, (|mathcal R|=K), with
(r^3asympmathfrak R).

For any coefficient sequence on an interval of length (Ngemathfrak R)
and arbitrary residues (b_mmod m),
[
oxed{
sum_{minmathcal M}
left|
sum_{nequiv b_mpmod m}c_n
ight|^2
ll
rac N{mathfrak R}
K^{1/2+o(1)}
left[
1+
left(1+rac{mathfrak R^2}{N}ight)^{1/4}
ight]
sum|c_n|^2.
}
]

Proof mechanism:

- Ramanujan decomposition
  [
  1_{mmid x}
  =
  sum_{qmid m}rac1q
  left[
  rac1{m/q}
  sum_{amod m/q}^{*}e(ax/(m/q))
  ight];
  ]
- every fixed divisor layer
  [
  {r^3/q:qmid r^3}
  ]
  has
  [
  E^+,E_*^+ll K_q^{2+o(1)}
  ]
  because multiplying by (q) reduces shifted additive relations to
  fixed sums of two positive cubes;
- Cauchy with (1/q^2) weights and
  [
  sum_qsqrt{K_q}/qll K^{1/2+o(1)}
  ]
  sums **all** zero/imprimitive layers without losing the square-root sparse
  factor.

Physical A04 specialization has
[
r^3mid T(U)-T(V)
]
and score interval length
[
Nll n^{2+6sigma+o(1)}mathfrak R.
]

Thus the primitive/imprimitive denominator problem is solved for the
cube-core family.  The remaining loss is now explicitly
[
N/mathfrak Rasymp p,c
]
plus A01's reciprocal-row / coherent zero-mode projection.

Proof:
[notes/a04-full-cubic-modulus-residue-large-sieve.md](../notes/a04-full-cubic-modulus-residue-large-sieve.md)

Regression:
[experiments/a04_ramanujan_cube_projector.py](../experiments/a04_ramanujan_cube_projector.py)
