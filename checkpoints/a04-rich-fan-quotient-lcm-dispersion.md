# A04 checkpoint: rich-fan quotient triples have power-scale LCM dispersion

**PROVED.**

For a common inner neighbor (V) of a fixed generic rich outer triple, put
[
Q(V)=
rac{
operatorname{lcm}(|k_0(V)|,|k_1(V)|,|k_2(V)|)
}{
min_i|k_i(V)|
}.
]

Let
[
D=gcd(|k_0|,|k_1|,|k_2|),qquad h_i=|k_i|/D.
]
Since (gcd(h_0,h_1,h_2)=1), the common-gcd lemma implies
[
min h_ile Q^2,qquad h_ile Q^3.
]

Also (D) divides the fixed outer score differences, so on one outer
triple it has only (n^{o(1)}) possible values.

Therefore the subfamily (Q(V)le R) uses only
[
n^{o(1)}R^3
]
possible values of one row quotient (k_0).

The physical fixed-quotient theorem gives
[
#{V:k_0(V)=k}ll n^{5/3+o(1)}.
]
Hence
[
oxed{
#{V:Q(V)le R}
ll
n^{5/3+o(1)}R^3.
}
]

Taking
[
R=n^{1/9-arepsilon}
]
makes this
[
n^{2-3arepsilon+o(1)},
]
power-small inside an (n^{2-o(1)}) rich fan.

Thus almost every surviving common neighbor satisfies
[
oxed{
Q(V)ge n^{1/9-o(1)}.
}
]

**Impact.**  The subpower-commensurate quotient branch cannot carry the rich
fan.  A04's generic successor is now a genuinely LCM-dispersed
three-quotient fan; the earlier root-lane/ramification inverse is demoted to
an exceptional-sector tool.

Proof:
[notes/a04-rich-fan-quotient-lcm-dispersion.md](../notes/a04-rich-fan-quotient-lcm-dispersion.md)

Regression:
[experiments/a04_quotient_lcm_dispersion_exponents.py](../experiments/a04_quotient_lcm_dispersion_exponents.py)
