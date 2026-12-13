"""Finite controls for legal words, local decoders and repaired outer grids."""
from collections import Counter
from itertools import product
from math import prod


def legal():
    # Inhomogeneous scores on a no-adjacent-ones path (constraint graph).
    # The second set of gates deliberately reads far apart positions.
    m = 12
    U = [z for z in product((0, 1), repeat=m)
         if all(not z[i]*z[i+1] for i in range(m-1))]
    def value(z):
        return 100*sum((1 << i)*t for i, t in enumerate(z)) + sum(
            (z[i]+z[i+1]) for i in range(m-1)) + sum(
            z[i]*z[i+6] for i in range(6))
    assert len(set(map(value, U))) == len(U)
    blocks = [range(3), range(4, 7), range(8, 11)]
    cut = [3, 7, 11]
    for u in product((0, 1), repeat=3):
        sub = [z for z in U if tuple(z[i] for i in cut) == u]
        choices = [{tuple(z[i] for i in b) for z in sub} for b in blocks]
        assert prod(map(len, choices)) == len(sub) and sub
        for zs in product(*choices):
            z = tuple(t for block, x in zip(zs, u) for t in block+(x,))
            assert z in sub
            # count each edge by its uncut component
            local = sum(100*(1 << i)*z[i] for i in cut)
            local += sum(sum(100*(1 << i)*z[i] for i in b)
                         + sum(z[i]+z[i+1] for i in range(m-1)
                               if i in b or i+1 in b)
                         for b in blocks)
            assert value(z) == local + sum(z[i]*z[i+6] for i in range(6))
    print("PASS path grouped independently of long-range gates", len(U))


def value(z):
    return 1000*sum((1 << i)*t for i, t in enumerate(z)) + sum(
        (2*i+3)*z[i]*z[i+1] for i in range(15))


def slots():
    centers = (2, 7, 12)
    regions = [set(range(i-1, i+2)) for i in centers]
    assert all(abs(i-j) > 1 for u, v in product(range(3), repeat=2)
               if u != v for i in regions[u] for j in regions[v])
    def roster(b, outer, slot, neg):
        # All four neighbour states are present once per roster.
        l, r = divmod((slot+b+2*outer) % 4, 2)
        center = (outer ^ neg) if slot <= b else 0
        return l, center, r
    steps = []
    for b, i in enumerate(centers):
        V = []
        for outer in (0, 1):
            assert {roster(b, outer, s, 0)[::2] for s in range(4)} == set(
                product((0, 1), repeat=2))
            v = 0
            for s in range(4):
                l, a, r = roster(b, outer, s, 0)
                _, c, _ = roster(b, outer, s, 1)
                v += (a-c)*(1000*(1 << i)+(2*i+1)*l+(2*i+3)*r)
            V.append(v)
        steps.append(V[1]-V[0])
    assert all(steps)
    total = 0
    boxes = 0
    for chosen in product(range(4), repeat=3):
        for signs in product((0, 1), repeat=3):
            M = [0]*4
            errors = set()
            for outer in product((0, 1), repeat=3):
                z = [0]*16
                z[-1] = 1
                for b, i in enumerate(centers):
                    z[i-1:i+2] = roster(b, outer[b], chosen[b], signs[b])
                artificial = value(z)
                z[-1] = 0  # nearest genuine word, fixed numerical correction
                x = value(z)
                errors.add(x-artificial)
                for k in range(4):
                    M[k] += (-1)**(3-sum(outer))*x**k
            assert len(errors) == 1 and 0 not in errors and M[:3] == [0]*3
            total += (-1)**sum(signs)*M[3]
            boxes += 1
    assert total == 6*prod(steps)
    print("PASS repaired outer boxes", boxes, "steps", steps, "vertical", total)


def endpoint():
    scores = [x**3 for x in range(1, 17)]
    C = Counter(sum(z) for z in product(scores, repeat=4))
    T = sum(m*m for m in C.values())
    assert T == 1971440 and T*len(C) >= 16**8
    print("PASS binary interval n=16 T8", T)


if __name__ == "__main__":
    legal()
    slots()
    endpoint()
