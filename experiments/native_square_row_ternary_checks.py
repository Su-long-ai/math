"""Exact row lift and ternary product; finite tests, not an analytic bound."""
from collections import defaultdict
from itertools import product
from math import gcd


def run(m, k, rows, lo, hi):
    f = lambda x: x**3 + k*x
    d = (3*rows[0]**2+k) % m
    assert gcd(d,m) == 1
    assert all((3*r*r+k) % m == d for r in rows)
    pools = {r: [x for x in range(lo, hi+1) if x % m == r] for r in rows}
    for rr in product(rows, repeat=3):
        for eps in product((-1,1), repeat=3):
            w0 = sum(e*f(r) for e,r in zip(eps,rr))
            scores = defaultdict(set)
            for aa in product(*(pools[r] for r in rr)):
                x,y,z = map(lambda i: eps[i]*aa[i],range(3))
                s = x+y+z
                w = f(x)+f(y)+f(z)
                assert (w-w0) % m == 0
                i0 = sum(e*r for e,r in zip(eps,rr))
                assert (s-i0) % m == 0
                assert ((w-w0)//m - d*((s-i0)//m)) % m == 0
                t = (x+y)*(x+z)*(y+z)
                assert 3*t == s**3-w+k*s
                if t:
                    scores[w].add(s % (m*m))
            assert all(len(v) == 1 for v in scores.values())


if __name__ == "__main__":
    run(49, 0, (3,46), 1, 730)
    run(25, -2, (4,21), 1, 285)
    print("PASS: exact native row lift and ternary scalar product")
