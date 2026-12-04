#!/usr/bin/env python3
"""Two genuine exact ranks and native value/mode collapses for cubic words."""
from fractions import Fraction as Fr
from itertools import product
from math import isqrt

def g(e): return e[0]**3-e[1]**3
def gap(e): return e[0]-e[1]
def Q(x,y): return x*x+x*y+y*y
def K(e): return Fr(Q(*e),gap(e))
def N(a,b): return gap(a)*Q(*b)-gap(b)*Q(*a)
def D(a,b):
    x,y=a;u,v=b
    return (u-x)*Q(v,y)-(v-y)*Q(u,x)
def phi(a,b): return Fr((b[0]**3-a[0]**3)*N(a,b),D(a,b))
def H(E,F):
    e,i=E;c,d=F
    j,k,r,s=map(gap,(e,i,c,d))
    t,de=g(e)-g(i),g(e)-g(c)
    assert t==g(c)-g(d)
    return de*(Fr(r,j-r)+Fr(k,k-s))-t*(Fr(k,j-k)+Fr(r,r-s))
def V(E,F):
    e,i=E;c,d=F
    return phi(e,c)*phi(i,d)/(phi(e,i)*phi(c,d))
def val(x,p):
    x=Fr(x)
    if not x:
        return None
    def n(z):
        k=0
        while z%p==0:
            z//=p;k+=1
        return k
    return n(x.numerator)-n(x.denominator)
def red(z,p):
    z=Fr(z)
    return z.numerator*pow(z.denominator,-1,p)%p
def prime(p):
    return p>1 and all(p%d for d in range(2,isqrt(p)+1))
def clean(x,q,A):
    for f in (lambda z:z,lambda z:z**3):
        if f(x)%q==0 or any(y!=x and (not (f(x)-f(y))%q or not (f(x)+f(y))%q) for y in A):
            return False
    return True


def fixture(ER,FR,t,p,qs,h_det,mode_collapse):
    A=tuple(x for row in ER+FR for chord in row for x in chord)
    assert len(A)==len(set(A))==16
    assert p not in qs and qs[0]!=qs[1] and all(map(prime,(p,)+qs))
    assert t%p==0 and t!=0
    assert all(g(e)-g(i)==t for e,i in ER+FR)
    assert all(clean(x,p,A) for x in A)
    corners=list(product(range(2),repeat=2))
    hv=[H(ER[a],FR[b]) for a,b in corners]
    for i,q in enumerate(qs):
        assert all(clean(x,q,A) for chord in ER[i]+FR[i] for x in chord)
        own=(i,i)
        for (a,b),h in zip(corners,hv):
            assert val(h,q)<0 if (a,b)==own else val(h,q)>=0
    assert all(val(h,p)==0 for h in hv)
    det=hv[0]*hv[3]-hv[1]*hv[2]
    assert det==h_det and det!=0
    if mode_collapse:
        vv=[V(ER[a],FR[b]) for a,b in corners]
        assert all(val(v,p)==0 for v in vv)
        hn=[red(h,p) for h in hv]
        vn=[red(v,p) for v in vv]
        assert hn==[49,23,22,55]
        assert vn==[48,56,40,27]
        assert red(det,p)==6
        assert (hn[0]+hn[3]-hn[1]-hn[2])%p==0
        assert (vn[0]*vn[3]-vn[1]*vn[2])%p==0
    else:
        assert val(det,p)>0
    print(t,p,qs,"exact",det,"native value det",red(det,p))
    if mode_collapse:
        print("native H, V",hn,vn,"all additive--Mellin mode minors vanish")

fixture((((95,119),(34,157)),((181,28),(160,106))),
        (((61,38),(196,218)),((161,199),(53,190))),3002805,59,(47,191),
        Fr(1479607242418437731570562,27097855499),False)
fixture((((4,10),(104,186)),((87,134),(119,206))),
        (((33,308),(78,327)),((184,124),(24,100))),5309056,59,(269,107),
        Fr(-4785490364331059245958729771,3330292257435),True)
