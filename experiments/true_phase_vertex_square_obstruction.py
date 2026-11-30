"""Finite checks of an ideal chirp and its actual pure-cube CRT graph."""
from cmath import exp
from math import isqrt, pi


def is_prime(p):
    return p > 1 and all(p % d for d in range(2, isqrt(p) + 1))


def phase(r, q):
    return exp(2j * pi * (r % q) / q)


def trace_formula(U):
    p, q = len(U), len(U[0])
    gr = sum(abs(sum(U[r][s] * U[t][s].conjugate()
                     for s in range(q))) ** 2
             for r in range(p) for t in range(p))
    rows = sum(sum(abs(z) ** 2 for z in row) ** 2 for row in U)
    cols = sum(sum(abs(U[r][s]) ** 2 for r in range(p)) ** 2
               for s in range(q))
    return 2 * gr - 2 * (rows + cols) + 2 * sum(
        abs(z) ** 4 for row in U for z in row)


def direct_simple_trace(U):
    p, q = len(U), len(U[0])
    return 2 * sum(
        U[r][s] * U[t][s].conjugate() * U[t][u] * U[r][u].conjugate()
        for r in range(p) for t in range(p) if r != t
        for s in range(q) for u in range(q) if s != u
    )


def crt(rs, ps):
    m = 1
    for p in ps:
        m *= p
    return sum(r * (m // p) * pow(m // p, -1, p)
               for r, p in zip(rs, ps)) % m


def run(p, q, ell, d, check_direct=False):
    assert all(is_prime(j) for j in (p, q, ell))
    assert p < q < ell and ell % 3 == 2
    n, modulus = d * p * q, p * q * ell
    m = n * n
    inv_cube = pow(3, -1, ell - 1)
    inv4 = pow(4, -1, q)
    ideal, actual = [], []
    roots = set()
    for r in range(p):
        ir, ar = [], []
        for s in range(q):
            residue = (s*s + r*s + inv4*r*r) % q
            nearest = ((2 * ell * residue + q) // (2 * q)) % ell
            u = pow(nearest, inv_cube, ell)
            x = crt((r, s, u), (p, q, ell))
            x += ((m // 2 - x + modulus - 1) // modulus) * modulus
            cell = [x + j * modulus for j in range(d)]
            assert all(m // 2 <= y <= m and y % p == r and y % q == s
                       and pow(y, 3, ell) == nearest for y in cell)
            roots.update(cell)
            ir.append(d * phase(residue, q))
            ar.append(sum(phase(pow(y, 3, ell), ell) for y in cell))
        ideal.append(ir)
        actual.append(ar)
    assert len(roots) == n
    target = -2 * p * q * (p - 1) * d ** 4
    ti, ta = trace_formula(ideal), trace_formula(actual)
    assert abs(ti - target) <= 1e-8 * abs(target)
    assert ta < 0
    if check_direct:
        assert abs(direct_simple_trace(ideal) - ti) <= 1e-8 * abs(ti)
        assert abs(direct_simple_trace(actual) - ta) <= 1e-8 * abs(ta)
    amp = abs(sum(z for row in actual for z in row))
    assert abs(amp - d * p * q**0.5) <= 0.1 * d * p * q**0.5
    print(f"p={p}, q={q}, ell={ell}, n={n}, ideal={ti:.2f}, actual={ta:.2f}")


if __name__ == "__main__":
    run(7, 11, 101, 4, check_direct=True)
    run(13, 17, 263, 8, check_direct=True)
    run(31, 37, 1013, 20)
