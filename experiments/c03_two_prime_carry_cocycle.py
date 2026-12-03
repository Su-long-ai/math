#!/usr/bin/env python3
"""C03 checkpoint 110: exact CRT carry-cocycle regression."""

from itertools import product


def crt_b(C, p, q):
    # canonical b in [0,pq): b=0 mod p, b=C mod q
    return (p * ((C * pow(p, -1, q)) % q)) % (p*q)


def main():
    p, q = 11, 17
    N = p*q

    bs = [crt_b(C,p,q) for C in range(q)]
    assert all(0 <= b < N for b in bs)
    assert all(b % p == 0 for b in bs)
    assert all(bs[C] % q == C for C in range(q))

    wraps = set()
    for c1,c2,c3,c4 in product(range(q), repeat=4):
        if (c1+c2-c3-c4) % q:
            continue
        d = bs[c1]+bs[c2]-bs[c3]-bs[c4]
        assert d % N == 0
        w = d // N
        assert w in (-1,0,1)
        wraps.add(w)

    assert wraps == {-1,0,1}

    # Choose arbitrary second lifts; the companion shore differs by a constant.
    L = {c: c*c - 3*c for c in range(q)}
    ell0 = 5
    Lp = {c: L[c]-ell0 for c in range(q)}

    ai, aip = 0, 0  # row offsets cancel in additive quadruples
    for c1,c2,c3,c4 in product(range(q), repeat=4):
        if (c1+c2-c3-c4) % q:
            continue

        s = lambda c: ai + bs[c] + N*L[c]
        sp = lambda c: aip + bs[c] + N*Lp[c]

        D = s(c1)+s(c2)-s(c3)-s(c4)
        Dp = sp(c1)+sp(c2)-sp(c3)-sp(c4)
        assert D == Dp
        assert D % N == 0

    print("C03 two-prime carry cocycle regression: PASS")
    print("observed CRT wraps:", sorted(wraps))


if __name__ == "__main__":
    main()
