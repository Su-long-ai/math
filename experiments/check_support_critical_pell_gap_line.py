#!/usr/bin/env python3
import itertools
from functools import reduce
from math import prod
import sympy as s

j,k,u=s.symbols('j k u')
E=lambda v: tuple(v*v/2+a*v+c for a,c in [(13,62),(12,62),(8,22),(7,2)])
ej,ek=E(j),E(k)
S,T=j*j+25*j+124,j*j+15*j+24
B=20
S0,T0=5*j+76,5*j+24
assert s.expand(((2*j+B)*S0+2*(j+B)*T0)/B-S)==0
assert s.expand((2*j*S0+(2*j+B)*T0)/B-T)==0
C=-10640
assert s.expand(ej[0]**3-ej[1]**3-ej[2]**3+ej[3]**3)==C
G=s.expand(4*(ej[0]**3-ej[1]**3))
L=s.expand(ej[0]**3-ej[2]**3)
assert s.expand(L-5*G/4)==300*j**3+9000*j**2+80640*j+227680
critical=s.resultant(G-u,s.diff(G,j),j)/243
assert critical==3125*u**4+266000000*u**3+6384997120000*u**2+30835448627200000*u+9102345899984551936
assert s.gcd(s.Poly(critical,u,modulus=101),s.Poly(s.diff(critical,u),u,modulus=101)).degree()==0
assert s.discriminant(critical,u)!=0
for pair in [
 (ej[0]-ej[1],ej[2]-ej[3]),(ej[0]-ej[2],ej[1]-ej[3]),(ej[0]+ej[3],ej[1]+ej[2])
]:
    assert s.expand(pair[1]-pair[0])==20
def roots(j,p=None):
    z=j*j//2 if p is None else j*j*pow(2,-1,p)
    a=[z+a*j+c for a,c in [(13,62),(12,62),(8,22),(7,2)]]
    return a if p is None else [x%p for x in a]
def score(j,p=None):
    x,y,_,_=roots(j,p)
    z=x**3-y**3
    return z if p is None else z%p
def score2(j,p=None):
    x,_,t,_=roots(j,p)
    z=x**3-t**3
    return z if p is None else z%p
def live(a,b,p):
    raw=roots(a,p)+roots(b,p)
    return (a!=b and len({(sgn*x)%p for x in raw for sgn in [-1,1]})==16 and
            all(raw) and a*b*(a+20)*(b+20)*(a+b+20)%p and
            (score2(a,p)-score2(b,p))%p and score(a,p)==score(b,p) and
            score(a,p)*(score(a,p)-C)%p)
for p,a,b in [(41,2,5),(43,2,5),(101,5,51),(1009,2,304)]:
    assert live(a,b,p)
P=41*43
pool=[j for j in range(200002,210000,100)]
raw=[x for j in pool for x in roots(j)]
assert len(set(raw))==len(raw)
assert max(raw)<2*min(raw)
assert len({x%100 for x in roots(2)})==4
# Sufficiently large integer parameters are chosen in the same prelisted
# residue modes, without filling modular aliases with fabricated roots.
def lift(a,start):
    while start%100!=2 or start%P!=a:start+=1
    return start
A,Bt=lift(2,5000000),lift(5,5000000)
# 7 genuinely different parameters per shore in a single split macro interval.
aS=[A+i*100*P for i in range(7)]
bS=[Bt+i*100*P for i in range(7)]
assert len(set(x for z in aS+bS for x in roots(z)))==56
assert max(x for z in aS+bS for x in roots(z))<2*min(x for z in aS+bS for x in roots(z))
def vals(a,b):
    x,y,X,Y=roots(a); u,v,U,V=roots(b)
    n=(x-y)*(u-v)-(X-Y)*(U-V)
    assert n==-20*(a+b+20)
    lag=x**3-y**3-u**3+v**3
    assert lag==X**3-Y**3-U**3+V**3 and lag!=0 and lag%P==0
    den1=U-u+x-X; den2=V-v+y-Y
    assert den1==den2==5*(a-b)
    phase=(x**3-X**3-u**3+U**3)*(a+b+20)//5
    assert phase*den1==(x**3-X**3-u**3+U**3)*((x-u)+(y-v)-den1)
    literal=C*(a-a-20)*b*(b+20)*(-20)*n
    for p in [41,43]:
        assert den1%p and phase%p and literal%p
    return n,phase%P,literal%P
phases={vals(a,b)[1:] for a,b in itertools.product(aS,bS)}
assert len(phases)==1
areas=0
for a,ap in itertools.combinations(aS,2):
  for b,bp in itertools.combinations(bS,2):
    n11,n12,n21,n22=(-20*(x+y+20) for x,y in [(a,b),(a,bp),(ap,b),(ap,bp)])
    assert n11+n22==n12+n21 and n11*n22!=n12*n21
    areas+=1
print('critical-value squarefree certificate, 4 retested native primes, 49 literal native edges,',
       areas,'zero-additive but nontrivial-multiplicative physical rectangles')
