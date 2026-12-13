"""Exact controls for bounded-interaction vertical words."""
from collections import Counter
from functools import lru_cache
from itertools import combinations, product
from math import factorial, prod


@lru_cache(None)
def largest_shuffle(words):
    if not any(words):
        return ()
    return max((word[0],) + largest_shuffle(words[:i] + (word[1:],) + words[i+1:])
               for i, word in enumerate(words) if word)


def ordering():
    # The largest shuffle of d copies of a word cannot have another
    # d-way decomposition using only lexicographically smaller-or-equal
    # words of the same length, with a strict word somewhere.
    tests = 0
    for r in (1, 2, 3):
        words = list(product("ab", repeat=r))
        for j, w in enumerate(words):
            target = largest_shuffle((w,)*3)
            for pieces in product(words[:j+1], repeat=3):
                if pieces != (w,)*3:
                    assert largest_shuffle(pieces) < target
                    tests += 1
    print("PASS maximal shuffle", tests)


def value(z, mode):
    base = 32*sum((1 << i)*v for i, v in enumerate(z))
    if mode == 'complete':
        return base + sum((-1)**(i+j)*z[i]*z[j] for i, j in combinations(range(6), 2))
    return base + z[0]*z[1]+z[2]*z[3]+z[0]*z[2]-z[1]*z[3]+z[4]*z[5]


def alt(vals, power):
    return sum((-1)**sum(z)*v**power for z, v in vals.items())


def test_tags():
    # No two different words of the full constant-weight slice are
    # adjacent by a single-bit change. Whole blocks are crucial.
    words = set(combinations(range(12), 6))
    Z = list(product((0, 1), repeat=6))
    binary = {z: tuple(t for b in z for t in (b, 1-b)) for z in Z}
    assert all(tuple(i for i, x in enumerate(w) if x) in words for w in binary.values())
    for mode in ('complete', 'cancel'):
        vals = {z: value(binary[z][::2], mode) for z in Z}
        assert len(set(vals.values())) == 64
        readings = [alt(vals, k) for k in range(4)]
        assert readings[:3] == [0]*3
        if mode == 'complete':
            sign = prod((-1)**i for i in range(6))
            assert readings[3] == factorial(3)*15*sign
        else:
            # A matching of size 3 without homogeneity need not suffice.
            assert readings[3] == 0
        print("PASS true block cube", mode, readings)


def raw_endpoint():
    S = Counter({0: 1})
    for _ in range(4):
        R = Counter()
        for a, c in S.items():
            for x in range(1, 33):
                R[a+x**3] += c
        S = R
    T = sum(v*v for v in S.values())
    assert T == 48512168 and len(S)*T >= 32**8
    print("PASS genuine fifth-scale interval n=32 T8", T)


if __name__ == "__main__":
    ordering()
    test_tags()
    raw_endpoint()
