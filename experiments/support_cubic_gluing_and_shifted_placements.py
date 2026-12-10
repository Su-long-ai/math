#!/usr/bin/env python3
"""Exact changed-lift and permanent/transient checks for cubic gluing."""
from collections import Counter, defaultdict
from fractions import Fraction
from itertools import product


def convolve(a, b, add):
    out = Counter()
    for x, u in a.items():
        for y, v in b.items():
            out[add(x, y)] += u*v
    return out


def fourth(a, add):
    b = convolve(a, a, add)
    return convolve(b, b, add)


def fixture():
    p = 17
    f = lambda x: (x-100)**3
    split = ((0,4,7,11), (1,2,9,10))
    w0 = ((101,112,102,124),(109,110,118,120))
    w7 = tuple(tuple(x-10 for x in side) for side in w0)
    add = lambda x,y: tuple((a+b) % p for a,b in zip(x,y))
    minus = lambda x,y: tuple((a-b) % p for a,b in zip(x,y))
    prof = lambda b: (b % p, b*b % p, b**3 % p)
    iscore = lambda a,b: a+b
    z = (0,0,0)

    def check_witness(w,u):
        assert len(set(w[0]+w[1])) == 8
        assert sum(map(f,w[0])) == sum(map(f,w[1]))
        return tuple((sum(pow(x-u,j,p) for x in w[0])-sum(pow(x-u,j,p) for x in w[1]))%p for j in (1,2,3))

    name = check_witness(w0,0)
    assert name != z and check_witness(w7,7)==name
    colors = sorted(set(split[0]+split[1]) | {x%p for side in w0 for x in side})
    allowed = {}
    for d1,d2,d3 in product(range(p),repeat=3):
        d = d1,d2,d3
        allowed[d] = {u for u in range(p) if (3*(u-100)**2*d1+3*(u-100)*d2+d3)%p == 0}
        assert len(allowed[d]) <=2 or d==z
    assert len(allowed[z])==p and allowed[name]=={0,7}

    seen = defaultdict(set)
    rosters = []
    table=[]
    caps=Counter()
    K=Fraction(1)
    for u in range(p):
        rows={b:{u+b+p*(18+(7*u*u+13*b+2*u*b)%31)} for b in colors}
        permanent=tuple(tuple(u+b+p*(60+u%3) for b in side) for side in split)
        assert check_witness(permanent,u)==z
        for side in permanent:
            for x in side: rows[(x-u)%p].add(x)
        if u in (0,7):
            for side in (w0 if u==0 else w7):
                for x in side: rows[(x-u)%p].add(x)
        roots=sorted(set().union(*rows.values()))
        rosters.append(tuple(x-u for x in roots))
        for b,row in rows.items():
            assert all((x-u)%p==b for x in row)
            caps[b]=max(caps[b],len(row))
        jadd=lambda a,b:(a[0]+b[0],add(a[1],b[1]))
        detailed=fourth(Counter((f(x),prof(x-u)) for x in roots),jadd)
        aggregate=fourth(Counter(map(f,roots)),iscore)
        original=sum(v*v for v in aggregate.values())
        by_score=defaultdict(Counter)
        for (s,v),w in detailed.items(): by_score[s][v]+=w
        assert aggregate==Counter({s:sum(v.values()) for s,v in by_score.items()})
        permanent_count=sum(w*w for w in detailed.values())
        transient=0
        for row in by_score.values():
            for v,w in product(row,repeat=2):
                d=minus(v,w)
                assert u in allowed[d]
                if d!=z:
                    seen[d].add(u); transient+=row[v]*row[w]
        assert original==permanent_count+transient

        weights={}
        for b,row in rows.items():
            E=sum(m*m for m in fourth(Counter(map(f,row)),iscore).values())
            K=max(K,Fraction(E,len(row)**5))
            weights[prof(b)]=E**(1/8)
        majorant=sum(v*v for v in fourth(weights,add).values())
        assert permanent_count <= (1+1e-10)*majorant
        assert majorant <= (1+1e-10)*6*sum(w**(8/5) for w in weights.values())**5
        table.append((original,permanent_count,transient))

    assert len(set(rosters))==p and seen[name]=={0,7}
    assert max(map(len,seen.values()))==2
    n=sum(caps.values())
    transient_total=sum(t[2] for t in table)
    assert sum(max(0,t[0]-6*K*n**5) for t in table) <= transient_total
    assert transient_total <= 2*K*sum(v**(5/8) for v in caps.values())**8
    print(f"{p} independent lift rosters, {len(allowed)} field profiles, "
          f"{sum(t[1] for t in table)} permanent and {transient_total} transient octets")
    print(f"Prouhet eight distinct roots per shift; real nonpermanent profile {name} at both shifts {sorted(seen[name])}")

if __name__=="__main__":
    fixture()
