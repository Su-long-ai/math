"""The actual five original words on every edge of a sixteen-root K4."""
from fractions import Fraction as Q
from itertools import combinations,permutations
from math import isqrt,prod
K=-5
rows=((268,98,269,105),(123,274,221,309),(252,290,220,267),(63,163,258,277))
banks=((557,205477,4909,89,26987),(23497,3037,78737,59,750173),
       (61,160997,151,1913,104161),(727,163,301057,541201,24821),
       (5657,1753,2848691,757,825491),(31,97,103,478813,13669))
def f(x):return x**3+K*x
def q(x,y):return x*x+x*y+y*y+K
def rec(E):
 x,y,u,v=E
 return E,(x,u,y,v),(v,u,y,x),(v,y,u,x)
def score(E):
 x,y,u,v=E;return f(x)-f(y)-f(u)+f(v)
def lin(E,F):
 x,y,u,v=E;X,Y,U,V=F
 j,k,r,s=x-y,u-v,X-Y,U-V
 return Q((f(x)-f(y)-f(X)+f(Y))*(j*k-r*s),(j-r)*(k-s))
def phi(e,f2):
 a,b=e;c,d=f2
 return Q((f(c)-f(a))*((a-b)*q(c,d)-(c-d)*q(a,b)),(c-a)*q(d,b)-(d-b)*q(c,a))
def val(x,p):
 a,b=abs(x.numerator),x.denominator;z=0
 assert a and b
 while a%p==0:a//=p;z+=1
 while b%p==0:b//=p;z-=1
 return z
def det(A):
 return sum((-1)**sum(a>b for a,b in combinations(s,2))*prod(A[i][v] for i,v in enumerate(s)) for s in permutations(range(5)))
assert len(set(sum(rows,())))==16 and all(score(z)==126 for r in rows for z in rec(r))
ws=[]
for E,F in combinations(rows,2):
 ws.append(tuple(lin(z,F) for z in rec(E))+(phi(E[:2],F[:2])*phi(E[2:],F[2:])/(phi(E[:2],E[2:])*phi(F[:2],F[2:])),))
assert len(set(sum(banks,())))==30
for i,ps in enumerate(banks):
 for p in ps:
  assert p>1 and all(p%k for k in range(2,isqrt(p)+1))
  assert not any(val(w,p) for j,qw in enumerate(ws) if j!=i for w in qw)
 block=[[val(w,p) for w in ws[i]] for p in ps]
 assert abs(det(block))==1
print("One 16-distinct-root K4, exact t=126; 6 private unimodular five-word blocks yield a 30-by-30 unit determinant.")
