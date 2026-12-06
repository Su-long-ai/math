"""Exact regression for the two-slope quadratic-norm receiver.

This checks the integer identity and the reducible zero-norm exception.
The finite scans are diagnostics only; the ideal-divisor/unit argument is
the asymptotic proof in notes/original-two-slope-norm-receiver.md.
"""
from itertools import product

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


def check_variable_bidegree_discriminants():
    # A genuinely variable-coefficient bidegree-(2,2) carrier with both
    # boundary lines. Choose one actual signed cubic row and tune alpha so
    # that it lies on the carrier; then check both normalized discriminants.
    kappa = 0
    x, y, u, v = 2, 1, 3, 1
    j, k = x-y, u-v
    g = f(x, kappa)-f(y, kappa)
    t = g-(f(u, kappa)-f(v, kappa))
    A1, A2 = g//j, (g-t)//k
    assert j*A1 == g and k*A2 == g-t

    alpha = -(1+A1)*A2 - 2*j - A1 - (3*A1+j)*k

    def F(J, K, G):
        return ((G-t)*(J+G) + K*J*(alpha+2*J+G)
                + K*K*J*(3*G+J))

    assert F(j, k, g) == 0
    a1, b1, c1 = 1+A1, alpha+2*j+A1, 3*A1+j
    assert F(j,k,g) == j*k*(a1*A2+b1+c1*k)
    disc1 = b1*b1-4*a1*c1*(g-t)
    assert disc1 == (b1+2*c1*k)**2

    # F^sharp(J',K',G') = F(K',J',G'+t).
    b2 = (g-t) + k*(alpha+(g-t)+t) + 3*k*k*((g-t)+t)
    c2 = 2+k
    a2 = A2
    assert F(k,j,g) == 0
    assert F(k,j,g) == j*k*(a2*A1+b2+c2*j)
    disc2 = b2*b2-4*a2*c2*g
    assert disc2 == (b2+2*c2*j)**2


if __name__ == "__main__":
    main()
    check_variable_bidegree_discriminants()
    print("variable-coefficient paired discriminants: PASS")
