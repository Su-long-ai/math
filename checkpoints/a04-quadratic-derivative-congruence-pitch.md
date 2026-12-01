# A04 checkpoint: nonsingular cubic quotient modulus is at most (n^2)

**PROVED.**

For a fixed quadratic
[
Q(X)=AX^2+BX+C
]
with nonzero discriminant, solutions of
[
Q(x)equiv0pmod m
]
occupy only (m^{o(1)}) residue classes modulo a pitch
[
m_*ge m/C_Q
]
for one fixed constant (C_Q).

This follows from
[
(2Ax+B)^2-Delta=4AQ(x):
]
even at primes dividing the fixed discriminant, only a bounded number of
(p)-adic digits are lost.  Therefore if (n^{1-o(1)}) integers of height
(Masymp n^2) satisfy (mmid Q(x)), then
[
oxed{mle n^{1+o(1)}}.
]

Apply this to
[
Q=P'
]
on A04's derivative-ramified commensurate quotient fan.  There
[
D/gle n^{1+o(1)},
qquad
gmid P'(x)
]
for (n^{1-o(1)}) roots.

If
[
Delta(P')=4b^2-12ac
e0,
]
the quadratic lemma gives
[
gle n^{1+o(1)}
]
and hence
[
oxed{
Dle n^{2+o(1)}.
}
]

If (Delta(P')=0), the derivative is a rational square and only the
square-root pitch is available, leaving
[
oxed{
Dle n^{3+o(1)}.
}
]

So the surviving quotient-commensurate sector is sharply split into
nonsingular (Dle n^2) and square-critical (Dle n^3) ranges.

Proof:
[notes/a04-quadratic-derivative-congruence-pitch.md](../notes/a04-quadratic-derivative-congruence-pitch.md)

Regression:
[experiments/a04_quadratic_derivative_pitch.py](../experiments/a04_quadratic_derivative_pitch.py)
