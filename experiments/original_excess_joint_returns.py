"""Actual finite identities; no asymptotic constant is fitted here."""
from collections import Counter, defaultdict
from fractions import Fraction
from itertools import combinations, product
from math import comb


def add(x, y):
    return tuple(a+b for a, b in zip(x, y))


def neg(x):
    return tuple(-a for a in x)


def diff(x, y):
    return add(x, neg(y))


def conv(p, q):
    out = Counter()
    for x, u in p.items():
        for y, v in q.items():
            out[add(x, y)] += u*v
    return out


def energy(p):
    return sum(u*u for u in p.values())


def power(p, s):
    q = Counter({(0,)*len(next(iter(p))): 1})
    for _ in range(s):
        q = conv(p, q)
    return q


def moment(a):
    p = Counter((x**3,) for x in a)
    return energy(power(p, 4))


def check_square(a):
    r = Counter((x, x*x) for x in a)
    pp = power(r, 2)
    pp4 = conv(pp, pp)
    vertical = set()
    rows = defaultdict(set)
    for x, y in pp4:
        rows[x].add(y)
    for u in rows.values():
        vertical.update(x-y for x, y in product(u, repeat=2))
    gap = defaultdict(list)
    for y, x in combinations(a, 2):
        gap[x-y].append(y)
    labelled = set()
    for h, bases in gap.items():
        for x in bases[1:]:
            v = 2*h*(x-bases[0])
            assert v in vertical and v != 0 and v % h == 0
            assert (h, v) not in labelled
            labelled.add((h, v))
    assert len(labelled) == comb(len(a), 2) - len(gap)
    translated = set()
    for h, bases in gap.items():
        y = bases[0]
        b = h*(2*y+h)
        for v in vertical:
            translated.add((h, b+v))
            translated.add((-h, -b+v))
    translated.update((0, v) for v in vertical)
    assert len(translated) == (2*len(gap)+1)*len(vertical)
    pp5 = conv(pp4, r)
    joint = {diff(x, y) for x, y in product(pp5, repeat=2)}
    assert translated <= joint
    td = lines = forbidden = allowed = 0
    for d in range(1, max(gap)+1):
        tab = []
        for h, bases in gap.items():
            if h % d == 0:
                # Midpoint selector exercises the common-sum line on APs.
                y = bases[(len(bases)-1)//2]
                tab.append((h//d, h//d*(2*y+h), 2*y+h))
        sd = {}
        bad = any(v and (2*v) % d == 0 for v in vertical)
        for k, g, z in tab:
            assert g % k == 0
            for l, w, z2 in tab:
                if k != l and z == z2:
                    lines += 1
                    assert (d*d*(k*k-l*l)) % 2 == 0
                    v = d*d*(k*k-l*l)//2
                    assert v in vertical and v and bad
                old = sd.setdefault(k-l, g-w)
                if old != g-w:
                    td += 1
                    assert (old-g+w)*d in vertical and bad
        if bad:
            forbidden += 1
        elif tab:
            allowed += 1
            assert len(sd) == len({(k-l, g-w) for k, g, _ in tab
                                    for l, w, _ in tab})
    return len(vertical), len(translated), lines, td, forbidden, allowed


def check_returns(a, w):
    # All decimal thresholds are avoided, including when x^3 < 0.
    n = len(a)
    true = Counter((x, x*x, x**3) for x in a)
    coarse = Counter((x, x*x, x**3//w) for x in a)
    joint = Counter((x, x**3) for x in a)
    prev = [Fraction(1)]*3
    for t in range(1, 7):
        p, q, h = [power(g, t) for g in (true, coarse, joint)]
        for i, g in enumerate((p, q, h)):
            assert sum(g.values()) == n**t
            val = Fraction(energy(g), n**(2*t))
            assert val <= prev[i] and val*len(g) >= 1
            prev[i] = val
        c = sum(u*p[(x,y,z+e)] for (x,y,z),u in p.items()
                for e in range(-w, w+1))
        assert energy(p) <= c <= (2*t+3)*energy(q)
        assert energy(p) <= energy(h)
    return prev


def check_octets(a, w):
    score = Counter(x**3+y**3-u**3-v**3
                    for x, y, u, v in product(a, repeat=4))
    total = sum(x*x for x in score.values())
    assert total == moment(a)
    law = Counter()
    masked = Counter()
    for x, y, u, v in product(a, repeat=4):
        s = x**3+y**3-u**3-v**3
        key = (x+y-u-v, x*x+y*y-u*u-v*v,
               x**3//w+y**3//w-u**3//w-v**3//w)
        law[key] += score[s]
        if (x+y) % 3 == (u+v) % 3:
            masked[key] += score[s]*(-1)**(s % 2)
    assert sum(law.values()) == total
    assert all(law[neg(x)] == v for x, v in law.items())
    twice = conv(law, law)
    assert max(twice.values()) == energy(law) == twice[(0,0,0)]
    assert energy(conv(masked, masked)) <= energy(twice)
    assert sum(twice.values()) == total**2
    return total, len(law), len(twice)


def check_hereditary(a):
    parts = [s for r in range(1,len(a)+1) for s in combinations(a,r)]
    ts = {s: moment(s) for s in parts}
    aa = max(parts, key=lambda x: Fraction(ts[x], len(x)**5))
    n, t = len(aa), ts[aa]
    for s in parts:
        if set(s) <= set(aa):
            assert ts[s]*n**5 <= t*len(s)**5
            assert ts[s]*(8*n)**8 >= t*len(s)**8
    return n, t


ap = tuple(range(1,8))
scaled = tuple(7*x for x in ap)
golomb = (0,1,4,10,12,17)
signed = (-11,-7,-4,-2,0,1,5)
mixed = (-19,-10,-9,4,12,13)
stats = [check_square(a) for a in (ap, scaled, golomb, signed, mixed)]
assert stats[0][:2] == stats[1][:2]
assert stats[0][2] and stats[0][3]
# Equal gap h, different ordered bases can give identical vertical.
assert 2*1*(3-2) == 2*1*(4-3)
assert moment(ap) == moment(scaled) and 4*moment(ap) >= 7**5
assert check_returns(ap, 1) == check_returns(scaled, 1)
for a in (signed, golomb, mixed):
    for w in (1,3,8):
        check_returns(a, w)
print("PASS square and true/coarse returns", stats)
print("PASS hereditary finite controls", [check_hereditary(a)
                                            for a in (ap, scaled, signed, golomb)])
print("PASS marked octets", [check_octets(a[:5], 3)
                             for a in (ap, signed, golomb)])
