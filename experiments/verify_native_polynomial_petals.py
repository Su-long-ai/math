#!/usr/bin/env python3
"""True polynomial triple families, original native marks and honest privacy."""
from itertools import combinations, product
from math import isqrt
from sympy import Matrix, Poly, expand, rem, symbols

def prime(p):
    return p>1 and all(p%d for d in range(2,isqrt(p)+1))

f=lambda x:x**3

def roots(case,m):
    return ((9*m**4,1+9*m**3,9*m**4+3*m) if case==1
            else (6*m**3-1,6*m*m,6*m**3+1))

def setup(case):
    if case==1:
        return (15,2,16,10,12),1,9
    return (60,50,45,6,7),-2,5

def parts(A,B):
    x,y=A
    z,w=B
    Q=lambda x,y:x*x+x*y+y*y
    return (z-x)*Q(w,y)-(w-y)*Q(z,x), \
           (f(z)-f(x))*((x-y)*Q(z,w)-(z-w)*Q(x,y))

def live(case,p,m):
    (a,b,x,c,d),F,C0=setup(case)
    y,u,v=roots(case,m)
    assert f(y)+f(u)-f(v)==F
    t=f(y)-f(C0)
    assert t==f(a)-f(b)-f(x)+f(y)==f(c)-f(d)-f(u)+f(v)
    assert t%p==0
    R=(a,b,x,c,d,y,u,v)
    signed={s*f(r)%p for r,s in product(R,(-1,1))}
    if len(signed)!=16 or len(set(R))!=8:
        return None
    j,k,r,s=(a-b)%p,(x-y)%p,(c-d)%p,(u-v)%p
    # The four old mixed denominators and both native true row scores.
    if not all((j,k,r,s,(j-k)%p,(r-s)%p,(j-r)%p,(k-s)%p,
                (f(a)-f(b)-f(c)+f(d))%p)):
        return None
    for cu,cv in (((a,b),(x,y)),((c,d),(u,v)),((a,b),(c,d)),((x,y),(u,v))):
        if not all(v%p for v in parts(cu,cv)):
            return None
    return m,p,t,R,signed

def finite_roster(case,X0):
    cand=[]
    for p in range(X0,2*X0+1):
        if not prime(p):
            continue
        if case==1 and p%3==2:
            m=p-1
            cand.append(live(case,p,m))
        elif case==2 and p%3==1:
            Zs=[Z for Z in range(p) if (Z*Z+Z+1)%p==0]
            for m0 in range(p):
                if all((6*m0**3-1-5*Z)%p for Z in Zs):
                    continue
                m=X0+(m0-X0)%p
                cand.append(live(case,p,m))
                if cand[-1] is not None:
                    break
    cand={e[0]:e for e in cand if e is not None}
    # Greedy actual independent-set selection under both old marking directions.
    retained=[]
    for e in sorted(cand.values()):
        m,p,t,R,signed=e
        if any(t%q==0 or t2%p==0 or
               any(f(z)%p in signed for z in R2[5:]) or
               any(f(z)%q in signed2 for z in R[5:])
               for m2,q,t2,R2,signed2 in retained):
            continue
        retained.append(e)
    assert len(retained)>=8
    base=setup(case)[0]
    palette=set(base)
    for m,p,t,R,signed in retained:
        assert not (set(R[5:]) & palette)
        palette.update(R[5:])
    for x in range(1,4*X0):
        if len(palette)>=X0:
            break
        if x not in palette and all(f(x)%p not in signed for m,p,t,R,signed in retained):
            palette.add(x)
    assert len(palette)==X0
    for m,p,t,R,signed in retained:
        assert all(any(f(z)%p==v for z in R) for v in (f(x)%p for x in R))
        assert all(f(x)%p not in signed for x in palette-set(R))
        assert all(t2%p for m2,q,t2,R2,signed2 in retained if m2!=m)
    return retained

def symbolic():
    m= symbols("m")
    for case in (1,2):
        (a,b,x,c,d),F,C0=setup(case)
        assert f(c)-f(d)-f(a)+f(b)+f(x)==F
        assert f(x)-f(a)+f(b)==f(C0)
        y,u,v=roots(case,m)
        assert expand(f(y)+f(u)-f(v))==F
        Y,U,V=x-y,x-u,x-v
        q1,q2=expand(Y*(V-U)),expand(U*(V-Y))
        if case==1:
            assert q2==27*m**4-45*m
            assert Poly(q1,m).degree()==8
            assert Poly(q1-q2*q2/9,m).degree()==7
        else:
            assert q2==12*m*m-90
            assert Poly(q1,m).degree()==6
            assert Poly(q1-q2**3/48,m).degree()==5
    Z,B=symbols("Z B")
    def red(o):
        tmp=Poly(rem(expand(o),B**3+144+90*Z,B),B)
        return expand(sum(rem(c,Z*Z+Z+1,Z)*B**a[0] for a,c in tmp.terms()))
    assert red(f(B))==-144-90*Z and red(f(2+5*Z))==-17-90*Z
    a,b,c,d=(60,50),(45,5*Z),(6,7),(B,2+5*Z)
    pairs=((a,b),(c,d),(a,c),(b,d))
    given=(379125-45000*Z,(5-5*Z)*B*B+72*B-360*Z-72,15282,
           -2*B*B+(-45*Z-161)*B+2025*Z-855)
    for (u,v),g in zip(pairs,given):
        b0,n0=parts(u,v)
        assert expand(red(b0)-g)==0 and red(n0)!=0

if __name__=="__main__":
    symbolic()
    out=[finite_roster(i,800) for i in (1,2)]
    print("actual native polynomial petal regression PASS:",
          len(out[0]),"Mahler;",len(out[1]),"noncube Werebrusov;",
          "both globally cleaned and cross-nondivisible")
