from sympy import symbols,Poly,Matrix,Rational,binomial,expand
from itertools import product
from math import factorial
x,a,b,c,u,v,w=symbols('x a b c u v w')
def canonical(W):
 return [(i,j,k,l) for i in range(3) for j in range(W//3+1) for k in range(W//3+1) for l in range(W//3+1) if i+3*(j+k+l)<=W]
def target(W):
 return [(i,j,k) for i in range(W+1) for j in range(W//3+1) for k in range(W//3+1) if i+3*(j+k)<=W]
def transform(W,F,D,U,L):
 old=canonical(W);new=target(W)
 x1=19+U*u;b1=21+L*v;c1=-1+L*w; a1=(F.subs(x,x1)-4-7*b1-9*c1)/D
 cc=[Poly(x1**i*a1**j*b1**k*c1**l,u,v,w) for i,j,k,l in old]
 T=Matrix([[p.coeff_monomial(z) for p in cc] for z in new])
 theoretical=Rational(1);lc=Poly(F,x).LC()
 for i,j,k,l in old:theoretical*=abs(Rational(lc,D))**j*U**(3*j+i)*L**(k+l)
 assert abs(T.det(method='domain-ge'))==theoretical
 return len(old)
n=0
for W in (3,4,5,6,7):
 for lc,D in ((1,13),(3,-17)):
  nn=transform(W,lc*x**3-4*x*x+x+7,D,9,11)
  n+=1
print('exact full local lattice diagonal determinants:',n,'max dimension',nn)
n=0
for ms in product(range(-1,5),repeat=3):
 es=[i+3*j for i,m in enumerate(ms) for j in range(m+1)]
 if not es:continue
 N=len(es)
 V=Matrix([[binomial(e,k) for e in es] for k in range(N)])
 dd=Rational(1)
 for i in range(N):
  dd/=factorial(i)
  for j in range(i):dd*=es[i]-es[j]
 assert V.det(method='domain-ge')==dd and dd!=0
 d=max(es);A=max(3*i+m for i,m in enumerate(ms) if m>=0)
 if d and d<=6: assert A>N-1 or A==N-1 and d>N-1
 n+=1
print('exact nonzero jet determinants and small weighted-degree classifications:',n)
