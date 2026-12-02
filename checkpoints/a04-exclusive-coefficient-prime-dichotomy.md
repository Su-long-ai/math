# A04 checkpoint: coefficient-prime support splits into outer divisors or prime moduli

**PROVED.**

For (X_i=T_i-S=arepsilon_i c_i p_i r_i^3), every prime
(ellmid c_i,c_j) divides the fixed outer difference (T_i-T_j).

If (ell) divides only (c_i) and divides neither (T_i-T_j) nor
(T_i-T_k), the exact non-cancelling valuation formula forces
(ell
mid r_jr_k).  Thus every coefficient prime is assigned either to
a fixed outer difference or to an exclusive modulus coprime to the other
two quotient cores.

Partitioning the prime support into six classes gives:
- a squarefree divisor (Lambda_{ij}mid T_i-T_j); or
- a modulus (Lambda_i^{core}) coprime to (r_jr_kc_jc_k), modulo which
  both other first primes (p_j,p_k) lie in explicit residue classes; or
- a low-radical coefficient remainder.

At least one of the six class products is at least
(operatorname{rad}(c_0c_1c_2)^{1/6}).

Proof:
[notes/a04-exclusive-coefficient-prime-dichotomy.md](../notes/a04-exclusive-coefficient-prime-dichotomy.md).
Regression:
[experiments/a04_exclusive_coefficient_primes.py](../experiments/a04_exclusive_coefficient_primes.py).
