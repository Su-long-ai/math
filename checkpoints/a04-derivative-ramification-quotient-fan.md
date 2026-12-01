# A04 checkpoint: commensurate quotient root lanes are derivative-ramified

**PROVED.**

On the near-full quotient-commensurate branch, A04 already gives a fixed
[
Dge n^{1-o(1)}
]
and (n^{1-o(1)}) roots in one solution family
[
P(x)equiv rpmod D.
]

Split these roots by
[
g=gcd(D,P'(x)).
]
A divisor pigeonhole preserves (n^{1-o(1)}) roots for one fixed (g).
The derivative-dependent congruence pitch
[
Q(D,g)=operatorname{lcm}(Q_0(D),D/g)
]
therefore also has to fit (n^{1-o(1)}) roots in height (Masymp n^2):
[
oxed{
Q(D,g)le n^{1+o(1)}.
}
]
Hence
[
oxed{
gge D/n^{1+o(1)}.
}
]

If the derivative discriminant
[
4b^2-12ac
]
is nonzero, remove the fixed primes dividing (6a(4b^2-12ac)).  At every
remaining prime the derivative roots are Hensel-simple, so
(n^{1-o(1)}) roots force
[
g_{m good}le n^{1+o(1)}.
]
Therefore
[
oxed{
g_{m bad}ge D/n^{2+o(1)}.
}
]
In particular either
[
Dle n^{2+o(1)}
]
or a power-sized part of (D) is supported on a fixed finite set of
coefficient/discriminant primes.

If the derivative discriminant is zero, (P') is a rational square.
The same dense-root argument gives
[
g_{m good}le n^{2+o(1)}
]
and hence
[
Dle n^{3+o(1)}
]
away from fixed coefficient primes.

**Impact.**  The quotient-commensurate branch is now a genuine
score/derivative ramification sector, with a sharp split between nonsingular
cubics and square-critical/pure cubics.

Proof:
[notes/a04-derivative-ramification-quotient-fan.md](../notes/a04-derivative-ramification-quotient-fan.md)

Regression:
[experiments/a04_derivative_ramification_exponents.py](../experiments/a04_derivative_ramification_exponents.py)
