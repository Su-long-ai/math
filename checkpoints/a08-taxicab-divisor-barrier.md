# A08 checkpoint: taxicab amplification is absorbed by the divisor loss

**Status: PROVED quantitative barrier.**

The A08 common-level taxicab obstruction is locally strong but cannot become a
heavy-level counterexample.

If
[
T=u_i^3+v_i^3
]
has (k) distinct positive unordered representations, then the sums
[
r_i=u_i+v_i
]
are distinct divisors of (T).  Indeed
[
T=r_i(r_i^2-3u_iv_i),
]
and fixed (T,r_i) uniquely determine (u_iv_i), hence the unordered pair.

Therefore
[
kle	au(T).
]
If (H) is the largest cube base, then (Tasymp H^3), so for every
(eta>0),
[
kll_eta H^etall_eta M^eta.
]

The two-scale A08 amplifier has
[
n=4k,qquad c_t=k(k-1),
]
and consequently
[
oxed{c_tll_eta M^eta n.}
]

Thus taxicab amplification is **exactly harmless at the repository's generic
fixed-level scale**.  It refutes local pointwise forcing, but it cannot supply
the polynomial heavy-level population needed by the main argument.

Proof:
[notes/a08-taxicab-divisor-barrier.md](../notes/a08-taxicab-divisor-barrier.md)

Regression:
[experiments/a08_taxicab_divisor_barrier.py](../experiments/a08_taxicab_divisor_barrier.py)

**NEXT:** leave taxicab amplification.  Test joint three-product
fixed-level/incidence claims using A07's latest chord-product dispersion; any
new obstruction must use changing scores/directions rather than repeated
representations of one two-cube sum.
