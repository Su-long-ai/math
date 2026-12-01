# A04 checkpoint: quotient cube-free kernel upgrades LCM dispersion from (1/9) to (1/3)

**PROVED.**

Define
[
mathcal E(k)=Q_0(|k|)/|k|^{1/3}.
]
For one fixed outer pair and fixed quotient,
[
#{V:k_U(V)=k}
ll
n^{1+o(1)}
left(1+rac{n^{2/3}}{mathcal E(k)}ight).
]

On a fixed rich outer triple, the low-relative-LCM condition
[
Q(V)=
rac{operatorname{lcm}(|k_0|,|k_1|,|k_2|)}
{min|k_i|}
le R
]
still leaves only (n^{o(1)}R^3) possible values of any designated row
quotient.

Hence, on a sector with
[
mathcal E(k_i)ge n^sigma
]
on one designated row,
[
#{V:Q(V)le R}
ll
n^{alpha(sigma)+o(1)}R^3,
qquad
alpha(sigma)=max(1,5/3-sigma).
]

A near-full (n^{2-o(1)}) sector therefore forces
[
oxed{
Q(V)ge
n^{min(1/3, 1/9+sigma/3)-o(1)}.
}
]

Special cases:

- (sigma=0): (Qge n^{1/9-o(1)});
- (sigma=1/3): (Qge n^{2/9-o(1)});
- squarefree-like (sigma=2/3): (Qge n^{1/3-o(1)}).

Thus the only sector unable to gain beyond the universal (1/9) exponent is
the genuinely cube-powerful/small-effective-pitch quotient sector.

Proof:
[notes/a04-effective-pitch-lcm-dispersion.md](../notes/a04-effective-pitch-lcm-dispersion.md)

Regression:
[experiments/a04_effective_pitch_lcm_exponents.py](../experiments/a04_effective_pitch_lcm_exponents.py)
