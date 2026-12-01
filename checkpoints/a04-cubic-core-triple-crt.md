# A04 checkpoint: cube-powerful rich fans have a power-sized cubic-core triple code

**PROVED.**

In the all-three-rows small-effective-pitch sector write
[
|k_i|=r_i^3c_i,qquad
c_ile n^{6sigma+o(1)}.
]

For a fixed cubic-core triple ((r_0,r_1,r_2)), every common inner score
satisfies
[
T(V)equiv T(U_i)pmod{r_i^3}
qquad(i=0,1,2).
]
Thus it lies in one CRT class modulo
[
L_r^3,qquad
L_r=operatorname{lcm}(r_0,r_1,r_2).
]

Using the row with (r_{min}), all possible scores lie in total width
[
O(n^{2+6sigma+o(1)}r_{min}^3).
]
Hence, with
[
R_{m core}=L_r/r_{min},
]
[
oxed{
	ext{fixed core-triple fibre}
ll
n^{o(1)}
left(
1+rac{n^{2+6sigma}}{R_{m core}^3}
ight).
}
]

A04 already proved
[
R_{m core}ge n^{1/27-6sigma-o(1)}.
]
Therefore
[
oxed{
	ext{fibre}le n^{17/9+24sigma+o(1)}
}
]
and a near-full fan realizes at least
[
oxed{
n^{1/9-24sigma-o(1)}
}
]
different cubic-core triples.

For
[
sigma=1/324,
]
this becomes

[
r_ige n^{53/162-o(1)},qquad
R_{m core}ge n^{1/54-o(1)},
]
[
oxed{
	ext{core-triple fibre}le n^{53/27+o(1)},
qquad
|operatorname{supp}(r_0,r_1,r_2)|
ge n^{1/27-o(1)}.
}
]

So the cube-powerful complement itself has a genuine power-expanding
three-modulus CRT code.

Proof:
[notes/a04-cubic-core-triple-crt.md](../notes/a04-cubic-core-triple-crt.md)

Regression:
[experiments/a04_cubic_core_triple_exponents.py](../experiments/a04_cubic_core_triple_exponents.py)
