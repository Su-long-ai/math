#!/usr/bin/env python3
"""Exact arithmetic checks for the native gap-curve mixed receiver."""
from itertools import combinations, permutations, product
from collections import defaultdict
from sympy import Poly, expand, symbols

def symbolic():
    a,a1,a2,b,b1,b2,r,s,k,L,M,y,V,X,Y,c = symbols("a a1 a2 b b1 b2 r s k L M y V X Y c")
    H=lambda a,r:r**3-3*a*r*r+(3*a*a+k)*r
    e1=Poly(expand(H(a,r)-H(a1,r)-H(b,s)+H(b1,s)),r,s)
    e2=Poly(expand(H(a,r)-H(a2,r)-H(b,s)+H(b2,s)),r,s)
    # Three distinct source heads cannot give proportional quadratic differences.
    det=expand(e1.coeff_monomial(r**2)*e2.coeff_monomial(r)
               -e2.coeff_monomial(r**2)*e1.coeff_monomial(r))
    assert expand(det-9*(a-a1)*(a-a2)*(a1-a2))==0
    f=lambda x:x**3+k*x
    q=lambda v,w:v*v+v*w+w*w+k
    e=Poly(expand(f(a)-f(y)-f(b)+f(L*y+c)),y)
    assert e.nth(3)==L**3-1
    assert e.nth(2)==3*L*L*c
    assert e.nth(1)==3*L*c*c+k*L-k
    assert expand(e.nth(0)-(f(a)-f(b)+f(c)))==0
    sd=Poly(expand((V-X)*q(V+2*(X-Y),Y)-(V+2*(X-Y)-Y)*q(V,X)),V)
    assert sd.nth(3)==0 and sd.nth(2)==0
    assert expand(Poly(expand(f(V)-f(V+2*(X-Y))),V).nth(2)+6*(X-Y))==0
    F=Poly((s+2*(X-Y))*r-1,r)
    assert F.nth(1).subs(s,-2*(X-Y))==0

def actual_linear_charts():
    p,t=53,1855
    f=lambda x:x*x*x
    bank=range(1,27)
    A=defaultdict(list)
    for x,y in permutations(bank,2):
        A[f(x)-f(y)].append((x,y))
    charts=defaultdict(list)
    for g,ls in A.items():
        for (x,y),(z,w) in product(ls,A.get(g-t,[])):
            if len({x,y,z,w})!=4:
                continue
            r,s=(x-y)%p,(z-w)%p
            if r*r%p==s*s%p:
                continue
            h=g%p
            ell=(r-s)%p
            V=(z+w)%p
            assert 3*s*V*V%p==(4*h-s**3)%p
            assert ell
            charts[ell].append((x,y,z,w))
    assert sum(map(len,charts.values()))==52
    assert sorted((label,len(rows)) for label,rows in charts.items())==[(1,20),(7,12),(13,8),(48,12)]
    return len(charts)

def parts(a,c,p,k):
    x,y=a
    z,w=c
    f=lambda x:x*x*x+k*x
    Q=lambda x,y:x*x+x*y+y*y+k
    return ((z-x)*Q(w,y)-(w-y)*Q(z,x))%p,\
           ((x-y)*Q(z,w)-(z-w)*Q(x,y))*(f(z)-f(x))%p

def vertical_slices():
    checked=0
    norm_hits=0
    for p,k in product((83,107,131),(0,2,7)):
        for which in range(4):
            a,b=(3,8),(11,19)
            ap,bp=(5,9),(16,23)
            alpha=a[0]
            f=lambda x:(x*x*x+k*x)%p
            inv=lambda x:pow(x%p,-1,p)
            if any((3*x*x+k)%p==0 for x in a+b+ap+bp):
                continue
            if f(ap[0])==f(alpha):
                continue
            sq=defaultdict(list)
            for V in range(p):
                sq[V*V%p].append(V)
            for y in range(p):
                r=(alpha-y)%p
                if not r:
                    continue
                if which==0:
                    s=(r+7)%p
                elif which==1:
                    s=(r*r+3)%p
                elif which==2:
                    s=11*inv(r)%p
                else:
                    s=(inv(r)-1)%p
                if not s:
                    continue
                h=(f(alpha)-f(y))%p
                v2=(4*h-s**3-4*k*s)*inv(3*s)%p
                ps=parts(a,(alpha,y),p,k)
                assert ps[1]==0
                if not ps[0] or not all(parts(ap,(alpha,y),p,k)):
                    continue
                for V in sq[v2]:
                    d=((V+s)*inv(2)%p,(V-s)*inv(2)%p)
                    assert (f(d[0])-f(d[1]))%p==h
                    checked+=1
                    if all(parts(b,d,p,k)) and all(parts(bp,d,p,k)):
                        norm_hits+=1
    assert norm_hits*2>checked>900
    return checked,norm_hits

if __name__=="__main__":
    symbolic()
    a,b=vertical_slices()
    print("native gap curve mixed regression PASS:",actual_linear_charts(),
          "genuine ordinary classes;",a,"completed residue sheets;",b,
          "unit second-leg checks")
