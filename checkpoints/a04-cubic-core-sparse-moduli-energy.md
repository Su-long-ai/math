# A04 checkpoint: cube-powerful core moduli satisfy the optimal sparse-moduli energy hypotheses

**PROVED.**

On a near-full cube-powerful rich-fan row with
[
mathcal E(k)le n^sigma,
qquad
|k|=r^3c,
qquad
cle n^{6sigma+o(1)},
]
one fixed core (r) carries at most
[
n^{5/3+6sigma+o(1)}
]
physical neighbours.  Hence the row realizes at least
[
oxed{
n^{1/3-6sigma-o(1)}
}
]
distinct cubic cores (r).

After dyadic localization, a set
[
mathcal M={r^3}
]
of the same exponent lies in one dyadic modulus interval.

For every fixed positive integer (S),
[
x^3+y^3=S
]
has only (S^{o(1)}) positive integer solutions, since (x+ymid S) and
the sum determines the product.

Therefore
[
oxed{
E^+(mathcal M)ll |mathcal M|^{2+o(1)}
}
]
and, by fixing the negative-side pair in a shifted equation,
[
oxed{
E_*^+(mathcal M)ll |mathcal M|^{2+o(1)}.
}
]

A09's arbitrary-dyadic Baker--Munsch--Shparlinski adaptation consequently
gives a primitive-character sparse-moduli large sieve with only
[
|mathcal M|^{1/2+o(1)}
]
loss.

Crucially, unlike the old resultant attempt, the denominator bridge is
exact:
[
oxed{
r^3mid T(U)-T(V).
}
]

**Remaining attachment issue:** the exact congruence projector contains
zero/imprimitive characters and A01's reciprocal score-row projection.
The modulus mismatch itself is gone.

Proof:
[notes/a04-cubic-core-sparse-moduli-energy.md](../notes/a04-cubic-core-sparse-moduli-energy.md)

Regression:
[experiments/a04_cube_moduli_energy_checks.py](../experiments/a04_cube_moduli_energy_checks.py)
