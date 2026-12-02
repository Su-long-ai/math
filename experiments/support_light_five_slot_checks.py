#!/usr/bin/env python3
"""Integer-only checks for the actual light five-slot menu and its sixth moment."""
from collections import Counter, defaultdict
from itertools import product


def conv(a, b):
    c = Counter()
    for x, u in a.items():
        for y, v in b.items():
            c[x+y] += u*v
    return c


def check(A, P, menu):
    Y = [P(x) for x in A]
    assert len(set(Y)) == len(Y)
    n = len(A)
    binary = Counter(x-y for x,y in product(Y, repeat=2))
    two = conv(binary, binary)
    T8 = sum(v*v for v in two.values())
    T10 = conv(conv(two, two), binary)[0]
    phase = defaultdict(Counter)
    D0 = 0
    for z in product(A, repeat=5):
        allowed = set(menu(z))
        D0 = max(D0, len(allowed))
        v = sum(P(z[j]) for j in range(3)) - sum(P(z[j]) for j in (3, 4))
        for m in allowed:
            phase[m][v] += 1
    selected, H0, sixth = 0, 0, 0
    D = max(a for v,a in binary.items() if v)
    for m, B in phase.items():
        U = Counter({v:a for v,a in binary.items() if v and v % m == 0})
        W = sum(U.values())
        assert sum(U[x]*U[-x] for x in U) <= D*W
        if W > 2*n:
            continue
        S = conv(U, Counter(-y for y in Y))
        Z = conv(U, U)
        selected += sum(b*S[-v] for v,b in B.items())
        H0 += sum(b*b for b in B.values())
        zero_subtotal = Z[0]*n
        other = sum(c*binary[-v] for v,c in Z.items() if v)
        assert zero_subtotal <= D*n*W and other <= D*W*W
        cost = sum(s*s for s in S.values())
        assert cost == zero_subtotal+other
        sixth += cost
    assert H0 <= D0*T10 <= D0*n*n*T8
    assert selected*selected <= H0*sixth
    assert selected > 0
    # Allowing all six exposed slots lets the missing true score label itself.
    unmarked_nonz = T8 - conv(two, binary)[0]*n
    oracle = 0
    for z in product(Y, repeat=6):
        w = sum(z[:3])-sum(z[3:])
        if w:
            forecast = abs(w)
            assert (-w) % forecast == 0
            oracle += binary[-w]
    assert oracle == unmarked_nonz
    print(f"n={n}: {selected} marked true atoms, H0={H0}, sixth={sixth}, eighth={T8}")


if __name__ == "__main__":
    check(range(1, 9), lambda t: t**3, lambda z: (2+(sum(z) % 7), 13))
    check([1,3,4,7,8,11,14], lambda t: 2*t**3-t*t+3*t,
          lambda z: (3+z[0]*z[4] % 13, 5+z[2]%6))
    print("PASS: exact degree-two completion and five-slot light-menu Schwarz tradeoff")
