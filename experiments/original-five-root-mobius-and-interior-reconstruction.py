#!/usr/bin/env python3
from sympy import symbols,Poly,factor,resultant,Rational,count_roots
x,r=symbols('x r')
for k,P,Z in [(0,(1,2),(8,9)),(2,(3,13),(6,16))]:
 f=lambda x:x**3+k*x
 score=lambda P:f(P[0])-f(P[1])
 g,z=Rational(score(P),(P[0]-P[1])**2),Rational(score(Z),(Z[0]-Z[1])**2)
 s=score(P)-score(Z);B=3*x*x+k
 H=s*r**3-(B**2-6*s*x)*r**2+s*(3*x*x-2*k)*r-s*s
 J=(g+z)*r-g*z
 H2=s*J**3-(B**2-6*s*x)*J**2*r+s*(3*x*x-2*k)*J*r*r-s*s*r**3
 R=Poly(resultant(H,H2,r),x);assert not R.is_zero
 print(k, 's',s,'p,z',g,z,'exceptional degree',R.degree(),'positive integer roots to 500',[i for i in range(1,501) if R.eval(i)==0])

from fractions import Fraction
from math import prod
# No boundary mark is used to reconstruct the genuine nonpure z.
A,B=405,77
mods={2:251,4:97,8:211,13:149}
assert all((A-t*B)%p==0 for t,p in mods.items())
assert len(set(mods.values()) & {3,5,7,11})==0
assert prod(mods.values())>2*max(A,B)**2
print('true interior palette, anonymous modulus',prod(mods.values()),'actual ratio',Fraction(A,B))
