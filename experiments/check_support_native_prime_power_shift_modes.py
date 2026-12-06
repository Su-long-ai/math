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
