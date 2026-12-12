"""Exact finite regression for parallel sections; all ranks/counts are integer or rational."""
from collections import Counter, defaultdict
from fractions import Fraction as F
from itertools import combinations, product
from math import gcd, sqrt


def direction(v):
    a, b = v
    g = gcd(a, b)
    if not g:
        return None
    if a < 0 or (a == 0 and b < 0):
        g = -g
    return a//g, b//g


def diff(a, b):
    return a[0]-b[0], a[1]-b[1]


def det(a, b):
    return a[0]*b[1]-a[1]*b[0]


def original(n, f):
    S = {a: f(a) for a in range(1, n+1)}
    triples = defaultdict(list)
    for a, b, c in product(S, repeat=3):
        triples[S[a]+S[b]+S[c]].append((a,b,c))
    m = Counter()
    for sig, rows in triples.items():
        for s in S.values():
            m[sig+s] += len(rows)
    assert sum(m.values()) == n**4
    T = sum(v*v for v in m.values())
    T6 = sum(len(rows)**2 for rows in triples.values())
    return S, triples, m, T6, T


def ledger(S, triples, m, T6, P, omit=None):
    # Different third scores and different readings are both mandatory.
    ds = Counter(S[a]-S[b] for a,b in product(S, repeat=2) if S[a]!=S[b])
    L = max(ds.values())
    E = defaultdict(Counter)
    for sig, ys in triples.items():
        for (u,v,c),(r,s,k) in product(ys, repeat=2):
            vec = diff(P[u,v],P[r,s])
            d = direction(vec)
            if d is not None and d != omit and S[c]!=S[k]:
                E[d][sig] += 1
    assert sum(sum(row.values()) for row in E.values()) <= T6
    # Count all two-pair directions independently, then bound third completions.
    inventory = Counter(direction(diff(a,b)) for a,b in product(P.values(),repeat=2))
    assert E
    for d, row in E.items():
        assert sum(row.values()) <= L*inventory[d]
    hsum = 0.
    for d, row in E.items():
        h = Counter()
        for sig, count in row.items():
            for value in S.values():
                h[sig+value] += sqrt(count)
        # (7) with the smaller per-direction threshold.
        cap = sqrt(L*sum(row.values()))
        weights = {z:v-cap for z,v in h.items() if v>cap}
        h2 = sum(t*t for t in weights.values())
        hsum += h2
        assert h2 <= 3*len(S)*sum(row.values())+1e-6
        # Independently expand the incidence Gram inequality on actual raw inputs.
        right = Counter()
        for z in weights:
            assert z in m
            for s in S.values():
                right[z-s] += weights[z]
        upper = 3*len(S)*h2+L*sum(weights.values())**2
        assert sum(t*t for t in right.values()) <= upper+1e-5
    assert hsum <= 3*len(S)*T6+1e-5
    print("ledger directions, good pairs, largest direction, clipped sum:",
          len(E), sum(sum(row.values()) for row in E.values()),
          max(sum(row.values()) for row in E.values()), round(hsum,3))


