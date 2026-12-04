#!/usr/bin/env python3
"""Exact finite and polynomial tests for the shifted original 3|2 Gram."""
import sympy as T
s,Z=T.symbols('s Z')
def check(p, vals, signs, port):
 eta1,eta2=signs
 x,y,b0,c0,c1=map(T.Integer,vals)
 a=(x,y);c=(c0,c1);d=((Z+s)/2,(Z-s)/2)
 f=lambda a:a**3
 Q=lambda a,b:a*a+a*b+b*b
 g=f(x)-f(y); h=f(c0)-f(c1); j=x-y; r=c0-c1
 roots=[u for u in range(p) if (u**3-b0**3+g)%p==0]
 if len(roots)!=3 or (j-r)%p==0 or (g-h)%p==0:return None
 def mod(x): 
  rat=T.Rational(x);return int(rat.p)*pow(int(rat.q),-1,p)%p
 def pol(expr, sym):
  terms=T.Poly(expr,sym)
  return T.Poly.from_dict({k:mod(v) for k,v in terms.as_dict().items()},sym,modulus=p)
 def N(U,W):
  x,y=U;a,v=W
  return (f(a)-f(x))*((x-y)*Q(a,v)-(a-v)*Q(x,y))
 def B(U,W):
  x,y=U;a,v=W
  return (a-x)*Q(v,y)-(v-y)*Q(a,x)
 GG=[]
 for u in roots:
  b=(b0,u);k=b0-u
  beta=pol((j-r)*(k-s)*(h+2*s**3)-(3*s*(g-h)*eta2*(j-r) if port==2 else 0),s)
  if port==2:
   extra=eta1*(c0-x)*(k-s)+eta2*(b0-s/2)*(j-r)
  else:extra=eta1*r*(k-s)+eta2*k*(j-r)
  al=pol(6*s*((j-r)*(k-s)*(f(c1)+h/2-f(y)-f(b0))+(g-h)*extra),s)
  E=pol(3*s,s)*al**2+pol(s**3-4*h,s)*beta**2
  ph=lambda x:3*x*x
  F=(ph(a[0])+ph(b[1]))*(ph(a[1])+ph(b[0]))-(ph(c[0])+ph(d[1]))*(ph(c[1])+ph(d[0]))
  QN=T.Poly(T.expand(F),Z)
  L=pol(0,s)
  for (i,),C in QN.as_dict().items():
   L+=pol(C,s)*(-al)**i*beta**(9-i)
  D=E.gcd(L)
  if D.degree()!=0:return None
  GG.append((u,E.degree(),L.degree(),E.resultant(L)))
 return GG

from itertools import product
prefix = (2,1,6,5,3)
count=0
for port in (1,2):
    for es in product((-1,0,1),repeat=2):
        if es[1]==0: continue
        p=73 if port==2 and es==(1,1) else 31
        res=check(p,prefix,es,port)
        assert res and len(res)==3
        assert all(Edeg==11 and Ldeg==40 and value for _,Edeg,Ldeg,value in res)
        count+=len(res)

# The forward-only voltage is already on the five visible slots.
z,v=T.symbols("z v")
p=31
f=lambda x:x**3
ph=lambda x:3*x*x
a=(2,1);b0=6;c=(5,3);j=a[0]-a[1];r=c[0]-c[1]
g=f(a[0])-f(a[1]);h=f(c[0])-f(c[1]);C=f(a[1])+f(b0)
for port in (1,2):
    for eps in (-1,1):
        for w in [12,21,29]:
            Pi=(ph(a[0])+ph(w))*(ph(a[1])+ph(b0))
            M=Pi-(ph(c[0])+ph(v))*(ph(c[1])+ph(z))
            raw=r if port==1 else c[0]-a[0]
            Z0=C-f(c[1])-eps*(g-h)*raw*pow(j-r,-1,p)
            G=f(z)-Z0
            K=f(v)-Z0+h
            R=T.Poly(T.resultant(K,M,v),z,modulus=p)
            assert T.Poly(G,z,modulus=p).resultant(R)
            count+=1

# Actual original scalar atoms, not artificial residue assignments.
p=83
Q=lambda u,v:u*u+u*v+v*v
mod=lambda x:x%p
def codes(x):
    u,v,z,w=x
    A=(ph(u)+ph(w))%p; B=(ph(v)+ph(z))%p
    return (f(u)-f(v)-f(z)+f(w), (f(u)-f(v))%p, (f(v)+f(z))%p,A,B)
def voltage(U,W,port):
    x,y=U; a,b=W; j=x-y; r=a-b
    BC=(a-x)*Q(b,y)-(b-y)*Q(a,x)
    assert (j-r)%p and BC%p and (j*Q(a,b)-r*Q(x,y))%p
    raw=r if port==1 else a-x
    return ((f(x)-f(y)-f(a)+f(b))*raw*pow(j-r,-1,p))%p

for port,e,f0 in [(1,(41,24,22,13),(23,16,9,34)),
                  (2,(35,28,1,31),(23,30,15,41))]:
    all0=e+f0
    signed=[s*x for x in all0 for s in (-1,1)]
    assert len({mod(x) for x in signed})==len(signed)
    assert len({mod(f(x)) for x in signed})==len(signed)
    t,g,C,A,B=codes(e)
    t1,h,C1,A1,B1=codes(f0)
    assert t==t1 and t%p==0 and t!=0 and g!=h
    assert A*B%p==A1*B1%p!=0 and C!=C1
    a,b=e[:2],e[2:];c,d=f0[:2],f0[2:]
    h1,h2=voltage(a,c,port),voltage(d,b,port)
    assert voltage(a,b,port)==voltage(d,c,port)==0
    assert (C1-C+h1+h2)%p==0
    print("actual shifted atom",port,t,g,h,C,C1,A*B%p,h1,h2)
print("nonzero pure-specialization resultant checks:",count)
