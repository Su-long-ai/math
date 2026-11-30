"""Finite-field regressions for the actual gap and score mask interface."""

from itertools import product


def legendre(a, p):
    a %= p
    if not a:
        return 0
    return 1 if pow(a, (p-1)//2, p) == 1 else -1


for p in (5, 11, 17, 23, 29, 41):
    for k in (0, 2):
        attainable = {(h, v) for x, y in product(range(p), repeat=2)
                      if (h := (x-y) % p)
                      for v in [(x**3+k*x-y**3-k*y) % p]}
        for h, v in product(range(1, p), range(p)):
            f = 3*h*(4*v-h**3-4*k*h)
            assert ((h, v) in attainable) == (legendre(f, p) != -1)
    for d in (1, 2, p-1):
        raw = {v: {h for h in range(1, p)
                  if legendre(3*h*(4*v-h**3), p) != -1}
               for v in range(1, p) if (v+d) % p}
        remaining = set(range(1, p))
        count = 0
        while remaining:
            v = max(raw, key=lambda v: len(raw[v] & remaining))
            assert raw[v] & remaining
            remaining -= raw[v]
            del raw[v]
            count += 1
        assert count <= p.bit_length()+1

print("verified actual chord masks and short finite-field score covers")
