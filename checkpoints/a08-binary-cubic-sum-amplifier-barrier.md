# A08 checkpoint: all binary cubic-sum amplifiers are divisor-sized

**Status: PROVED replacement theorem.**

The taxicab barrier extends to every fixed cubic after depression.

For
[
f(z)=z^3+kappa z
]
and any fixed nonzero target (S), write
[
s=u+v,qquad p=uv.
]
Then
[
f(u)+f(v)=S
]
is exactly
[
S=s(s^2-3p+kappa).
]
Hence
[
smid S,qquad
p=rac{s^2+kappa-S/s}{3}.
]
Thus the unordered pair ({u,v}) is uniquely determined by the signed
divisor (s).  Uniformly,
[
r_f(S)ll_{P,eta}M^eta.
]

Therefore any fixed-level construction obtained by crossing (k)
representations of one binary cubic sum has
[
kll M^eta
]
and its (O(k^2)) common-level four-root records satisfy
[
oxed{c_tll_{P,eta}M^eta n.}
]

So the entire taxicab / repeated binary-sum amplifier class is quantitatively
harmless, not only the pure-cube six-way example.

Proof:
[notes/a08-binary-cubic-sum-amplifier-barrier.md](../notes/a08-binary-cubic-sum-amplifier-barrier.md)

Regression:
[experiments/a08_binary_cubic_sum_barrier.py](../experiments/a08_binary_cubic_sum_barrier.py)

**NEXT:** move directly to the genuinely colored switching object.  Test
forcing statements involving achieved mixed resultants and shifted
((t,h,q)) labels across first-prime rows; do not return to large binary
representation classes or search for a fourth universal product identity.
