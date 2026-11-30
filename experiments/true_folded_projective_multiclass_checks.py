"""Exact examples for the native projective class/completion argument."""

from itertools import combinations



def check_native_swap():
    x, y = (220, 425, 31, 341), (10, 75, 486, 446)
    p, q = 5, 7
    assert tuple(z % p for z in x) == tuple(z % p for z in y) == (0, 0, 1, 1)
    vals = []
    for a, b, c, d in (x, y):
        for w in (a - b, d - c):
            assert w % p == 0 and w % (p * p)
        for w in (a - c, d - b):
            assert w % q == 0 and w % (q * q)
        assert (a * a - b * b) % q
        A, B = a + d, b + c
        assert (A - B) % (p * q) == 0 and (A * B) % q
        D = a**3 + d**3 - b**3 - c**3
        C = A**3 - B**3
        N = 3 * (A * (d - a) ** 2 - B * (b - c) ** 2)
        assert D and C and N and C + N == 4 * D
        # Two nonproportional lines, each with both coefficients nonzero.
        L1, L2 = A + 2 * B, 2 * A + B
        vals.append((D, C, (A*A + A*B + B*B) * L1 * L2, A * B * L1 * L2))
    u, v = vals
    assert u[0] == v[0] == -26495595
    assert u[1] == -v[1] != 0  # genuinely different rational square classes
    assert u[2:] == v[2:]  # both two-line products agree exactly
    a, b, c, d = x
    a1, b1, c1, d1 = y
    left, right = (a, d, b1, c1), (a1, d1, b, c)
    assert len(set(left + right)) == 8 and sum(left) != sum(right)
    for power in (1, 2):
        assert {v**power + w**power for v, w in combinations(left, 2)}.isdisjoint(
            v**power + w**power for v, w in combinations(right, 2)
        )
    cubes = {v**3 for v in range(2 * max(left + right))}
    assert all(
        sum(v**3 for v in triple) not in cubes
        for side in (left, right)
        for triple in combinations(side, 3)
    )


def mul(a, b):
    # Coordinates relative to 1, omega with omega^2+omega+1=0.
    x, y = a
    u, v = b
    return x*u-y*v, x*v+y*u-y*v


def power(a, m):
    z = (1, 0)
    for _ in range(m):
        z = mul(z, a)
    return z


def check_affine_digits_and_elimination():
    for m in (2, 3, 4):
        for prime in (5, 7, 11, 13, 19, 31):
            for gam in ((1, 0), (1, 1), (3, 2), (2, -4)):
                if (gam[0]**2-gam[0]*gam[1]+gam[1]**2) % prime == 0:
                    continue
                # All projective roots of the actual I-J power form.
                directions = [(u, 1) for u in range(prime)] + [(1, 0)]
                roots = []
                for dirn in directions:
                    v = mul(gam, power(dirn, m))
                    if sum(v) % prime == 0:
                        roots.append(dirn)
                assert len(roots) <= m
                for x in range(prime):
                    for y in range(prime):
                        if x == y == 0:
                            continue
                        i, minus_j = mul(gam, power((x, y), m))
                        expected = (x * pow(y, -1, prime) % prime, 1) if y else (1, 0)
                        assert ((i + minus_j) % prime == 0) == (expected in roots)
    for z in range(-15, 16):
        for w in range(-15, 16):
            u = z + w
            a, b = z**2, w**2
            assert u**4 - 2 * (a + b) * u**2 + (a - b)**2 == 0
            a, b = z**3, w**3
            assert (u**3-a-b)**3 - 27*a*b*u**3 == 0  # monic degree 9


if __name__ == "__main__":
    check_native_swap()
    check_affine_digits_and_elimination()
    print("True off-class native fixture, projective digits and degree-4/9 elimination passed.")
