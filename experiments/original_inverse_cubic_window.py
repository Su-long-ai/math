"""Regression for inverse-cubic-window entropy transport (not a proof)."""
from collections import Counter
from fractions import Fraction as F
from math import comb, factorial


def cube_root(z):
    hi = 1 << ((z.bit_length() + 2) // 3)
    lo = 0
    while hi - lo > 1:
        t = (lo + hi) // 2
        if t**3 <= z:
            lo = t
        else:
            hi = t
    return lo


def v3(z):
    assert z
    r = 0
    while z % 3 == 0:
        z //= 3
        r += 1
    return r


def numerator(j, k):
    # 3^j j! [z^j] P_k(z)^3
    p = [1]
    for i in range(k):
        p.append(p[-1] * (1 - 3 * i))
    return sum(comb(j, u) * comb(j-u, v) * p[u] * p[v] * p[j-u-v]
               for u in range(k+1) for v in range(max(0, j-u-k), min(j-u, k)+1))


def validate_jets():
    count = 0
    for j in (3, 9, 27, 81, 243):
        weights = [0] * j
        p = [1]
        for i in range(j-1):
            p.append(p[-1] * (1 - 3*i))
        one_carry = set()
        for u in range(j):
            for v in range(max(0, 1-u), j-u+1):
                w = j-u-v
                if max(u, v, w) >= j:
                    continue
                mult = comb(j, u) * comb(j-u, v)
                if v3(mult) == 1:
                    one_carry.add(tuple(sorted((u, v, w))))
                weights[max(u, v, w)] += mult * p[u]*p[v]*p[w]
        assert one_carry == {(j//3,)*3, (0, j//3, 2*j//3)}
        total = 0
        for k, weight in enumerate(weights):
            total += weight
            if k < j//3:
                assert total == 0
            else:
                assert total % 9 == 6
                if j <= 27:
                    assert total == numerator(j, k)
                count += 1
    print('PASS nonzero physical jets', count, 'cutoffs through k=242')


def true_cube(k, j, last):
    # B, M chosen so each separate Taylor term is integral.
    d0 = 2**(k+4)
    B = 3**(2*k) * d0 * factorial(k) * 10**(2*k+9)
    M = B**(2*k+1)
    Q = 2*M*M
    ds = [i+1 for i in range(j-1)] + [last]
    xs = []
    hs = []
    h_base = M//2
    steps = [h_base*d//B**2 for d in ds]
    for mask in range(1 << j):
        s = sum(d for i, d in enumerate(ds) if mask >> i & 1)
        h = h_base + h_base*s//B**2
        term = F(M)
        val = term
        for r in range(k):
            term *= F((1-3*r)*s, 3*(r+1)*B**2)
            assert term.denominator == 1
            val += term
        x = int(val)+1
        assert x % d0 == 1
        assert (2*x-3)**3 <= 8*Q*h < (2*x-1)**3
        xs.append(x)
        hs.append(x**3//Q)
        assert hs[-1] == 1 + h_base + sum(d for i, d in enumerate(steps) if mask >> i & 1)

    def top(vals):
        return sum((-1)**(j-t.bit_count())*v for t, v in enumerate(vals))

    assert top(hs) == 0 and top(xs) == 0
    real = top([x**3 for x in xs])
    # Using M/2 instead of M/2+1 for this comparison changes only a bounded lift error.
    lead = F(M**3*numerator(j, k), 3**j * B**(2*j))
    for d in ds:
        lead *= d
    assert lead and real and abs(real-lead)*10**6 < abs(lead)
    return real


def positive_control():
    n = 42
    X = range(n, 2*n)
    Y = [x**3 for x in X]
    H = [y//(n*n) for y in Y]
    assert len(set(H)) == n and len({a+b for a in H for b in H}) <= 14*n
    pairs = Counter(y+z for y in Y for z in Y)
    quads = Counter()
    for a, u in pairs.items():
        for b, v in pairs.items():
            quads[a+b] += u*v
    T = sum(c*c for c in quads.values())
    assert 28*T >= n**5 and len(quads) <= 28*n**3
    print('PASS true interval', n, 'T8', T, 'four-score support', len(quads))

    n = 500
    M = n*n
    X = [cube_root(M**3 + i*(M**3//n)) for i in range(n)]
    H = [x**3//(M*M) for x in X]
    assert max(abs(h-M-i*n) for i, h in enumerate(H)) <= 5
    assert min(y-x for x, y in zip(X, X[1:])) >= n//5
    assert len({a+b for a in H for b in H}) <= 22*n
    print('PASS sparse rounded inverse', n, 'H+H', len({a+b for a in H for b in H}))


def main():
    validate_jets()
    for j in (3, 9):
        for k in range(j//3, j):
            a, b = [true_cube(k, j, u) for u in (41, 59)]
            assert abs(b-a)*5 > abs(a)
    print('PASS actual common-residue true-root cubes k=1..8, orders 3 and 9')
    positive_control()


if __name__ == "__main__":
    main()
