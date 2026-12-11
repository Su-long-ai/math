"""Exact finite tests of the *late translate* and the two address-rank cases."""
from itertools import product, combinations
from collections import Counter, defaultdict
from math import gcd

def dot(a,b): return sum(x*y for x,y in zip(a,b))
def diff(a,b): return tuple(x-y for x,y in zip(a,b))
def minors(b,d):
    return [b[i]*d[j]-b[j]*d[i] for i,j in combinations(range(len(b)),2)]
def norm4(scores):
    pairs=Counter(x+y for x in scores for y in scores)
    return sum(v*v for v in pairs.values())
def check(weights,sides,scores):
    addr=list(product(*(range(h) for h in sides)))
    layout={t:dot(t,weights) for t in addr}
    assert len(set(layout.values()))==len(layout), 'test proper fixtures'
    # EVERY translate meeting even one score is present; no translating statistic fixed first.
    trans=defaultdict(list)
    for z in scores:
        for t,v in layout.items(): trans[z-v].append((z,t))
    cnt=[0,0]; nonunit=False
    for c,records in trans.items():
        for (z0,t0),(z1,t1),(z2,t2) in combinations(sorted(records),3):
            b=diff(t1,t0);d=diff(t2,t0)
            assert dot(b,weights)==z1-z0 and dot(d,weights)==z2-z0
            m=minors(b,d)
            if any(m):
                cnt[1]+=1; nonunit|=any(abs(dx)>1 for dx in m)
                # For a selected nonzero pivot recover both generators exactly even for nonunit determinant.
                i,j=next((i,j) for i,j in combinations(range(len(b)),2) if b[i]*d[j]!=b[j]*d[i])
                Z1=z1-z0-sum(b[l]*weights[l] for l in range(len(b)) if l not in (i,j))
                Z2=z2-z0-sum(d[l]*weights[l] for l in range(len(b)) if l not in (i,j))
                det=b[i]*d[j]-b[j]*d[i]
                assert (d[j]*Z1-b[j]*Z2,b[i]*Z2-d[i]*Z1)==(det*weights[i],det*weights[j])
            else:
                cnt[0]+=1
                k=gcd(*map(abs,b));h=tuple(v//k for v in b)
                i=next(i for i,v in enumerate(h) if v)
                assert d[i]%h[i]==0
                l=d[i]//h[i]
                assert d==tuple(l*v for v in h) and k*l*(k-l)!=0
                assert l*(z1-z0)==k*(z2-z0)
                assert k*dot(h,weights)==z1-z0
    cap=max(map(len,trans.values()))
    print(dict(generators=weights,distinct_sums=len(addr),all_nonempty_translates=len(trans),
               maximum_true_scores=cap,dependent_triples=cnt[0],independent_triples=cnt[1],
               nonunit_minor=nonunit))
    return cap,cnt,nonunit

if __name__=='__main__':
    rich=[x**3 for x in range(-10,11)]
    cap,cnt,j=check((4,27,159),(4,3,2),rich)
    assert cap>=3 and cnt[1]>0 and j
    cap,cnt,_=check((6,83,503),(4,3,2),[x**3+5*x for x in range(-12,13)])
    assert cap>=3 and cnt[0]>0
    cap,cnt,_=check((11323,25013,86069),(4,3,2),rich)
    assert cap<=2
    tests=0
    for scores in (rich,[x**3+5*x for x in range(-10,11)],[x**3-4*x for x in range(-10,11)]):
        a=Counter(scores);e2=sum(q*q for q in a.values());e4=norm4(scores)
        for k,l in product(range(-5,6),repeat=2):
            if not k*l*(k-l):continue
            cnt=sum(a[x]*a[y]*a[z] for x in a for y in a for z in a if l*(y-x)==k*(z-x))
            assert cnt*cnt<=e2*e4
            tests+=1
    print(dict(dilated_ternary_Holder_tests=tests,pure_nondegenerate_and_repeated_scores=True))
