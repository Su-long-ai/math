#!/usr/bin/env python3
"""Actual four native reversals and exact two-direction additive poles."""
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



from sympy import symbols,Poly,Matrix,factor
p,q,t=30029,37,-43992485
ROWS=((195,272,416,344),(91,290,336,260),
      (106,340,348,331),(687,271,800,547))
A=sum(ROWS,())
assert len(A)==len(set(A))==16 and t%p==0 and t%q
assert all(clean(x,p,A) for x in A)
schemes=(lambda u:(u[:2],u[2:]),lambda u:((u[0],u[2]),(u[1],u[3])))
rev=lambda E:tuple((v,u) for u,v in E)
def score(x):return x**3
def unary(E):
 e,i=E
 return Fr(score(i[1])-score(e[1]),score(i[0])-score(e[0]))
cases=0
for i,j in product(range(4),repeat=2):
 if i==j:continue
 rho=[score(ROWS[j][k])-score(ROWS[i][k]) for k in range(4)]
 exact=[];raw=[];rect=[]
 for scheme in schemes:
  E,F=scheme(ROWS[i]),scheme(ROWS[j])
  assert g(E[0])-g(E[1])==g(F[0])-g(F[1])==t
  assert g(rev(E)[0])-g(rev(E)[1])==g(rev(F)[0])-g(rev(F)[1])==-t
  for k in (E,F,rev(E),rev(F)):
   assert val(phi(*k),p)==0
  for k,l in ((E,F),(rev(E),rev(F))):
   assert all(val(phi(a,b),p)==0 for a,b in zip(k,l))
  entire=V(E,F)/V(rev(E),rev(F))
  Hs=H(E,F);Hr=H(rev(E),rev(F))
  assert Hs==-Hr
  assert val(Hs,p) is not None and val(Hs,p)>=0
  exact.append(entire);raw.append(entire/(unary(E)*unary(F)))
  rect.append((Hs,Hr))
 assert raw==[Fr(rho[0]*rho[2],rho[1]*rho[3]),Fr(rho[0]*rho[1],rho[2]*rho[3])]
 assert raw[0]*raw[1]==Fr(rho[0],rho[3])**2
 assert raw[0]/raw[1]==Fr(rho[2],rho[1])**2
 xi=17
 assert xi*sum(s for s,r in rect)==sum(2*xi*s+xi*r for s,r in rect)
 cases+=1
# Coefficient determinants for the two nontrivial raw-gap pairings. A common
# h/v old additive phase cannot be made unary by canceling either pair.
x,u,v,z,k=symbols("x U V Z k")
f=lambda x:x**3+k*x
P=lambda u,x:f(x)-f(x-u)
adj=[Poly(u*P(u,x),x),Poly(v*P(v,x),x)]
cro=[Poly(u*P(u,x),x),Poly(-z*P(z,x-u),x)]
def determinant(ps):
 return factor(Matrix([[t.nth(i) for t in ps] for i in (2,1)]).det())
assert factor(determinant(adj)-9*u*u*v*v*(u-v))==0
assert factor(determinant(cro)-9*u*u*z*z*(u+z))==0
print("true old p,t,q",p,t,q,cases,"fully native four-cut ratios and additive reversals")
print("adjacent and crossed coefficient determinants",determinant(adj),determinant(cro))
