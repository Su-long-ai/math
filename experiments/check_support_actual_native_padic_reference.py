#!/usr/bin/env python3
"""Original C at all lift digits, original G only mod p; count actual scalar fibres."""
from collections import Counter
from itertools import product

def test(p,kap,E=(2,1,4,3),required_bad=None,canonical=False):
    f=lambda x:x**3+kap*x
    fp=lambda x:3*x*x+kap
    x,y,X,Y=E
    CE=f(x)-f(y)-f(X)+f(Y)
    G=f(x)-f(y)
    def value(F):
        u,v,U,V=F
        if canonical:
            j,r,k,s=x-y,X-Y,u-v,U-V
            return CE*(j-r)*k*s*(k-s)*(j*k-r*s)
        a,b,c,d=x-u,y-v,X-U,Y-V
        A,B=a-c,b-d
        D=f(x)-f(u)-f(X)+f(U)
        N=a*b-c*d
        return D*A*B*b*d*N
    good=bad=0
    for F in product(range(p),repeat=4):
        u,v,U,V=F
        ff=f(u)-f(v)-f(U)+f(V)
        if (ff-CE)%p or (f(u)-f(v)-G)%p or not (fp(V)%p and value(F)%p): continue
        if canonical and (not ((u+v)*(U+V)%p) or not ((x-X+U-u)*(y-Y+V-v)%p)):
            continue
        h0=value(F)
        di=[]
        for k in range(4):
            step=list(F);step[k]+=p
            di.append(((value(step)-h0)//p)%p)
        dC=[fp(u),-fp(v),-fp(U),fp(V)]
        inv=pow(fp(V)%p,-1,p)
        nonsingular=any((di[i]-dC[i]*inv*di[3])%p for i in range(3))
        vals=Counter()
        gvals=set()
        for u1,v1,U1 in product(range(p),repeat=3):
            uu,vv,UU=u+p*u1,v+p*v1,U+p*U1
            rhs=CE-(f(uu)-f(vv)-f(UU)+f(V))
            assert rhs%p==0
            VV=V+p*((rhs//p)*inv%p)
            GG=f(uu)-f(vv)
            assert (GG-G)%p==0
            assert (GG-f(UU)+f(VV)-CE)%(p*p)==0
            vals[value((uu,vv,UU,VV))%(p*p)]+=1
            gvals.add(GG%(p*p))
        assert sum(vals.values())==p**3
        if canonical: assert nonsingular
        if nonsingular:
            assert len(vals)==p and set(vals.values())=={p*p}
            wild=Counter()
            for I,w in vals.items():
                wild[(pow(I,p-1,p*p)-1)//p]+=w
            assert len(wild)==p and set(wild.values())=={p*p}
            good+=1
        else:
            assert len(vals)==1
            bad+=1
        if fp(u)%p or fp(v)%p:
            assert len(gvals)==p, "must not condition the exact G's higher digit"
    assert good>0
    if required_bad is not None: assert bad>=required_bad
    print(p,kap,canonical,good,bad)

test(11,0)
test(13,-1)
test(17,0,E=(6,12,9,4),required_bad=1)
test(11,0,E=(3,1,5,2),canonical=True)
test(13,-1,E=(3,1,5,2),canonical=True)
