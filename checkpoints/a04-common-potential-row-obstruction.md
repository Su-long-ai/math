# A04 checkpoint: common vertex potential is still insufficient

**PROVED stronger zero-mode obstruction.**

There is a single integer score set (S) with
[
|S|=n,qquad pasymp n^2,qquad max S=O(p),
]
such that:

- (Smod p) is injective;
- (m^2asymp n^2) distinct nonzero score rows have size exactly two;
- in every target row the two exact chord scores differ by the same carry
  (p);
- the target exact chord scores themselves have multiplicity one.

For the genuine row normalization,
[
W_p(t)=n^{-2}sum_g C_g(t)/N_g,
]
the construction gives
[
oxed{
W_p(p)ge1/32,
qquad
sum_{t
e0}W_p(t)^2ge1/1024.
}
]
The desired bound is (n^{-1+o(1)}).

All row lifts come from the same vertex decomposition
[
v=r_v+pQ_v,
]
so the obstruction fully respects the common-potential/cocycle structure.

**Impact.**  A09's independent-row obstruction can be realized by one
critical-height, mod-(p)-injective score set.  The missing hypothesis is
now specifically that
[
S=P(A)
]
is the cubic image of one physical root set, not merely an arbitrary shared
score potential.

Proof:
[notes/a04-common-potential-row-obstruction.md](../notes/a04-common-potential-row-obstruction.md)

Regression:
[experiments/a04_common_potential_row_obstruction.py](../experiments/a04_common_potential_row_obstruction.py)
