# A04 checkpoint: physical cubic score windows force large first-prime scalar quotients

**PROVED.**

On the fixed-ratio same-first-prime colored reservoir,
[
T_{\rm col}=\sum_{p,t}m_{p,t}^2
\ge n^{5+\delta/2-o(1)},
qquad
p=n^{2-o(1)}.
]
Write the genuine scalar quotient
[
k=t/p\ne0.
]

Because one exact nonzero scalar level has only (O(1)) first-range prime
divisors, the full physical fixed-score square-mean estimates dominate the
colored mass.

1. If (|k|\le K), all exact levels lie in two intervals of total width
   (O(Kn^2)).  The absolute fixed-score interval theorem gives
   [
   \sum_{|t/p|\le K}m_{p,t}^2
   \ll
   n^{5+o(1)}(1+K^{1/3}).
   ]
   Therefore one may trim to
   [
   oxed{|t/p|>n^{3\delta/2-o(1)}}.
   ]

2. For every fixed squarefree quotient (k), the possible levels
   (t=kp) lie in an exact score progression of step (|k|) and
   (O(n^2)) terms.  The fixed-score progression theorem gives
   [
   oxed{
   \sum_{p}m_{p,kp}^2\ll n^{5+o(1)}.
   }
   ]
   Hence any prescribed menu of at most
   (n^{\delta/2-\varepsilon}) squarefree quotient values is negligible.

3. For general (k), the arbitrary-modulus progression theorem gives the
   effective-pitch cost
   [
   n^{5+o(1)}
   \left[
   1+
   \left(|k|/Q_0(k)\right)^{1/3}
   \right].
   ]

**Impact.**  The abstract A04 prime-diagonal obstruction had (t=p) on
every edge; the true cubic score theorem kills that entire pattern at fifth
scale.  The surviving physical branch has a genuinely large, arithmetically
dispersed scalar quotient (t/p).

Proof:
[notes/a04-physical-scalar-quotient-dispersion.md](../notes/a04-physical-scalar-quotient-dispersion.md)

Exponent regression:
[experiments/a04_scalar_quotient_exponents.py](../experiments/a04_scalar_quotient_exponents.py)
