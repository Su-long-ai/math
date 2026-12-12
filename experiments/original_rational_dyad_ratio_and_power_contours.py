"""Finite true-score checks; the degree, norm, and Thue estimates are analytic."""
from fractions import Fraction
from itertools import product
from math import gcd


def support(n):
    n=abs(n)
    assert n
    ans=set()
    p=2
    while p*p<=n:
        if n%p==0:
            ans.add(p)
            while n%p==0:
                n//=p
        p+=1
    if n>1:
        ans.add(n)
    return ans


def remove(n,S,j):
    assert n
    coeff=1 if n>0 else -1
    n=abs(n)
    x=1
    for p in S:
        k=0
        while n%p==0:
            n//=p
            k+=1
        coeff*=p**(k%j)
        x*=p**(k//j)
    lo,hi=1,1
    while hi**j<n:
        hi*=2
    while lo<hi:
        mid=(lo+hi)//2
        if mid**j<n:
            lo=mid+1
        else:
            hi=mid
    if lo**j!=n:
        return None
    return coeff,x*lo


def score(k,x):
    return x**3+k*x


def even_norms():
    N=2*3*5*7*11
    ans=0
    for k,e in product((-8,-2,0,7),(2,4,6)):
        for x,y in product(range(-24,25),repeat=2):
            U=x+y
            B=x*x-x*y+y*y+k
            F=score(k,x)+score(k,y)
            assert F==U*B
            K=3*x*x+k
            if not F or not K or remove(F,support(N),e) is None:
                continue
            S=support(N*K)
            f=remove(B,S,e)
            assert f is not None
            v,s=f
            assert B==v*s**e
            assert (2*U-3*x)**2-4*v*(s**(e//2))**2==-3*x*x-4*k
            ans+=1
    assert ans
    return ans


def zmul(m,n):
    a,b=m
    c,d=n
    return a*c-b*d,a*d+b*c-b*d


def zpow(z,e):
    ans=(1,0)
    for _ in range(e):
        ans=zmul(ans,z)
    return ans


def znorm(z):
    a,b=z
    return a*a-a*b+b*b


def eisenstein():
    ans=0
    for e in (2,3,5,7):
        for sigma in ((1,0),(1,1),(2,1),(3,-1)):
            for c,d in product(range(-6,7),repeat=2):
                if not(c or d):
                    continue
                x,y=zmul(sigma,zpow((c,d),e))
                U=x+y
                B=znorm((x,y))
                if not(x and U and B):
                    continue
                P=znorm(sigma)
                assert B==P*znorm((c,d))**e
                assert score(0,x)+score(0,y)==U*B
                assert remove(U*B,support(3*x*U*P),e) is not None
                assert zmul(sigma,zpow((c,d),e))[0]==x
                g=gcd(c,d)
                assert x%g**e==0
                ans+=1
    assert ans
    return ans


def parametrized():
    # An actual positive fibre forced onto a polynomial-coordinate line;
    # its prescribed x is exceptional in the t=f(x)+f(U-x) test.
    H=(1,2,3,4,5,6,7,8,9,10)
    k=2
    f=lambda x:score(k,x)
    first=3
    suffix=8
    true=exceptional=0
    for x,y,u,v in product(H,repeat=4):
        w=x+y
        if u+v!=suffix or f(x)+f(y)!=f(first)+f(w-first):
            continue
        t=f(x)+f(y)
        R=Fraction(w,suffix)
        assert t==f(first)+f(w-first) and R==Fraction(w,suffix)
        dd=gcd(w,suffix)
        z=t+f(u)+f(v)
        assert z%dd==0
        assert w//dd==R.numerator and suffix//dd==R.denominator
        true+=1
        exceptional+=x==first
    # A multi-valued rational branch over R: t=seed*e(c+e)/(c²+e²), R=c²/e².
    # The true seed w=1 has U=V=8 and equals the actual dyad score.
    seed=f(3)+f(5)
    branch=0
    for c,e in product(range(-30,31),range(1,31)):
        if gcd(c,e)!=1:
            continue
        D=c*c+e*e
        T=seed*e*(c+e)
        if T and T%D==0:
            assert (2*seed)%D==0
            R=Fraction(c*c,e*e)
            assert R.numerator==c*c and R.denominator==e*e
            branch+=1
            if (c,e)==(1,1):
                assert T//D==seed and R==1
    assert min(true,exceptional,branch)>0
    return true,exceptional,branch


def binomials():
    H=(2,3,4,5,7,10,13)
    ans=0
    for x,y,u,v in product(H,repeat=4):
        t=score(2,x)+score(2,y)
        s=score(2,u)+score(2,v)
        z=t+s
        U,V=x+y,u+v
        gd=gcd(U,V)
        a,b=U//gd,V//gd
        assert t%a==s%b==z%gd==0
        for D,m,k in ((1,1,1),(5,2,3),(6,3,4),(7,5,2),(3,5,5)):
            A0=-t**m*b**D
            B0=s**k*a**D
            A=A0*s**k
            B=B0*t**m
            assert A*a**D+B*b**D==0
            g=gcd(A,B)
            assert (abs(A0)**m*abs(B0)**k*z**(m*k))%g==0
            assert abs(A)==g*b**D and abs(B)==g*a**D
            P=support(t)|support(s)|support(a)|support(b)|support(z)
            for off,e in ((t,D//gcd(D,m)),(s,D//gcd(D,k))):
                assert remove(off,P,e) is not None
            ans+=1
    # Nonvacuous original outside-support example: sums of two equal cubes.
    t,zmt=2*5**3,2*7**3
    z=t+zmt
    assert t==score(0,5)+score(0,5) and zmt==score(0,7)+score(0,7)
    assert zmt*5**3==t*7**3
    assert support(gcd(t,zmt)*z).isdisjoint({5,7})
    assert remove(t,support(2*z),3)==(2,5)
    assert remove(zmt,support(2*z),3)==(2,7)
    return ans+1



def mv_add(P,Q):
    R=dict(P)
    for m,c in Q.items():
        R[m]=R.get(m,0)+c
        if not R[m]:
            del R[m]
    return R


def mv_neg(P):
    return {m:-c for m,c in P.items()}


def split_discriminants():
    from math import isqrt
    H=(3,4,5,6,7,8,9,10)
    ts={score(7,x)+score(7,y) for x,y in product(H,repeat=2)}
    ans=nontriv=0
    for seed,i in product(sorted(ts),(1,2,3)):
        controls=((1,4,9),(2,3,6),(3,12,27))
        A,B,C=(seed-w for w in controls[i-1])
        S=support(abs((A-B)*(A-C)*(B-C)))
        for t in ts:
            q=(t-A)*(t-B)*(t-C)
            if min(t-A,t-B,t-C)<=0 or q!=isqrt(q)**2:
                continue
            ss=[remove(t-r,S,2) for r in (A,B,C)]
            assert all(v is not None for v in ss)
            # Multiply basis elements indexed by squarefree radicands.
            def mul(P,Q):
                R={}
                for a,c in P.items():
                    for b,d in Q.items():
                        g=gcd(a,b)
                        R=mv_add(R,{a*b//(g*g):c*d*g})
                return R
            s1,s2,s3=({d:v} for d,v in ss)
            u=mv_add(s1,mv_neg(s2))
            v=mv_add(s2,mv_neg(s3))
            up=mv_add(u,v)
            assert u and v and up
            lhs=mv_add(mul({1:B-A},v),mv_neg(mul({1:C-B},u)))
            assert lhs==mul(mul(u,v),up)
            nontriv+=any(d!=1 for d,_ in ss)
            ans+=1
    assert ans and nontriv
    return ans,nontriv

if __name__=="__main__":
    t,e,b=parametrized()
    sd,nd=split_discriminants()
    print(f"{sd} true split-discriminant S-unit identities ({nd} nontrivial square-class cases); "
          f"{t} true rational-contour words ({e} exceptional first roots); {b} reciprocal-chart divisor hits; "
          f"{even_norms()} actual even-power norm words; {eisenstein()} exact Eisenstein-power words; "
          f"{binomials()} true binomial boundary and valuation checks")
