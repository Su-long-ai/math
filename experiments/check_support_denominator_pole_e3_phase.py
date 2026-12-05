#!/usr/bin/env python3
"""Genuine fresh reduced H pole, equal full V, and opposite bilateral e3 signs."""
from fractions import Fraction as Q
from itertools import product
from math import lcm,gcd,prod
import sympy as s
P=137
def upper(q):
 v=(100,100*q,144*q-81)
 k=-3*sum(s*a*b*b for s,a,b in zip((1,-1,1),(9,12,10),v))/sum(s*b**3 for s,b in zip((1,-1,1),v))
 return tuple(a+k*b for a,b in zip((9,12,10),v))
def rows(q,inc):
 x,A,V=upper(q);L=(x-A+V)/33+inc
 return (x,33*L,Q(1),34*L),[(A,V,2*L,15*L),(A,V,9*L,16*L)]
def phi(e,c):
 a,b=e;x,y=c
 Q0=lambda x,y:x*x+x*y+y*y
 N=(a-b)*Q0(x,y)-(x-y)*Q0(a,b)
 D=(x-a)*Q0(y,b)-(y-b)*Q0(x,a)
 return (x**3-a**3)*N/D
def full(e,d):
 x,y,u,v=e;A,V,B,W=d
 return phi((x,y),(A,V))*phi((u,v),(B,W))/(phi((x,y),(u,v))*phi((A,V),(B,W)))
def hs(e,d):
 x,y,u,v=e;A,V,B,W=d
 j=x-y;k=u-v;r=A-V;s=B-W
 return ((x**3-y**3)-(A**3-V**3))*(r/(j-r)+k/(k-s))
def zs(E):
 return [q*x**3 for q,x in zip((1,-1,-1,1),E)]
def w(E):
 Z=zs(E);t=sum(Z)
 return prod(2*(Z[0]+z)-t for z in Z[1:])
def mod(q,p):
 q=Q(q);return q.numerator*pow(q.denominator,-1,p)%p
def exc(q):
 E,F=rows(q,0)
 return full(E,F[0])-full(E,F[1])

def outside(a,d):
 a=abs(a);assert a
 while (g:=gcd(a,d))>1:a//=g
 return a

def main():
 a=exc(Q(134));b=exc(Q(134+P))
 assert mod(a,P)==0 and mod(b-a,P*P)==2*P
 E,F=rows(Q(134),0)
 assert tuple(mod(x,P) for x in (E[0],F[0][0],F[0][1],E[1]/33))==(58,2,34,65)
 assert mod(sum(zs(E)),P)==78
 assert [mod(full(E,f),P) for f in F]==[20,20]
 assert [mod(w(f)-w(E),P) for f in F]==[128,20]
 assert [pow(z,(P-1)//2,P) for z in (128,20)]==[1,P-1]

 q=Q(134+129*P,100*P+1)
 assert Q(1299,1000)<q<Q(13,10)
 e,fs=rows(q,P); den=lcm(*(Q(x).denominator for R in (e,*fs) for x in R))
 assert den%P==14
 e=tuple(int(den*x) for x in e);fs=[tuple(int(den*x) for x in R) for R in fs]
 roots=set().union(e,*fs);T=sum(zs(e))
 assert len(roots)==10 and all(r>0 for r in roots)
 assert (e[0]-e[1])-(fs[0][0]-fs[0][1])==-33*den*P
 assert T%P==38
 assert len({sg*x%P for x in roots for sg in [-1,1]})==20
 assert len({sg*x**3%P for x in roots for sg in [-1,1]})==20
 x,y,u,v=e
 for i,F in enumerate(fs):
  assert sum(zs(F))==T
  A,V,B,W=F
  assert outside(gcd(A-x,V-y),den)<=33 and outside(gcd(A+y,V+x),den)<=33
  assert outside(gcd(B-u,W-v),den)<=abs(34-[15,16][i])
  assert outside(gcd(B+v,W+u),den)<=34+[2,9][i]
  H=hs(tuple(map(Q,e)),tuple(map(Q,F)))
  assert H.denominator%P==0 and H.denominator%(P*P)!=0
  assert mod(P*H,P)==6
  assert mod(full(tuple(map(Q,e)),tuple(map(Q,F))),P)==20
  Z=(w(F)-w(e))%P
  assert Z==[109,47][i] and pow(Z,(P-1)//2,P)==[1,P-1][i]
 print("PASS exact derivative 2 and true fresh p=137 integer denominator, same angle/full V, opposing Z")

if __name__=='__main__':
 main()
