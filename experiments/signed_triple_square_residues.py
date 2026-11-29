"""Finite check of local prediction for signed sums; not a counting proof."""

from itertools import product
from math import gcd


def predicted(C, signs, p, e):
    m = p**e
    return {((C + 2*t*r**3) * pow(3*r*r, -1, m*m)) % (m*m)
            for t in {sum(a*b for a,b in zip(signs, ss))
                      for ss in product((-1,1), repeat=3)}
            for r in range(1, m) if gcd(r, m) == 1 and (t*r**3-C) % m == 0}


def main():
    count = 0
    for p,e in ((7,1),(7,2),(11,1),(13,1)):
        m = p**e
        for signs in product((-1,1),repeat=3):
            for r in range(1, m):
                if gcd(r,m)!=1:
                    continue
                for unit_signs in product((-1,1),repeat=3):
                    xs = [s*r+m*(i+2) for i,s in enumerate(unit_signs)]
                    C = sum(s*x**3 for s,x in zip(signs,xs))
                    ordinary = sum(s*x for s,x in zip(signs,xs))
                    candidates = predicted(C, signs, p, e)
                    assert len(candidates) <= 24
                    assert ordinary % (m*m) in candidates
                    count += 1
    print(f"prime-power signed sum prediction: {count} cases PASS")


if __name__ == "__main__":
    main()
