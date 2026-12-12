from collections import Counter
from cmath import exp
from math import pi


def check_projection():
    B={4*a+17*b for a in range(-7,8) for b in range(-3,4)}
    B2={x+y for x in B for y in B}
    B3={x+y for x in B for y in B2}
    for q in (8,27,64,125):
        fibre=max(Counter(x%q for x in B).values())
        K={x for x in B if x%q==0}
        reps={x%q:x for x in B}
        assert len({x+y for x in reps.values() for y in K})==len(reps)*len(K)
        assert len(reps)*len(K)<=len(B2)
        assert len({x%q for x in B2})*fibre<=len(B3)
    print("exact true quotient injection",len(B),len(B2),len(B3))


def check_clean():
    for p in (5,7,11):
        q=p**3
        f=lambda x:x**3-3*x
        df=lambda x:3*x*x-3
        X=list(range(1,36))+[q+i for i in range(3,13)]+[q*2+i for i in range(7,11)]
        good=[x for x in X if df(x)%p]
        counts=Counter(x%q for x in good)
        scores=Counter(f(x)%q for x in good)
        raw=sum(v*v for v in counts.values())
        sc=sum(v*v for v in scores.values())
        for s in scores:
            rr={x%q for x in good if f(x)%q==s}
            assert len(rr)<=3
        assert sc<=3*raw
        theta=1/31021
        by_score={}
        for x in good:
            y=f(x)
            by_score[y%q]=by_score.get(y%q,0)+exp(2j*pi*(theta*y%1))
        rhs=q*sum(abs(t)**2 for t in by_score.values())
        lhs=0
        for a in range(q):
            value=sum(t*exp(2j*pi*((a*s)%q)/q) for s,t in by_score.items())
            lhs+=abs(value)**2
        assert abs(lhs-rhs)<1e-7*max(1,rhs)
        assert lhs<=q*sc+1e-7
        print("nonpure clean fibre and exact-discrete parseval",p,len(good),raw,sc)


if __name__=="__main__":
    check_projection()
    check_clean()
