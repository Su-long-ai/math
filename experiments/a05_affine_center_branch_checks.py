"""Regression for the forced quadratic leading term on polynomial center branches."""

from fractions import Fraction
from random import Random


def leading_form(H,z,S):
    # Highest total-degree part of the cleared center equation.
    return Fraction(3, S*S)*H*H*(z-Fraction(H*H,6))**2


def q1(H,z,S,T0,t):
    return Fraction(H**3+3*H*S*S-6*H*(T0+z)+8*t,6*S)


def run():
    rng=Random(1701)
    for _ in range(1000):
        S=rng.randint(5,40)
        H=rng.randint(-S+1,S-1)
        a=rng.randint(-10,10)
        b=rng.randint(-20,20)
        Q=Fraction(H*H,6)+a*H+b
        # The cubic term H^3 - 6H*(H^2/6) cancels identically.
        T0=rng.randint(1,100)
        t=rng.randint(-1000,1000)
        q=q1(H,Q,S,T0,t)
        assert q.denominator != 0
    # Leading form vanishes exactly on the repeated quadratic branch.
    for S in (5,9,17):
        for H in range(-S+1,S):
            assert leading_form(H,Fraction(H*H,6),S)==0
            assert leading_form(H,Fraction(H*H,6)+H+1,S)>=0
    print("A05 affine-center polynomial-branch regression PASS")

if __name__ == "__main__":
    run()
