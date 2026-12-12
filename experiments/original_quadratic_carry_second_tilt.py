"""Finite algebra for the second tilted carry; not the asymptotic theorem."""
from math import gcd, isqrt


def centered(value, modulus):
    return (value + modulus // 2) % modulus - modulus // 2


def interpolate_three(x0, x1, x2, y0, y1, y2):
    """Integral coefficients of ell times the interpolant about x0."""
    d, e = x1 - x0, x2 - x0
    assert 0 < d < e
    ell = d * e * (e - d)
    a = d * (y2 - y0) - e * (y1 - y0)
    b = e * e * (y1 - y0) - d * d * (y2 - y0)
    c = ell * y0
    assert a * d * d + b * d + c == ell * y1
    assert a * e * e + b * e + c == ell * y2
    return ell, a, b, c


def modular_unwrap():
    modulus = 1_000_000_007
    total = 0
    for stride in (2, 3, 5, 7):
        for shift in (-31, 0, 27):
            for leading in (-9, 0, 5, 13):
                # Only a patterned set of actual hits is retained. The cubic
                # coordinate reduced beforehand may genuinely be signed.
                def p(j):
                    t = j - shift
                    ia = pow(stride * stride, -1, modulus)
                    ib = pow(stride, -1, modulus)
                    return (leading * ia * t * t - 2 * ib * t + 7) % modulus

                good = [shift + stride * t for t in range(-28, 29)
                        if (t % 7) not in (3, 4)]
                shots = sorted(zip(good, good[1:], good[2:]),
                               key=lambda z: z[2] - z[0])
                x0, x1, x2 = shots[0]
                low = [centered(p(i), modulus) for i in (x0, x1, x2)]
                ell, a, b, c = interpolate_three(x0, x1, x2, *low)
                height = max(abs(centered(p(i), modulus)) for i in good)
                for i in range(good[0], good[-1] + 1):
                    d = i - x0
                    unwrapped = a * d * d + b * d + c
                    assert abs(unwrapped) < modulus // 2
                    assert centered(ell * p(i), modulus) == unwrapped
                # More than sufficient absolute constant for this fixture.
                assert abs(a) * len(good) ** 2 <= 32 * ell * height
                total += 1
    return total


def composite_division():
    # In the actual proof each hit solves A*c = P(j) mod B. Restrict
    # first to one populated j residue mod gcd(A,B), not to an assumed
    # coefficientwise division of the original polynomial.
    A, B, g = 18, 6 * 1_000_003, 6
    assert gcd(A, B) == g
    j0 = 1
    p0, p1, p2 = -7, 1, 6
    assert gcd(p0, g) != g and gcd(p1, g) != g
    m0 = B // g
    inv = pow(A // g, -1, m0)
    assert (p0 + p1 * j0 + p2 * j0 * j0) % g == 0
    def original(j):
        return p0 + p1*j + p2*j*j
    def down(t):
        return inv * (original(j0 + g*t) // g) % m0
    x = (0, 3, 7)
    vals = [centered(down(t), m0) for t in x]
    ell, aa, bb, cc = interpolate_three(*x, *vals)
    assert (ell * p2 * g * g - A * aa) % B == 0
    for t in range(-7, 20):
        j = j0 + g*t
        assert (A * down(t) - original(j)) % B == 0
        assert (ell * down(t) - (aa*t*t + bb*t + cc)) % m0 == 0
    return 27


def physical_cubic():
    # A genuine affine one-slot witness: the complement varying root
    # is in another residue modulo the tester pitch. Chosen for exact
    # identities, not for the high-shell exponents in the theorem.
    a, b, c, delta = 1, 0, 2, 4
    r = 801
    hunit, vunit = 2, 2
    x10, x20, x30 = 2*r + 7, r + 8, r
    x4, y0 = x10, x10 + 2

    def f(x): return x**3 + c*x
    def linear(x): return 3*x*x + c
    def quadratic(x): return 3*x
    const = f(y0) - f(x20) + f(x30)
    A, B = a*delta, quadratic(r)
    assert gcd(B, delta) == gcd(linear(r), delta) == 1
    assert y0 % delta != r % delta
    hits = tuple(j for j in range(1, 43) if j != 2)
    adjusted = {}
    for j in hits:
        x1, x2, x3, y = x10 + 8*j, x20 + 4*j, x30 + 4*j, y0 + 8*j
        assert {x1, x2}.isdisjoint({x3, x4})
        assert f(y) - const == f(x1) + f(x2) - f(x3) - f(x4)
        slots = tuple((x-r)//delta for x in (x1, x2, x3, x4))
        h, q, cp = (sum(x**k for x in slots[:2]) -
                    sum(x**k for x in slots[2:]) for k in (1, 2, 3))
        assert h == vunit*j + 2
        residue = (f(y) - const - delta * linear(r) * h)//(delta**2)
        assert (f(y) - const - delta * linear(r) * h) % (delta**2) == 0
        assert residue == B*q + A*cp
        adjusted[j] = cp - hunit**3 * j**3
        assert (hunit*linear(y)-vunit*linear(r)) % delta == 0

    # Shift the adjusted polynomial's base to a genuine first hit.
    x0, x1, x2 = 3, 4, 5
    ell, aa, bb, cc = interpolate_three(x0, x1, x2,
                                        adjusted[x0], adjusted[x1], adjusted[x2])
    # Congruence transports from the first raw reference y0 to all y_j.
    kappa = 3*a*c-b*b
    for j in hits:
        d = j-x0
        assert aa*d*d+bb*d+cc == ell*adjusted[j]
        y = y0 + delta*hunit*j
        local_a = aa + 3*ell*hunit**3*j
        assert (ell*hunit*hunit*quadratic(y) - A*local_a) % B == 0
        jquot = (ell*hunit*hunit*quadratic(y) - A*local_a)//B
        target = ell*ell*hunit**3*(3*a*vunit*linear(r)-kappa*hunit)
        assert (B*B*jquot*jquot - target) % delta == 0
    return len(hits)


def small_square_line():
    # Rational line square receiver; there is no supposition that the
    # vertical coordinates on an affine line are consecutively spaced.
    points = [(v, s*s) for s in range(-400, 401)
              if (s*s-1) % 7 == 0 and 0 <= (v := (s*s-1)//7) < 900]
    points = set(points)
    assert len(points) <= 4 * isqrt(900)
    for v, square in points:
        assert square == 7*v + 1 and isqrt(square)**2 == square
    return len(points)


if __name__ == "__main__":
    print("nearby triple lifts:", modular_unwrap())
    print("gcd-restricted residue hits:", composite_division())
    print("genuine cubic word hits:", physical_cubic())
    print("rational-line square positions:", small_square_line())
