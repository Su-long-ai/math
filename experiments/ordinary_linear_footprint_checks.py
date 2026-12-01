"""Exact integer slope / full-factor identities, polynomial-height and high-skew fixtures."""
from itertools import product
from collections import Counter, defaultdict
from math import gcd

count=0
for a,b,c,d in ((1,0,0,0), (1,0,-7,0), (-3,5,1,-2), (1,-6,8,0)):
    P=lambda x: ((a*x+b)*x+c)*x+d
    A=(1,2,3,4,6,8,10)
    sf=Counter(P(x)-P(y) for x,y in product(A,repeat=2))
    c4=Counter()
    for x,y in product(sf,repeat=2):
        c4[x+y]+=sf[x]*sf[y]
    T8=sum(m*m for m in c4.values())
    for u,v in ((1,1),(1,-1),(2,3),(-2,3),(7,-4),(-7,-4),(21,8)):
        assert gcd(u,v)==1
        sign=-1 if u*v>0 else 1
        D=12*a*c-4*b*b
        marks=defaultdict(list)
        C0=Counter()
        for x,y in product(A,repeat=2):
            marks[u*x+v*y].append((x,y))
        for row in marks.values():
            freq=Counter(P(x)+sign*P(y) for x,y in row)
            assert max(freq.values())<=3
            for (x,y),(z,w) in product(row,repeat=2):
                t=P(x)-P(z)+sign*(P(y)-P(w))
                C0[t]+=1
                if not t:
                    continue
                j=(x-z)//v
                assert j and x-z==v*j and y-w==-u*j and t%j==0
                S,T=3*a*(x+z)+2*b,3*a*(y+w)+2*b
                assert v*S*S-sign*u*T*T==12*a*t//j-v*(D+3*a*a*v*v*j*j)+sign*u*(D+3*a*a*u*u*j*j)
        assert C0[0]<=3*len(A)**2
        assert T8<=len(marks)*sum(m*c4[t] for t,m in C0.items())
        count+=1
print(f"PASS: {count} exact slope, full eighth, and definite norm fixtures")