def lift(S, triples, m, P, z, qs, translated=False):
    # Work on the very same physical total at every modulus.
    fibres = {w:[P[u,v] for u,v,c in triples.get(z-S[w], [])] for w in S}
    fibres = {w:rows for w, rows in fibres.items() if rows}
    assert sum(map(len,fibres.values()))==m[z]
    counts = Counter()
    for rows in fibres.values():
        unit = F(1,m[z]*len(rows))
        for a, b in product(rows,repeat=2):
            if a!=b:
                counts[diff(a,b)] += unit
    assert sum(counts.values())<=1
    # Weight the original difference pairs, never the surviving tests.
    bad = Counter()
    for v,w in combinations(counts,2):
        d = det(v,w)
        if d:
            bad[abs(d)] += 2*counts[v]*counts[w]
    totals = []
    for q in qs:
        D = sum(prob for d,prob in bad.items() if d%q==0)
        # Two direction choices before w; offsets are chosen afresh afterwards.
        # A primitive normal need not have a unit entry at composite moduli.
        forms = [(1,(3*z+q//2)%q),(1,(z+1)%q)]
        if q==6 and not translated:
            forms[0] = (2,3)
        assert all(gcd(*a,q)==1 for a in forms)
        active = {w:list(rows) for w, rows in fibres.items()}
        disjoint = Counter()
        misses, passed, e0, e2 = 0,0,F(),F()
        for normal in forms:
            bins = {}
            seen = Counter()
            for w, rows in active.items():
                def reading(v):
                    return (normal[0]*v[0]+normal[1]*v[1])%q
                if not rows:
                    continue
                winner = Counter(map(reading,rows)).most_common(1)[0][0]
                chosen = [v for v in rows if reading(v)==winner]
                active[w] = [v for v in rows if reading(v)!=winner]
                bins[w] = chosen
                unit = F(1,m[z]*len(fibres[w]))
                for a,b in product(chosen,repeat=2):
                    if a!=b:
                        seen[diff(a,b)] += unit
            disjoint.update(seen)
            for a,b in combinations(seen,2):
                assert det(a,b)%q==0
            mass = Counter()
            skipped = F()
            for v,t in seen.items():
                if translated and v[1]==0:
                    assert v[0]%q==0
                    skipped+=t
                else:
                    mass[direction(v)]+=t
            line = mass.most_common(1)[0][0] if mass else (0,1)
            error = sum(mass.values())-mass[line]
            e2 += error**2
            e0 += skipped
            lost = 0
            for rows in bins.values():
                swallowed = max(Counter(det(line,v) for v in rows).values())
                lost += len(rows)-swallowed
                passed += len(rows)
            misses += lost
            assert F(lost,m[z])**2<=error+skipped
        assert all(v<=counts[key] for key,v in disjoint.items())
        assert e2<=D
        assert F(misses,m[z])**4<=8*D if not translated else True
        assert misses/m[z]<=2**.75*float(D)**.25+sqrt(2*float(e0))+1e-12
        totals.append((q,passed,misses,float(D),float(e0)))
    print("lift z, true targets, bank (q, passed, rational loss, determinant, exception):",
          z,m[z],[(q,p,l,round(d,5),round(e,5)) for q,p,l,d,e in totals])
    assert totals[-1][2]==0 and totals[-1][3]==0
    return sum(t[2] for t in totals)


def run(n,f):
    S, triples, m, T6,T = original(n,f)
    print("true n,T6,T8:", n,T6,T)
    z = max(m,key=m.get)
    loss = 0
    for style, fun in [
            ("score", lambda u,v:(S[u],S[v])),
            ("mixed", lambda u,v:(u,v*v)),
            ("product", lambda u,v:(u*v,u+v)),
            ("conic", lambda u,v:(u*u-v*v,2*u*v))]:
        print(style)
        pairs = {(u,v):fun(u,v) for u,v in product(S,repeat=2)}
        H = max(abs(v) for p in pairs.values() for v in p)
        ledger(S,triples,m,T6,pairs,(1,0) if style=="product" else None)
        loss += lift(S,triples,m,pairs,z,[2,3,5,6,7,11,25,8*H*H+1],
                     translated=(style=="product"))
    assert loss>0


run(10,lambda x:x**3)
run(11,lambda x:x**3+2*x)
run(10,lambda x:x**3-7*x)
for n in [8,16,32]:
    S,triples,m,T6,T = original(n,lambda x:x**3)
    assert 4*T>=n**5
    # Proper words on a genuine fifth-scale input; no asymptotic inference.
    if n==32:
        proper = Counter(sum(S[x] for x in t) for t in combinations(S,4))
        assert max(proper.values())>=2
    print("fifth scale n,T8,4T8/n^5:",n,T,round(4*T/n**5,3))
