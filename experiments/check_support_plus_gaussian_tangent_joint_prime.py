#!/usr/bin/env python3
"""Actual same-score Q=0 native p, forced p² tangent, disjoint medium-shift marks."""
import itertools as it
import math

def raw(t, lam):
    a,b,c,d=2*t+1,2*t-1,t+4,t-4
    f=lambda q:q**3+lam*q
    h,k=a-b,c-d
    G,B=f(a)-f(b),f(c)-f(d)
    H,K=G//h,B//k
    s,N,J=G-B,k*H-h*K,k*H+h*K
    T=G+B
    assert (h*H-k*K,h*K+k*H)==(s,J)
    assert J*J==N*N+T*T-s*s
    return ((a,b,c,d),s,N,T,J,h,k,H,K)

def factor_ps(n):
    n=abs(n)
    r=[]
    for p in range(2,math.isqrt(n)+1):
        if n%p==0:
            r.append(p)
            while n%p==0:n//=p
        if p*p>n:break
    if n>1:r.append(n)
    return r

def main():
  counts=[]
  for lam in (0,1,7,19):
    m=0
    for p in (7,11,19,23,31,43,47,59,67,71):
      for r in range(p):
        t=2*p+r
        E,s,x,a,Q,h,k,H,K=raw(t,lam)
        if Q%p or not (h*k*H*K)%p:
            continue
        assert s%p and x%p
        for u in (3*p+r,5*p+r):
          F,s2,y,b,R,h2,k2,H2,K2=raw(u,lam)
          if len(set(E+F))<8: continue
          assert s2==s and R%p==0 and (x-y)%p==0 and (a-b)%p==0
          J=x*(y-x)+a*(b-a)
          D=x*b-a*y
          S=x*x+a*a
          assert J and J%(p*p)==0
          assert S*R*R-D*D==(S+J)**2-S*s*s
          for j in (1,2,3,-1,-2,-3):
            d=x+j*s-y
            assert d%p
            if any(q>p and s%q and ((x+j*s)**2+s*s)%q for q in factor_ps(d)):
                m+=1
    counts.append(m)
  assert sum(counts)>10,counts
  print("physical disjoint p² tangent / fresh q contact checks, by cubic",counts)

def formal_reflection_barrier():
    from fractions import Fraction
    r=Fraction(3,4)
    f={i:r**i for i in range(1,15)}
    fm={-i:w for i,w in f.items()}
    def conv(a,b):
        d={}
        for x,u in a.items():
            for y,v in b.items():
                d[x+y]=d.get(x+y,0)+u*v
        return d
    def combine(a,b):
        return {k:a.get(k,0)+b.get(k,0) for k in set(a)|set(b)}
    def norm2(a):return sum(v*v for v in a.values())
    total=combine(f,fm)
    ratio=norm2(conv(total,total))/norm2(combine(conv(f,f),conv(fm,fm)))
    assert ratio > Fraction(22,5)
    print("exact finite positivity/reflection barrier ratio",float(ratio))

if __name__=="__main__":
    main()
    formal_reflection_barrier()
