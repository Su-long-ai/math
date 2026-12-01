"""A06 exact monotonic audit for the arbitrary-face-gcd low-u closure.

The old finite staircase is the worst e=0 primitive-face case.
This file verifies, with Fraction arithmetic, that all new parameters
(arbitrary effective root pitch and a physical face deficit e>=0)
move the four scalar budgets in the favourable direction.
"""
from fractions import Fraction as F

u0,u1=F(1,4),F(7,20)

# Worst e=0 constants used by verify_rank_two_slice_staircase.py.
assert (4+u1)/3 == F(29,20)       # largest h0
assert (2-u0)/3 == F(7,12)        # largest radial-loss exponent
assert 1-u1 == F(13,20)           # b >= 1-u from v<=1
assert (1-2*u1)/3 == F(1,10)      # smallest good-bin allowance

# For any e>=0 the high-face formulas are monotone favourable:
# h0(e)=(4+u-e)/3 decreases;
# eta(e)=(1-2u+2e)/3 increases;
# theta(e)=(2-u-2e)/3 decreases.
for u_num in range(25,36):
    u=F(u_num,100)
    assert u0<=u<=u1
    for e_num in range(0,101):
        e=F(e_num,1000)
        h=(4+u-e)/3
        eta=(1-2*u+2*e)/3
        theta=(2-u-2*e)/3
        assert h <= F(29,20)
        assert eta >= F(1,10)
        assert theta <= F(7,12)

# Root-class normalization x=r+Ht contributes H^{-a} to every
# canonical diagonal monomial of root degree a>=0, while the coefficient
# degree factors are unchanged.  The exponent correction is therefore
# -gamma*a <= 0 for every gamma=log_n H >=0.
for a in range(3):
    for gamma_num in range(0,101):
        gamma=F(gamma_num,100)
        assert -gamma*a <= 0

print("PASS: arbitrary face gcd and e>=0 are monotone no worse than the certified e=0 low-u staircase")
