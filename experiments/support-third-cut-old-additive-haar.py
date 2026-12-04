#!/usr/bin/env python3
"""Exact signed three-recut quotient on the original sixteen roots."""
from fractions import Fraction as Fr
from itertools import product
from math import gcd
import cmath

rows=((195,272,416,344),(91,290,336,260),(106,340,348,331),(687,271,800,547))
p,q,t=30029,37,-43992485
def f(x):return x*x*x
def Q(x,y):return x*x+x*y+y*y
def phi(x,y,u,v):
    return Fr((f(u)-f(x))*((x-y)*Q(u,v)-(u-v)*Q(x,y)),
              (u-x)*Q(v,y)-(v-y)*Q(u,x))
def bit(i):return 1<<i
def face(r,a,b,h):
    z=bit(3-a-b)*h
    return phi(r[z],r[z+bit(a)],r[z+bit(b)],r[z+bit(a)+bit(b)])
def V(r,a,b,c):
    return face(r,a,c,0)*face(r,a,c,1)/(face(r,a,b,0)*face(r,a,b,1))
def lev(r,a,b,h):
    z=bit(3-a-b)*h
    return f(r[z])-f(r[z+bit(a)])-f(r[z+bit(b)])+f(r[z+bit(a)+bit(b)])
def lift(x):
    x=Fr(x)
    return x.numerator*pow(x.denominator,-1,p)%p
def U(r):
    s=tuple(map(f,r))
    return Fr((s[1]-s[0])*(s[3]-s[2]),(s[2]-s[0])*(s[3]-s[1]))
def vrow(r,h):return face(r,1,0,h)/face(r,0,1,h)
def factor_unique(z):
    a=2;out=[]
    while a*a<=z:
        if z%a==0:
            out.append(a)
            while z%a==0:z//=a
        a+=1
    return out+([z] if z>1 else [])

A=sum(rows,())
assert len(A)==len(set(A))==16 and t%p==0 and t%q
assert all(len({sgn*h(x)%p for sgn in (-1,1) for x in A})==32
           for h in (lambda x:x,f))
