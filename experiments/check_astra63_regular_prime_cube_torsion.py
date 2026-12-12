"""Finite genuine integer checks, not an asymptotic excess claim."""
from cmath import exp
from collections import Counter, defaultdict
from itertools import combinations_with_replacement, product
from math import pi, sqrt
import json
import random


def val(f, x):
    a, b, c, d = f
    return ((a*x+b)*x+c)*x+d


def good(f, p, r):
    a, b, c, _ = f
    return (3*a*r*r+2*b*r+c)*(3*a*r+b) % p != 0


def modulus_bin(f, p):
    boxes = [dict() for _ in range(p)]
    for r in range(p):
        if not good(f, p, r):
            continue
        values = [(val(f, r+p*y) % p**3 // p**2, r+p*y) for y in range(p)]
        counts = Counter(k for k, _ in values)
        assert sum(u*u for u in counts.values()) <= 5*p
        assert len(counts) * 5 >= p
        for k, x in values:
            boxes[k][r] = x
    k, best = max(enumerate(boxes), key=lambda t: len(t[1]))
    scores = {}
    for r, x in best.items():
        scores.setdefault(val(f,r) % p, x)
    selected = sorted(scores.values())
    assert len(selected) * 15 >= sum(good(f,p,r) for r in range(p))
    assert all(0 <= x < p*p and val(f,x) % p**3 // p**2 == k for x in selected)
    return selected


def same_arc(f, p):
    q = p**3
    start = q//7 + 1
    roots = {}
    for r in range(p):
        if good(f,p,r):
            x = min((r+p*y for y in range(p)), key=lambda t:(val(f,t)-start)%q)
            rv = val(f,r) % p
            z = (val(f,x)-start) % q
            if rv not in roots or roots[rv][0] > z:
                roots[rv] = (z,x)
    width = max(z for z,_ in roots.values())
    found = sorted(x for _,x in roots.values())
    assert len(roots) == len({val(f,r)%p for r in range(p) if good(f,p,r)})
    return start, width, found


def e_q(m, q):
    return exp(2j*pi*((m % q)/q))


def spectral(f,p,width,roots):
    n = len(roots)
    s = [val(f,x) for x in roots]
    q = p**3
    omitted = len({val(f,r)%p for r in range(p)})-n
    assert len({x%p for x in roots})==len({t%p for t in s})==n
    assert max(abs(sum(e_q(j*t,p) for t in s)) for j in range(1,p)) <= 2*sqrt(p)+omitted+1.e-8
    errs = []
    for a in range(1, min(3,p)):
        slop = 2*pi*a*width/q
        z = abs(sum(e_q(a*t,q) for t in s))
        other = 0.0
        for j in range(1,p):
            v = abs(sum(e_q((a+j*p*p)*t,q) for t in s))
            y = abs(sum(e_q(j*t,p) for t in s))
            assert v <= y + n*slop + 1e-8
            other = max(v,other)
        assert n-z <= n*slop+1e-8
        errs.append([a, round(z/n, 8), round(other/n, 8)])
    return errs


def force_true_diagonal(f, p, roots):
    rng = random.Random(74)
    s = []
    for r in roots:
        while True:
            y = r+p**3*rng.randrange(1, len(roots)**7)
            trial = s+[val(f,y)]
            fours = list(map(sum,combinations_with_replacement(trial,4)))
            if len(set(fours)) == len(fours):
                s = trial
                break
    assert [t % (p**3) for t in s] == [val(f,r)%(p**3) for r in roots]
    return s


def check_h(p, scores):
    n = len(scores)
    q = p**3
    two = Counter(x+y for x,y in product(scores, repeat=2))
    ledg = defaultdict(int)
    for (u,m),(v,k) in product(two.items(),repeat=2):
        ledg[u-v] += m*k
    T = sum(v*v for v in ledg.values())
    mod = Counter()
    for t,v in ledg.items():
        mod[t%q] += v
    T_mod = sum(v*v for v in mod.values())
    assert T_mod >= T
    assert ledg[0] == 2*n*n-n
    ts = (0,1,2,1+p*p,1+2*p*p,1+(p-1)*p*p)
    maximum = 0.0
    for a in ts:
        H = sum(v*v*e_q(t*a,q) for t,v in ledg.items())
        sig = abs(sum(e_q(t*a,q) for t in scores))
        trial = 4*n**4+16*n*n*sig**2+4*sig**4
        assert abs(H.imag) < 1.e-7
        assert abs(H.real-trial) <= 144*n**3+1.e-6
        maximum = max(maximum,abs(H.real-trial)/n**3)
    return {'n':n,'T':T,'Tmod':T_mod,'finite_wick_error_over_n3':round(maximum,7)}


def main():
    records = []
    for f in ((1,0,0,0),(1,0,2,0),(2,3,-5,7)):
        for p in (19,31,103,499,1009):
            narrow = modulus_bin(f,p)
            start,width,wide = same_arc(f,p)
            ans = {'f':f,'p':p,'narrow':len(narrow),'wide':len(wide),
                   'w_over_p_squared':round(width/p**2,4),
                   'physical_amplitudes':spectral(f,p,width,wide)}
            assert all((val(f,x)-start)%p**3 <= width for x in wide)
            if p <= 31:
                ans['exact_integer_lift'] = check_h(p,force_true_diagonal(f,p,wide))
            records.append(ans)
    print(json.dumps(records, ensure_ascii=False))


if __name__ == '__main__':
    main()
