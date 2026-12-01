"""Finite checks for the formal posterior barrier, not numerical evidence on cubes."""
from collections import Counter
from itertools import product
from fractions import Fraction


def counts(retain_quadratic):
    P,Q,S=(3,5),(7,11),(13,17)
    K=Counter()
    D=390
    for j,p in enumerate(P):
        for d0 in range(1,D+1):
            d=p*(5000*j+d0)
            for q,s in product(Q,S):
                if d%q and d%s and (not retain_quadratic or pow(d,(q-1)//2,q)==1):
                    K[p,q,s,d]=3
    residue=Counter()
    raw=Counter()
    partial=Counter()
    for (p,q,s,d),k in K.items():
        raw[p,d]+=k
        partial[p,q,d]+=k
        residue[q,d%q]+=k
    m=Counter()
    for (q,t),w in residue.items():m[q]+=w
    for q in Q:
        assert max(w for (r,t),w in residue.items() if r==q)*q <= 3*m[q]
    assert sum(k*k for k in raw.values()) <= len(Q)*len(S)*sum(k*k for k in K.values())
    assert sum(k*k for k in partial.values()) <= len(S)*sum(k*k for k in K.values())
    if retain_quadratic:
        assert all(pow(t,(q-1)//2,q)==1 for q,t in residue)
    return sum(K.values()),sum(k*k for k in raw.values()),sum(k*k for k in partial.values()),sum(k*k for k in K.values())


def affine_test(q,points,retain_quadratic):
    def forms(x):
        eps=(1,1,-1,-1,-1,-1,1,1)
        return tuple(sum(e*c[j]*v for e,c,v in zip(eps,points,x))%q for j in (0,1))
    C=Counter()
    total=0
    for a,b,c,e,f,g in product(range(q),repeat=6):
        d=(b-c)%q
        if not d or (retain_quadratic and pow(d,(q-1)//2,q)!=1): continue
        h=(e+f-g-d)%q
        x=(a,b,c,a,e,f,g,h)
        C[forms(x)]+=1
        total+=1
    assert max(C.values())*q<=3*total
    return len(C),Fraction(max(C.values()),total)


if __name__=='__main__':
    print('raw / p,d / p,q,d / p,q,s,d',counts(False),counts(True))
    for u in [((1,0), (0,0), (0,0), (1,0)) + ((0,1),)*4,
              ((1,0), (1,1),(2,2),(0,0),(1,2),(0,1),(2,0),(2,1))]:
        print('transverse max at q=5',affine_test(5,u,False),affine_test(5,u,True))
