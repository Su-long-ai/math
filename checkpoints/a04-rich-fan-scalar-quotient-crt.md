# A04 checkpoint: rich-fan scalar quotients obey a CRT fibre theorem

**PROVED.**

Fix a rich outer triple (U_0,U_1,U_2).  For a common inner neighbor (V),
write
[
T(V)=T(U_i)-p_i k_i,
qquad
k_i=t_i/p_i
e0,
qquad
p_iasymp P_0=n^{2-o(1)}.
]

For one fixed quotient triple ((k_0,k_1,k_2)), the common inner pair score
must satisfy three simultaneous congruences
[
T(V)equiv T(U_i)pmod{|k_i|}.
]
Hence it lies in one class modulo
[
L=operatorname{lcm}(|k_0|,|k_1|,|k_2|)
]
inside an interval of length
[
O(P_0min|k_i|).
]
Using the physical cubic two-sum fibre,
[
oxed{
	ext{fibre}(k_0,k_1,k_2)
ll
M^eta
left(
1+
rac{P_0min|k_i|}{L}
ight).
}
]

Thus a fixed quotient triple occurring on (F) common neighbors forces
[
rac{L}{min|k_i|}
ll
M^eta P_0/F.
]
A near-full (F=n^{2-o(1)}) fibre is therefore possible only when
[
L/min|k_i|=n^{o(1)}.
]

In that branch every pair satisfies
[
gcd(k_i,k_j)
ge
max(|k_i|,|k_j|),n^{-o(1)}
]
and
[
gcd(k_i,k_j)mid T(U_i)-T(U_j).
]

Combined with the previous physical quotient cut
[
|k_i|>n^{3delta/2-o(1)},
]
a low quotient-support rich fan is forced into a genuinely
**large-commensurate quotient** geometry.

Proof:
[notes/a04-rich-fan-scalar-quotient-crt.md](../notes/a04-rich-fan-scalar-quotient-crt.md)

Regression:
[experiments/a04_rich_fan_quotient_crt.py](../experiments/a04_rich_fan_quotient_crt.py)
