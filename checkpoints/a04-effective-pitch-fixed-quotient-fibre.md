# A04 checkpoint: squarefree-like scalar quotients have only linear rich-fan fibre

**PROVED.**

For one fixed outer pair (U) and fixed nonzero quotient (k=t/p),
the possible inner pair scores lie in a progression of
(L=n^{2+o(1)}) terms and step (|k|).

Keeping the fixed-cubic congruence pitch
[
Q_0(|k|)
]
instead of using the worst (k^{1/3}) pitch gives
[
oxed{
#{V:k_U(V)=k}
ll
n^{1+o(1)}
left(
1+rac{n^{2/3}|k|^{1/3}}{Q_0(|k|)}
ight).
}
]

Define
[
mathcal E(k)=Q_0(|k|)/|k|^{1/3}.
]
Then the fibre is
[
n^{1+o(1)}(1+n^{2/3}/mathcal E(k)).
]

For squarefree (k),
[
Q_0(k)gg_P k.
]
On the already-trimmed rich fan (|k|ge n^{1-o(1)}), so
[
mathcal E(k)ge n^{2/3-o(1)}
]
and therefore
[
oxed{
#{V:k_U(V)=k}le n^{1+o(1)}.
}
]

Hence a near-full squarefree-like sector on one rich-fan row must realize
[
oxed{n^{1-o(1)}}
]
different exact quotient values.

The only quotient values capable of the old (n^{5/3}) fibre are
cube-powerful / small-(Q_0) lifts.

Proof:
[notes/a04-effective-pitch-fixed-quotient-fibre.md](../notes/a04-effective-pitch-fixed-quotient-fibre.md)

Regression:
[experiments/a04_effective_pitch_quotient_fibre.py](../experiments/a04_effective_pitch_quotient_fibre.py)
