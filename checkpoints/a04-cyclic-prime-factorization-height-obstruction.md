# A04 checkpoint: graph-rich first-prime obstruction exists only at exponential score height

**PROVED abstract obstruction / strategic reduction.**

There is an explicit shared-root colored bipartite model with
(N=n^2) pair vertices on each side such that:

- the graph is (K_{N,N}) minus one perfect matching;
- every fixed exact scalar level is a matching;
- there are (N^{1-o(1)}) first-prime colors (p\asymp N);
- every edge satisfies the exact divisor condition (p\mid t);
- each prime layer has only (N^{1+o(1)}) edges;
- normalized atoms are at most (1/N=n^{-2});
- all weights are phase aligned;
- almost every outer triple has (N-O(1)) common neighbors and a
  distinct-prime triple code of fibre (N^{o(1)});
- a rank-one synthetic resultant matrix gives an injective two-resultant
  difference code on each rich triple.

Nevertheless
[
\sum_{p,t}W_p(t)^2
\ge
N^{1-o(1)}
=
n^{2-o(1)},
]
whereas the live target is (n^{1+o(1)}).

The construction uses pair-score potentials
[
T(U_i)=Li,qquad T(V_j)=Lj,
]
where (L) is the product of (N^{1-o(1)}) primes of size (N).
Consequently
[
L=\exp(\Omega(N)),
]
while an actual critical cubic pair score at (M\asymp N) has height only
(O(N^3)).

**Impact.**  Pure graph inverse, fixed-level almost-matching provenance,
rich-fan extraction, phase alignment, and near-injective prime-triple codes
are jointly insufficient.  The remaining A04 theorem must use the
**critical polynomial height** of the same physical pair-score potentials.

Proof:
[notes/a04-cyclic-prime-factorization-height-obstruction.md](../notes/a04-cyclic-prime-factorization-height-obstruction.md)

Finite exact regression:
[experiments/a04_cyclic_prime_height_obstruction.py](../experiments/a04_cyclic_prime_height_obstruction.py)
