#!/usr/bin/env python3
"""Read genuine target and transverse name from two literal full words."""
from fractions import Fraction as F
from itertools import product
from math import isqrt

def g(e): return e[0]**3-e[1]**3
def gap(e): return e[0]-e[1]
def rev(e): return e[::-1]
def nu(e,c): return F(gap(c)*(g(e)-g(c)),gap(e)-gap(c))
def exact_H(e,i,c,d):
    t=g(e)-g(i)
    assert t==g(c)-g(d)
    return nu(e,c)+nu(d,i)-nu(e,i)-nu(d,c)
def val(h,p):
    h=F(h)
    if not h:
        return None
    def n(v):
        k=0
        while v%p==0:
            v//=p;k+=1
        return k
    return n(h.numerator)-n(h.denominator)
def red(h,p):
    h=F(h)
    return h.numerator*pow(h.denominator,-1,p)%p
def isprime(p):
    return p>1 and all(p%k for k in range(2,isqrt(p)+1))

def recover(e,i,v,A,bank):
    j,k=gap(e),gap(i)
    t=g(e)-g(i)
    width=max(A)-min(A)
    out=set()
    for q in bank:
        if v.denominator%q or not (j*(j-k)*(j+k))%q:
            continue
        a=-val(v,q)
        for r in range(-width,width+1):
            if not r or not (r+j)%q or r==j or val(j-r,q)!=a:
                continue
            de=red(v*q**a*F((j-r)//q**a,r+j),q)
            for c in product(A,repeat=2):
                if gap(c)!=r or not g(c) or (g(e)-g(c)-de)%q:
                    continue
                for d in product(A,repeat=2):
                    s=gap(d)
                    if not s or g(c)-g(d)!=t or k==s or not (r-s)*(r+s)%q:
                        continue
                    if len(set(e+i+c+d))!=8:
                        continue
                    if exact_H(e,i,c,d)-exact_H(rev(c),i,rev(e),d)==v:
                        out.add((c,d,q))
    return out

def verify(R,P,Q,q,canonical_cancels):
    e,i,c,d=R
    A=sum(R,())
    j,k,r,s=map(gap,R)
    assert len(set(A))==8
    for f in (lambda x:x,lambda x:x**3):
        zz=[min(f(x)%q,(-f(x))%q) for x in A]
        assert len(set(zz))==8 and min(zz)>0
    t=g(e)-g(i)
    tp=-g(c)-g(i)
    assert t==g(c)-g(d) and tp==-g(e)-g(d) and t*tp
    de=g(e)-g(c)
    assert (j-r)%q==0 and (j*k*r*s*(j-k)*(r-s)*(j+k)*(r+s)*de)%q
    h=exact_H(e,i,c,d)
    hp=exact_H(rev(c),i,rev(e),d)
    T=h-hp
    a=val(j-r,q)
    assert -val(T,q)==a
    assert red(q**a*T,q)==red(F(2*de*j,(j-r)//q**a),q)
    if canonical_cancels:
        assert val(h,q)>=0 and -val(hp,q)==a
        assert red(q**a*hp,q)==-red(q**a*T,q)%q
    else:
        assert val(h,q)<0
    cand=recover(e,i,T,A,[p for p in range(5,150) if isprime(p)])
    assert cand=={(c,d,q)},cand
    print(t,tp,(P,Q,q),h,hp,T,sorted(cand))

verify(((225,465),(33,447),(51,24),(10,19)),1223,353,89,False)
verify(((10,188),(28,147),(40,103),(135,1)),257,1114943,23,True)
