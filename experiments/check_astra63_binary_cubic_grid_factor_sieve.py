"""Exact finite checks for homogeneous raw binary cubic digits."""
from collections import Counter
from itertools import combinations_with_replacement, product
from math import factorial, gcd


def co(f, u, v):
    a, b, c, d = f
    return (a*u**3+b*u**2+c*u+d,
            v*(3*a*u*u+2*b*u+c),
            v*v*(3*a*u+b),
            a*v**3)


def plus(x, y):
    return tuple(a+b for a, b in zip(x, y))


def minus(x, y):
    return tuple(a-b for a, b in zip(x, y))


def scalar(c, d):
    return sum(x*d**j for j, x in enumerate(c))


def at(c, s, t):
    return sum(x*s**(3-j)*t**j for j, x in enumerate(c))


def moments(grid, f, pitch, step1=1, divisor=1):
    ps = [co(f, *x) for x in grid]
    assert len(set(step1*u + pitch*v for u, v in grid)) == len(grid)
    actual_moments = []
    for k in (2, 3, 4):
        vals = Counter()
        for idx in combinations_with_replacement(range(len(grid)), k):
            mult = factorial(k)
            for z in Counter(idx).values():
                mult //= factorial(z)
            b = tuple(sum(ps[i][j] for i in idx) for j in range(4))
            vals[b] += mult
        assert sum(vals.values()) == len(grid)**k
        actual_moments.append(sum(z*z for z in vals.values()))
    sums = {}
    for b, count in vals.items():
        s = sum(b[j]*step1**(3-j)*pitch**j for j in range(4))
        sums.setdefault(s, Counter())[b] += count
    exact_scalar = sum(sum(cc.values())**2 for cc in sums.values())
    defects = set()
    for cc in sums.values():
        for b, b2 in product(cc, repeat=2):
            v = minus(b, b2)
            defects.add(v)
            assert all(a % divisor == 0 for a in v)
            vi = tuple(a//divisor for a in v)
            for j in range(3):
                assert sum(vi[i]*step1**(3-i)*pitch**i for i in range(j + 1)) % pitch**(j+1) == 0
            assert vi[3] == -sum(vi[j]*step1**(3-j)*pitch**j for j in range(3))//pitch**3
    print(f"roots={len(grid)} pitch={pitch} binary T4/T6/T8={actual_moments}, "
          f"scalar exact T8={exact_scalar}, true coefficient defects={len(defects)}")


def factor_checks(f):
    support = [(u, v) for u in range(-2, 3) for v in range(1, 4)]
    domain = set(support)
    checks = [0, 0, 0]
    for x, y in product(support, repeat=2):
        h = minus(y, x)
        if h == (0, 0):
            continue
        g = gcd(*h)
        direction = (h[1]//g, -h[0]//g)
        first = minus(co(f, *y), co(f, *x))
        assert at(first, *direction) == 0
        checks[1 if direction[0] == 0 else 0] += 1
        for z in support:
            k = minus(z, x)
            w = plus(y, k)
            if k == (0, 0) or w not in domain:
                continue
            second = plus(minus(co(f, *x), co(f, *y)), minus(co(f, *w), co(f, *z)))
            assert second != (0, 0, 0, 0) 
            assert at(second, *direction) == at(second, k[1], -k[0]) == 0
            checks[2] += 1
    assert min(checks) > 0
    print("finite genuine integer first factors, axes at infinity, second total:", checks)


if __name__ == "__main__":
    for f in [(1, 0, 0, 0), (1, 0, 2, 0), (-2, 5, -3, 11)]:
        factor_checks(f)
        for u, v, pitch in [(4, 4, 9), (4, 4, 39), (5, 4, 65)]:
            grid = [(a, b) for a, b in product(range(1, u+1), range(1, v+1))
                    if (a+b) % 5 != 0 or pitch != 39]
            moments(grid, f, pitch)

    # Primitive generators, neither equal to 1.
    moments(list(product(range(1, 5), range(1, 5))), (1, 0, 0, 0), 41, step1=39)
    # Growing-denominator rational anchor exercise with exact q divisibility.
    f = (1, 3, -2, 5)
    q, p, D, U = 7, 3, 103, 4
    t = (p*D+q//2)//q
    delta = q*t-p*D
    assert abs(delta) <= q*U
    fq = (f[0], q*f[1], q*q*f[2], q**3*f[3])
    gridp = []
    for u, v in product(range(1, U + 1), range(1, U + 1)):
        x = t+u+D*v
        a, b = q*u+delta, q*v+p
        assert a+D*b == q*x
        assert scalar(co(fq, a, b), D) == q**3*co(f, x, 0)[0]
        gridp.append((a, b))
    moments(gridp, fq, D, divisor=q)
