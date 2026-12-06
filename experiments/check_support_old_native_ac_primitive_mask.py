#!/usr/bin/env python3
"""Old p|s true A_c valuation charts; primitive determinant-mask averages."""
from collections import defaultdict, Counter
from itertools import islice, product

p=7
mod=p*p
kap=7
s=-168
assert s%p==0 and s%mod!=0 and pow(3,(p-1)//2,p)==p-1
def f(x):return x**3+kap*x
def shore(t):return (2*t+1,2*t-1,t+4,t-4)
def N(t):return 90*t*t+18
def v(t):
    n=0
    while t%p==0:t//=p;n+=1
    return n
def norm(x):
    e=v(x); d=v(s)
    if e<d:return ("below",e,0,3*e)
    if e>d:return ("above",e,0,e+2*d)
    X,S=x//p**d,s//p**d
    for sig in (1,-1):
        if (X-sig*S)%p==0:
            k=v(X-sig*S)
            return ("near"+str(sig),d+k,sig*s,3*d+k)
    return ("regular",d,0,3*d)
def A(x,y,c):return 2*(x+y)*(x*y-s*s)-c*s*(x-y)**2
def exactdiv(x,d):
    a,b=divmod(x,d);assert b==0;return a
def deriv(x,y,c,e,a,F):
    Dx=2*(2*x*y+y*y-s*s)-2*c*s*(x-y)
    Dy=2*(2*x*y+x*x-s*s)+2*c*s*(x-y)
    Dxy=4*(x+y)+2*c*s
    FX=exactdiv(Dx*p**e,p**a)%p
    FY=exactdiv(Dy*p**e,p**a)%p
    FXY=exactdiv(Dxy*p**(2*e),p**a)%p
    G=(FXY*F-FX*FY)*pow(F*F%p,-1,p)%p
    return FX,FY,FXY,G
rows=defaultdict(list)
for t in range(1000,1000+p**5):
    x,y,u,v0=shore(t);assert f(x)-f(y)-f(u)+f(v0)==s
    rows[norm(N(t))].append(t)
checks={}
for tag,e,shift,a in rows:
    if tag in checks:continue
    xx=rows[(tag,e,shift,a)]
    if len(xx)<20:continue
    hit=set()
    for t,u in product(islice(xx,100),islice(xx,500)):
        if len(set(shore(t)+shore(u)))!=8:continue
        x=N(t);y=N(u)
        for c in (0,1,-1):
            F=exactdiv(A(x,y,c),p**a)
            F0=exactdiv(A(x,x,c),p**a)
            assert F0%p
            if F%p==0:continue
            FX,FY,FXY,G=deriv(x,y,c,e,a,F)
            if not FX or not FY:continue
            D=(F-F0)%mod
            name="high" if not D else "mid" if not D%p else "off"
            if name=="off":continue
            hist=Counter()
            for la,ka in product(range(1,p),repeat=2):
                if (la*FXY-ka*G)%p==0:
                    assert (la-ka*pow(F0%p,-1,p))%p!=0
                    continue
                phase=((D//p)*(la-ka*pow(F0%p,-1,p)))%p
                hist[phase]+=1
            assert len({hist[i] for i in range(1,p)})==1
            head=hist[0]-hist[1]
            assert (head in ((p-1)**2,(p-1)*(p-2)) if name=="high" else head in (1,2))
            hit.add((c,name))
        if len(hit)==6:break
    if len(hit)==6:checks[tag]=hit
assert len(checks)==5
print("PASS actual old p|s octets in all five valuation types and six no-principal Hessian-mask cases each:",checks)


# The two-native ratio's even-depth coincidence has no penultimate term.
quad={}
for tag,e,shift,a in rows:
    xx=rows[(tag,e,shift,a)]
    if len(xx)<20 or tag in quad:continue
    rho=1+2*e-a
    assert rho>=0
    hit=set()
    for t,u in product(islice(xx,100),islice(xx,500)):
        if len(set(shore(t)+shore(u)))!=8:continue
        x=N(t);y=N(u)
        X=exactdiv(x-shift,p**e);Y=exactdiv(y-shift,p**e)
        D=(X-Y)**2
        F=exactdiv(A(x,y,0),p**a)
        G=exactdiv(A(x,y,1),p**a)
        assert G-F==-p**rho*(s//p)*D
        if not F%p or not G%p:continue
        q=p**(2+rho)
        if D%mod==0:
            assert G*pow(F,-1,q)%q==1
            hit.add("half-depth")
        else:
            assert D%p!=0
            hit.add("off")
        if len(hit)==2:break
    if len(hit)==2:quad[tag]=hit
assert len(quad)==5
print("PASS two-native numerator quotient, no penultimate branch in all five valuation types",quad)
