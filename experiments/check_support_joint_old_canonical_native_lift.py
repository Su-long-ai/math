#!/usr/bin/env python3
"""Actual canonical two-digit lift: geometric parity gcd and genuine raw Hensel counts."""
from collections import Counter
from functools import reduce
from itertools import product
import sympy as S

def generic_certificate(kap):
    p=1009
    k,s,m,n=S.symbols('k s m n')
    x,y,X,Y=3,1,5,2
    h=pow(2,-1,p); q=h*h%p; tw=pow(12,-1,p)
    f=lambda z:z**3+kap*z
    a,b=f(x)-f(y),f(X)-f(Y)
    j,r=x-y,X-Y
    A,B=(x+y)*h%p,(X+Y)*h%p
    d=A-B-m+n; rho=j-r-k+s; L=A+B-m-n; sig=j+r-k-s
    den=d*d-q*rho*rho
    br=d*L-q*rho*sig
    Cprime=h*(f(x)+f(y)-f(X)-f(Y))+(n**3+(3*q*s*s+kap)*n)-(m**3+(3*q*k*k+kap)*m)
    D=lambda z:s*n*S.diff(z,m)+k*m*S.diff(z,n)
    F=S.Poly(den*(den*D(Cprime*br)-Cprime*br*D(den)),m,n,k,s,modulus=p)
    P=[0]*4
    M=tw*(4*a-k**3-4*kap*k); N=tw*(4*b-s**3-4*kap*s)
    assert F.total_degree()<=10 and F.degree(m)<=9 and F.degree(n)<=9
    for (i,l,K,R),c in F.terms():
        P[2*(i%2)+l%2]+=c*k**(K+4-i//2)*s**(R+4-l//2)*M**(i//2)*N**(l//2)
    PP=[S.Poly(z,k,s,modulus=p) for z in P]
    assert [z.total_degree() for z in PP]==[17,17,17,15]
    assert reduce(S.gcd,PP).total_degree()==0
    print('geometric parity gcd',p,kap,[z.total_degree() for z in PP],flush=True)

def raw_lifts(p,kap):
    E=(3,1,5,2)
    x,y,X,Y=E
    f=lambda z:z**3+kap*z
    fp=lambda z:3*z*z+kap
    a,b=f(x)-f(y),f(X)-f(Y)
    C=a-b
    j,r=x-y,X-Y
    h=pow(2,-1,p); q=h*h%p
    def values(F,pq):
        u,v,U,V=F
        k,s=u-v,U-V
        I=C*(j-r)*k*s*(k-s)*(j*k-r*s)
        d1=x-X+U-u; d2=y-Y+V-v
        H=(f(x)-f(X)+f(U)-f(u))*((x-u)*pow(d1,-1,pq)+(y-v)*pow(d2,-1,pq)-1)
        return H%pq,I%pq
    def test_D(u,v,U,V):
        k,s=(u-v)%p,(U-V)%p
        m,n=(u+v)*h%p,(U+V)*h%p
        A,B=(x+y)*h%p,(X+Y)*h%p
        D=A-B-m+n; L=A+B-m-n; rho=j-r-k+s; sig=j+r-k-s
        den=D*D-q*rho*rho; br=D*L-q*rho*sig
        Cp=f(x)-f(X)+f(U)-f(u)
        dm,dn=s*n,k*m
        dD,dL=dn-dm,-dm-dn
        bder=dD*L+D*dL
        dC=(3*n*n+3*q*s*s+kap)*dn-(3*m*m+3*q*k*k+kap)*dm
        return den*(den*(dC*br+Cp*bder)-Cp*br*2*D*dD)%p!=0
    skips=good=bad=0
    for F in product(range(p),repeat=4):
        u,v,U,V=F
        if (f(u)-f(v)-a)%p or (f(U)-f(V)-b)%p: continue
        k,s=u-v,U-V
        if not ((u+v)*(U+V)*k*s*(k-s)*(j*k-r*s)*C*(j-r)%p): continue
        if not ((x-X+U-u)*(y-Y+V-v)%p):
            skips+=1
            continue
        ok=test_D(*F)
        if not ok: bad+=1; continue
        assert any(fp(z)%p for z in F)
        # Choose any noncritical entry for the real C equation.
        signs=(1,-1,-1,1)
        piv=next(i for i,z in enumerate(F) if fp(z)%p)
        inv=pow(signs[piv]*fp(F[piv])%p,-1,p)
        vals=Counter()
        gs=set()
        for ds in product(range(p),repeat=3):
            it=iter(ds)
            T=[z+p*(0 if i==piv else next(it)) for i,z in enumerate(F)]
            e=C-sum(signs[i]*f(z) for i,z in enumerate(T))
            assert e%p==0
            T[piv]+=p*(e//p*inv%p)
            t0,v0=values(T,p*p)
            vals[t0,(pow(v0,p-1,p*p)-1)//p]+=1
            gs.add((f(T[0])-f(T[1]))%(p*p))
        assert len(gs)==p and len(vals)==p*p and set(vals.values())=={p}
        good+=1
    assert good>0
    print('joint actual Hensel',p,kap,good,bad,skips,flush=True)

if __name__=='__main__':
    for k in (0,1): generic_certificate(k)
    raw_lifts(11,0)
    raw_lifts(13,-1)
