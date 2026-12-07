#!/usr/bin/env python3
"""Exact algebra certificate for the one-pole sextic proof (SymPy only)."""
from sympy.polys.galoistools import gf_irreducible_p
from sympy.polys.domains import ZZ
import sympy as s
U,C,p,d,e,q=s.symbols('U C p d e q')
a=-3/C; b=s.Integer(1); g=C/4; m=b*U+d;n=a*U+e;Q=U+q
P=s.Poly(s.expand(p*m*m+3*Q*m*n+p*p*n*n/3),U)
S=s.Poly(s.expand(Q*m**3+2*p*p*m*m*n/3+p*Q*m*n*n+(Q*Q-2*p**3/27)*n**3),U)
K=S.nth(0);kap=-P.nth(0)
L=-(P.as_expr()+kap-3*g*g*U*U)/U
L=s.cancel(L)
# (3/2)c U W = U L
G=s.expand(S.as_expr()+(2*g**3+s.Rational(1,4))*U**3+kap*(1-g)*U-g*U**2*L+s.Rational(1,3)/C*U*L**2-K)
A=s.Poly(G,U)
x,v,w,r=s.symbols('x v w r')
sub={p:C*C*(1+x)/12,e:C*C*x*v/36,q:C**3*w/216}
d0=s.solve(A.nth(4),d)[0]
F={}
for i,n in [(3,3),(2,6),(1,9)]:
 P=s.factor(A.nth(i).subs(d,d0).subs(sub)/C**n)
 P=s.factor(P.subs(C,1/r)); F[i]=s.factor(s.together(P).as_numer_denom()[0])

# The coefficient that must be positive on the omitted p=C^2/12 branch.
assert s.simplify(A.nth(3).subs(d,d0).subs(p,C*C/12)-(C+3*e**2)/(4*C)) == 0
J=s.factor(F[2]/(-x*x))
P3=s.factor(F[3]/x**2 - 432*r**3/x**2)
a1=s.Poly(F[1]/x**2,r); A0=s.factor(s.rem(a1.nth(0),J,w)); B0=s.factor(s.rem(a1.nth(1),J,w))
# Split the small rational component explicitly and verify its nonzero univariate obstruction.
small=v*v+2*v
w1=-2*(v+1)**3
w2=3*v**3+14*v**2+10*v-2
assert s.expand(J.subs(x,small)+(w-w1)*(w-w2))==0
assert s.expand(F[3].subs({x:small,w:w1})-432*r**3)==0
case2=s.Poly(s.cancel(F[1].subs({x:small,w:w2})/(-v**4*(v+2)**2)),r)
r0=s.cancel(-case2.nth(0)/case2.nth(1))
assert s.degree(s.numer(r0),v)-s.degree(s.denom(r0),v)==4
assert s.numer(s.cancel(F[3].subs({x:small,w:w2,r:r0})))!=0
res=s.factor_list(s.resultant(P3*B0**3*x*x-432*A0**3,J,w))
shape=[(s.Poly(f,x,v).degree(x),s.Poly(f,x,v).degree(v),e) for f,e in res[1]]
assert shape==[(1,2,1),(23,28,1)],shape
print("shape factors",shape,flush=True)
P=max((f for f,e in res[1]),key=lambda g:s.Poly(g,v).degree())
poly=s.Poly(P,v,x); dv=poly.degree(v); dx=poly.degree(x)
deg=dx*(2*dv-1)
# Independent certificate of Q-irreducibility: primitive in v, degree-preserving
# x=1 specialization, then Rabin finite-field irreducibility.
coeffs=s.Poly(P,v).all_coeffs()
assert s.gcd_list(coeffs)==1
at1=[int(t.subs(x,1))%101 for t in coeffs]
assert len(at1)==29 and at1[0] and gf_irreducible_p(at1,101,ZZ)
print("irreducibility specialization x=1 mod 101 degree",len(at1)-1)

