"""Private denominator powers in two determinants on the same actual cubic level."""
from fractions import Fraction
from functools import reduce
from math import gcd,isqrt
def det(M):
 if not M:return 1
 if len(M)==1:return M[0][0]
 return sum((-1)**j*x*det([row[:j]+row[j+1:] for row in M[1:]]) for j,x in enumerate(M[0]))
def val(n,p):
 if not n:raise ValueError('zero valuation')
 v=0
 while n%p==0:v+=1;n//=p
 return v
def prime(n):return n>1 and all(n%i for i in range(2,isqrt(n)+1))
def H(e,f):
 x,y,u,v=e;a,b,c,d=f;j,k,r,s=x-y,u-v,a-b,c-d
 return Fraction((x**3-y**3-a**3+b**3)*(j*k-r*s),(j-r)*(k-s))
def level(z):x,y,u,v=z;return x**3-y**3-u**3+v**3
rows=[(251,246,173,162),(59,51,111,109),(29,23,24,12),(247,249,16,72),(45,83,37,81),(211,92,205,2)]
assert len(set(sum(rows,())))==24 and all(level(z)==126 for z in rows)
M=[[H(x,y) for y in rows[3:]] for x in rows[:3]]
D=det(M); qs=[7,43,19,29,23,37,17,11,113];keep=0
bd=lambda M:[[0]+[1]*len(M)]+[[1]+row for row in M]
D1=det(bd(M))
for i in range(3):
 for j in range(3):
  p=qs[3*i+j]; assert prime(p)
  co=[row[:j]+row[j+1:] for h,row in enumerate(M) if h!=i]
  assert det(co).numerator%p
  assert all(b.denominator%p for h,row in enumerate(M) for k,b in enumerate(row) if h!=i or k!=j)
  assert val(D.denominator,p)==val(M[i][j].denominator,p)==1
  if det(bd(co)).numerator%p:
   assert val(D1.denominator,p)==1;keep+=1
g=[Fraction(5,7),Fraction(-3,11),Fraction(19,13)]
w=[Fraction(2,5),Fraction(4,7),Fraction(8,3)]
assert det(bd([[M[i][j]+g[i]+w[j] for j in range(3)] for i in range(3)]))==D1
assert D1 and keep==9
print('3x3 true H matrix: nine distinct private primes survive both det and the gauge-invariant bordered det')
