"""Exact cubic pair exceptional and complementary CRT projection tests."""
from collections import Counter, defaultdict
from itertools import product

C0=0
for a,b,c,d in ((1,0,0,0),(1,-9,0,5),(-2,3,4,-9),(2,-12,1,4)):
    P=lambda x: ((a*x+b)*x+c)*x+d
    K=9*a*c-3*b*b
    c0=27*a*a*d-b**3-K*b
    M=80
    for p,q in ((7,12),(11,8),(13,7),(17,5)):
        Bs=([x for x in range(1,M+1) if x%p==2],
            [x for x in range(1,M+1) if x%p in (2,)])
        # Also test statistically unrelated score lanes.
        B1,B2=Bs[0], [x for x in range(1,M+1) if x%p==3]
        C=[x for x in range(1,M+1) if x%q==4]
        assert p*q>M
        assert max(Counter(P(x)%p for x in C).values())<=3
        for Xs,Ys in ((B1,B1),(B1,B2)):
            pair=Counter()
            zeros_l,zeros_r=Counter(),Counter()
            for x,y in product(Xs,Ys):
                X,Y=3*a*x+b,3*a*y+b
                t=P(x)+P(y)
                assert 27*a*a*t-2*c0==(X+Y)*(X*X-X*Y+Y*Y+K)
                if 27*a*a*t==2*c0:
                    zeros_l[x]+=1
                    zeros_r[y]+=1
                pair[t]+=1
            assert max(zeros_l.values(),default=0)<=3
            assert max(zeros_r.values(),default=0)<=3
            whole=Counter()
            split=defaultdict(Counter)
            row=Counter(P(z)%p for z in C)
            for t,m in pair.items():
                for z in C:
                    f=t+P(z)
                    whole[f]+=m
                    split[P(z)%p][f]+=m
            energy=sum(m*m for m in whole.values())
            assert energy==sum(m*m for v in split.values() for m in v.values())
            assert energy<=sum(k*k for k in row.values())*sum(k*k for k in pair.values())
            C0+=1
print(f"PASS: {C0} exact mixed-sixth / role-overlap / CRT fixtures")
