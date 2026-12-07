# Run with SymPy: python check_native_alternate_moving_transposition.py 43 0 14 18 6
# Second fixture: python check_native_alternate_moving_transposition.py 43 1 36 19 12

import sys
from sympy.polys.fields import field
from sympy import GF
p,kap,c,h,z0=map(int,sys.argv[1:])
assert (p,kap,c,h,z0) in [(43,0,14,18,6),(43,1,36,19,12)]
K,z=field('z',GF(p))
x,y,X,Y=5,2,9,1
j,r=x-y,X-Y
d1,d2=x-X,y-Y
a=(x**3+kap*x)-(y**3+kap*y)
b=(X**3+kap*X)-(Y**3+kap*Y)
CE=a-b
L=(x**3+kap*x)-(X**3+kap*X)
d=K(c)/(z*(1-z)*(j-r*z))
def v(*a): return tuple(K(e) for e in a)+(K.zero,)*(4-len(a))
def add(a,b): return tuple(x+y for x,y in zip(a,b))
def neg(a):return tuple(-x for x in a)
def sub(a,b):return add(a,neg(b))
def sc(a,b): return tuple(K(b)*x for x in a)
def mul(a,b):
 out=[K.zero]*4
 for i,x in enumerate(a):
  if not x:continue
  for j,y in enumerate(b):
   if y:out[(i+j)%4]+=x*y*(d if i+j>=4 else K.one)
 return tuple(out)
def sq(a):return mul(a,a)
k,k2,k3=v(0,1),v(0,0,1),v(0,0,0,1)
msq=sc(add(add(sc(k,4*a),v(-d)),sc(k2,-4*kap)),pow(3,-1,p))
nsq=sc(add(add(sc(k,K(4*b)/z),v(-z*z*d)),sc(k2,-4*kap)),pow(3,-1,p))
def q(*a):return a+(v(0),)*(4-len(a))
def qa(a,b):return tuple(add(x,y) for x,y in zip(a,b))
def qs(a,b):return tuple(sub(x,y) for x,y in zip(a,b))
def qm(a,b):
 out=[v(0)]*4
 for i,x in enumerate(a):
  if not any(x):continue
  for j,y in enumerate(b):
   if not any(y):continue
   y=mul(x,y)
   if (i&j)&1:y=mul(y,msq)
   if (i&j)&2:y=mul(y,nsq)
   out[i^j]=add(out[i^j],y)
 return tuple(out)
D1=q(add(sc(k,2*d1),sc(k2,z-1)),v(-1),v(1))
D2=q(sub(sc(k,2*d2),sc(k2,z-1)),v(-1),v(1))
xu=q(sub(sc(k,2*x),k2),v(-1))
yv=q(add(sc(k,2*y),k2),v(-1))
den=qm(D1,D2)
Z=qs(qa(qm(xu,D2),qm(yv,D1)),den)
score=q(sc(k2,6*L-3*CE),neg(add(add(v(a),sc(k3,2)),sc(k,2*kap))),add(add(v(K(b)/z),sc(k3,2*z*z)),sc(k,2*kap)))
N=qs(qm(score,Z),qm(q(sc(k2,6*h)),den))
def norm(q):
 A,B,C,D=q
 U=sub(add(sq(A),mul(sq(C),nsq)),mul(msq,add(sq(B),mul(sq(D),nsq))))
 V=sc(sub(mul(A,C),mul(msq,mul(B,D))),2)
 R=sub(sq(U),mul(nsq,sq(V)))
 a,b,c,e=R
 U=a*a+d*c*c-K(2)*d*b*e
 V=K(2)*a*c-b*b-d*e*e
 return U*U-d*V*V
P=norm(N).numer
denp=(norm(D1)*norm(D2)).numer
print("degree",P.degree(), "den projected degree",denp.degree())
R=P.ring
for q in [R.gens[0],R.gens[0]-1,R.gens[0]-GF(p)(j)*GF(p)(r)**-1]:
 ct=0
 while not P.rem(q):P=P.exquo(q);ct+=1
 assert ct==0
 print("removed",q,ct)
print("gcd-derivative",P.gcd(P.diff(R.gens[0])).monic())
print("gcd-denominators",P.gcd(denp).monic())
print("numerator-leading",P.LC,"degree after",P.degree())

def mod(a):return a % p
def div(a,b):return mod(a*pow(mod(b),-1,p))
def f(x):return mod(x**3+kap*x)
def df(x):return mod(3*x*x+kap)
u,v,U,V=(3,5,1,13) if kap==0 else (4,32,9,1)
k0,s0,m0,n0=map(mod,(u-v,U-V,u+v,U+V))
assert mod(f(u)-f(v))==mod(a) and mod(f(U)-f(V))==mod(b)
assert z0==div(s0,k0)
assert c==mod(pow(k0,4,p)*z0*(1-z0)*(j-r*z0))
al,be=mod(U-u+d1),mod(V-v+d2)
lf=mod(L-f(u)+f(U))
zz=mod(div(x-u,al)+div(y-v,be)-1)
assert h==mod(lf*zz)
def directional(dk,ds):
 dm=div((-div(4*a,k0*k0)-2*k0)*dk,6*m0)
 dn=div((-div(4*b,s0*s0)-2*s0)*ds,6*n0)
 du,dv,dU,dV=div(dm+dk,2),div(dm-dk,2),div(dn+ds,2),div(dn-ds,2)
 return mod((-df(u)*du+df(U)*dU)*zz+
    lf*(div(-du*al-(x-u)*(dU-du),al*al)+div(-dv*be-(y-v)*(dV-dv),be*be)))
ell=mod(div(1,z0)-div(1,1-z0)-div(r,j-r*z0))
dk=div(-k0*ell,4)
assert directional(dk,mod(z0*dk+k0))==0
assert directional(div(k0,4*c),div(s0,4*c))==(13 if kap==0 else 10)
assert P.degree()==90
assert P.gcd(P.diff(R.gens[0])).monic()==R.gens[0]-z0
assert P.gcd(denp).monic()==R.one
assert pow(div(j,r),6,p)!=1
for w in (6,36):
 eta=mod(w*w)
 assert pow(w,3,p)==1
 assert mod(d2+w*d1)!=0
 assert mod(L-div(CE,1-eta))!=0
 rho=mod(-w)
 assert mod(div(rho*x-X,(rho-1)**2)+div(eta*rho*y-w*Y,(eta*rho-w)**2))!=0
print("certified moving simple fold (characteristic 43, kappa %d)"%kap)
