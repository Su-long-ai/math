"""Check exact signed ordinary-label and score identities; no asymptotic claim."""
from collections import Counter, defaultdict
from itertools import product
from random import Random
from math import sqrt
import numpy as np

rng = Random(365790)


def conv(A, B):
    out = Counter()
    for s, m in A.items():
        for t, n in B.items():
            out[s+t] += m*n
    return out


def rows(A, P, signs):
    out = defaultdict(Counter)
    for x, y in product(A, repeat=2):
        s = signs[0]*x+signs[1]*y
        if s:
            out[s][signs[0]*P(x)+signs[1]*P(y)] += 1
    return out


def explicit(A, P, signs):
    out = Counter()
    for x, y, z, w in product(A, repeat=4):
        s = signs[0]*x+signs[1]*y
        if s:
            l = sum(d*P(v) for d, v in zip(signs, (x,y,z,w)))
            out[(s,l)] += 1
    return out


for trial in range(30):
    a = rng.choice([1,2,3,-1,-2])
    b,c,d = [rng.randrange(-5,6) for _ in range(3)]
    P = lambda x: ((a*x+b)*x+c)*x+d
    A = sorted(rng.sample(range(10,35), rng.randrange(3,7)))
    for x,xp,y in product(A, repeat=3):
        for diff in (0,1):
            s = x-y if diff else x+y
            yp = xp-s if diff else s-xp
            h = P(x)+(-1 if diff else 1)*P(y)-P(xp)-(-1 if diff else 1)*P(yp)
            pred = (s*(x-xp)*(3*a*(x+xp-s)+2*b) if diff
                    else (3*a*s+2*b)*(x-xp)*(x+xp-s))
            assert h == pred
    eps = [tuple(rng.choice([-1,1]) for _ in range(4)) for i in range(2)]
    banks = []
    for signs in eps:
        f3 = Counter(signs[2]*P(z) for z in A)
        f4 = Counter(signs[3]*P(w) for w in A)
        banks.append({s:conv(con,conv(f3,f4)) for s,con in rows(A,P,signs[:2]).items()})
    left,right = [explicit(A,P,signs) for signs in eps]
    LS,RS = [sorted(D) for D in banks]
    K = np.array([[int((s-t)%5==0 or s==LS[0]) for t in RS] for s in LS])
    exact = sum(cnt*cnt2 for (s,l),cnt in left.items() for (t,l2),cnt2 in right.items()
                if l==l2 and (s==LS[0] or (s-t)%5==0))
    via = sum(K[i,j]*sum(v*banks[1][t][l] for l,v in banks[0][s].items())
              for i,s in enumerate(LS) for j,t in enumerate(RS))
    assert exact == via
    bn = [sqrt(sum(v*v for D in bank.values() for v in D.values())) for bank in banks]
    assert via <= np.linalg.norm(K,2)*bn[0]*bn[1]+1e-6

print("PASS: 30 random signed instances, fixed-row factor identities, exact 4+4 bank/kernel counts and operator inequality")
