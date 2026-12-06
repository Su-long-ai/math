"""Exact congruence and coefficient-obstruction checks for local physical matching rectangles."""
from math import gcd,prod
from random import Random
from itertools import product
from fractions import Fraction as Q
def det(rows):
 a=[list(r) for r in rows];sg=1;prev=1
 for k in range(len(a)-1):
  s=next((i for i in range(k,len(a)) if a[i][k]),None)
  if s is None:return 0
  if s!=k:a[k],a[s]=a[s],a[k];sg=-sg
  pivot=a[k][k]
  for i in range(k+1,len(a)):
   for j in range(k+1,len(a)):
    val=a[i][j]*pivot-a[i][k]*a[k][j]
    assert val%prev==0
    a[i][j]=val//prev
  prev=pivot
 return sg*a[-1][-1]
def inv(a,b,c,d,e,g):
 return b**4*(3*a*e-c*c)**3-a**4*(3*b*g-d*d)**3
def main():
 rng=Random(916);cases=live=0
 for D in (11,23,55,253):
  for strideX,strideY in ((1,1),(2,3),(5,7),(11,2)):
   G=D//gcd(D,strideX*strideY)
   for k in (0,2,-3):
    x0,y0=17,31;bins={}
    for u,v in product(range(29),repeat=2):
     x,y=x0+strideX*u,y0+strideY*v
     bins.setdefault((x**3+y**3+k*(x+y))%D,[]).append((u,v))
    for pts in list(bins.values())[:70]:
     if len(pts)<7:continue
     d=det([(1,u,v,u*u,v*v,u**3,v**3) for u,v in rng.sample(pts,7)])
     assert d%G==0
     cases+=1;live+=bool(d)
    a,b=strideX,strideY
    assert inv(a**3,b**3,3*x0*a*a,3*y0*b*b,a*(3*x0*x0+k),b*(3*y0*y0+k))==0
 # Test rational invariant converse for two real affine slopes and nonzero linear terms.
 compat=0
 for alpha,r,c,d,m in product((1,2,4),(Q(2,3),Q(-5,2)),(-2,3),(1,4),(-5,7)):
  beta=alpha*r**3;n=m/r**2
  C=3*alpha*c;D=3*beta*d;E=alpha*(3*c*c+m);F=beta*(3*d*d+n)
  assert inv(alpha,beta,C,D,E,F)==0 and beta*n/(alpha*m)==r
  for u,v in ((2,4),(-3,1),(5,2)):
   U,V=u+c,v+d
   assert alpha*(U**3+m*U)+beta*(V**3+n*V)==alpha*(U**3+m*U+(r*V)**3+m*r*V)
   compat+=1
 # Smooth non-translated cubic whose bad product really includes D at the two actual points.
 p,q,D=11,23,253
 A=D*(118-13075); B=3**3+149**3-3*A
 assert 4*A**3!=27*B**2
 assert all(x**3+y**3==A*x+B for x,y in ((3,149),(4,31)))
 assert inv(1,1,0,0,-A,0)!=0 and inv(1,1,0,0,-A,0)%D==0
 print(cases,'exact AP determinant tests,',live,'nonzero;',compat,'rational rescales; two actual bad factors')
 assert cases>500 and live>50
if __name__=='__main__':main()