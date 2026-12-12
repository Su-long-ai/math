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



def rotated_residue_fixtures():
    # Known prime, so the modular inverse and the genuine index
    # permutation are exact. The coefficient r is on a large scale,
    # not a least nonresidue. The synthetic q is fixed independently.
    p = (1 << 61) - 1
    q, u, r = 2, (p + 1) // 2, 1 << 36
    bc = (p - 1) // 2
    signs = []
    for d in (2, 3, 4, 5):
        a = r * pow(pow(u, d, p), -1, p) % p
        b = bc * pow(u, -1, p) % p
        de = 3*d
        ds = tuple(-1 if i % 2 else 1 for i in range(de))
        base = sum(h == -1 for h in ds)
        pt = lambda t: r*(q*t)**d + bc*(q*t) + 7
        poly = lambda t: pt(t) + 2*p*u*q*t
        dd = (lambda t: (u*q*t)//p, lambda t: pt(t)//p)
        for t in range(de+1):
            j = (u*q*t) % p
            original = 2*p*j + (a*j**d+b*j+7) % p
            assert original == poly(t) - 2*p*p*dd[0](t) - p*dd[1](t)
        true = inspect(q, base, ds, d, dd, poly, (-2*p*p,-p),
                       lambda x: -3*x**3 + 2*x*x + x + 1, r, -3, debug=False)
        assert true is not None and true % (r**3 * q**de) == 0
        signs.append(true > 0)
    assert any(signs) and not all(signs)
    return len(signs)


def coprime_not_needed_fixture():
    r, q, k = 6, 10, 6
    base, skinny = r**3, q**k
    modulus = base*skinny
    assert base % 2 == skinny % 2 == 0
    early = tuple(range(0, base, 5))
    deep = (0, 1, 10, 37, 67, 88, 2*skinny+89)
    # The large fibre is Y0 and the early representatives, in the
    # same actual Y, are sent to 2Y by addition, not assumed in Y.
    a0 = 51
    Y0 = {a0+base*t for t in deep}
    yy = set(early) | Y0
    sums = {y+x for y,x in product(early,Y0)}
    assert all(i in yy for i in early) and Y0 <= yy
    assert len({s % modulus for s in sums}) == len(early)*len(deep)
    translations = {s+j*modulus for s,j in product(sums, range(-4,5))}
    assert len(translations) == len(early)*len(deep)*9
    return len(sums)

if __name__ == "__main__":
    classic = integer_fixture()
    mixed, rejected = mixed_digit_fixtures()
    print(dict(rotated_real_polynomial_cubes=rotated_residue_fixtures(),
               noncoprime_mixed_modulus_representatives=coprime_not_needed_fixture(),
               real_classical_curved_cubes=classic,
               exactly_lifted_two_digit_cubes=mixed,
               excluded_wrong_digit_cubes=rejected,
               exact_first_two_raw_moments=True,
               exact_signed_top_and_selected_q_power=True))
