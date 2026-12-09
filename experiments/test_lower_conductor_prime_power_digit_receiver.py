"""Finite slope-palette and exact exponent tests for the lower-conductor receiver.

This is a regression for its new ingredients, not a test of asymptotic (1).
"""
from fractions import Fraction as F
from math import gcd

def slope_palettes(B, D):
    via_vectors = {
        (pow(x // gcd(x, B), -1, B // gcd(x, B))
         * (y // gcd(x, B))) % (B // gcd(x, B)) + i * (B // gcd(x, B))
        for x in range(1, D + 1)
        for y in range(-D, D + 1)
        if y % gcd(x, B) == 0
        for i in range(gcd(x, B))
    }
    brute = {
        a for a in range(B)
        if any(min((a*x) % B, (-a*x) % B) <= D for x in range(1, D+1))
    }
    assert via_vectors == brute
    assert len(brute) <= 3 * D**2
    # At a nonunit x, g modular slopes for each viable y, but fewer such y.
    assert sum(gcd(D,B) for y in range(-D,D+1) if y % gcd(D,B)==0) <= 3*D

for B in (25, 49, 125, 625, 2401, 3150):
    for D in (1, 3, 5, 7, 10, 12, 24):
        if D < B:
            slope_palettes(B, D)

for eps in (F(1, 5), F(1, 20), F(1, 100), F(1, 1000), F(1, 100000)):
    tau = F(1,5) - eps/100
    lam = 2/(1+tau)
    eta = (F(1,2)+2*tau/(1-tau))/2
    alpha = (1-tau-2*tau/eta)/2
    beta = min(eps/20, alpha/100)
    assert 0 < tau < F(1,5) and F(5,3) < lam < F(5,3)+eps/4
    assert 0 < eta < F(1,2) and 0 < alpha and beta > 0
    assert eta*(1-tau-alpha) > 2*tau and (1-2*eta)*tau > 0
    assert 3*beta < eps/4 and 2*beta*(1+tau)/(1-beta) < alpha/2
    assert F(5,3)+eps-3*beta > lam
    for b in (1, 2, 3):
        assert F(5,3)+eps-b*F(51,100) > 0
        assert 1-(F(5,3)+eps)/2+(F(b,2)-1)*F(51,100) <= F(253,600)-eps/2

print("PASS: 42 complete reduced-slope checks and 5 exact exponent margins")
