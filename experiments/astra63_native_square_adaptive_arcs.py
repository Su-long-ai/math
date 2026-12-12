"""Finite real-total check for the adaptive primitive p^2 arc receiver."""
from collections import Counter, defaultdict
from itertools import product
from math import gcd


def conv(x, y, q):
    out = Counter()
    for s, a in x.items():
        for t, b in y.items():
            out[(s+t) % q] += a*b
    return out


def differences(x, q):
    return conv(x, Counter({-k % q: v for k, v in x.items()}), q)


def l2sq(x):
    return sum(v*v for v in x.values())


def test(f, p):
    q = p*p
    scores = [f(x) for x in range(1, 21)]
    n = len(scores)
    roster = defaultdict(list)
    sum2 = Counter(x+y for x, y in product(scores, repeat=2))
    exact_diff = Counter(x-y for x, y in product(scores, repeat=2))
    for y in product(scores, repeat=4):
        roster[sum(y)].append(y)
    # Pick large explicit genuine common total fibres.
    levels = sorted(roster, key=lambda z: len(roster[z]), reverse=True)[:12]
    mu = Counter(s % q for s in scores)
    r = differences(mu, q)
    rp = differences(Counter(s % p for s in scores), p)
    fibre = Counter(d % q for d in exact_diff)
    D = max(v for d, v in exact_diff.items() if d)
    for t, v in r.items():
        if t:
            assert v <= D*fibre[t]
    assert r[0] <= rp[0] and max(rp.values()) == rp[0]
    assert sum(r.values()) == n*n
    assert l2sq(r) <= r[0]**2 + max(v for t, v in r.items() if t)*n*n
    deg = max(Counter(scores).values())
    b2 = max(sum2.values())
    rows_checked, positives = Counter(), Counter()
    for i, z in enumerate(levels):
        owner = roster[z][(i*7) % len(roster[z])]
        centers = (q-2, (3*owner[0]+7*owner[1]+12*owner[2]) % q,
                   (3*owner[0]+7*owner[1]+p*owner[2]) % q,
                   (3*owner[0]+7*owner[1]) % q)
        for label, (a, b, c) in enumerate(((3, 7, 12), (3, 7, p), (3, 7, 0))):
            # The removed fourth coefficient and the short interval genuinely depend on the owner.
            baseline = owner[3] % q
            original = tuple((v+baseline) % q for v in (a,b,c,0))
            assert gcd(a*b, q) == 1
            # Mix a crossing-zero interval and an owner-selected interval with witnesses.
            for center in (centers[0], centers[1+label]):
                for R in (1, 3, p-1):
                    interval = {(center+j) % q for j in range(R)}
                    physical = {(t+baseline*z) % q for t in interval}
                    mask = sum(sum(u*v for u,v in zip(original,y)) % q in physical
                               for y in roster[z])
                    shorter = sum((a*x+b*y+c*w) % q in interval
                                  for x,y,w in product(scores, repeat=3))
                    assert mask <= deg*shorter
                    ab = Counter((a*x+b*y) % q for x,y in product(scores, repeat=2))
                    assert l2sq(ab) <= l2sq(r)
                    if c:
                        cm = Counter(-c*w % q for w in scores)
                        bridge = conv(cm, Counter(interval), q)
                        assert shorter == sum(ab[t]*bridge[t] for t in ab)
                        assert mask**2 <= deg**2*l2sq(ab)*l2sq(bridge)
                        cd = differences(cm,q)
                        assert l2sq(bridge) == sum(v*cd[j]
                                                  for j,v in differences(Counter(interval),q).items())
                        if c % p:
                            assert l2sq(bridge) <= r[0]*R + max(v for t,v in r.items() if t)*R*R
                        else:
                            col = Counter(t % p for t in interval)
                            assert l2sq(bridge) <= rp[0]*l2sq(col) == rp[0]*R
                    else:
                        pair = sum(ab[t] for t in interval)
                        assert mask <= b2*pair and mask**2 <= b2*b2*l2sq(ab)*R
                    rows_checked[label] += 1
                    positives[label] += bool(mask)
    assert all(positives.values()) and len(positives) == 3
    return [len(roster), sum(len(v)**2 for v in roster.values()),
            dict(rows_checked), dict(positives), r[0], rp[0]]


for f in (lambda x: x**3, lambda x: x**3+2*x*x+3*x+1):
    print("levels, real octets, case counts, positives, p²/p diagonals:", test(f, 59))
