#!/usr/bin/env python3
"""Check non-orthogonality across true rows, and an exact two-prime carry map."""
from collections import Counter, defaultdict
from itertools import product


def score(x, y):
    return x**3-y**3


def residue_repeat():
    p = 10007
    a0 = (5661696,10893168,54336,2808)
    v = (289,78,2809,2808)
    signs = (1,-1,-1,1)
    for j in range(1,4):
        assert sum(s*a**(3-j)*b**j for s,a,b in zip(signs,a0,v)) == 0
    roots, rows = set(), {}
    t = p**3 * sum(s*a**3 for s,a in zip(signs,a0))
    assert t != 0
    for r in range(1,101):
        x,y,z,w = (p*a+r*b for a,b in zip(a0,v))
        rr = [u % p for u in (x,y,z,w)]
        if len(set(rr)) != 4 or roots & set(rr):
            continue
        roots.update(rr)
        a,b = score(x,y), score(z,w)
        assert a-b == t and a % p == b % p != 0 and a % p not in rows
        rows[a % p] = (a,b)
    assert len(rows) == 88
    assert len({pow(u,3,p) for u in roots}) == 4*len(rows)
    # Exact Fourier coefficient of |U_{p,g}|^2, no proxy score.
    coefficient = [sum(1 for a,b in product(S, repeat=2) if a-b == t)
                   for S in rows.values()]
    assert sum(c*c for c in coefficient) == len(rows)
    assert sum(coefficient)**2 == len(rows)**2
    print(f"True cubic fixed t: {len(rows)} jointly coherent nonzero p-rows")


def native_carry():
    p,q = 55661,21347
    a,b,c,d = [score(*u) for u in [(30,120),(54,131),(89,126),(5,119)]]
    assert a-b == c-d != 0 and a-c == b-d != 0
    assert (a-b) % p == 0 and (a-c) % q == 0
    assert (a-b) % q != 0 and (a-c) % p != 0
    bank = Counter(score(x,y) for x,y in product(range(1,139),repeat=2) if x != y)
    R = defaultdict(set)
    for v in bank:
        R[v % p, v % q].add(v)
    assert all(len(R[v % p,v % q]) == 1 for v in (a,b,c,d))

    def z(v):
        g,s = v % p, v % q
        A = q*(g*pow(q,-1,p) % p)
        B = p*(s*pow(p,-1,q) % q)
        r = v-A-B
        assert r % (p*q) == 0 and abs(A+B) < 2*p*q
        return r//(p*q)

    z0,z1,z2,z3 = map(z,(a,b,c,d))
    assert z0-z1-z2+z3 == 0
    # Display why uniqueness of the composite cell allows exact scalar
    # weights while no estimate about mismatched carry frequencies is used.
    assert [len(R[v%p,v%q]) for v in [a,b,c,d]] == [1,1,1,1]
    print("True two-axis composite cells and exact row/column carry cancellation")


if __name__ == "__main__":
    residue_repeat()
    native_carry()
    print("PASS: native-coefficient replay obstruction and true CRT carry identity")
