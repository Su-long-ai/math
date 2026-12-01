# A04 checkpoint: even critical-height arbitrary pair-score potentials admit the bad prime-diagonal model

**PROVED stronger obstruction.**

Let (N=n^2).  Give (N) outer pair vertices scores
[
T(U_i)=4N+i
]
and (N) inner pair vertices scores
[
T(V_j)=3N+j.
]
Retain ((i,j)) exactly when
[
t=N+i-j
]
is prime in a fixed interval
[
[N,(1+\vartheta)N].
]
Assign first-prime color (p=t).

Then:

- every retained edge satisfies **exactly** (p=t);
- every prime/exact-level layer is one matching of size (asymp N);
- there are (N^{1-o(1)}) prime colors;
- the global graph has (N^{2-o(1)}) edges;
- with atom weight (1/N=n^{-2}), every prime has constant mass;
- all weights are phase aligned;
- convexity forces (N^{3-o(1)}) rich outer triples with
  (N^{1-o(1)}) common neighbors;
- on every common neighborhood the distinct-prime triple code is
  **injective**;
- fixed-level shared endpoints are absent;
- a rank-one synthetic rectangle label can simultaneously give an
  injective two-resultant-difference surrogate.

Nevertheless
[
\sum_{p,t}W_p(t)^2
\gg
\frac{N}{\log N}
=
n^{2-o(1)},
]
far above the live target (n^{1+o(1)}).

All pair-score potentials have height (O(N)), so polynomial/critical height
alone does **not** exclude the model.

**Updated conclusion:** the final theorem must use the fact that pair-score
potentials are the physical cubic two-root image
[
P(x)+P(w)
]
of only (n) roots.

Proof:
[notes/a04-critical-height-prime-diagonal-obstruction.md](../notes/a04-critical-height-prime-diagonal-obstruction.md)

Regression:
[experiments/a04_critical_prime_diagonal_obstruction.py](../experiments/a04_critical_prime_diagonal_obstruction.py)
