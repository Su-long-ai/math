"""Exact finite checks for real quotient-chart cubes; not an asymptotic test."""
from fractions import Fraction
from itertools import product
from math import factorial, prod


def floor(x):
    return x.numerator // x.denominator


def alternating(values, rank):
    return sum((-1) ** (rank - sum(bits)) * y for bits, y in values.items())


def inspect(q, base, deltas, degree, digits, p, c, f, lead, flead,
            modulus=257, debug=True):
    vertices = list(product((0, 1), repeat=len(deltas)))
    tt = {z: base + sum(u * h for u, h in zip(z, deltas)) for z in vertices}
    zz = {z: tuple(d(tt[z]) for d in digits) for z in vertices}
    zero = vertices[0]
    unit_vectors = [tuple(int(i == j) for i in range(len(deltas)))
                    for j in range(len(deltas))]
    unit_digital_shift = [tuple((a - b) % modulus for a, b in zip(zz[u], zz[zero]))
                          for u in unit_vectors]
    is_cube = all(
        all((zz[z][l] - zz[zero][l] -
             sum(z[i] * unit_digital_shift[i][l] for i in range(len(deltas)))) % modulus == 0
            for l in range(len(digits)))
        for z in vertices
    )
    if not is_cube:
        return None
    xx = {z: p(tt[z]) + sum(b * v for b, v in zip(c, zz[z])) for z in vertices}
    assert len(deltas) == 3 * degree and all(deltas)
    assert alternating(xx, len(deltas)) == 0
    assert alternating({z: x*x for z, x in xx.items()}, len(deltas)) == 0
    result = alternating({z: f(x) for z, x in xx.items()}, len(deltas))
    assert result == flead * lead**3 * factorial(len(deltas)) * q**len(deltas) * prod(deltas)
    assert result and result % (q ** len(deltas)) == 0
    if debug:
        # Enumerate the actual d-faces and confirm the lift without using the
        # final polynomial score identity. Distinct accepted cube vertices
        # are not assumed to have distinct path sums.
        from itertools import combinations
        for axes in combinations(range(len(deltas)), degree):
            free = [i for i in range(len(deltas)) if i not in axes]
            for outside in product((0, 1), repeat=len(free)):
                dv = [0] * len(digits)
                for inp in product((0, 1), repeat=degree):
                    z = [0] * len(deltas)
                    for i, t in zip(axes, inp):
                        z[i] = t
                    for i, t in zip(free, outside):
                        z[i] = t
                    for i, v in enumerate(zz[tuple(z)]):
                        dv[i] += (-1) ** (degree-sum(inp)) * v
                assert not any(dv)
    return result


def integer_fixture():
    # An exact classical Erdős–Turán formula, and a choice of independent q
    # with no q condition imposed on the defining odd prime.
    p = 1_000_003
    j0 = (p - 1) // 2
    assert p % 4 == 3
    found = []
    for q in (2, 3, 5, 7, 11, 17, 29):
        j = lambda t: j0 + q*t
        polynomial = lambda t: j(t)**2 + 2*p*j(t)
        digit = lambda t: j(t)**2//p
        for ds in ((-2, 1, 3, 1, 2, 1), (3, 1, 2, 1, 2, 3)):
            found.append(inspect(q, 6, ds, 2, (digit,), polynomial, (-p,),
                                 lambda x: x**3 + 2*x, 1, 1))
    assert None not in found
    assert len(set(found)) == 14 and max(found) > 0 > min(found)
    return len(found)


def mixed_digit_fixtures():
    # Two genuinely varying floor words and both d=2 and d=3. Their
    # denominator / sign choices intentionally differ. Within a single
    # chart their actual expressions remain within a bounded error of
    # their affine tangents as in the proof.
    n = 10**8
    results = []
    rejected = 0
    for d, q in product((2, 3), (3, 7, 11, 17, 19)):
        j0 = 3409
        j = lambda t: j0 + q*t
        v1 = lambda t: floor(Fraction(11*j(t),7) + Fraction((j(t)-j0)**2,100*n) + Fraction(1,20))
        v2 = lambda t: floor(Fraction(-5*j(t),3) - Fraction((j(t)-j0)**2,100*n) + Fraction(1,13))
        pol = lambda t: 13*j(t)**d - 17*j(t) + 3
        f = lambda x: -7*x**3 + 3*x*x - 2*x + 5
        step_word = (21, -21, 42, 21, -21, 21, 21, -42, 21)[:3*d]
        ds = step_word
        out = inspect(q, 110, ds, d, (v1, v2), pol, (310, -73), f, 13, -7)
        assert out is not None
        assert v1(110) != v1(131) and v2(110) != v2(131)
        results.append(out)
        # Any rejected cube is only evidence of the precise digit
        # qualification. For one q either denominator can divide q,
        # but they never both do here.
        for base in range(50, 55):
            bad = inspect(q, base, (1,)* (3*d), d, (v1, v2), pol, (310, -73), f, 13, -7)
            rejected += bad is None
    assert len(set(results)) == 10 and rejected >= 20
    return len(results), rejected


if __name__ == "__main__":
    classic = integer_fixture()
    mixed, rejected = mixed_digit_fixtures()
    print(dict(real_classical_curved_cubes=classic,
               exactly_lifted_two_digit_cubes=mixed,
               excluded_wrong_digit_cubes=rejected,
               exact_first_two_raw_moments=True,
               exact_signed_top_and_selected_q_power=True))
