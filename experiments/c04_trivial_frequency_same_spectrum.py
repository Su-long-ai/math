"""Exact regression for C04 checkpoint 39."""

from cmath import exp, pi


def fourier_sum(p: int, xi: int) -> complex:
    return sum(exp(2j * pi * xi * x / p) for x in range(p))


def check(p: int) -> None:
    vals = [fourier_sum(p, xi) for xi in range(p)]
    avg4 = sum(abs(z) ** 4 for z in vals) / p
    avg8 = sum(abs(z) ** 8 for z in vals) / p

    assert round(avg4) == p ** 3
    assert round(avg8) == p ** 7
    assert round(avg8 / (avg4 * avg4)) == p

    for x in range(p):
        for h in range(p):
            ys = [y for y in range(p) if (x - y) % p == h]
            assert len(ys) == 1

    nontrivial8 = sum(abs(vals[xi]) ** 8 for xi in range(1, p)) / p
    assert abs(nontrivial8) < 1e-6


if __name__ == "__main__":
    for prime in (5, 7, 11, 13, 17):
        check(prime)
    print("PASS: zero-mode factor-p obstruction verified")
