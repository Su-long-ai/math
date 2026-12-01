# A04 checkpoint: cube-powerful quotients become dispersed cubic-core moduli

**PROVED.**

Write every nonzero quotient uniquely as
[
|k|=r^3c,qquad c	ext{ cube-free}.
]
For the fixed-cubic effective-pitch factor
[
mathcal E(k)=Q_0(|k|)/|k|^{1/3},
]
one has
[
oxed{
cll_P mathcal E(k)^6.
}
]

Hence on the small-effective-pitch sector
[
mathcal E(k)le n^sigma,
]
[
oxed{
cle n^{6sigma+o(1)},
qquad
rge n^{1/3-2sigma-o(1)}
}
]
because the physical rich fan already has (|k|ge n^{1-o(1)}).

For a three-row quotient triple
[
k_i=r_i^3c_i
]
with all three (mathcal E(k_i)le n^sigma), let
[
R_{m core}
=
rac{operatorname{lcm}(r_0,r_1,r_2)}
{min_i r_i}.
]
Since
[
Q=
rac{operatorname{lcm}(|k_0|,|k_1|,|k_2|)}
{min_i|k_i|}
le
R_{m core}^3c_0c_1c_2,
]
A04's universal (Qge n^{1/9-o(1)}) gives
[
oxed{
R_{m core}ge
n^{1/27-6sigma-o(1)}.
}
]

Thus for any fixed (sigma<1/162), the all-three cube-powerful complement
has large individual cubic core moduli (r_i) and a fixed-power
multiplicative LCM expansion among them.

For the concrete choice (sigma=1/324):
[
r_ige n^{1/3-1/162-o(1)},
qquad
R_{m core}ge n^{1/54-o(1)}.
]

This gives the final clean A04 quotient dichotomy:

- effective-pitch expanded sector; or
- three large, multiplicatively dispersed natural cubic moduli (r_i^3).

Proof:
[notes/a04-cube-powerful-quotient-core.md](../notes/a04-cube-powerful-quotient-core.md)

Regression:
[experiments/a04_cube_powerful_core_exponents.py](../experiments/a04_cube_powerful_core_exponents.py)
