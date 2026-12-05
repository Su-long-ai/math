from fractions import Fraction as F
from math import gcd,lcm
from collections import Counter
from itertools import combinations
def divisors(n):return [i for i in range(1,n+1) if n%i==0]
def primes(n):
 o=set();p=2
 while p*p<=n:
  while n%p==0:o.add(p);n//=p
  p+=1
 if n>1:o.add(n)
 return o
C=tuple(range(2,21))
def psi(u):return sum((1/(u-c) for c in C),F())
def crt(vals):
 v=0;mod=1
 for c,m in vals:
  if m==1:continue
  assert gcd(mod,m)==1
  v+=mod*((c-v)*pow(mod,-1,m)%m);mod*=m
 return v,mod
def menu(den,c,u,opp,D):
 z=u.numerator-c*u.denominator
 known=abs(D)
 for b in C:known*=abs(opp.numerator-b*opp.denominator)
 for a,b in combinations(C,2): known*=abs(a-b)
 p=primes(abs(z))-primes(known)
 m=1
 for v in p:m*=v
 assert den%m==0
 return m
def smallread(v,m,H):
 return {F(a,b) for a in range(-H,H+1) for b in range(1,H+1) if gcd(m,b)==1 and (a-v*b)%m==0}
# All four actual chords, not free input rationals. Nonzero difference D matched twice.
A=(1,4,17,18,2,3,5,10)
# E=(2,3;5,10), F=(1,4;17,18). Their scores and common t checked below.
E=(2,3,5,10);F0=(1,4,17,18)
def fg(x,y):return x**3-y**3
x,y,u,v=E;X,Y,U,V=F0
D=fg(x,y)-fg(X,Y);t=fg(x,y)-fg(u,v)
assert D==fg(u,v)-fg(U,V) and t==fg(X,Y)-fg(U,V)==856
def label(j,jp):return F(jp,j-jp)
r=label(x-y,X-Y);s=-1-label(u-v,U-V)
W=D*(psi(r)-psi(s));assert W
D0=W/(psi(r)-psi(s));assert D0==D
m1=[menu(W.denominator,c,r,s,D) for c in C]
m2=[menu(W.denominator,c,s,r,D) for c in C]
v1,q1=crt(zip(C,m1));v2,q2=crt(zip(C,m2))
assert gcd(q1,q2)==1 and W.denominator%(q1*q2)==0
H=max(abs(r.numerator),r.denominator,abs(s.numerator),s.denominator)
print("true",E,F0,"t",t,"D",D,"ratios",r,s,"W",W,"packets",m1,m2,"CRT",q1,q2)
assert q1>2*H*H and q2>2*H*H
assert smallread(v1,q1,H)=={r} and smallread(v2,q2,H)=={s}
# Fixed reciprocal-moment curve identity over actual rational points; no finite run asserts Walsh's bound.
cnt=0
for a in range(-9,10):
 for b in range(1,9):
  for A1 in range(-7,8):
   for B1 in range(1,6):
    l=F(a,b);r=F(A1,B1);d=4;z=1/(1+l**d)-1/(1+r**d)
    assert (1-z-z*l**d)*r**d==(1+z)*l**d+z
    cnt+=1
print("curve identities",cnt)
