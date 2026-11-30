#!/usr/bin/env python3
"""Exact canonical scalar code and genuine vertex/closure inversion."""

from math import isqrt


def signed_divisors(N):
    N = abs(N)
    vals = {j for d in range(1,isqrt(N)+1) if N%d==0 for j in (d,N//d)}
    return [s*d for d in vals for s in (1,-1)]


def f(x,k):
    return x**3+k*x


def signed_score(R,k):
    a,b,c,d=R
    return f(a,k)+f(d,k)-f(b,k)-f(c,k)


def canon(R):
    a,b,c,d=R
    w=d-b-c+a
    assert w and all(x*a>0 for x in R)
    return R if a*w<0 else (c,d,a,b)


def recover(D,T,k):
    out=set()
    for w in signed_divisors(T):
        two_d=T//w+w
        if two_d%2:
            continue
        d=two_d//2
        E=D-f(d,k)+f(d-w,k)
        if E==0 or E%3:
            continue
        for u in signed_divisors(E//3):
            for v in signed_divisors(E//(3*u)):
                a=d-u-v-w
                R=(a,a+u,a+v,d)
                if signed_score(R,k)==D:
                    out.add(R)
    return out


def check(R,k):
    a,b,c,d=R
    u,v,w=b-a,c-a,d-b-c+a
    D=signed_score(R,k)
    assert D-f(a,k)+f(a-w,k)==3*(u+w)*(v+w)*(b+c)
    assert D-f(d,k)+f(d-w,k)==3*u*v*(b+c)
    Q=a*a+d*d-b*b-c*c
    assert Q-2*u*v==w*(2*d-w)
    if not w or not all(x*a>0 for x in R):
        return
    a,b,c,d=canon(R)
    w=d-b-c+a
    D=signed_score((a,b,c,d),k)
    T=w*(2*d-w)
    assert T<0 and abs(T)==abs(w)*(2*abs(d)+abs(w))
    assert (a,b,c,d) in recover(D,T,k)


def residue_checks(R,k,p,q):
    a,b,c,d=R
    u,v,w=b-a,c-a,d-b-c+a
    D=signed_score(R,k)
    assert D%(p*q)==w%(p*q)==0
    W=w//(p*q)
    T=w*(2*d-w)
    assert (T//(p*q)-2*d*W)%(p*q)==0
    nhat_q=4*D-w*(w*w+3*v*(v+w))
    nhat_p=4*D-w*(w*w+3*u*(u+w))
    assert 4*D-nhat_q==(v+w)**3-v**3
    assert 4*D-nhat_p==(u+w)**3-u**3
    assert (nhat_q-4*D)%(p*q**3)==0
    assert (nhat_p-4*D)%(p**3*q)==0
    if q%3==2 and v%(q*q) and (v+w)%(q*q):
        assert (4*D-nhat_q)//(q*q*w)%q != 0
    V=v//q
    assert ((4*D-nhat_q)//(p*q**3)-3*W*V*V)%p==0
    a3,a2,a1=7,-4,11
    F=4*D+a3*w**3+a2*w*w+a1*w
    for t in (u-v,u+v+w):
        N=4*D-w*(w*w+3*t*t+4*k)
        assert w*(3*t*t+(1+a3)*w*w+a2*w+a1+4*k)==F-N
    for h in (u,v):
        t=2*h+w
        N=4*D-w*(w*w+3*h*(h+w)+4*k)
        assert w*(3*t*t+(1+4*a3)*w*w+4*a2*w+4*a1+16*k)==4*(F-N)


if __name__=='__main__':
    for R in ((293,283,40,145),(2,5,7,19),(2,5,7,9),(2,5,7,10),(19,7,5,2)):
        for k in (0,7,-5):
            check(R,k)
            check(tuple(-x for x in R),k)
    for k in (0,7,-5):
        residue_checks((293,283,40,145),k,5,23)
    print('Both real corner products and sign-canonical scalar codes passed.')