def branch(pr):
 def tr(a):
  while a and not a[-1]:a.pop()
  return a
 def rem(a,b):
  if len(b)==1:return []
  lc=pow(b[-1],-1,pr);c=a.copy();
  while len(c)>=len(b):
   k=len(c)-len(b);t=c[-1]*lc%pr;
   for j in range(len(b)):c[k+j]=(c[k+j]-t*b[j])%pr
   tr(c)
  return c
 def g(a,b):
  while b:a,b=b,rem(a,b)
  return a
 def rs(a,b):
  ans=1
  while len(b)>1:
   m,n=len(a)-1,len(b)-1
   z=rem(a,b)
   if not z:return 0
   ans=ans*pow(b[-1],m-len(z)+1,pr)%pr
   if m*n%2:ans=(-ans)%pr
   a,b=b,z
  return ans*pow(b[0],len(a)-1,pr)%pr
 def divide(a,b):
  c=a.copy(); lc=pow(b[-1],-1,pr); f=[0]*(len(a)-len(b)+1)
  while len(c)>=len(b):
   k=len(c)-len(b);t=c[-1]*lc%pr;f[k]=t
   for j in range(len(b)):c[k+j]=(c[k+j]-t*b[j])%pr
   tr(c)
  assert not c
  return tr(f)
 arr=[[0]*(dx+1) for i in range(dv+1)]
 for (i,j),k in poly.terms():arr[i][j]=int(k)%pr
 def eval(c,z):
  t=0
  for y in reversed(c):t=(t*z+y)%pr
  return t
 yy=[]
 for z in range(deg+1):
  ff=[eval(f,z) for f in arr]
  if not ff[-1]: yy.append(0); continue
  yy.append(rs(ff,[i*ff[i]%pr for i in range(1,len(ff))]))
 h=[0]*(deg+1);v=[1]; fact=1
 for k in range(deg+1):
  coeff=yy[0]*pow(fact,-1,pr)%pr
  for i,val in enumerate(v):h[i]=(h[i]+coeff*val)%pr
  if k==deg:break
  yy=[(yy[i+1]-yy[i])%pr for i in range(len(yy)-1)];fact=fact*(k+1)%pr
  v=[(-k*v[0])%pr]+[(v[i-1]-k*v[i])%pr for i in range(1,len(v))]+[v[-1]]
 h=tr(h); dh=tr([i*h[i]%pr for i in range(1,len(h))]);G=g(h,dh)
 H=divide(h,G)
 simp=divide(H,g(H,G));remlead=g(simp,tr(arr[-1]))
 # Check the interpolation at fresh inputs (the degree bound is deg).
 for z in [deg+1,deg+5,2*deg+1]:
  ff=[eval(f,z) for f in arr]
  assert eval(h,z)==(rs(ff,[i*ff[i]%pr for i in range(1,len(ff))]) if ff[-1] else 0)
 info=(len(h)-1,len(H)-1,len(simp)-1,len(simp)-len(remlead),len(tr(arr[-1]))-1)
 assert info==(935,295,89,89,6), info
 print(pr,"degree/squarefree/simple/nonleading/leading",info,flush=True)
for pr in [10007,10009]: branch(pr)

# c=0 identity, and no rational roots of its integral monic quintic.
k,aa,u,L=s.symbols("kap aa u L")
Pd=lambda z: z**5-5*L*z**3+5*L**2*z
quart=s.Poly(s.cancel((Pd(U+q)-Pd(q))/U+U**2/(4*aa**3)+k/aa**3),U)
sq=U**2+s.Rational(5,2)*q*U+2*q*q-3*L
df=s.Poly(s.expand(sq**2-quart.as_expr()),U)
assert s.factor(df.nth(2)-(q*q-4*L-1/aa**3)/4)==0
assert s.factor(df.nth(0).subs(q*q,4*L+1/aa**3)+(5*L+k+1/aa**3)/aa**3)==0
for n0 in [1,3,9,27,81]:
 for d0 in [n0,-n0]:
  assert d0**5-15*d0**3-81
print("c=0 comparison and rational-root test passed")
