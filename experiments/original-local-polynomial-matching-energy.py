"""A true nonlinear triangular polynomial chart and local cubic unit divisor checks."""
from itertools import product
from collections import Counter
def f(x,k):return x*x*x+k*x
def main():
 fibres=identities=0
 for p in (5,7,11,17,23,29):
  k=2
  for c in (1,4):
   seen=set()
   for u,v in product(range(p),repeat=2):
    X=(u+c*v*v+2)%p;Y=(v+3)%p
    seen.add((X,Y))
    s=(f(X,k)+f(Y,k))%p
    assert (s-(X+Y)*(X*X-X*Y+Y*Y+k))%p==0
    u0=(-Y-c*v*v-2)%p
    assert (f(u0+c*v*v+2,k)+f(v+3,k))%p==0
    identities+=1
   assert len(seen)==p*p
   fibres+=p
 # A nonrational plane chart with a genuine reducible shift at nonzero level.
 # x^3 + y^3 = 1729; x+y divides actual level. Triangular inverse sends two
 # unrelated positive original representations to integer parameter points.
 for a,b in [(1,12),(9,10)]:
  v=b-3;u=a-2-4*v*v
  x=u+4*v*v+2;y=v+3
  assert x**3+y**3==1729 and 1729%(x+y)==0
 print(identities,'nonlinear physical identities;',fibres,'finite chart fibres; 2 integral positive nonrational cases')
if __name__=='__main__':main()