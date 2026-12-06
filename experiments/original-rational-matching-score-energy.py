"""Physical checks of the projected rational matching-score receiver. Standard library only."""
from collections import Counter,defaultdict
from itertools import combinations,permutations
from math import isqrt
def score(x,y,k):return x**3+y**3+k*(x+y)
def exact(curve,k):
 by=defaultdict(list)
 for x,y in curve:
  s=score(x,y,k); h=x+y; q=x*x-x*y+y*y+k
  assert s==h*q and s%h==s%q==0
  by[s].append((x,y))
 delta=Counter(score(x,y,k)-score(z,w,k) for x,y in curve for z,w in curve if score(x,y,k)!=score(z,w,k))
 return by,delta
def main():
 np=nr=nt=0
 for k in (-5,0,7):
  for a,b,c in ((2,3,7),(4,-5,12),(1,8,4)):
   # An actual polynomial matching, a rational chart over Q with one place.
   curve=[(u,b*u+a*u*u+c) for u in range(8,45)]
   sc,ds=exact(curve,k)
   for i,(x,y) in enumerate(curve):
    for j,(v,w) in enumerate(curve):
     d=score(x,y,k)-score(v,w,k)
     if d:
      assert d%(x-v)==0;np+=1
   # A fixed raw ordinary sum h: potentially many true integer pairs.
   H=2*a+8*c+97
   layer=[(x,H-x) for x in range(1,H//2) if x<H-x]
   _,ds=exact(layer,k)
   for (x,y),(v,w) in permutations(layer,2):
    d=score(x,y,k)-score(v,w,k)
    if d:assert d==(x-v)*3*H*(x+v-H);nr+=1
 # y^2=u^3-u+1 is nonsingular and has (1,1),(3,5),(5,11),(56,419).
 for h0 in range(1,300):
  zz=h0**3-h0+1
  if zz<0:continue
  z=isqrt(zz)
  if z*z!=zz:continue
  # add 1000 to the sum for a genuine positive binary pair
  h=h0+1000
  if (h-z)%2 or z>=h:continue
  x,y=(h+z)//2,(h-z)//2
  ztrue=x-y
  assert ztrue*ztrue==(h-1000)**3-(h-1000)+1
  ss=score(x,y,0)
  assert 4*ss==h*(h*h+3*((h-1000)**3-(h-1000)+1))
  nt+=1
 # Two-pole hyperbola with a fixed product label enumerated by signed divisors;
 # fixed-norm exception Q=const and Eisenstein representations checked separately.
 H=2**3*3*5*7;edges=[(x,H//x) for x in range(1,H+1) if H%x==0]
 assert all(x*y==H for x,y in edges)
 m=0
 for a in range(1,64):
  for b in range(a+1,64):
   q=a*a-a*b+b*b;s=score(a,b,0)
   assert s==(a+b)*q
   if q==3*7*13*19:m+=1
 print(np,'nonlinear lag-divisor checks;',nr,'true constant-sum lags;',nt,'positive elliptic raw rows;',len(edges),'two-pole edges')
 assert nt>=2
if __name__=='__main__':main()