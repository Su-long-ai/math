#!/usr/bin/env python3
"""Finite-field regression for the joint prime/resultant A04 fibre."""


def P(x, a=2, b=-3, c=5, d=7):
    return a*x**3 + b*x**2 + c*x + d


def resultant(U, V):
    x, w = U
    y, z = V
    return (x-y)*(x-z)*(w-y)*(w-z)


def check_prime(p=101):
    a,b,c,d = 2,-3,5,7
    assert p % (6*a) != 0

    U0=(4,11)
    U1=(7,15)
    C=sum(P(x,a,b,c,d) for x in U0) % p

    # Depressed pair-sum constant.
    lam=27*a*a*d - 9*a*b*c + 2*b**3
    C0=(27*a*a*C - 2*lam) % p
    assert C0 != 0

    fibres={}
    points=0
    for y in range(p):
        for z in range(p):
            if (P(y,a,b,c,d)+P(z,a,b,c,d)-C) % p:
                continue
            points += 1
            D=(resultant(U0,(y,z))-resultant(U1,(y,z))) % p
            fibres[D]=fibres.get(D,0)+1

    max_fibre=max(fibres.values(), default=0)
    # Bezout proves <=9; this fixture is typically much smaller.
    assert max_fibre <= 9
    print(f"p={p}")
    print(f"pair_sum_curve_points={points}")
    print(f"max_row_resultant_fibre={max_fibre}")
    print("joint_prime_resultant_fibre=PASS")


if __name__=="__main__":
    check_prime()
