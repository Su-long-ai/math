# A08 checkpoint: Choudhry critical-height families are divisor-limited in h

**Status: PROVED structural obstruction.**

For the full two-parameter Choudhry block,
[
h=x-y-z+w=P+Q.
]
Its cubic defect is
[
ell_3=P^3+Q^3=(P+Q)(P^2-PQ+Q^2),
]
and its square defect satisfies
[
q=(P+Q)igl((r+1)(x+y)-r(z+w)igr).
]
Hence
[
hmidell_3,qquad hmid q.
]

For **every** integer cubic
[
F(X)=aX^3+bX^2+cX+d,
]
the signed scalar level therefore obeys
[
oxed{hmid t_F.}
]

Consequently, on one fixed nonzero level,
[
#{h}le2	au(|t_F|)=M^{o(1)}.
]

So A03's critical-height Choudhry obstruction cannot be repaired into the
main broad-(h) branch by mixing many anchor pairs or parameters.  The
architecture itself has a subpower defect menu.

Proof:
[notes/a08-choudhry-defect-divisor-barrier.md](../notes/a08-choudhry-defect-divisor-barrier.md)

Regression:
[experiments/a08_choudhry_defect_divisor_barrier.py](../experiments/a08_choudhry_defect_divisor_barrier.py)

**NEXT:** search a genuinely different critical-height fixed-level
architecture with no divisor relation (hmid t), or prove a broader
height-vs-defect-support rigidity theorem.
