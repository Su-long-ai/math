"""Exponent checks for the n^(4/3) commensurate lane cutoff."""
from fractions import Fraction as Q

# Let D_good=n^d, lane pitch q>=n^(d/2).
# Low-site exponent below the score-separation threshold is 2-3d/4.
for d in (Q(4,3), Q(3,2), Q(5,3), Q(2,1)):
    low = Q(2,1)-Q(3,4)*d
    if d == Q(4,3):
        assert low == 1
    else:
        assert low < 1

# With d=4/3+eps, low exponent is 1-3eps/4.
eps=Q(1,12)
d=Q(4,3)+eps
assert Q(2)-Q(3,4)*d == Q(1)-Q(3,4)*eps

print("PASS: commensurate score-band lane cutoff exponents")
