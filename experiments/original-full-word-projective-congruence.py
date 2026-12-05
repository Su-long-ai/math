from fractions import Fraction
from math import gcd,isqrt
from functools import reduce
def project(P):
 w=[P[0].denominator*P[1].denominator,P[0].numerator*P[1].denominator,P[1].numerator*P[0].denominator]
 d=reduce(gcd,w)
 return tuple(q//d for q in w)
def cross(P,Q):return (P[1]*Q[2]-P[2]*Q[1],P[2]*Q[0]-P[0]*Q[2],P[0]*Q[1]-P[1]*Q[0])
def S(E,k):
 x,y,u,v=E
 f=lambda z:z**3+k*z
 return f(x)-f(y)-f(u)+f(v)
def av(E,F,k):
 f=lambda z:z**3+k*z
 q=lambda x,y:x*x+x*y+y*y+k
 def phi(a,b,c,d):
  return Fraction((f(c)-f(a))*((a-b)*q(c,d)-(c-d)*q(a,b)),(c-a)*q(d,b)-(d-b)*q(c,a))
 x,y,u,v=E;X,Y,U,V=F;j=x-y;h=u-v;r=X-Y;s=U-V
 H=Fraction((f(x)-f(y)-f(X)+f(Y))*(j*h-r*s),(j-r)*(h-s))
 W=phi(x,y,X,Y)*phi(u,v,U,V)/phi(x,y,u,v)/phi(X,Y,U,V)
 assert W
 return project((H,W))
k=0;t=126;E=(109,76,116,89)
assert S(E,k)==t
A=(1,3,4,6);B=(2,41,46,55);C=(5,71,138,144)
assert len(set(E+A+B+C))==16 and all(S(z,k)==126 for z in [A,B,C])
P,Q,R=[av(E,F,k) for F in (A,B,C)]
def prime(p):return p>1 and all(p%d for d in range(2,isqrt(p)+1))
def dist(P,Q):return reduce(gcd,cross(P,Q))
def dot(P,Q):return sum(v*w for v,w in zip(P,Q))
q,r=1999,19
assert prime(q) and prime(r) and dist(P,Q)%q==0 and dist(P,R)%r==0
assert dist(P,Q)%(q*q) and dist(P,R)%(r*r)
L=cross(Q,R);w=dot(L,P)
assert dot(L,Q)==dot(L,R)==0 and w and not w%(q*r)
print('16 genuine roots; two distant projective congruences divide the same nonzero line value; bitlength',abs(w).bit_length())
