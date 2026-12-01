"""Rational/integer finite verification of the exact foliation and aperture identities."""
from collections import Counter,defaultdict
from fractions import Fraction as F
from itertools import product
from math import lcm


def check(A,z,c,V):
    P={x:(F(x)+z)**3+c*x for x in A}
    scale=lcm(*(v.denominator for v in P.values()),V.denominator)
    scores={x:int(v*scale) for x,v in P.items()}
    V=int(V*scale); Q=defaultdict(Counter); raw=Counter(); norm=Counter()
    for x,y,u,v in product(A,repeat=4):
        h=x+y-u-v;t=scores[x]+scores[y]-scores[u]-scores[v]
        Q[h][t]+=1;raw[t]+=1
        if h==0:
            s=x+y;a=x-u;b=x-v
            assert F(t,scale)==3*(s+2*z)*a*b
            assert (a*b==0)==(sorted([x,y])==sorted([u,v]))
            norm[bool(a*b)]+=1
    assert norm[False]==2*len(A)**2-len(A)
    W=Counter()
    for h,R in Q.items():
        W[h]=sum(m*n*max(0,2*V-abs(a-b)) for a,m in R.items() for b,n in raw.items())
    assert max(W.values())==W[0]
    hard=sum(m*n for a,m in raw.items() for b,n in raw.items() if abs(a-b)<=V)
    assert hard*V<=sum(W.values())<=(2*(A[-1]-A[0])*2+1)*W[0]
    return hard,W[0],norm[True]


def check_small_boxes(J,z,c,V):
    A=range(J,2*J+1)
    P={x:(F(x)+z)**3+c*x for x in A}
    D=lcm(*(v.denominator for v in P.values()),V.denominator)
    P={x:int(D*v) for x,v in P.items()}; tol=int(D*V)
    d=[]; L=max(1,int(J**(1/3)/3))
    for T in (P[J]+P[2*J],P[J+7]+P[J+19],2*P[2*J]-tol,2*P[J]+tol):
        R=defaultdict(list)
        for x,y in product(A,repeat=2):
            if abs(P[x]+P[y]-T)<=tol:R[(x-J)//L].append((x,y))
        for pts in R.values():
            if len(pts)>2:
                x0,y0=pts[0]; x1,y1=pts[1]
                assert all((x1-x0)*(y-y0)==(y1-y0)*(x-x0) for x,y in pts[2:])
        d.append(sum(map(len,R.values())))
    return L,d


if __name__=='__main__':
    for test in [([29,31,36,39,42,50],F(-3,7),F(2,9),F(7,3)),
                 ([35,36,37,38,39,40],F(6,5),F(-5,4),F(11)),
                 ([41,47,54,67,70,81],F(0),F(-2,5),F(41))]:
        print('true rational aperture',check(*test))
    print('local integer graph boxes',check_small_boxes(110,F(-4,7),F(5,6),F(70)))
    H=F(16,97); b=F(81,97)
    assert 1-H==F(17,21)+F(13,84)*H==b
    assert F(3,4)+H/2<b and F(2,3)/(1+b)==F(97,267)
    print('exact exponent checks',b,F(2,3)/(1+b))
