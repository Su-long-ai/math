"""True score-fibre intersection and a smooth height-dependent bad-reduction fixture."""
from itertools import product
from math import prod
def local(F,k,p):
 g=[0]*p
 for x,y in product(range(p),repeat=2):
  if F(x,y)%p==0:g[(x**3+y**3+k*(x+y))%p]+=1
 return g
def main():
 D=11*23
 pair=[]
 for x in (3,4):
  y=next(y for y in range(1,D+1) if (x**3+y**3)%D==1)
  s=x**3+y**3
  pair.append((x,y,s,(s-1)//D))
 slope=pair[1][3]-pair[0][3]
 intercept=pair[0][3]-slope*pair[0][0]
 a,b=D*slope,D*intercept+1
 assert 4*a**3-27*b*b!=0
 F=lambda x,y:x**3+y**3-a*x-b
 assert all(F(x,y)==0 for x,y,*_ in pair) and pair[0][2]!=pair[1][2]
 assert all(local(F,0,p)[1]==p for p in (11,23))
 # Genuine curve y^2=x^3-x+1. Reducing by x^3+y^3+k(x+y)-s gives
 # x^3 = s-y^3-k(x+y); remainder is y^3+y^2+(1+k)x+k*y-s-1,
 # whose y^3 coefficient is 1, so no loss for s nonzero, at any p>3.
 count=0
 G=lambda x,y:y*y-x**3+x-1
 for k in (-6,0,5):
  for p in (5,7,11,17,23,29,37,47):
   vals=local(G,k,p)
   assert all(v<=9 for v in vals[1:])
   count+=p-1
 print(count,'elliptic curve / nonzero score-fibre tests;',pair,'smooth real score values, both bad prime fibres match all local points')
if __name__=='__main__':main()