#!/usr/bin/env python3
"""Same-octet medium shift union, unique factors, exact companion orthogonality."""
import cmath
import itertools as it
import math

def raw(t,k):
    a,b,c,d=2*t+1,2*t-1,t+4,t-4
    f=lambda x:x**3+k*x
    h,ell=a-b,c-d
    H,K=(f(a)-f(b))//h,(f(c)-f(d))//ell
    return (a,b,c,d),h*H-ell*K,ell*H-h*K

def factors(n):
    n=abs(n)
    out=[]
    p=2
    while p*p<=n:
        if n%p==0:
            out.append(p)
            while n%p==0:n//=p
        p+=1
    if n>1:out.append(n)
    return out

def gauge(q,x,w,R):
    P=1
    for j in range(1,R+1):
        z=(x+j)%q
        if z==w or not (z*z+1)%q or not (w*w+1)%q:return 0
        # independent forms at the original same shore rational argument
        k=(z*w+1)*pow((z-w)%q,-1,q)%q
        A=(k*k+1)%q
        B=(z*z+1)*(w*w+1)*pow((z-w)**2%q,-1,q)%q
        assert A==B
        P=P*A%q
    return P

def good(q,x,R):
    for i in range(R+1):
        z=(x+i)%q
        if z in (0,1,q-1) or not (z*z+1)%q:return False
    for i,j in it.product(range(1,R+1),repeat=2):
        if not (2*x+i+j)%q or not ((x+i)*(x+j)+1)%q:return False
    return True

def logs(q):
    for v in range(2,q):
        d={pow(v,i,q):i for i in range(q-1)}
        if len(d)==q-1:return d
    raise AssertionError(q)

def orth(q):
    d=logs(q)
    q2=(q-1)//2
    e=cmath.exp(2j*math.pi/(q-1))
    for v in range(1,q):
        avg=sum(e**((d[v]*i)%(q-1)) for i in range(1,q-1) if i!=q2)/(q-3)
        real=((q-1)*(v==1)-1-(-1)**d[v])/(q-3)
        assert abs(avg-real)<1e-8

def find(R,kap):
    for t,v in it.combinations(range(21,110),2):
        E,s,x=raw(t,kap)
        F,s2,y=raw(v,kap)
        assert s==s2
        if len(set(E+F))!=8:continue
        ds=[(x+j*s-y) for j in range(1,R+1)]
        iseq=[-2*d*((x+j*s)*y+s*s) for j,d in enumerate(ds,1)]
        if not all(iseq):continue
        packet={}
        for i,d in enumerate(ds,1):
          for q in factors(d):
            if q<=2*R+7 or s%q==0:continue
            X=x*pow(s%q,-1,q)%q
            U=-y*pow(s%q,-1,q)%q
            if not (good(q,X,R) and good(q,-U%q,R)):continue
            assert q not in packet
            assert ((-U-X)%q)==i
            assert sum(a%q==0 for a in iseq)==1
            assert gauge(q,X,U,R)==gauge(q,X,(-X-i)%q,R)!=0
            packet[q]=i
        product=math.prod(packet)
        if len(set(packet.values()))>=3 and product>2*abs(x-y):
            assert all((x-y+i*s)%q==0 for q,i in packet.items())
            # Separate test of actual mixed angular mean on a manageable prime.
            if min(packet)<300:orth(min(packet))
            return t,v,x-y,sorted(packet.items()),product
    raise AssertionError(kap)

if __name__=="__main__":
    for p in (17,23,37,47):orth(p)
    for k in (0,1,7,19): print(k,find(6,k))
