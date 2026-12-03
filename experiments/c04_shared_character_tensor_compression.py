#!/usr/bin/env python3
"""C04 checkpoint 28: reversal symmetry and block tensor inequalities."""

import cmath
import math
import numpy as np


def inv(a, p):
    return pow(a % p, -1, p)


def P(x, kappa, p):
    return (x*x*x + kappa*x) % p


def Q(a, b, kappa, p):
    return (a*a + a*b + b*b + kappa) % p


def phases(c, d, kappa, p):
    x, y = c
    z, w = d
    j = (x-y) % p
    k = (z-w) % p
    if j == 0 or k == 0:
        return None

    qs = Q(x,y,kappa,p)
    qt = Q(z,w,kappa,p)
    g = j*qs % p
    h = k*qt % p
    if g == 0 or h == 0:
        return None

    lam = (qt*inv(qs,p) - k*inv(j,p)) % p
    if lam == 0:
        return None

    zx = (z-x) % p
    qzx = Q(z,x,kappa,p)
    if zx == 0 or qzx == 0:
        return None

    num = (zx*Q(w,y,kappa,p) - ((w-y)%p)*qzx) % p
    mu = num*inv(zx*qzx,p) % p
    if mu == 0:
        return None

    theta = lam*inv(mu,p) % p
    return g,h,lam,mu,theta


def check_reversal(p, kappa):
    checked = 0
    for x in range(1, min(p,12)):
        for y in range(1, min(p,12)):
            if x == y:
                continue
            for z in range(1, min(p,12)):
                for w in range(1, min(p,12)):
                    if z == w:
                        continue
                    a = phases((x,y),(z,w),kappa,p)
                    b = phases((z,w),(x,y),kappa,p)
                    if a is None or b is None:
                        continue
                    g,h,lam,mu,theta = a
                    h2,g2,lam2,mu2,theta2 = b
                    assert g == g2 and h == h2
                    assert mu2 == mu
                    assert lam2 == (-g*inv(h,p)*lam) % p
                    assert theta2 == (-g*inv(h,p)*theta) % p
                    checked += 1
    assert checked > 0
    print("p=",p,"reversal fixtures=",checked)


def opnorm(a):
    if a.size == 0:
        return 0.0
    return float(np.linalg.svd(a,compute_uv=False)[0])


def check_tensor_compression():
    rng = np.random.default_rng(12345)

    M = rng.normal(size=(4,5)) + 1j*rng.normal(size=(4,5))
    L = rng.normal(size=(3,2)) + 1j*rng.normal(size=(3,2))

    T = np.kron(M,L)
    assert opnorm(T) <= opnorm(M)*opnorm(L) + 1e-10
    assert abs(opnorm(T)-opnorm(M)*opnorm(L)) < 1e-9

    # Coordinate compression cannot increase operator norm.
    rows = [0,2,5,8,11]
    cols = [1,3,6,7]
    C = T[np.ix_(rows,cols)]
    assert opnorm(C) <= opnorm(T) + 1e-10

    # Block square-sum inequality.
    blocks = [
        [rng.normal(size=(2,2)), rng.normal(size=(2,3))],
        [rng.normal(size=(1,2)), rng.normal(size=(1,3))],
    ]
    full = np.block(blocks)
    rhs2 = sum(opnorm(b)**2 for row in blocks for b in row)
    assert opnorm(full)**2 <= rhs2 + 1e-10

    print("tensor/compression/block inequalities: PASS")


def main():
    check_reversal(23,1)
    check_reversal(47,2)
    check_tensor_compression()
    print("C04 checkpoint 28 regression: PASS")


if __name__ == "__main__":
    main()
