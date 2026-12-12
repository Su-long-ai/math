"""Check true ledgers and both Cauchy squares; Weil's bound is not numerical."""
from collections import Counter, defaultdict
from math import isqrt, pi
from cmath import exp


def char(t,p):
    t%=p
    if not t:
        return 0
    return 1 if pow(t,(p-1)//2,p)==1 else -1


def gram_upper(D,p):
    K=[[char(D(a,b),p) for b in range(p)] for a in range(p)]
    G=[[sum(A[j]*B[j] for j in range(p)) for B in K] for A in K]
    return max(sum(abs(v) for v in row) for row in G)**0.5


def scores(H,k):
    f=lambda x:x**3+k*x
    r=Counter(f(x)+f(y) for x in H for y in H)
    cells=defaultdict(list)
    for t,w in r.items():
        for s,v in r.items():
            cells[t+s].append((t,s,w*v))
    return r,cells


def trial(H,k,b,P):
    r,cells=scores(H,k)
    seeds={}
    for t in sorted(r):
        seeds.setdefault(t%b,t)
    s0=min(r)
    D={}
    for l,t0 in seeds.items():
        D[l]=(lambda c,d: lambda t,s:(t*s+c)*(t+s*s+d)*(s+1)**2)(
            1-t0*s0,1-t0-s0*s0)
    roster=[]
    for cell in cells.values():
        for t,s,w in cell:
            for T,S,V in cell:
                if (t-T)%b==0:
                    roster.append((t,s,T,S,w*V,t%b))
    assert roster
    accepted=Counter()
    test_primes={}
    for l in D:
        test_primes[l]=[p for p in P if (p+l)%7!=0]
        assert len(test_primes[l])>=2
    positive=0
    certified=0
    qp_counts=0
    for t,s,T,S,w,l in roster:
        D_value=D[l](t,s)
        ss=sum(char(D_value,p) for p in test_primes[l])
        positive+=w*ss*ss
        if D_value>0 and isqrt(D_value)**2==D_value:
            accepted[t-T]+=w
            g=sum(D_value%p==0 for p in test_primes[l])
            certified+=w*(len(test_primes[l])-g)**2
            assert ss==len(test_primes[l])-g
    assert positive>=certified>0
    for q0,q in enumerate(P):
        for p in P[q0+1:]:
            m=p*q
            sub=[l for l in D if p in test_primes[l] and q in test_primes[l]]
            first=Counter()
            other=Counter()
            twist=Counter()
            for t,s,T,S,w,l in roster:
                if l not in sub:
                    continue
                if (t-T)%m==0:
                    first[t-T]+=w
                if (s-S)%m==0:
                    other[t-T]+=w
                if s!=S:
                    assert t!=T and t-T==S-s
                twist[t-T]+=w*char(D[l](t,s),p)*char(D[l](t,s),q)
            assert first==other
            G=max((gram_upper(D[l],p)*gram_upper(D[l],q) for l in sub),default=0)
            for shift in (0,1/(b*m+4),1/(2*b+1),float(Fraction(3,19))):
                W=sum(v*exp(2j*pi*h*shift) for h,v in first.items())
                U=sum(v*exp(2j*pi*h*shift) for h,v in twist.items())
                assert abs(W.imag)<1e-6*max(1,abs(W.real))
                assert W.real>=-1e-7
                assert abs(U)<=G*max(0,W.real)+1e-5
                qp_counts+=1
    return len(roster),sum(accepted.values()),qp_counts


if __name__=="__main__":
    from fractions import Fraction
    A=(2,3,5,7,8,9,11,13)
    hits,accepted,comp=map(sum,zip(*(trial(A,k,b,(5,7,11,13,17))
                                    for k,b in ((0,1),(2,19),(-2,19),(2,19*23)))))
    print(f"{hits} actual ordered marked score records, {accepted} weighted exact square witnesses, "
          f"{comp} same-shift CRT Cauchy/character comparisons")
