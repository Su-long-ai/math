#!/usr/bin/env python3
"""Exact fixed-level identity and genuine separated-class collision smoke test."""
from itertools import combinations, product
from math import gcd, isqrt
from collections import Counter


def factor(n):
    n = abs(n)
    out = Counter()
    p = 2
    while p * p <= n:
        while n % p == 0:
            out[p] += 1
            n //= p
        p = 3 if p == 2 else p + 2
    if n > 1:
        out[n] += 1
    return out


def make_family(r, s, k):
    a, b = k*s*s, -k*r*r
    v, c = k*(r+s), -4*a*b*(r-s)**2
    return r, s, a, b, v, c


def roots(f, t):
    r, s, a, b, v, c = f
    return (r*t+a, s*t+b), (r*t-a, s*t-b)


def resultant(a, b):
    out = 1
    for x, y in product(a, b):
        out *= x-y
    return out


def noncube(x):
    low, high = 0, 1
    while high**3 < x:
        high *= 2
    while low < high:
        mid = (low + high)//2
        if mid**3 < x:
            low = mid + 1
        else:
            high = mid
    return low**3 != x


def sample(f, D, pset, wanted=8):
    out = []
    for t in range(50, 1000):
        x = D*t
        pos, neg = roots(f, x)
        v, c = f[4:]
        r = resultant(pos, neg)
        assert r == c*(x*x-v*v)
        # Normalize the fixed prime exponents before testing squarefreeness.
        a, b = x-v, x+v
        for p in pset:
            e = factor(v)[p]
            assert a % p**(e+1) and b % p**(e+1)
            assert a % p**e == b % p**e == 0
            a //= p**e
            b //= p**e
        f_ab = factor(a) + factor(b)
        if max(f_ab.values(), default=0) != 1:
            continue
        out.append((pos, neg, r, a*b))
        if len(out) == wanted:
            break
    assert len(out) == wanted
    assert len(set(o[3] for o in out)) == wanted
    return out


def main():
    f1 = make_family(11, 20, 4)
    f2 = make_family(9, 23, 3)
    assert (20**6-11**6) == 27*2304757
    assert (23**6-9**6) == 64*2304757
    p = set(factor(2)) | set(factor(f1[4] * f1[5])) | set(factor(f2[4] * f2[5]))
    D = 1
    for prime in p:
        D *= prime**(1 + max(factor(f1[4])[prime], factor(f2[4])[prime]))
    first, second = sample(f1, D, p), sample(f2, D, p)
    count = 0
    for (p1, n1, R1, _), (p2, n2, R2, _) in product(first, second):
        a, b = p1 + n2, n1 + p2
        assert sum(x**3 for x in a) == sum(x**3 for x in b)
        assert sum(a)-sum(b) == -456
        if len(set(a+b)) != 8 or not noncube(sum(x**3 for x in a[:3])):
            continue
        if any({sum(x**k for x in q) for q in combinations(a, 2)}
               & {sum(x**k for x in q) for q in combinations(b, 2)} for k in (1, 2)):
            continue
        if any(R2 % (x-y) == 0 for x,y in product(p1,n1)):
            continue
        if any(R1 % (x-y) == 0 for x,y in product(p2,n2)):
            continue
        if R1 == R2 or min(R1,R2)//gcd(R1,R2) <= max(a+b):
            continue
        count += 1
    assert count >= 40
    print(f'{count}/64 exact pairs pass all tested exclusions; within-family radical labels distinct')


if __name__ == '__main__':
    main()
