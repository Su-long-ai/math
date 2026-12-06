"""Exact regression for the two-slope quadratic-norm receiver.

This checks the integer identity and the reducible zero-norm exception.
The finite scans are diagnostics only; the ideal-divisor/unit argument is
the asymptotic proof in notes/original-two-slope-norm-receiver.md.
"""
from itertools import product
from math import isqrt


def f(x, kappa):
    return x**3 + kappa*x


def carrier(A, B, C, t, j, k, g):
    return C*g*(g-t) + A*j*k + B*j*j*k*k


def check_identity(A, B, C, t, j, k, g):
    X = 2*B*j*k + A
    Y = 2*g - t
    N = A*A + B*C*t*t
    lhs = X*X + B*C*Y*Y
    rhs = N
    assert lhs - rhs == 4*B*carrier(A, B, C, t, j, k, g)
    if carrier(A, B, C, t, j, k, g) == 0:
        assert lhs == rhs


def check_exceptional_factorization(B, r, t, J, K, G):
    # A = +r*t, B*C = -r^2
    C = -(r*r)//B
    assert B*C == -r*r
    A = r*t
    F = carrier(A, B, C, t, J, K, G)
    assert B*F == (B*J*K + r*G)*(B*J*K - r*(G-t))

    # A = -r*t, same B,C
    A = -r*t
    F = carrier(A, B, C, t, J, K, G)
    assert B*F == (B*J*K - r*G)*(B*J*K + r*(G-t))


def scan(A, B, C, kappa, roots):
    by_level = {}
    total = 0
    for x, y, u, v in product(roots, repeat=4):
        j, k = x-y, u-v
        if not j or not k:
            continue
        g = f(x, kappa)-f(y, kappa)
        t = g-(f(u, kappa)-f(v, kappa))
        if not t:
            continue
        check_identity(A, B, C, t, j, k, g)
        if carrier(A, B, C, t, j, k, g) == 0:
            total += 1
            by_level[t] = by_level.get(t, 0)+1
    return total, max(by_level.values(), default=0), len(by_level)


def main():
    roots = range(2, 11)
    cases = [
        (1, 1, 1),
        (3, 2, 1),
        (1, 1, -1),
        (2, 1, -1),
        (1, 1, -2),
        (0, 2, 1),
    ]
    for kappa in (-5, 0, 3):
        for A, B, C in cases:
            total, max_level, levels = scan(A, B, C, kappa, roots)
            print((kappa, A, B, C), "rows", total,
                  "max-per-level", max_level, "levels", levels)

    for J, K, G in product(range(-3, 4), repeat=3):
        check_exceptional_factorization(B=1, r=1, t=2,
                                         J=J, K=K, G=G)
    print("quadratic norm identity and exceptional factorization: PASS")


if __name__ == "__main__":
    main()
