#!/usr/bin/env python3
"""Exact regressions for C02 checkpoint 10.

Checks:
  * B01 exact-line recovery of the two chord gaps from (k,m,U,h);
  * the depressed-cubic binary norm identity at fixed exact level;
  * equivalence of homogeneous norm and the cubic resonance polynomial;
  * the resonance polynomial is genuinely cubic.

No external dependencies.
"""

from itertools import product


def P(x, kappa):
    return x**3 + kappa * x


def resonance_poly(h, p, t, k, m, U, kappa):
    a = p * U - m * h
    b = p * U - k * h
    return (
        h * (a*a + a*b + b*b + 4*kappa*(k-m)*(k-m))
        - 4*t*(k-m)*(k-m)
    )


def check_one(A, B, C, D, p, k, m, kappa):
    if k == m:
        return
    j = A - B
    r = C - D
    if j == 0 or r == 0:
        return
    h = j - r
    carry = k*j - m*r
    if carry % p:
        return
    U = carry // p
    t = P(A, kappa) - P(B, kappa) - P(C, kappa) + P(D, kappa)

    # Exact-line recovery.
    assert (p*U - k*h) % (k-m) == 0
    assert (p*U - m*h) % (k-m) == 0
    rr = (p*U - k*h) // (k-m)
    jj = (p*U - m*h) // (k-m)
    assert (jj, rr) == (j, r)

    # Binary quadratic norm identity.
    S = A + B
    T = C + D
    K_h = 4*t - j*(j*j + 4*kappa) + r*(r*r + 4*kappa)
    assert 3*j*S*S - 3*r*T*T == K_h

    # Homogeneous norm iff cubic resonance polynomial vanishes.
    R_h = resonance_poly(h, p, t, k, m, U, kappa)
    assert R_h == (k-m)*(k-m) * (-K_h)


def check_genuine_cubic():
    # Third finite difference of R(h) equals 6 times the leading
    # coefficient m^2+mk+k^2.
    for p, t, k, m, U, kappa in [
        (101, 7, 1, 2, -3, 0),
        (103, -11, 2, 5, 4, 7),
        (107, 19, -3, 4, 2, -5),
        (109, 23, 5, -2, -1, 3),
    ]:
        vals = [resonance_poly(h, p, t, k, m, U, kappa)
                for h in range(4)]
        third = vals[3] - 3*vals[2] + 3*vals[1] - vals[0]
        assert third == 6*(m*m + m*k + k*k)
        assert m*m + m*k + k*k > 0


def main():
    # Exhaustive small physical records.  We use small p only to exercise
    # many integral exact-line lifts; the identities are over Z.
    tested = 0
    for p, kappa in [(5, 0), (7, 2), (11, -3)]:
        roots = range(1, 9)
        for k, m in product(range(-3, 4), repeat=2):
            if k == 0 or m == 0 or k == m:
                continue
            for A, B, C, D in product(roots, repeat=4):
                j = A-B
                r = C-D
                if j == 0 or r == 0:
                    continue
                if (k*j-m*r) % p:
                    continue
                check_one(A, B, C, D, p, k, m, kappa)
                tested += 1

    assert tested > 1000
    check_genuine_cubic()
    print(f"C02 exact-line defect regressions: PASS ({tested} records)")


if __name__ == "__main__":
    main()
