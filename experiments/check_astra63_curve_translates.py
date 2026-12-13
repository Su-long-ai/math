#!/usr/bin/env python3
"""Exact finite sanity checks, not a computational proof of incidence."""
from collections import Counter, defaultdict
from itertools import product
import cmath
import math


def run(p, kappa, t):
    sq=defaultdict(list)
    for v in range(p):
        sq[v*v%p].append(v)
    pairs=[(u,r) for u in range(1,p)
           for r in sq[((4*t-u**3-4*kappa*u)*pow(3*u,-1,p))%p] if r]
    C={(u*r%p,r) for u,r in pairs}
    assert len(C)==len(pairs) and C
    add=lambda x,y: ((x[0]+y[0])%p,(x[1]+y[1])%p)
    sub=lambda x,y: ((x[0]-y[0])%p,(x[1]-y[1])%p)
    F=lambda a,b: (a**3+3*a*b**4+4*kappa*a*b*b-4*t*b**3)%p
    assert all(F(a,b)==0 for a,b in C)
    if p<50:
        assert all(F(a,b)!=0 or b==0 or (a,b) in C
                   for a,b in product(range(p),repeat=2))
        assert {((-a)%p,(-b)%p) for a,b in C}==C
        shifts=0
        for h in product(range(p),repeat=2):
            if h!=(0,0):
                assert len(C.intersection({add(x,h) for x in C}))<=25
                shifts+=1
        for B in (C,set(sorted(C)[::2])):
            n=len(B)
            r2=Counter(add(x,y) for x,y in product(B,repeat=2))
            assert max((v for u,v in r2.items() if u!=(0,0)),default=0)<=25
            assert sum(v*v for v in r2.values())<=26*n*n
            r3=Counter()
            for u,v in r2.items():
                for x in B:
                    r3[add(u,x)]+=v
            assert max(r3.values())<=26*n
            assert sum(v*v for v in r3.values())==sum(
                r3[u]*r2[v] for u,v in product(r3,r2) if sub(u,v) in B)

        L=7
        def conv(x,y):
            return [sum(x[i]*y[j-i] for i in range(j+1))%p for j in range(L)]
        def Fser(X,Y):
            X2=conv(X,X)
            Y2=conv(Y,Y)
            Y3=conv(Y2,Y)
            terms=(conv(X2,X),conv(X,conv(Y3,Y)),conv(X,Y2),Y3)
            return [(a+3*b+4*kappa*c-4*t*d)%p for a,b,c,d in zip(*terms)]
        checked=0
        for a,b in C:
            db=(12*a*b**3+8*kappa*a*b-12*t*b*b)%p
            if not db:
                continue
            X=[a,1]+[0]*(L-2)
            Y=[b]+[0]*(L-1)
            for j in range(1,L):
                Y[j]=-Fser(X,Y)[j]*pow(db,-1,p)%p
            assert Fser(X,Y)==[0]*L
            q=(3,7)
            a0,b0=sub(q,(a,b))
            XX=[(q[0]-a0)%p]+X[1:]
            YY=[(q[1]-b0)%p]+Y[1:]
            assert Fser(XX,YY)==[0]*L
            checked+=1
        assert checked
        print("elliptic: field,kappa,t,feature points,shifts,local branches",
              p,kappa,t,len(C),shifts,checked)
    else:
        # A field-level counterexample to arbitrary source-adaptive rescaling.
        au={u:r for u,r in pairs}
        ar={r:u for u,r in pairs}
        H=max(2,math.floor(p**0.43/5))
        def window(D):
            a=max(range(p),key=lambda c:sum((c+i)%p in D for i in range(H)))
            return a,[(a+i)%p for i in range(H) if (a+i)%p in D]
        u0,U=window(au)
        s0,S=window(ar)
        z=0j
        for u,s in product(U,S):
            r,v=au[u],ar[s]
            phase=(pow(r,-1,p)*r*s*(u-v)+s*v-s0*u-u0*s+u0*s0)%p
            assert phase==((u-u0)%p)*((s-s0)%p)%p
            z+=cmath.exp(2j*math.pi*phase/p)
        bias=abs(z)/(len(U)*len(S))
        assert bias>.95 and min(len(U),len(S))>=4
        print("field-only arbitrary-scale obstruction: p,H,|U|,|S|,bias",
              p,H,len(U),len(S),bias)


def actual(pool, a, b, c, p, expected):
    f=lambda j:a*j**3+b*j**2+c*j
    g=lambda x:x**3+(9*a*c-3*b*b)*x
    roots=Counter(t%p for t in pool)
    E=sum(v*v for v in roots.values())
    binary=Counter(f(x)+f(y) for x,y in product(pool,repeat=2))
    T4=sum(v*v for v in binary.values())
    cells=defaultdict(list)
    levels=Counter()
    for P in product(pool,repeat=4):
        z=sum(map(f,P))
        t=(f(P[0])+f(P[1]))%p
        x,xp=(3*a*j+b for j in P[:2])
        assert (g(x)+g(xp)-27*a*a*t-2*(9*a*b*c-2*b**3))%p==0
        cells[z,t].append((x,xp))
        levels[z]+=1
    T=sum(t*t for t in levels.values())
    W=sum(len(v)**2 for v in cells.values())
    assert (T,W)==expected and p*W>=T
    cap2=flat2=0
    total=0j
    via_feature=0j
    for (z,t),P in cells.items():
        h=1+(z+2*t)%(p-1)
        A=Counter((x%p,xp%p) for x,xp in P)
        cap2+=sum(u*u for u in A.values())
        flat2+=sum(v for (x,xp),v in A.items() if x==xp)**2
        for (x,xp),(y,yp) in product(P,repeat=2):
            u,r,v,s=x+xp,x-xp,y+yp,y-yp
            d=g(x-yp)+g(xp-y)-g(x-y)-g(xp-yp)
            assert d==3*r*s*(u-v)
            # Nonzero native h is fixed only inside this cell.
            real=(z%97)/97
            total+=cmath.exp(2j*math.pi*(real+(h*d%p)/p))
            via_feature+=cmath.exp(2j*math.pi*(real+(3*h*(u*r*s-r*s*v)%p)/p))
    assert cap2<=E**2*T4 and flat2<=E**2*T4
    assert abs(total-via_feature)<1.e-5
    print("true swap n,T,W,E,head-atom-square,flat-square,bound",
          len(pool),T,W,E,cap2,flat2,E**2*T4)


if __name__=="__main__":
    actual(range(1,15),1,0,0,11,(1000514,193418))
    actual((1,2,3,5,7,8,10,13,14),2,-5,4,11,(111545,32785))
    for x in ((11,0,1),(17,1,2),(29,0,5),(37,2,4),
              (4001,0,13),(10009,1,4)):
        run(*x)
