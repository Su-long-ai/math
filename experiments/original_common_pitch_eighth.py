"""Exact checks of the conductor, true cell-lag fourth test and endpoint controls."""

from collections import Counter, defaultdict
from itertools import product
from math import gcd, prod


def val(f,x):
    a,b,c,e=f
    return ((a*x+b)*x+c)*x+e


def content(f,D,x):
    a,b,c,_=f
    return gcd(3*a*x*x+2*b*x+c,D*(3*a*x+b),a*D*D)


def local():
    tot=0
    examples=0
    for p,d in ((2,6),(3,4),(5,3),(7,2),(11,2)):
        D=p**d
        for a,b,c in product((-6,-3,1,2,5,7),range(-4,5),range(-4,5)):
            f=a,b,c,7
            groups=Counter()
            plain=Counter()
            for r in range(D):
                g=content(f,D,r)
                assert g==content(f,D,r-3*D)==content(f,D,r+2*D)
                u=val(f,r)
                assert (val(f,r+5*D)-u)%(D*g)==0
                groups[g,u%(D*g)]+=1
                plain[u%D]+=1
                tot+=1
            assert max(groups.values())<=3
            examples+=max(plain.values())>3
    assert examples>0
    print("prime-power conductor inputs, plain inverse failures:",tot,examples)


def conv(X,Y):
    Z=defaultdict(int)
    for x,a in X.items():
        for y,b in Y.items():
            Z[x+y]+=a*b
    return {z:v for z,v in Z.items() if v}


def test(f,A,weights,cell,modulus,limit,cap):
    a,b,_,_=f
    S={x:val(f,x) for x in A}
    freq=defaultdict(int)
    for x in A:
        freq[S[x]]+=weights[x]
    tr=conv(freq,{-k:v for k,v in freq.items()})
    four=conv(tr,tr)
    T8=sum(v*v for v in four.values())
    support=Counter()
    raw_four=Counter(u+v-w-z for u,v,w,z in product(S.values(),repeat=4))
    by_lag=defaultdict(list)
    for x,y in product(A,repeat=2):
        if x!=y and cell(x)==cell(y):
            by_lag[x-y].append(y)
    W=defaultdict(int)
    for h,Y in by_lag.items():
        for x,y in product(Y,repeat=2):
            l=S[x+h]-S[x]-S[y+h]+S[y]
            assert l==h*(x-y)*(3*a*(x+y+h)+2*b)
            assert l%modulus==0 and abs(l)<=limit
            if not l:
                assert x==y
            support[l]+=1
            W[l]+=weights[x]*weights[x+h]*weights[y]*weights[y+h]
    m=len(A)
    loads=Counter(cell(x) for x in A)
    r=len(loads)
    B=max(loads.values())
    assert support[0]<=m*B
    norm=sum(W[k]*four.get(-k,0) for k in W)
    assert 0<=norm<=sum(support[k]*raw_four[-k] for k in support)
    assert T8<=2*r*r*(m*m*four[0]+len(by_lag)*norm)
    assert sum(v for k,v in raw_four.items() if not k%modulus and abs(k)<=limit)<=m**3*B*cap
    return T8,norm,sum(support[k]*raw_four[-k] for k in support if k!=0)


def main():
    local()
    cases=Counter()
    for f in ((1,0,0,0),(2,-3,5,-19),(-3,2,-1,1)):
        for D in (6,12,18,25,30,35,36):
            K=5
            for sign in (-1,1):
                N=4000
                A=sorted({sign*(N+7+j*(K*D+13)+D*i) for j in range(4) for i in range(K) if (i+j)%8!=2})
                assert all(N<=abs(x)<2*N for x in A)
                root=lambda x:(x//(K*D),x%D)
                score=lambda x:(val(f,x)%(D+1),(val(f,x)+13)//(10*N*N*K*D))
                for signed in (0,1):
                    wt={x:(-1 if signed and (j%3==0 or j%7==5) else 1) for j,x in enumerate(A)}
                    for g in {content(f,D,x) for x in A}:
                        X=[x for x in A if content(f,D,x)==g]
                        lim=90*N*N*K*D
                        tv,tt,nz=test(f,X,wt,root,D*g,lim,190*9)
                        cases["common-pitch groups"]+=1
                        cases["nonzero contractions"]+=nz
                    tv,tt,nz=test(f,A,wt,score,D+1,20*N*N*K*D,6)
                    cases["score partitions"]+=1
                    cases["nonzero contractions"]+=nz
    n=16
    for d in (1,7,36):
        f=(1,0,0,0)
        A=[d*x for x in range(1,n+1)]
        tv,_,_=test(f,A,dict.fromkeys(A,1),lambda x:((x-d)//(4*d),x%d),d**3,4*(n*d)**3,4)
        assert tv*4>=n**5
        if d==1:
            base=tv
        assert tv==base
        cases["true dilated fifth-scale controls"]+=1
    assert cases["nonzero contractions"]
    print("restricted mixed rectangle, true fourth and eighth:",dict(cases),"control T8",base)


if __name__=="__main__":
    main()
