# A04 checkpoint: physical rich fans have broad, almost-linear-size scalar quotients

**PROVED.**

Fix one outer pair (U) in a genuine first-prime rich fan and write
[
k_U(V)=rac{T(U)-T(V)}{p_U(V)}.
]

For one fixed nonzero quotient (k), as (pasymp n^2) varies the possible
inner pair scores
[
T(V)=T(U)-kp
]
lie in one arithmetic progression of (O(n^2)) terms and step (|k|).

A fixed cubic meets any polynomial-height progression of (L) terms in only
[
M^{o(1)}L^{1/3}
]
integer roots.  Fixing the first inner root therefore gives
[
oxed{
#{V:k_U(V)=k}
ll n^{5/3+o(1)}.
}
]

Hence every (n^{2-o(1)})-neighbor rich fan satisfies, on **each** of its
three outer rows,
[
oxed{
|operatorname{supp} k_i|
ge n^{1/3-o(1)}.
}
]

Moreover
[
#{V:|k_i(V)|le K}
ll
n^{5/3+o(1)}K^{1/3}.
]
Taking (K=n^{1-arepsilon}), one may trim the fan to
[
oxed{
min_i|k_i(V)|ge n^{1-o(1)}
}
]
on almost all common neighbors.

Combined with A04's quotient CRT fibre theorem, a near-full fixed
quotient-triple fibre can now occur only if its three quotients have
pairwise gcds (n^{1-o(1)}).

Proof:
[notes/a04-rich-fan-quotient-support.md](../notes/a04-rich-fan-quotient-support.md)

Regression:
[experiments/a04_rich_fan_quotient_support_exponents.py](../experiments/a04_rich_fan_quotient_support_exponents.py)
