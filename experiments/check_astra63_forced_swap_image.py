#!/usr/bin/env python3
"""Exact finite five-sheet gates and true integer signed Fourier transfer."""
import cmath
from collections import Counter, defaultdict
from functools import lru_cache
from itertools import product
import math


def conv(a,b,p):
    c=[0]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b):
            c[i+j]=(c[i+j]+x*y)%p
    return c


def trim(a,p):
    a=[x%p for x in a]
    while a and not a[-1]:
        a.pop()
    return a


def gcd(a,b,p):
    a,b=trim(a,p),trim(b,p)
    while b:
        bi=pow(b[-1],-1,p)
        while len(a)>=len(b):
            u=a[-1]*bi%p
            k=len(a)-len(b)
            for j,z in enumerate(b):
                a[j+k]=(a[j+k]-u*z)%p
            a=trim(a,p)
        a,b=b,a
    return a


def determinant(a,p):
    d=1
    for j in range(len(a)):
        i=next((i for i in range(j,len(a)) if a[i][j]%p),None)
        if i is None:
            return 0
        if i!=j:
            a[i],a[j]=a[j],a[i]
            d=-d
        y=a[j][j]%p
        d=d*y%p
        iy=pow(y,-1,p)
        for i in range(j+1,len(a)):
            t=a[i][j]*iy%p
            for k in range(j+1,len(a)):
                a[i][k]=(a[i][k]-t*a[j][k])%p
    return d%p


def resultant(a,b,p):
    a,b=trim(a,p),trim(b,p)
    m,n=len(a)-1,len(b)-1
    mat=[]
    for i in range(n):
        mat.append([0]*i+a[::-1]+[0]*(n-1-i))
    for j in range(m):
        mat.append([0]*j+b[::-1]+[0]*(m-1-j))
    return determinant(mat,p)


@lru_cache(None)
def safe(p,k,t,u):
    if not u or not t or (27*t*t+16*k**3)%p==0:
        return False
    if (4*t-u**3-4*k*u)%p==0:
        return False
    D=[-2*t*u,-2*t,4*k,-u,2]
    assert D[0]%p
    K=conv([u*u,-2*u,1],[4*t,-4*k,0,-1],p)
    W=[0]*5
    for x in range(5):
        R=[-a for a in K]
        R[1]+=3*x
        z=resultant(D,R,p)
        basis=[1]
        denom=1
        for y in range(5):
            if y!=x:
                basis=conv(basis,[-y,1],p)
                denom=denom*(x-y)%p
        k0=z*pow(denom,-1,p)%p
        W=[(x+k0*y)%p for x,y in zip(W,basis)]
    assert W[-1]
    return bool(W[0] and len(gcd(W,[j*W[j] for j in range(1,5)],p))==1)


@lru_cache(None)
def rows(p,k,t):
    return [(x,y) for x,y in product(range(p),repeat=2)
            if (x*x*x+k*x+y*y*y+k*y-t)%p==0]


def field_check(p,k,t):
    assert t and (27*t*t+16*k**3)%p
    roots=[cmath.exp(2j*math.pi*a/p) for a in range(p)]
    good=[u for u in range(1,p) if safe(p,k,t,u)]
    assert good
    images=[]
    max_coef=0
    for u in good:
        im={((y-y0)*(y+y0-u))%p for y,y0 in rows(p,k,t)}
        images.append(len(im))
        for a in range(1,p):
            max_coef=max(max_coef,abs(sum(roots[-a*z%p] for z in im))/math.sqrt(p))
        assert abs(len(im)-19*p/30)<10*math.sqrt(p)
    print("field checks p,k,t,good-u,image range,max scaled raw mismatch",
          p,k,t,len(good),(min(images),max(images)),max_coef)


def real_check(p,k,n):
    G=lambda x:x*x*x+k*x
    A=range(1,n+1)
    groups=defaultdict(list)
    for x in product(A,repeat=4):
        if len(set(x))<4:
            continue
        t=(G(x[0])+G(x[1]))%p
        groups[sum(map(G,x)),t].append(x)
    e=[cmath.exp(2j*math.pi*a/p) for a in range(p)]
    h=math.sqrt(2)/997
    lhs=0j
    rhs=[0j]*p
    num=0
    finite_full_images=0
    for (_,t),L in groups.items():
        if len(L)<2:
            continue
        for x in L:
            u=(x[0]+x[1])%p
            r=(x[0]-x[1])%p
            if not r or not safe(p,k,t,u):
                continue
            img={(-3*r*(y-y0)*(y+y0-u))%p for y,y0 in rows(p,k,t)}
            if len(img)==p:
                # The image estimate is asymptotic, not a tiny-field veto.
                finite_full_images+=1
                continue
            coef=[0j]+[sum(e[-a*w%p] for w in img)/(p-len(img))
                       for a in range(1,p)]
            for y in L:
                if set(x)&set(y):
                    continue
                delta=3*r*(y[0]-y[1])*(u-y[0]-y[1])%p
                assert delta in img
                v=G(x[0])+G(x[3])-G(y[0])-G(y[3])
                b=cmath.exp(2j*math.pi*h*v)
                lhs+=b
                for a in range(1,p):
                    rhs[a]+=b*coef[a]*e[a*delta%p]
                num+=1
    assert num>20
    assert abs(lhs-sum(rhs))<1e-7*(1+num)
    print("real integer equal-score proper stock p,k,n,words,real lag,signal",
          p,k,n,num,h,abs(lhs),max(map(abs,rhs)),finite_full_images)


if __name__=="__main__":
    for x in ((31,0,1),(37,2,4),(59,1,3),(101,0,4),(211,7,1)):
        field_check(*x)
    for x in ((13,0,19),(17,2,20)):
        real_check(*x)
