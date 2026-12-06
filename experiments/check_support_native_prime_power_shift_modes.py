#!/usr/bin/env python3
"""True raw-prime-square shift and exact doubly primitive coefficient means."""
from collections import Counter
from math import gcd

p=23
s=-108

def f(x):return x**3-3*x
def shore(t):return (2*t+1,2*t-1,t+4,t-4)
def N(t):return 90*t*t-42
def run(m):
    mod=p**m
    def ang(U):return (U*U+2)%mod
    def fquot(z):
        z%=mod
        assert gcd(z,p)==1
        w=(pow(z,p-1,mod)-1)%mod
        log=sum(((-1)**(r+1))*pow(w,r,mod)*pow(r,-1,mod) for r in range(1,m))%mod
        assert log%p==0
        return (log//p)%(mod//p)
    rows=[]
    for t in range(mod,2*mod):
        x,y,u,v=shore(t)
        assert f(x)-f(y)-f(u)+f(v)==s
        rows.append((t,N(t)*pow(s,-1,mod)%mod))
    mu=Counter(val for _,val in rows)
    R=9
    a=sum((R+1-abs(j))*sum(mu[t]*mu[(t+j)%mod] for t in range(mod)) for j in range(-R,R+1))
    b=sum(sum(mu[(t+j)%mod] for j in range(R+1))**2 for t in range(mod))
    assert a==b and mod*a>=(R+1)**2*sum(mu.values())**2
    j=3
    seen={}
    for t,X in rows:
        for u,Y in rows:
            if len(set(shore(t)+shore(u)))!=8 or (X-Y)%p==0:continue
            U0=-(X*X+j*X+1)*pow(j,-1,mod)%mod
            if U0%p==0:continue
            D=(N(u)-N(t)-j*s)%mod
            cat="high" if not D else "low" if not D%(mod//p) else "off"
            if cat in seen:continue
            U=(X*Y+1)*pow((X-Y)%mod,-1,mod)%mod
            C=(2*U0*(X*X+1)*pow((j*j*s*ang(U0))%p,-1,p))%p
            assert C
            F=fquot(ang(U)*pow(ang(U0),-1,mod))
            if cat!="off":
                assert F==(-(D//(mod//p))*p**(m-2)*C)%(mod//p)
            rs1=p**(m-1)*(p-1) if not D else -p**(m-1) if D%(mod//p)==0 else 0
            rs2=p**(m-2)*(p-1) if not F else -p**(m-2) if F%p**(m-2)==0 else 0
            assert rs1*rs2==(p**(2*m-3)*(p-1)**2 if cat=="high" else p**(2*m-3) if cat=="low" else 0)
            seen[cat]=(shore(t),shore(u),D,F)
        if len(seen)==3:break
    assert len(seen)==3
    print("PASS exact weighted shift and two primitive averages, modulus p^"+str(m),seen)

run(2)
run(3)


# Numerical Fourier smoke test of the finite norm-one ring torus, depth 3.
import cmath
from math import sqrt
p,m=7,3
mod=p**m
assert p%8==7 and pow(17,(p-1)//2,p)!=1
Ntor=p**(m-1)*(p+1)
unit=(1,0)
def mul(x,y):return ((x[0]*y[0]-x[1]*y[1])%mod,(x[0]*y[1]+x[1]*y[0])%mod)
for a in range(mod):
    if a%p==0:continue
    for b in range(mod):
        if (a*a+b*b)%mod!=1:continue
        z=(a,b)
        orbit=[unit]
        for _ in range(1,Ntor):orbit.append(mul(orbit[-1],z))
        if len(set(orbit))==Ntor:break
    else:continue
    break
assert len(set(orbit))==Ntor
def kernel(w):
    if w[0]%p==1 and w[1]%p==0:return 0
    t=((w[0]-1)%mod,w[1]); ti=(t[0],-t[1]%mod)
    inv=pow(mul(t,ti)[0],-1,mod)
    v=mul(mul((0,1),((w[0]+1)%mod,w[1])),ti)
    assert v[1]==0
    U=v[0]*inv%mod
    H=(U*U+2)%mod
    z=(pow(H,p-1,mod)-1)%mod
    log=(z-z*z*pow(2,-1,mod))%mod
    return cmath.exp(2j*cmath.pi*(log//p)/(mod//p))
values=[kernel(w) for w in orbit]
bound=max(abs(sum(w*cmath.exp(2j*cmath.pi*k*j/Ntor) for j,w in enumerate(values))) for k in range(Ntor))
assert bound<=3*p*sqrt(p)+1e-6
print("PASS depth-three finite norm-one torus spectrum",Ntor,bound)
