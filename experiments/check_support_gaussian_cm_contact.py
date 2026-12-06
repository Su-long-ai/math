#!/usr/bin/env python3
"""Direct finite-field checks of both branches on actual equal-score octets."""
from fractions import Fraction as F
from math import isqrt
from sympy import primerange, sqrt_mod, factorint

def f(x): return x**3+2*x
rows={}
for x in range(2,19):
  for y in range(2,19):
    for u in range(2,19):
      for v in range(2,19):
        if len({x,y,u,v})<4:continue
        h,k=x-y,u-v
        if not h or not k:continue
        H=x*x+x*y+y*y+2;K=u*u+u*v+v*v+2
        s=h*H-k*K
        N=k*H-h*K
        if s and N not in [0,s,-s]:rows.setdefault(s,[]).append(((x,y,u,v),F(N,s)))
pairs=[]
for s, S in rows.items():
  for E,X in S:
    for V,W in S:
      if len(set(E+V))!=8 or X==W:continue
      d1,d2=X**3-X,W**3-W
      def square(z):
        return z>=0 and isqrt(z.numerator)**2==z.numerator and isqrt(z.denominator)**2==z.denominator
      if not any(square(z) for z in [d1,d2,d1*d2,-d1*d2]): pairs.append((s,E,V,X,W))
assert len(pairs)>100
claims={}
for s,E,V,X,W in pairs[::21][:120]:
  if len(claims)==2:break
  assert f(E[0])-f(E[1])-f(E[2])+f(E[3])==s
  assert f(V[0])-f(V[1])-f(V[2])+f(V[3])==s
  for q in primerange(19,3500):
    q=int(q)
    if any((x.numerator*x.denominator*(x*x-1).numerator)%q==0 for x in [X,W]) or (X-W).numerator%q==0:continue
    def leg(a):
        t=pow(a%q,(q-1)//2,q)
        return 0 if not t else 1 if t==1 else -1
    ns=next(a for a in range(2,q) if leg(a)==-1)
    z=(0,0);one=(1,0)
    def add(a,b):return ((a[0]+b[0])%q,(a[1]+b[1])%q)
    def neg(a):return((-a[0])%q,(-a[1])%q)
    def mul(a,b):return ((a[0]*b[0]+ns*a[1]*b[1])%q,(a[0]*b[1]+a[1]*b[0])%q)
    def div(a,b):
        c=(b[0],-b[1])
        t=pow(mul(b,c)[0],-1,q)
        return mul(a,mul(c,(t,0)))
    def cast(x):return ((x.numerator*pow(x.denominator,-1,q))%q,0)
    def sqrt(a):return (int(sqrt_mod(a,q)),0) if leg(a)>=0 else (0,int(sqrt_mod(a*pow(ns,-1,q)%q,q)))
    i=sqrt(q-1)
    def cm(P):return None if P is None else (neg(P[0]),mul(i,P[1]))
    def inv(P):return None if P is None else (P[0],neg(P[1]))
    def sumP(P,Q):
        if P is None:return Q
        if Q is None:return P
        x,y=P;u,v=Q
        if x==u and add(y,v)==z:return None
        h=div(add(mul((3,0),mul(x,x)),neg(one)),mul((2,0),y)) if P==Q else div(add(v,neg(y)),add(u,neg(x)))
        w=add(mul(h,h),neg(add(x,u)))
        return w,add(mul(h,add(x,neg(w))),neg(y))
    def scaleP(a,P):
        if a<0:return inv(scaleP(-a,P))
        Q=None
        while a:
            if a&1:Q=sumP(Q,P)
            a//=2;P=sumP(P,P)
        return Q
    x,w=cast(X),cast(W);D=add(mul(mul(x,x),x),neg(x))[0];D2=add(mul(mul(w,w),w),neg(w))[0]
    P=(x,sqrt(D));Q=(w,sqrt(D2));S=sumP(P,Q);T=sumP(P,inv(Q))
    assert S is not None and T is not None
    if q%4==3 and leg(D)==leg(D2): continue
    idxs=factorint(q+1) if q%4==3 else primerange(5,min(650,q+2*isqrt(q)+2))
    if q%4 in claims: continue
    for ell in idxs:
        ell=int(ell)
        if ell==q or ell%4!=1:continue
        coords=[(a,isqrt(ell-a*a)) for a in range(1,isqrt(ell)+1) if isqrt(ell-a*a)**2==ell-a*a]
        if not coords:continue
        a,b=max(coords)
        if sumP(scaleP(a,S),scaleP(b,cm(S))) is not None:
            b=-b
            if sumP(scaleP(a,S),scaleP(b,cm(S))) is not None:continue
        assert scaleP(ell,S) is None
        assert leg(D*D2)==leg(q-1)
        if q%4==3:
            assert sumP(scaleP(a,T),scaleP(-b,cm(T))) is None
            assert (q+1)%ell==0
        else:
            assert leg(D)==leg(D2)
        claims.setdefault(q%4,(q,(a,b),ell,leg(D),leg(D2),(s,E,V,X,W)))
        if len(claims)==2:break
    if len(claims)==2:break
assert len(claims)==2
print("PASS genuine split and inert Gaussian contacts",claims)
