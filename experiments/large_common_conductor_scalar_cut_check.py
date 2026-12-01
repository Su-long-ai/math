"""Exact checks of compressed score cells and non-forcing family, not asymptotics."""
from collections import Counter, defaultdict
from itertools import combinations,product
from math import ceil,gcd,prod
import sympy as sy


def local(x,p,e,k):
    def v(y):
        if not y:return 20*e+20 # only used inside capped expressions
        r=0
        while y%p==0:r+=1;y//=p
        return r
    a,b=v(3*x*x+k),v(3*x)
    j=next(h for h in range(e+1) if min(a+h,b+2*h,3*h)>=e)
    return j,max(j,min(2*j+b,3*j)-a)


def check(A,k,conductors):
    M=max(map(abs,A));f=lambda x:x**3+k*x
    n=len(A)
    assert len({f(x) for x in A})==n
    moduli={};count=Counter();ram=0
    for m in conductors:
        factors=list(sy.factorint(m).items()); classes=defaultdict(lambda:defaultdict(list))
        for x in A:
            dat=[(p,*local(x,p,e,k)) for p,e in factors]
            row=tuple((p,j,x%p**j) for p,j,T in dat)
            Q=prod(p**T for p,j,T in dat)
            classes[f(x)%m][row].append((x,Q))
        G=Counter()
        for C,rows in classes.items():
            assert len(rows)<=3**len(factors)
            T=[]
            for row,pts in rows.items():
                Q=pts[0][1]
                assert all(q==Q for x,q in pts)
                if Q<M: continue
                T.extend(x for x,q in pts)
                Smod={}
                for x,y,z in product([x for x,q in pts],repeat=3):
                    W=f(x)+f(y)+f(z); s=x+y+z
                    assert Smod.setdefault(W,s%Q)==s%Q
                    assert 3*(x+y)*(x+z)*(y+z)==s**3+k*s-W!=0
            for x,y in product(T,repeat=2):
                if x==y:continue
                v=f(x)-f(y);assert v and v%m==0
                G[v]+=1; count[x,y]+=1
                ram+=gcd((3*x*x+k)*(3*y*y+k),m)>1
        H=Counter()
        for v,a in G.items():
            for w,b in G.items():H[v+w]+=a*b
        moduli[m]=H
    L=set().union(*(set(v) for v in moduli.values()))-{0}
    for l in L:
        cs=[v[l] for m,v in moduli.items() if l%m==0]
        assert sum(cs)**2<=len(cs)*sum(v*v for v in cs)
    return len(L),sum(count.values()),ram,sum(sum(h.values()) for h in moduli.values())


def check_local():
    hits=0
    for p,e in [(2,7),(3,5),(5,4),(7,3)]:
        q=p**e
        for k in (-27,-9,-2,0,1,3,12):
            cells=defaultdict(dict)
            for x in range(q):
                j,t=local(x,p,e,k)
                rows=cells[(x**3+k*x)%q]
                key=(j,x%p**j)
                assert rows.setdefault(key,t)==t
            for rows in cells.values():
                assert len(rows)<=3
                for (j,b),(h,c) in combinations(rows,2):
                    assert (b-c)%p**min(j,h)!=0
                hits+=len(rows)
    return hits


def obstruction():
    t=sy.symbols('t')
    X=(t+1,t-1,12*t+12,12*t-12)
    Y=(9*t+11,9*t-11,10*t+8,10*t-8)
    assert sy.expand(sum(x**3 for x in X)-sum(y**3 for y in Y))==0
    assert sy.expand(sum(X)-sum(Y))==-12*t
    V={(i,j):sy.Poly(x**3-y**3,t) for i,x in enumerate(X) for j,y in enumerate(Y)}
    rs=[abs(V[a].resultant(V[b])) for a,b in combinations(V,2) if a[0]!=b[0] and a[1]!=b[1]]
    assert len(rs)==72 and min(rs)>0
    return len(rs),max(rs)


if __name__=='__main__':
    print("local rows",check_local())
    D=[6,8,10,12,15,16,18,20,21,25,27,28,30,32,36,45,49,60,64,75]
    for A,k in [(list(range(1,43)),0),(list(range(1,43)),1),
                ([1,2,5,6,7,12,18,27,31,42,49,51,58,63,71,76,89,97],-2)]:
        print(len(A),k,check(A,k,D))
    print("nonforcing",obstruction())
