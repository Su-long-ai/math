#!/usr/bin/env python3
"""Real ordinary CRT and affine prime contacts on one octet; product Fejer."""
import itertools as it
from collections import Counter
import math

def raw(t):
    return (1+6*t**3,6*t**3-1,6*t*t,2)
def ordinate(A):
    a,b,c,d=A
    h,k=a-b,c-d
    H,K=a*a+a*b+b*b,c*c+c*d+d*d
    return h*H-k*K,h-k,k*H-h*K
def factors(n):
    n=abs(n)
    p,F=2,[]
    while p*p<=n:
        if n%p==0:
            F.append(p)
            while n%p==0:n//=p
        p+=1
    if n>1:F.append(n)
    return F

def fixture():
    E=(3,25,50,52); s,l,x=ordinate(E)
    a,R=7,6
    for t in range(3,150):
        F=raw(t)
        ss,m,y=ordinate(F)
        assert ss==s
        if len(set(E+F))!=8:continue
        d=l-m
        if not d:continue
        ordin=[]
        for j in range(-R,R+1):
            if not j:continue
            L=a*d+j
            assert L
            ordin.extend((p,j) for p in factors(L) if p>2*R+7 and s%p)
        for (p,j),(q,k) in it.combinations(ordin,2):
            if p==q or p*q<=2*abs(d):continue
            c1=(-j)*pow(a,-1,p)%p
            c2=(-k)*pow(a,-1,q)%q
            crt=(c1+(c2-c1)*pow(p,-1,q)*p)%(p*q)
            if crt>p*q//2:crt-=p*q
            assert crt==d
            A=[]
            for b in range(1,7):
                B=x+b*s-y
                if not B:continue
                for z in factors(B):
                    if z<=13 or z in (p,q) or s%z==0:continue
                    if ((x+b*s)*y+s*s)%z==0:continue
                    I=-2*B*((x+b*s)*y+s*s)
                    assert I%z==0
                    A.append((z,b))
            if A:
                u,v,w=F[0],-F[1],-F[2]
                S=m-F[3]
                C=s-F[3]**3
                assert (u+v)*(u+w)*(v+w)==(S**3-C)//3 and (S**3-C)
                return t,(p,j),(q,k),A,d
    raise AssertionError("no physical fixture")

def fejer():
    p,q,r=17,19,23
    ro,ra,a=2,1,3
    h=(pow(a,-1,p),pow(a,-1,q),1)
    mod=(p,q,r)
    ls=Counter()
    E=(3,25,50,52)
    for A in [E]+[raw(k) for k in range(3,21)]:
        s,l,x=ordinate(A)
        ls[(l%p,l%q,x*pow(s,-1,r)%r)]+=1
    rs=(ro,ro,ra)
    u=Counter()
    def step(z,j):
        return tuple((x+k*m)%n for x,k,m,n in zip(z,j,h,mod))
    for z,b in ls.items():
        for j in it.product(*[range(k+1) for k in rs]):u[step(z,j)]+=b
    left=sum(w*w for w in u.values())
    right=0
    for j in it.product(*[range(-k,k+1) for k in rs]):
        wt=math.prod(k+1-abs(v) for k,v in zip(rs,j))
        right+=wt*sum(w*ls[step(z,j)] for z,w in ls.items())
    assert left==right
    assert left*math.prod(mod)>=math.prod(k+1 for k in rs)**2*sum(ls.values())**2
    return left

def above_height():
    t=3
    E=(3,25,50,52)
    F=raw(t)
    s,l,x=ordinate(E)
    ss,m,y=ordinate(F)
    assert s==ss and len(set(E+F))==8
    d=l-m
    # 2^61−1 via Lucas–Lehmer; a shift chosen before interpreting the mod-p raw roots.
    p=(1<<61)-1
    z=4
    for _ in range(59): z=(z*z-2)%p
    assert z==0
    a,j=divmod(p,d)
    assert 0<j<a<p and a*d+j==p and p>8*max(E+F)
    assert (-j*pow(a,-1,p))%p==d
    return p,d

if __name__=='__main__':
    print("physical two-prime linear CRT and simultaneous affine mark",fixture())
    print("one genuinely above-height valuation-one linear mark",above_height())
    print("exact product Fejer identity on physical rows",fejer())
