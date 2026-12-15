"""Finite graph/rank checks for exact symmetry carriers, not an asymptotic test."""
from collections import defaultdict
from itertools import product
from math import log
from random import Random


def primes(n):
    return [a for a in range(2, n + 1)
            if all(a % d for d in range(2, int(a ** .5) + 1))]


def true_even_smooth(t):
    ps = primes(int(log(t) ** 1.5))
    out = []
    for n in range(t // 2 + 2, t + 1, 2):
        x = n
        for p in ps:
            while x % p == 0:
                x //= p
        if x == 1:
            out.append(n)
    return out


def root_stocks(t):
    b = true_even_smooth(t)
    pairs = defaultdict(list)
    for i, x in enumerate(b):
        for y in b[i + 1:]:
            pairs[x + y].append((x, y))
    a, c, d, e = next((a, c, d, e) for z in pairs.values()
                       for (a, c) in z for (d, e) in z
                       if len({a, c, d, e}) == 4)
    base = [[x] for x in (a, c, d, e)]
    for x in b:
        if x not in (a, c, d, e):
            box = min(base, key=len)
            if len(box) < 3:
                box.append(x)
    return base


def lookup(word):
    a, b, c, d = word
    g, h = a - d, b - c
    s, t, x, y = a + b, c + d, a - c, b - d
    assert s - t == x + y == g + h
    assert x*x - y*y == (g+h)*(a+d-b-c)
    assert 2*a == t + x + g
    return s, t, x, y, g, h


def pack(vals, radix):
    return sum(value * radix**j for j, value in enumerate(vals))


def vectors(word, degree):
    a, b, c, d = word
    s, t, x, y, g, h = lookup(word)
    assert g and h
    sym = tuple((g+h)*((a**j-d**j)//g-(b**j-c**j)//h)
                for j in range(1, degree + 1))
    tri = tuple(s**j-t**j for j in range(1, degree+1))
    tri += tuple(x**(2*j)-y**(2*j) for j in range(1, degree+1))
    tri += tuple(g**(2*j)-h**(2*j) for j in range(1, degree+1))
    assert sym[1] == x*x-y*y
    return sym, tri


def flow(words, signs, p=None):
    out = defaultdict(int)
    for (a, b, c, d), eps in zip(words, signs):
        _, _, _, _, g, h = lookup((a, b, c, d))
        hz = g + h
        if p is None:
            # Integer scaling common to all edges preserves zero/nonzero.
            dprod = 1
            for ww in words:
                *_, gg, hh = lookup(ww)
                dprod *= gg * hh
            ag, ah = eps*hz*(dprod//g), eps*hz*(dprod//h)
        else:
            ag, ah = eps*hz*pow(g, -1, p), eps*hz*pow(h, -1, p)
        out[a] += ag
        out[d] -= ag
        out[b] -= ah
        out[c] += ah
    if p is not None:
        return {r: z % p for r, z in out.items()}
    return dict(out)


def mirror_counts(p, shift, transpose):
    out = [0] * p
    sign = [0] + [1 if pow(x, (p-1)//2, p) == 1 else -1
                  for x in range(1, p)]
    for a, b, c, d in product(range(p), repeat=4):
        v1 = sign[(shift+b-c) % p]
        v2 = sign[(shift+(d-a if transpose else a-d)) % p]
        out[((a-c)**2-(b-d)**2) % p] += v1*v2
    assert len(set(out[1:])) == 1
    return out[0]-out[1]


def main():
    rng = Random(503)
    totals = [0, 0, 0, 0]
    for t0 in (64, 256, 1024):
        roots = root_stocks(t0)
        n = max(map(len, roots))
        words = list(product(*roots))
        full = [w for w in words if (lookup(w)[4]+lookup(w)[5]) == 0]
        off = [w for w in words if w not in full]
        assert full and off
        deg = 16
        radix = 64*(4*t0)**(2*deg+2)
        both = {w: vectors(w, deg) for w in words}
        assert all(all(x == 0 for x in both[w][0]+both[w][1]) for w in full)
        bags = [defaultdict(list), defaultdict(list)]
        for i, w in enumerate(off):
            for j, b in enumerate(bags):
                for z in off:
                    if z < w:
                        continue
                    key = pack(both[w][j], radix)+pack(both[z][j], radix)
                    b[key].append((w, z))
        finite_total = 0
        for bucket in bags[0].values():
            for w1, z1 in bucket:
                for w2, z2 in bucket:
                    ws = (w1, z1, w2, z2)
                    assert all(v == 0 for v in flow(ws, (1,1,-1,-1)).values())
                    assert len(set().union(*map(set, ws))) <= 8
                    finite_total += 1
        for p1, p2 in ((11, 17), (19, 29), (47, 53)):
            if p1*p2 <= 2*t0:
                continue
            wo = [w for w in off if
                  all(v % p for v in lookup(w)[-2:] for p in (p1,p2))]
            for _ in range(400):
                ws = tuple(rng.choice(wo) for _ in range(4))
                freq = [flow(ws, (1,1,-1,-1), p) for p in (p1,p2)]
                if len(set().union(*map(set, ws))) > 8:
                    assert any(any(row.values()) for row in freq)
            totals[3] += 400
        for group in bags[1].values():
            for w1,z1 in group:
                for w2,z2 in group:
                    assert all(x+y == u+v for s,t,x,y,u,v in
                               map(lookup,(w1,z1,w2,z2)))
                    totals[2] += 1
        totals[0] += len(full)
        totals[1] += finite_total
    for p in (5,7,11):
        qsign = 1 if p % 4 == 1 else -1
        assert mirror_counts(p, 1, True) == p*p*(p-1)
        assert mirror_counts(p, 1, False) == -qsign*p*p
    print("PASS: true zeros; packed flow moments; triple-edge moments; "
          "finite no-ghost readings:", *totals)


if __name__ == "__main__":
    main()
