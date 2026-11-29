"""Deterministic checks of the modular-grid obstruction, standard library only."""

from collections import Counter
from itertools import combinations, product
from math import gcd


def chi(a, p):
    x = pow(a % p, (p-1)//2, p)
    return -1 if x == p-1 else x


def check_local_identity():
    for p in (5, 11, 17, 23, 29):
        weights = [sum(chi(3*h*(4*v-h**3), p) for h in range(p)) for v in range(p)]
        assert weights == [(p-1)*chi(-3, p)] + [-chi(-3, p)]*(p-1)
        shifts = (0, 1, 3)
        total = sum(weights[f] * weights[(f+1) % p] * weights[(f+3) % p]
                    for f in range(p))
        assert total == p*(1-len(shifts))*(-chi(-3, p))**len(shifts)
        q = p*p
        cube = [pow(a, 3, q) for a in range(q)]
        lifts = Counter((a-b) % q for a, b in product(cube, repeat=2))
        assert all(lifts[v] == q for v in range(q) if v % p)
    print("complete signed-kernel and unit prime-power tests PASS")


def check_modular_grid():
    p, f = 1013, 9
    xs = (87, 409, 701)
    ys = (80, 183, 380)
    companion = ((422, 206), (870, 980), (809, 359),
                 (443, 365), (103, 254), (3, 504),
                 (396, 820), (478, 115), (485, 575))
    roots = (*xs, *ys, *(z for pair in companion for z in pair))
    assert len(set(roots)) == 24 and 1 <= min(roots) <= max(roots) < p
    assert min(abs(a-b) for a, b in combinations(roots, 2)) >= 5
    scores = [x**3-y**3+c**3-d**3
              for (x, y), (c, d) in zip(product(xs, ys), companion)]
    assert {s % p for s in scores} == {f}
    assert len(set(scores)) == 9
    common = 0
    for v in scores[1:]:
        common = gcd(common, v-scores[0])
    assert common == p
    print(f"24-distinct modular grid: p={p} f={f} with unequal exact scores; "
          f"all nine coincide only modulo divisors of {common} PASS")


if __name__ == "__main__":
    check_local_identity()
    check_modular_grid()
