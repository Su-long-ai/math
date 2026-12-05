"""Five truly known roots and a quadratic residue forecast name q without guessing its root of unity."""
from math import gcd
from fractions import Fraction
K=1000*(44**3+1)**3
b=29**3-40**3;c=2**3-9**3; h=42
# Ring of integers Z[Y]/(Y^2+20) (not required to be a maximal order).
def add(u,v):return (u[0]+v[0],u[1]+v[1])
def neg(u):return (-u[0],-u[1])
def sub(u,v):return add(u,neg(v))
def mul(u,v):return (u[0]*v[0]-20*u[1]*v[1],u[1]*v[0]+u[0]*v[1])
def cf(x):return (x,0)
y=(0,1);z=sub(cf(h**3),mul(y,mul(y,y)));a=add(cf(b+c),z)
# R(y)=rho(b+c+z)/[rho(b)rho(c)rho(z)]=N/B.
N=mul(mul(add(cf(K),a),sub(cf(K),z)),cf((K-b)*(K-c)))
B=mul(mul(sub(cf(K),a),add(cf(K),z)),cf((K+b)*(K+c)))
pw=cf(1);G=cf(1);k=23
for i in range(1,k):
 pw=mul(pw,N);G=add(mul(G,B),pw)
receipt=G[0]**2+20*G[1]**2
q=47;tail=11
assert tail*tail+20==3*q and receipt>0 and receipt%q==0
def rho(x):return Fraction(K+x,K-x)
w=h**3-tail**3
v=rho(b+c+w)/(rho(b)*rho(c)*rho(w));res=v.numerator*pow(v.denominator,-1,q)%q
assert res==6 and pow(res,k,q)==1
print('prefix',29,40,2,9,h,'quadratic forecast modulo q, nonzero exact value',tail**2+20)
print('cyclotomic receipt bits',receipt.bit_length(),'q from prefix divides receipt',q,res)
for k in (3*5,3*7*11,5*11*13):
 for q in (31,43,67,131,211,271,331,547):
  assert gcd(k,q-1)==sum(sum(1 for i in range(1,d+1) if gcd(i,d)==1) for d in range(1,k+1) if k%d==0 and (q-1)%d==0)
