"""Exact local cube symbols for the signed triple in Q(zeta_3).

No inference about the sparse cube-collision mean is made by this finite check.
Exponents use the tame convention (r0^v(L) L0^-v(r))^((#k-1)/3).
"""
from itertools import product

ONE = (1, 0)
ZETA = (0, 1)
PI = (1, -1)
EXTRA_UNIT = (1, -3)
BASIS = (PI, ZETA, (2, 0), EXTRA_UNIT)
EXPECTED = (
    (0, 0, 1, 0),
    (0, 0, 2, 2),
    (2, 1, 0, 0),
    (0, 1, 0, 0),
)


def multiply(x, y):
    a, b = x
    c, d = y
    return (a*c-b*d, a*d+b*c-b*d)


def power(x, n, p=None):
    out = ONE
    if p is not None:
        mul = lambda x, y: tuple(u % p for u in multiply(x, y))
    else:
        mul = multiply
    while n:
        if n & 1:
            out = mul(out, x)
        x = mul(x, x)
        n //= 2
    return out


def key5(x):
    a, b = x
    return (a % 9, (a+b) % 27)


def fromkey(k):
    a, total = k
    return a, total-a


def wild_unit_table():
    residues = [fromkey((a, s)) for a, s in product(range(9), range(27)) if s % 3]
    cubes = {key5(power(v, 3)) for v in residues}
    assert len(residues) == 162 and len(cubes) == 6
    table = {}
    for exponents in product(range(3), repeat=3):
        value = ONE
        for u, n in zip(BASIS[1:], exponents):
            value = multiply(value, power(u, n))
        for cu in cubes:
            k = key5(multiply(value, fromkey(cu)))
            assert k not in table
            table[k] = exponents
    assert len(table) == 162
    return table


UNIT_COORDS = wild_unit_table()


def rational_valuation(n, p):
    assert n
    v = 0
    while n % p == 0:
        v += 1
        n //= p
    return v, n


def primitive_at_3(x):
    a, b = x
    assert a or b
    while (a+b) % 3 == 0:
        a, b = (2*a-b)//3, (a+b)//3
    return (a, b)


def wild_ratio_coords(x, y):
    # Rational conjugation of x+zeta*y is x+zeta^2*y.
    n = primitive_at_3((x, y))
    d = primitive_at_3((x-y, -y))
    assert key5(d)[1] % 3
    q = next(v for v in UNIT_COORDS if key5(multiply(fromkey(v), d)) == key5(n))
    return (0,) + UNIT_COORDS[q]


def wild_exponent(x, y, L):
    b, u = rational_valuation(L, 3)
    ell = {1: 0, 8: 0, 2: 1, 7: 1, 4: 2, 5: 2}[u % 9]
    a, beta, _gamma, delta = wild_ratio_coords(x, y)
    return (ell*(a + 2*beta) + 2*b*delta) % 3


def inert_valuation(x, p):
    a, b = x
    assert a or b
    v = 0
    while a % p == b % p == 0:
        v += 1
        a //= p
        b //= p
    return v, (a % p, b % p)


def split_valuation(x, p, t):
    a, b = x
    assert a or b
    v, mod = 0, p
    while (a+b*t) % mod == 0:
        # Lift t, the chosen reduction of zeta_3, from mod to its next power.
        digit = -(t*t+t+1)//mod * pow(2*t+1, -1, p) % p
        t += digit*mod
        mod *= p
        v += 1
    return v, ((a+b*t)//(mod//p)) % p


def tame_terms(n, d, L, p):
    """Tame exponents at the one or two places over p != 3."""
    if p % 3 == 2:
        nf = p*p
        vn, un = inert_valuation(n, p)
        vd, ud = inert_valuation(d, p)
        b, ul = inert_valuation(L, p)
        r0 = multiply(un, power(ud, nf-2, p))
        a = vn-vd
        arg = multiply(power(r0, b % (nf-1), p), power(ul, -a % (nf-1), p))
        out = power(arg, (nf-1)//3, p)
        return (next(e for e in range(3) if out == power(ZETA, e, p)),)
    terms = []
    for t in (s for s in range(1, p) if (s*s+s+1) % p == 0):
        vn, un = split_valuation(n, p, t)
        vd, ud = split_valuation(d, p, t)
        b, ul = split_valuation(L, p, t)
        a = vn-vd
        r0 = un*pow(ud, -1, p) % p
        out = pow(pow(r0, b, p)*pow(ul, -a, p), (p-1)//3, p)
        terms.append(next(e for e in range(3) if pow(t, e, p) == out))
    assert len(terms) == 2
    return tuple(terms)


def prime_divisors(n):
    n = abs(n)
    p = 2
    while p*p <= n:
        if n % p == 0:
            yield p
            while n % p == 0:
                n //= p
        p += 1
    if n > 1:
        yield n


def triple_symbols(x, y, z):
    L = x**3+y**3+z**3
    if L == 0 or (x == 0 and y == 0):
        return None
    n, d = (x, y), (x-y, -y)
    terms = {}
    for p in prime_divisors(L):
        if p == 3:
            continue
        values = tame_terms(n, d, (L, 0), p)
        if len(values) == 2:
            assert values[0] == values[1]
        if rational_valuation(L, p)[0] % 3 == 0:
            assert not any(values)
        terms[p] = values
    # Also check all possibly appearing non-active primes from the norm of r.
    Nr = x*x-x*y+y*y
    for p in prime_divisors(Nr):
        if p != 3 and p not in terms:
            assert not any(tame_terms(n, d, (L, 0), p))
    wild = wild_exponent(x, y, L)
    assert (wild + sum(sum(v) for v in terms.values())) % 3 == 0
    return L, wild, terms


def check():
    read_matrix = tuple(
        tuple((-sum(tame_terms(x, ONE, y, 2)+tame_terms(x, ONE, y, 13))) % 3
              for y in BASIS)
        for x in BASIS
    )
    assert read_matrix == EXPECTED
    for x, y in product(range(1, 27, 3), repeat=2):
        assert (wild_exponent(x, y, 3) == 0) == (x % 9 == y % 9)
    examples = []
    for x, y, z in product(range(1, 8), range(1, 8), range(-8, 0)):
        if len({x, y, -z}) != 3:
            continue
        result = triple_symbols(x, y, z)
        if result is not None and result[1] and any(any(v) for v in result[2].values()):
            examples.append(((x,y,z), result))
    assert examples
    print("Wild matrix, finite Cassels congruence, tame split pairs, and signed reciprocity checked.")
    print("Example with nontrivial wild and tame contributions:", examples[0])


if __name__ == "__main__":
    check()
