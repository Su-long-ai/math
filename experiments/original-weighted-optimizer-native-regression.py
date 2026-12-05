"""Exact weighted recut checks and numerical stationary-point diagnostics.

The finite optimizations are not certificates of global optimality. The
covariance theorem in the associated note is proved at a global maximum;
this script is only a numerical regression of its formula and normalization.
"""
from collections import defaultdict
from itertools import product
import random

def conv(a,b,integer=False):
    out=defaultdict(int if integer else float)
    for i,x in a.items():
        for j,y in b.items():out[i+j]+=x*y
    return dict(out)

def optimizer(scores,q):
    mu=[1/len(scores)]*len(scores)
    prev=0.
    for it in range(3000):
        w=[x**(1/q) for x in mu]; a=dict(zip(scores,w))
        r2=conv(a,a);r3=conv(r2,a);r4=conv(r2,r2)
        K=sum(v*v for v in r4.values())
        assert K>=prev*(1-1e-12)
        marg=[w[i]*sum(v*r4.get(s+f,0.) for s,v in r3.items())/K for i,f in enumerate(scores)]
        err=sum(abs(a-b) for a,b in zip(mu,marg))
        if err<1e-11:return mu,w,K,it,err
        mu=[x/sum(marg) for x in marg];prev=K
    return mu,w,K,it,err

def covariance_test(scores,q,seed):
    mu,w,K,it,err=optimizer(scores,q)
    assert err<1e-8,(scores,it,err)
    rows=defaultdict(list)
    for I in product(range(len(scores)),repeat=4):
        z=sum(scores[i] for i in I);p=1.
        for i in I:p*=w[i]
        rows[z].append((I,p))
    sums={z:sum(p for _,p in rr) for z,rr in rows.items()}
    rng=random.Random(seed);worst=-1
    for _ in range(25):
        u=[[rng.uniform(-1,1) for _ in scores] for _ in range(8)]
        mean=0.;second=0.
        for z,rr in rows.items():
            s=sums[z];v=s*s/K
            a=b=aa=bb=0.
            for I,p in rr:
                y=sum(u[i][x] for i,x in enumerate(I))
                z0=sum(u[i+4][x] for i,x in enumerate(I));p/=s
                a+=p*y;b+=p*z0;aa+=p*y*y;bb+=p*z0*z0
            mean+=v*(a+b);second+=v*(aa+bb+2*a*b)
        var=second-mean**2
        rhs=q*sum(sum(m*x*x for m,x in zip(mu,ui))-sum(m*x for m,x in zip(mu,ui))**2 for ui in u)
        assert var<=rhs+1e-7,(scores,var,rhs)
        worst=max(worst,var/rhs)
    print("numerical stationary point",scores,"iterations",it,"marginal L1",err,"max tested covariance ratio",worst)

def exact_recut(A,k):
    f=lambda x:x*x*x+k*x
    w={x:i+1 for i,x in enumerate(A)}
    for m in [2,3,5,7,11,13]:
        H=defaultdict(list)
        for x in A:H[f(x)%m].append(x)
        full=defaultdict(int);cross=defaultdict(int)
        for hh in H.values():
            for x,y in product(hh,repeat=2):
                if x!=y:full[f(x)-f(y)]+=w[x]*w[y]
        for flags in product(range(2),repeat=len(A)):
            color=dict(zip(A,flags))
            for hh in H.values():
                for x,y in product(hh,repeat=2):
                    if color[x]==0 and color[y]==1:cross[f(x)-f(y)]+=4*w[x]*w[y]
        assert all(cross[d]==(2**len(A))*full[d] for d in cross.keys()|full.keys())
        b=defaultdict(int)
        for x,y,u,v in product(A,repeat=4):
            t=f(x)-f(y)-f(u)+f(v)
            if t%m:continue
            c=tuple(f(z)%m for z in (x,y,u,v))
            b[t,c]+=w[x]*w[y]*w[u]*w[v]
        lhs=sum(v*v for v in b.values())
        Ds={}
        for c,hh in H.items():
            D=defaultdict(int)
            for x,y in product(hh,repeat=2):D[f(x)-f(y)]+=w[x]*w[y]
            Ds[c]=D
        rhs=0
        for c in product(H,repeat=4):
            if (c[0]-c[1]-c[2]+c[3])%m:continue
            F=conv(conv(Ds[c[0]],Ds[c[1]],True),conv(Ds[c[2]],Ds[c[3]],True),True)
            rhs+=F.get(0,0)
        assert lhs==rhs,(m,lhs,rhs)
    print("exact weighted partitions and native recut verified",A,k)

if __name__=="__main__":
    for k in [0,-5,7]:exact_recut([2,3,4,5,8,9],k)
    for i,scores in enumerate([[x**3 for x in [1,2,3,4,5]],
                               [x**3-5*x for x in [2,3,5,7,9]],
                               [x**3 for x in [1,2,3,5,6]]]):
        covariance_test(scores,8/5.1,17+i)
