#!/usr/bin/env python3
"""Finite exact checks for same-mark binary-score sidebands."""
from collections import Counter, defaultdict
from itertools import product
from math import gcd


def check(roots, f, r, q, width):
    assert gcd(r, q) == 1
    p = r * q
    score = list(map(f, roots))
    binary = Counter(a+b for a,b in product(score, repeat=2))
    y = set(binary)
    assert p < len(y)
    cells = defaultdict(set)
    for a in y:
        cells[a % p].add(a)
    pure = Counter(a-b for a,b in product(y, repeat=2))
    cut = {d: c for d,c in pure.items() if d and not d%p}
    assert sum(cut.values()) == sum(len(c)**2 for c in cells.values()) - len(y)
    assert p * (sum(cut.values()) + len(y)) >= len(y)**2

    c4 = Counter()
    for a,b in product(binary, repeat=2):
        c4[a-b] += binary[a]*binary[b]
    assert sum(c4.values()) == len(roots)**4
    top_counts = Counter((a % p, a // width) for a in y)
    for values in cells.values():
        for v in values:
            direct = sum(v <= w <= v+width for w in values)
            short_diff = sum(0 <= t <= width and not t%p for t in pure)
            assert direct <= short_diff

    rows = Counter()
    translations = sorted(cut, key=lambda d: (-cut[d], abs(d), d))[:12]
    assert translations
    for d in translations:
        b = {s for s in y if s+d in y}
        assert len(b) == pure[d] and c4[d] >= len(b)
        rc = Counter(s % p for s in b)
        for c,weight in rc.items():
            assert weight == sum(s+d in cells[c] for s in cells[c])
            if weight:
                rows[c] += 1
        phys = Counter(a-bb for a,bb in product(b, repeat=2))
        assert all(c4[t] >= v and c4[t-d] >= v for t,v in phys.items())
        count8 = sum(v*c4[t-d] for t,v in c4.items())
        twobook = sum(v*v*c4[t-d]**2 for t,v in c4.items())
        assert count8 >= sum(v*v for v in phys.values())
        assert twobook >= sum(v**4 for v in phys.values())
        assert count8 * len(pure) >= len(b)**4
        assert twobook * len(pure)**3 >= len(b)**8
    assert rows
    print(dict(roots=len(roots), binary=len(y), native=r, second=q,
               offzero_cell_inventory=sum(cut.values()), checked=len(translations),
               rich_common_cells=len(rows), best_common_cell=max(rows.values()),
               max_short_cell=max(top_counts.values())))



def common_deep_rectangle():
    roots = list(range(2, 44))
    scores = [x**3 for x in roots]
    y = {a+b for a,b in product(scores, repeat=2)}
    native, second, deep = 2, 3, 5
    old = native * second
    modulus = old * deep
    ds = []
    for a,b in product(scores, repeat=2):
        d = b-a
        if d <= 0 or d%old or d in ds:
            continue
        bd = {t for t in y if t+d in y}
        if len(bd) > modulus:
            ds.append(d)
        if len(ds) == 14:
            break
    assert len(ds) == 14
    common = defaultdict(Counter)
    for d in ds:
        bd = {t for t in y if t+d in y}
        cells = defaultdict(list)
        for t in bd:
            cells[t % modulus].append(t)
        nh = Counter(a-b for cell in cells.values()
                     for a,b in product(cell, repeat=2) if a != b)
        assert sum(nh.values()) == sum(len(cell)**2 for cell in cells.values())-len(bd)
        assert modulus * (sum(nh.values()) + len(bd)) >= len(bd)**2
        assert nh
        for h,v in nh.items():
            common[h][d] += v
    h, bank = max(common.items(), key=lambda item: len(item[1]))
    assert h and not h % modulus and len(bank)>=2
    for d,number in bank.items():
        assert number == sum(t+h in y and t+d in y and t+h+d in y for t in y)
    print(dict(common_deep_direction=h, exact_old_shifts=len(bank),
               same_true_rectangle_bases=sum(bank.values())))


if __name__ == "__main__":
    common_deep_rectangle()
    check(range(2, 22), lambda x: x**3, 5, 7, 80)
    check([x for x in range(3, 40) if x%6 not in (0, 1)],
          lambda x: 3*x**3-2*x*x+5*x-7, 5, 11, 15000)
    check([x*x+2 for x in range(1, 22)], lambda x: x**3+4*x, 7, 11, 20000000)
