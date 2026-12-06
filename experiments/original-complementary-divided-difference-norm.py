"""Check physical Kummer interpolation, split norm, and the full unary Sylvester divisor."""
from itertools import product, combinations
from math import isqrt, gcd
from collections import defaultdict
import sympy as S
s,x,y,t,u=S.symbols("s x y t u")
def K(s,x,y,t): return s*s*(x-y)**2*t*t-2*s*(x+y)*(x*y-s*s)*t+(x*y+s*s)**2
def D(s,x,y,t,u): return (x*y+s*s)**2-t*u*s*s*(x-y)**2
def phi(s,x,t,u):
 b=(x*x+s*s)**2
 d=4*s*x*(x*x-s*s)
 return (t-u)**2*b*b-2*(t+u)*(t*u-1)*b*d+(t*u+1)**2*d*d
assert S.expand(t*K(s,x,y,u)-u*K(s,x,y,t)+(u-t)*D(s,x,y,t,u))==0
assert S.expand(S.resultant(K(s,x,y,t),K(s,x,y,u),y)-s**4*(t-u)**2*phi(s,x,t,u))==0
def rows(k):
 q=defaultdict(dict)
 for a,b,c,d in product(range(-5,7),repeat=4):
  if len({a,b,c,d})<4:continue
  h,j=a-b,c-d
  H,J=a*a+a*b+b*b+k,c*c+c*d+d*d+k
  s,x=h*H-j*J,j*H-h*J
  if s and x not in (0,s,-s):q[s].setdefault(x,(a,b,c,d))
 return q
def roots(a,c,s):
 if not s or a%s:return []
 v=a//s; dr=v*v+4*(c-s*s)
 if dr<0 or isqrt(dr)**2!=dr:return []
 return [(y+v,y) for z in {isqrt(dr),-isqrt(dr)} if (z-v)%2==0 for y in [(z-v)//2]]
from collections import Counter
cs=Counter()
for k in (0,-2,5):
 R=rows(k); stop=0
 for s,g in R.items():
  for x,y in combinations(g,2):
   if set(g[x])&set(g[y]):continue
   a=s*(x-y); c=x*y+s*s
   if not c:continue
   for t,u in ((2,5),(3,12),(-1,7)):
    h=D(s,x,y,t,u);k1=K(s,x,y,t);k2=K(s,x,y,u)
    if not h or not k1 or not k2:continue
    assert (x,y) in roots(a,c,s)
    assert (c*c-t*u*a*a)==h
    G=gcd(k1,k2)
    assert (s**4*(t-u)**2*phi(s,x,t,u))%G==0
    assert (s**4*(t-u)**2*phi(s,y,t,u))%G==0
    cs["raw"]+=1
   for p in (7,11,13,17,19):
    if s*x*y*(x-y)*c*(x*x-s*s)*(y*y-s*s)%p==0:continue
    rr=[t for t in range(p) if K(s,x,y,t)%p==0]
    if len(rr)!=2:continue
    t,u=rr
    assert t*u%p and (c*pow(a,-1,p))**2%p==t*u%p
    # Count the independent nonzero top digits and also exclude a zero norm digit.
    z=sum(1 for i in range(p) for j in range(p) if K(s,x,y,t+i*p)%(p*p) and K(s,x,y,u+j*p)%(p*p) and D(s,x,y,t+i*p,u+j*p)%(p*p))
    assert z==(p-1)*(p-2);cs["local"]+=1
    for j in range(p):
     if j not in rr:assert D(s,x,y,t,j)%p!=0
   stop+=1
   if stop>=45:break
  if stop>=45:break
 assert stop==45
print("symbolic resultant and divided difference, three cubics, physical:",dict(cs))
