import sympy as s
import sys
a,v,z=s.symbols("a v z"); p=10007;k=int(sys.argv[1]) if len(sys.argv)>1 else 1;D=11
P=lambda u:(u**3+k*u)
Q=lambda u,w:u**2+u*w+w**2+k
E=P(a)-P(v)-D
def poly(x,var=a): return s.Poly(x,var,modulus=p)
def rem(f): return s.Poly(f,v,a,modulus=p).rem(s.Poly(E,v,a,modulus=p)).as_expr()
def branch(states):
 N=[];C=[]
 for x,y in states:
  j=x-y; G=P(x)-P(y); A=G*pow(j*j,-1,p)%p
  N.append((P(a)-P(x))*(D-A*(a-v)**2))
  C.append((a-x)*Q(v,y)-(v-y)*Q(a,x))
 U=rem(N[1]*C[0]);V=rem(N[0]*C[1])
 tangent=lambda f:s.diff(f,a)*(3*v*v+k)+s.diff(f,v)*(3*a*a+k)
 assert list(s.groebner([E,U,V],v,a,modulus=p))==[1]
 assert list(s.groebner([E,U,rem(tangent(U))],v,a,modulus=p))==[1]
 assert list(s.groebner([E,V,rem(tangent(V))],v,a,modulus=p))==[1]
 W=rem(tangent(U)*V-U*tangent(V))
 g=s.groebner([E,W],v,a,modulus=p)
 assert [(f.degree(v),f.degree(a)) for f in g.polys]==[(1,41),(0,42)]
 H=poly(g.polys[1].as_expr())
 vA=s.cancel(v-g.polys[0].as_expr())
 assert H.gcd(H.diff()).degree()==0
 u=poly(U.subs(v,vA)).rem(H)
 w=poly(V.subs(v,vA)).rem(H)
 root=(u*s.invert(w,H)).rem(H)
 rows=[]
 cur=root
 for i in range(42):
  rows.append([int(cur.nth(j))%p for j in range(42)])
  cur=(cur*poly(a)).rem(H)
 M=s.Matrix(rows)
 B=poly(M.charpoly(z).as_expr(),z)
 assert B.degree()==42 and B.gcd(B.diff()).degree()==0 and B.eval(0)!=0
 print('branch simple, nonzero and 42 values', states,flush=True)
 return B
left=[(2,5),(8,13)]
R=[(3,3909),(1,2859)] if k==1 else [(1,1410),(3,2380)]
assert k in (0,1)
gs=[(P(x)-P(y))%p for x,y in left]
assert gs==[(P(x)-P(y))%p for x,y in R]
assert all(t*(27*t*t+16*k**3)%p for t in [D]+gs)
roots=[x for row in left+R for x in row]
assert len(set(roots+[(-x)%p for x in roots]))==16
assert len({P(x)%p for x in roots+[(-x)%p for x in roots]})==16
assert all((3*x*x+k)%p for x in roots)
for table in [left,R]:
 assert len({(P(x)-P(y))*pow(x-y,-1,p)%p for x,y in table})==2
print("linked native source scores",k,gs,left,R,flush=True)
F=branch(left); G=branch(R)
def powers(F,n):
 d=F.degree(); c=[int(F.nth(d-i))%p for i in range(d+1)]
 E=[d]
 for j in range(1,n+1):
  a=sum(c[i]*E[j-i] for i in range(1,min(j-1,d)+1))
  if j<=d: a+=j*c[j]
  E.append(-a%p)
 return E
N=42*42
T=[a*b%p for a,b in zip(powers(F,N),powers(G,N))]
h=[1]
for m in range(1,N+1):
 h.append(-sum(T[i]*h[m-i] for i in range(1,m+1))*pow(m,-1,p)%p)
H=s.Poly.from_list(h,z,modulus=p)
assert H.degree()==N
print('branch products',H.gcd(H.diff()).degree(),flush=True)
assert H.gcd(H.diff()).degree()==0
