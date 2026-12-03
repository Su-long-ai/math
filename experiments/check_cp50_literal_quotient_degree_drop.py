"""Exact identities and a native sample test for the CP50 degree-drop pruning."""
import sympy as s
m,n,j,r,k,x,y,a,v,G,D,lam=s.symbols("m n j r k x y a v G D lam")
Q=lambda a,v:a*a+a*v+v*v+k
P=lambda a:a**3+k*a
C=lambda x,y,a,v:(a-x)*Q(v,y)-(v-y)*Q(a,x)
a0=n+r/2;v0=n-r/2;x0=m+j/2;y0=m-j/2
d=(r-j)/2;u=(r+j)/2
rhs=6*u*(n*n-m*m)-2*d*(n*n+m*m)-8*d*m*n-3*d*u*u-d**3-4*k*d
assert s.expand(2*C(x0,y0,a0,v0)+rhs)==0
def phase(x,y,a,v):
 J=x-y
 g=P(x)-P(y)
 R=a-v
 return (P(a)-P(x))*(J*J*Q(a,v)-g*R)/(J*g*C(x,y,a,v))
assert s.cancel(phase(a,v,x,y)+(P(x)-P(y))/(P(a)-P(v))*phase(x,y,a,v))==0
assert s.cancel(phase(y,x,v,a)+(P(v)-P(y))/(P(a)-P(x))*phase(x,y,a,v))==0
assert s.expand(C(x,y,a,v)-C(x,-y,a,v)-2*y*((a-x)*v+Q(a,x)))==0
q=1019
squares={}
for i in range(q):squares.setdefault(i*i%q,[]).append(i)
def run(kap,G,lam):
 D=lam*lam*G%q
 assert D not in (0,G)
 c=[]
 for J in range(1,q):
  R=lam*J%q; i=pow(J,-1,q); fac=pow(3,-1,q); inv4=pow(4,-1,q)
  ms=squares.get((G*i-J*J*inv4-kap)*fac%q,[])
  ns=squares.get((lam*G*i-R*R*inv4-kap)*fac%q,[])
  for m0 in ms:
   for n0 in ns:
    x0,y0=(m0+J*pow(2,-1,q))%q,(m0-J*pow(2,-1,q))%q
    a0,v0=(n0+R*pow(2,-1,q))%q,(n0-R*pow(2,-1,q))%q
    P=lambda x:x**3+kap*x;Q=lambda a,v:a*a+a*v+v*v+kap
    assert (P(x0)-P(y0)-G)%q==(P(a0)-P(v0)-D)%q==0
    if ((a0-x0)*Q(v0,y0)-(v0-y0)*Q(a0,x0))%q==0:c.append((x0,y0,a0,v0))
 return len(c)
results=[(kap,G,lam,run(kap,G,lam)) for kap in [0,1,-3] for G in [5,14,163] for lam in [2,3,53]]
assert max(r[-1] for r in results)<=48,results
print(results)
print("CP50 exact reverse/swap identities and genuine moving N/C degree-drop checks pass")