assert all(lev(r+r,0,1,0)==t for r in rows)
# Exact (not squareclass) coupling, then native recovery for arbitrary chars.
pi=factor_unique(p-1)
g=next(a for a in range(2,p) if all(pow(a,(p-1)//d,p)!=1 for d in pi))
log={pow(g,i,p):i for i in range(p-1)}
modes=(1,2,3,5,(p-1)//2,p-2) # includes primitive, nonprimitive, quadratic
N=0; nondivisor=0
for i,j in product(range(4),repeat=2):
    if i==j:continue
    S,T=rows[i],rows[j]
    r=S+T
    assert all(lev(r,a,b,0)==lev(r,a,b,1) for a,b in [(0,1),(1,2),(2,0)])
    nondivisor+=sum(lev(r,a,b,0)%p!=0 for a,b in [(1,2),(2,0)])
    z1,z2,z3=V(r,0,1,2),V(r,1,2,0),V(r,2,0,1)
    Qdiff=f(T[2])-f(S[2]); Pdiff=f(T[1])-f(S[1])
    s0,s1=vrow(r,0)*U(S),vrow(r,1)
    CC=Fr(Qdiff,Pdiff)
    assert z1*z2/z3==s0*s1*CC
    assert all(lift(v) for v in (z1,z2,z3,s0,s1,Qdiff,Pdiff))
    for m in modes:
        lhs=m*(log[lift(z1)]+log[lift(z2)]-log[lift(z3)])%(p-1)
        rhs=m*(log[lift(s0)]+log[lift(s1)]+log[lift(Qdiff)]-log[lift(Pdiff)])%(p-1)
        assert lhs==rhs
        N+=1
assert nondivisor==24
# Exact cyclic (discrete, not smooth-arc) Fourier bookkeeping. An arbitrary
# fixed primitive old character has roots numbered 0,...,p−2.
h=12;allowed={10,11,0,1,2}
e=lambda j:cmath.exp(2j*cmath.pi*j/h)
coef=[sum(e(-r*k) for r in allowed)/h for k in range(h)]
assert abs(coef[0]-len(allowed)/h)<1e-13
assert all(abs(sum(coef[k]*e(k*r) for k in range(h))-(r in allowed))<1e-12 for r in range(h))
print("true t,p,q",t,p,q,"12 exact rational quotients,",N,"native character checks")
print("alternative genuinely non-divisor orientations",nondivisor)

def HH(E,F):
 (e,i),(c,d)=E,F
 score=lambda u:u[0]**3-u[1]**3
 j,k,r,s=e[0]-e[1],i[0]-i[1],c[0]-c[1],d[0]-d[1]
 t3=score(e)-score(i);assert t3==score(c)-score(d)
 D=score(e)-score(c)
 return D*(Fr(r,j-r)+Fr(k,k-s))-t3*(Fr(k,j-k)+Fr(r,r-s))
additive=0
for i,j in product(range(4),repeat=2):
 if i==j:continue
 e,T=rows[i],rows[j]
 row1, row2=((e[0],T[0]),(e[1],T[1])),((e[2],T[2]),(e[3],T[3]))
 x,a,b,c=[y-z for y,z in zip(e,T)]
 R,P,Q_=(f(e[m])-f(T[m]) for m in (0,1,2))
 U,V_,d=x-a,x-b,x-a-b+c
 AX=Fr(a,U)+Fr(c,U-d)
 BX=Fr(b,V_)+Fr(c,V_-d)
 assert HH(row1,row2)==(BX-AX)*R+AX*P-BX*Q_+P-Q_
 assert lift(Fr(1,U)) and lift(Fr(1,V_)) and lift(Fr(1,U-d)) and lift(Fr(1,V_-d))
 additive+=1
print("same physical H3 additive difference convolutions",additive)

# Additive Haar orthogonality with one fixed nonprincipal old character
# and an arbitrary static complex mask, on genuine 2x2 corners.
from cmath import exp
from math import pi
def HH3(S,T):
 x,a,b,c=[y-z for y,z in zip(S,T)]
 R,P,Q_=(f(S[m])-f(T[m]) for m in (0,1,2))
 U,V_,d=x-a,x-b,x-a-b+c
 AX=Fr(a,U)+Fr(c,U-d);BX=Fr(b,V_)+Fr(c,V_-d)
 return (BX-AX)*R+AX*P-BX*Q_+P-Q_
corners=list(product((0,1),(2,3)))
h0=[lift(HH3(rows[i],rows[j])) for i,j in corners]
# weights are not used to manufacture the literal phases.
m0=[1+.2j,.35-.7j,-.25+.1j,.9-.5j]
m0=[a/2 for a in m0]
for k,(i,j) in enumerate(corners):
 r=cube=rows[i]+rows[j]
 C=V(r,0,1,2)*V(r,1,2,0)/V(r,2,0,1)
 m0[k]*=exp(2j*pi*log[lift(C)]/(p-1)) # one fixed primitive χ
def sch4(A):
 sums=(abs(A[0])**2+abs(A[1])**2)**2+(abs(A[2])**2+abs(A[3])**2)**2
 return sums+2*abs(A[0]*A[2].conjugate()+A[1]*A[3].conjugate())**2
def terms(i,ii,j,jj):
 z=lambda a,b:2*a+b
 a,b,c,d=z(i,j),z(ii,j),z(ii,jj),z(i,jj)
 ph=(h0[a]-h0[b]+h0[c]-h0[d])%p
 val=m0[a]*m0[b].conjugate()*m0[c]*m0[d].conjugate()
 return val if ph==0 else 0
cnt=sum(terms(*v) for v in product(range(2),repeat=4))
mean=sum(sch4([m*exp(2j*pi*((xi*h)%p)/p) for h,m in zip(h0,m0)])
         for xi in range(p))/p
assert abs(mean-cnt)<1e-11
print("fixed primitive χ; all old additive modes agree with exact additive-only cancellation",p)
