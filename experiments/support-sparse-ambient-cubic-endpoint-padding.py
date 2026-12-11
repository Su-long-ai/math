"""Exact finite checks for the randomly dispersed ambient endpoint mechanism."""
from collections import Counter, defaultdict
from itertools import combinations, product
from math import comb, gcd
from random import Random


def moment(C,k):
    if k==0:
        return 1
    reps=Counter(sum(x**3 for x in w) for w in product(C,repeat=k//2))
    return sum(z*z for z in reps.values())


def full_stock(core,R):
    assert not set(core)&set(R)
    out_index={x:i for i,x in enumerate(R)}
    roster=defaultdict(Counter)
    base=Counter()
    D=len(R)
    for w in product(core+R,repeat=4):
        score=sum(x**3 for x in w)
        out=[0]*D
        for x in w:
            if x in out_index:
                out[out_index[x]]+=1
        roster[score][tuple(out)]+=1
        if sum(out)==0:
            base[score]+=1
    full=sum(sum(B.values())**2 for B in roster.values())
    core_e8=sum(v*v for v in base.values())
    noactive=sum(sum(v*v for v in B.values()) for B in roster.values())
    mixed=Counter()
    for B in roster.values():
        for (m,u),(p,v) in product(B.items(),repeat=2):
            if m!=p:
                mixed[sum(x!=y for x,y in zip(m,p))]+=u*v
    assert 1 not in mixed and sum(mixed.values())+noactive==full
    rhs=0
    inactive_by_size=[]
    for h in range(5):
        reps=Counter(tuple(sorted(w)) for w in product(R,repeat=h))
        term=comb(4,h)**2*sum(z*z for z in reps.values())*moment(core,8-2*h)
        inactive_by_size.append(term)
        rhs+=term
    assert rhs==noactive
    return dict(rawCounts=(len(core),len(R)),trueE8=full,coreE8=core_e8,
                inactiveBySize=inactive_by_size,namedActiveCount=dict(mixed))


def norm_and_forced_fixture():
    d=7
    # From two true c=2 rows. This gives a mixed private octet, so the
    # nonzero active-outlier side of the finite test is not vacant.
    r1=(2353,2351,336,168)
    r2=(57625,57623,2940,1764)
    for a,x,b,y in (r1,r2):
        assert a**3-x**3-b**3+y**3==2
    core=sorted({d*j for j in (1,2,3,4,6,8,24,48,252,420)})
    R=sorted({2353,2351,57625,57623,5,17})
    assert all(x%d==0 for x in core) and all(x%d for x in R)
    exact=full_stock(core,R)
    assert exact["namedActiveCount"].get(4,0)>0
    # Check the finite multiplicity range in the diagonal N=0 obstruction.
    for a,b in product(range(-4,5),repeat=2):
        if not a or not b:
            continue
        for x,y in product(range(1,45),repeat=2):
            if a*x**3+b*y**3==0:
                assert x==y and a==-b
    return exact


def raw_spread():
    d,M=53,2400
    rnd=Random(616031)
    R=sorted(rnd.sample([x for x in range(1,M+1) if x%d],39))
    e=Counter(x-y for x,y in product(R,repeat=2))
    assert gcd(d,R[0]-d)==1
    maxima={}
    for W in (12,39,100):
        found=0
        for s in range(1,M+1):
            for a in R:
                hit=sum((x-a)%s==0 and 0<=(x-a)//s<W for x in R if x>=a)
                found=max(found,hit)
        assert found< len(R)//2
        maxima[W]=found
    return dict(outliers=len(R),distinctTrueDifferences=len(e),trueRawEnergy=sum(x*x for x in e.values()),
                maxActualAPTaps=maxima)


if __name__=="__main__":
    print("exact-mixed",norm_and_forced_fixture())
    print("sparse-ambient",raw_spread())
