from itertools import permutations
from collections import defaultdict
from fractions import Fraction as F
def run(A,B,C):
 root=range(1,13); p=lambda x:A*x**3+B*x*x+C*x
 grp=defaultdict(list); stat=lin=0; truepairs=0; zero=0
 for a,b,c,d in permutations(root,4):
  s,q,t=(a**j+b**j-c**j-d**j for j in (1,2,3))
  K=(a-c)*(a-d)*(b-c)*(b-d)
  assert 4*s*t-3*q*q==s**4-12*K
  u=p(a)+p(b)-p(c)-p(d)
  if not u:zero+=1;continue
  if not s:
   assert 2*u==q*(3*A*(a+b)+2*B)
   lin+=1;continue
  v=F(A*s**3,4)-F(3*A*K,s)+(C-F(B**2,3*A))*s
  assert (3*A*q+2*B*s)**2==12*A*s*(u-v)
  if u==v: stat+=1;continue
  z=a; r=(0,b-z,c-z,d-z)
  ss,qq,tt=(r[0]**j+r[1]**j-r[2]**j-r[3]**j for j in (1,2,3))
  h=3*A*ss; b1=3*A*qq+2*B*ss; c1=A*tt+B*qq+C*ss
  assert h*z*z+b1*z+c1==u and F(c1)-F(b1*b1,4*h)==v
  # one representative per critical value per layer suffices for the algebra check
  if len(grp[u])<5 and all(row[0]!=v for row in grp[u]): grp[u].append((v,h,2*h*z+b1))
 for u,ls in grp.items():
  for (v1,h1,x1),(v2,h2,x2) in permutations(ls,2):
   N=4*h1*h2*(v2-v1)
   assert N!=0 and N.denominator==1 and h2*x1*x1-h1*x2*x2==N
   truepairs+=1
 assert lin and truepairs
 print((A,B,C),"nonresonant pair checks",truepairs,"linear rows",lin,"stationary",stat,"zero",zero)
for abc in [(1,0,0),(2,-3,5),(-1,9,11),(1,-18,17)]:run(*abc)
