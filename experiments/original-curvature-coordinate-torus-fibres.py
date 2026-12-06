#!/usr/bin/env python3
"""Integer divisors for finite/infinite omitted torus fibres of true curvature carriers."""
from fractions import Fraction as F
def run(kap):
 f=lambda x:x**3+kap*x
 counts=[0]*3
 for x in range(1,15):
  B=3*x*x+kap
  for y in range(1,15):
   if x==y:continue
   j=x-y;A=j*j-3*x*j+B;a=j*A;z=F(A,j)
   for X in range(1,13):
    for Y in range(1,13):
     if len({x,y,X,Y})!=4:continue
     k=X-Y;H=(f(X)-f(Y))//k;b=k*H;s=a-b
     if not s:continue
     w=F(H,k)
     for lam in [0,2,-3]:
      G=A-lam*j
      if not G:continue
      C=(z-lam)*(w*w+1)/w
      assert C.denominator*G*(H*H+k*k)==C.numerator*j*(j*A-s)
      M=C.numerator**2*B*(lam*lam*B*B-lam*s*((3*x+lam)**2-2*B)+s*s)
      assert M%G==0
      counts[0]+=1;counts[1]+=int(M==0)
     C=w*w-z**3+z
     assert (C.denominator*B**3*s**2)%j==0
     counts[2]+=1
 print('kappa',kap,'finite-divisor identities / exceptional resultants / infinity identities',*counts)
if __name__=='__main__':run(0);run(2)
