from collections import Counter, defaultdict
from itertools import product

def tau4(n):
    n=abs(n); assert n>0
    ans=0
    for a in range(1,n+1):
        if n%a: continue
        n1=n//a
        for b in range(1,n1+1):
            if n1%b: continue
            n2=n1//b
            for c in range(1,n2+1):
                if n2%c==0: ans+=1
    return ans

def audit(A,kappa):
    P=lambda x:x**3+kappa*x
    ct=Counter(); cth=Counter(); cthq=Counter(); ctR=Counter()
    for a,b,c,d in product(A,repeat=4):
        if len({a,b,c,d})!=4: continue
        t=P(a)-P(b)-P(c)+P(d)
        h=a-b-c+d
        q=a*a-b*b-c*c+d*d
        ell=a**3-b**3-c**3+d**3
        R=(a-b)*(a-c)*(d-b)*(d-c)
        assert R!=0
        assert t==ell+kappa*h
        assert h**4+3*q*q-4*h*ell==12*R
        assert h**4+3*q*q-4*h*(t-kappa*h)==12*R
        ct[t]+=1; cth[t,h]+=1; cthq[t,h,q]+=1; ctR[t,R]+=1

    H=defaultdict(set); D=defaultdict(set); RR=defaultdict(set)
    for t,h in cth: H[t].add(h)
    for t,h,q in cthq: D[t].add((h,q))
    for t,R in ctR: RR[t].add(R)

    EH=sum(v*v for v in cth.values())
    ED=sum(v*v for v in cthq.values())
    assert sum(ct[t]**2/len(H[t]) for t in ct)<=EH+1e-12
    assert sum(ct[t]**2/len(D[t]) for t in ct)<=ED+1e-12

    for (t,R),m in ctR.items():
        assert m<=16*tau4(R)
    for t,m in ct.items():
        mx=max(ctR[t,R] for R in RR[t])
        assert len(RR[t])*mx>=m

    for L in range(1,max(ct.values(),default=0)+1):
        for K in range(1,8):
            lowH=sum(m for t,m in ct.items() if m>=L and len(H[t])<=K)
            lowD=sum(m for t,m in ct.items() if m>=L and len(D[t])<=K)
            assert lowH<=K*EH/L+1e-12
            assert lowD<=K*ED/L+1e-12

    return dict(records=sum(ct.values()),levels=len(ct),
                ordinary_energy=EH,moment_plane_energy=ED,
                max_level=max(ct.values(),default=0),
                max_level_resultant_fibre=max(ctR.values(),default=0))

fixtures=[
    (list(range(1,7)),0),
    ([1,2,4,7,9,12],2),
    ([2,5,6,10,13,17],-3),
]
for A,kappa in fixtures:
    print("PASS",A,"kappa=",kappa,audit(A,kappa))
