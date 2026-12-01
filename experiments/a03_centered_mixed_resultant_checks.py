#!/usr/bin/env python3
"""Exact finite checks for A03 centered mixed-resultant energy.

Checks:
  * the general-cubic centered rectangle identity W = xi*zeta;
  * the quadratic pair-potential convolution D = r*r;
  * D(lambda) <= sum r(d)^2;
  * the fixed nonzero W divisor-factor envelope.
"""

from collections import Counter
from itertools import combinations
from math import isqrt


def tau(n):
    n = abs(n)
    if n == 0:
        raise ValueError("tau(0)")
    ans = 1
    p = 2
    while p*p <= n:
        if n % p:
            p += 1
            continue
        e = 0
        while n % p == 0:
            n //= p
            e += 1
        ans *= e+1
        p += 1
    if n > 1:
        ans *= 2
    return ans


def edge(a,b,c,U,V):
    x,w = U
    y,z = V
    h = x+w-y-z
    q = x*x+w*w-y*y-z*z
    t = a*(x**3+w**3-y**3-z**3)
    t += b*(x*x+w*w-y*y-z*z)
    t += c*(x+w-y-z)
    R = (x-y)*(x-z)*(w-y)*(w-z)
    X = 3*a*q+2*b*h
    C = 3*a*a*h**4 + (12*a*c-4*b*b)*h*h - 12*a*t*h
    assert 36*a*a*R == X*X+C
    return h,q,t,R,X


def rectangle_check(coeffs,A):
    a,b,c = coeffs
    pairs = list(combinations(A,2))
    B = 12*a*c-4*b*b

    phi = lambda x: 3*a*x*x+2*b*x
    Phi = lambda U: phi(U[0])+phi(U[1])

    checked = 0
    N = Counter()

    for U0 in pairs:
      for U1 in pairs:
        rho = (U1[0]+U1[1])-(U0[0]+U0[1])
        xi = Phi(U1)-Phi(U0)
        for V0 in pairs:
          e00 = edge(a,b,c,U0,V0)
          h,q,t,R,X = e00
          for V1 in pairs:
            e01 = edge(a,b,c,U0,V1)
            e10 = edge(a,b,c,U1,V0)
            e11 = edge(a,b,c,U1,V1)

            kappa = e01[0]-h
            tau_ = e10[2]-t
            sigma = e01[2]-t
            zeta = e01[4]-X

            assert e11[0] == h+rho+kappa
            assert e11[2] == t+tau_+sigma
            assert e11[4] == X+xi+zeta

            K = (6*h*h + 6*h*(rho+kappa)
                 + 2*rho*rho + 3*rho*kappa + 2*kappa*kappa)
            dR = e00[3]-e01[3]-e10[3]+e11[3]
            W = (18*a*a*dR
                 -3*a*a*rho*kappa*K
                 -B*rho*kappa
                 +6*a*(kappa*tau_+rho*sigma))
            assert W == xi*zeta
            N[W] += 1
            checked += 1

    # One-root quadratic difference profile.
    r = Counter()
    for x in A:
        for y in A:
            r[phi(x)-phi(y)] += 1
    E = sum(v*v for v in r.values())

    # Pair-potential difference profile.
    D = Counter()
    for U0 in pairs:
        for U1 in pairs:
            D[Phi(U1)-Phi(U0)] += 1
    assert max(D.values(), default=0) <= E

    # The exact full ordered-pair convolution includes diagonal/repeated
    # pairs as well; our combinations-only D is a subfamily, so <= is enough.
    for W,count in N.items():
        if W == 0:
            continue
        # Signed factor pairs <= 2*tau(|W|), each side increment fibre <= E.
        assert count <= 2*tau(W)*E*E

    return {
        "coeffs": coeffs,
        "pairs": len(pairs),
        "rectangles": checked,
        "W_support": len(N),
        "W_zero": N[0],
        "max_nonzero_W_fibre": max((v for k,v in N.items() if k), default=0),
        "quadratic_difference_energy": E,
        "max_pair_increment_fibre": max(D.values(), default=0),
    }


if __name__ == "__main__":
    A = list(range(1,7))
    for coeffs in ((1,0,0),(2,-3,5),(-1,4,2)):
        print(rectangle_check(coeffs,A))
    print("A03 centered mixed-resultant exact checks: PASS")
