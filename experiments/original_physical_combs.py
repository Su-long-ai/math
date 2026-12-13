"""Exact comb arithmetic on genuine cubic sums; no asymptotic claims."""
from collections import Counter
from fractions import Fraction as F
from itertools import product
from math import prod


def coefficients(X):
    pair = Counter(x**3+y**3 for x in X for y in X)
    C = Counter()
    for a, m in pair.items():
        for b, v in pair.items():
            C[a-b] += m*v
    assert sum(C.values()) == len(X)**4
    assert all(C[x] == C[-x] for x in C)
    return C


def fejer(k, R):
    return F(max(0, R-abs(k)), R)


def signed(C, p, q, R):
    # d=1/2, beta=1/2, mark p|u; projection of a real comb.
    # For q=3, real characters are 1 and -1/2, exactly.
    assert q == 3
    B = Counter()
    count = Counter()
    for u, m in C.items():
        if u % p:
            continue
        sign = 1-2*(u % 2)
        for v, l in C.items():
            k = u+v
            B[k] += m*l*sign
            count[k] += m*l
    assert B[0] == sum(C[u]**2*(1-2*(u % 2)) for u in C if u%p == 0)
    assert count[0] == sum(C[u]**2 for u in C if u%p == 0)
    assert all(abs(B[k]) <= count[k] for k in B)
    for width in (R, None):
        coeff = {k: (1 if width is None else fejer(k, width))*(1-2*(k % 2))
                 for k in count}
        vals = []
        for a in range(q):
            vals.append(sum(B[k]*coeff[k]*(1 if (k*a)%q == 0 else F(-1, 2))
                            for k in B))
        projected = sum(B[k]*coeff[k] for k in B if k%q == 0)
        assert sum(vals)/q == projected
        off = sum(c for k, c in count.items() if k and k%q == 0 and coeff[k])
        local = sum(c for k, c in count.items() if coeff[k])
        for mask in product((0, 1), repeat=q):
            kept = sum((1-j)*v for j, v in zip(mask, vals))/q
            assert abs(kept-B[0]) <= off + F(sum(mask)*local, q)
        # Wave without an old mark would have a different centre here.
        print('PASS signed projection', p, width, 'marked counts/phase', count[0], B[0],
              'whole comb', projected)


def exact_farey():
    primes = [11, 13, 17, 19]
    seen = set()
    expected = 0
    for i, q in enumerate(primes):
        for Q in primes[i+1:]:
            for a in range(1, q):
                for b in range(1, Q):
                    x = (F(a, q)-F(b, Q)) % 1
                    assert x.denominator == q*Q
                    assert x.numerator*pow(Q, -1, q) % q == a
                    assert -x.numerator*pow(q, -1, Q) % Q == b
                    seen.add(x)
                    expected += 1
    assert len(seen) == expected
    print('PASS exact different-denominator differences', expected)


if __name__ == "__main__":
    C = coefficients(range(5, 11))
    for p in (1, 5, 7):
        signed(C, p, 3, 127)
    exact_farey()
    C = coefficients(range(1, 17))
    T = sum(v*v for v in C.values())
    assert T == 1971440 and T*4 >= 16**5
    print('PASS true interval n=16 T8', T)
