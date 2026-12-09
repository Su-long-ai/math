"""Exact generic a=d zero-scale Taylor identities for the D9 odd-zero gate."""
import sympy as S

s,p,q,b,c,h,v,m,X,z,w = S.symbols("s p q b c h v m X z w")
r=s**3+p*s+q
Z=(-3*r+b)*s+c*(s*s+2*p/3)-h*r/4
A=S.Poly(S.resultant(r,X-S.rem(Z,r,s),s),X)
assert A.nth(2)==0
k,l=A.nth(1),-A.nth(0)
B,R=S.div(4*(l-Z**3-k*Z)-v*r**3-4*m*k*r,108*r,s)
assert R==0 and S.Poly(B,s).LC()==1
d=(1-h)/12
Q=s**4
for i in range(3,-1,-1):
    Q+=S.factor(S.Poly(B-(s-d)*Q**2,s).nth(5+i)/2)*s**i
F=S.Poly(B-(s-d)*Q**2,s)
assert F.degree()==4 and F.nth(4).diff(q)==S.Rational(1,192)
q0=S.solve(F.nth(4),q)[0]
g=[S.factor(F.nth(i).subs(q,q0)) for i in range(4)]


a,d0=S.symbols("a d0")
alpha=-a*(a-d0)/192
Z0=-2*alpha-3*(s+2*a)*(s-d0)*(s-a+S.Rational(1,24))**2
r0=s**3-3*a*a*s+2*a**3
h0=1-12*d0
D=S.Poly(S.expand(Z0+3*r0*s+h0*r0/4),s)
c0,b0=D.nth(2),D.nth(1)
U={h:h0,c:c0,b:b0,v:0,m:0,p:-3*a*a,q:2*a**3}
def expr(f):return S.factor(f.subs(U,simultaneous=True))
def eq(a,b):assert S.cancel(a-b)==0,(a,b)
eq(c0,-(48*a-48*d0+1)/192)
eq(c0.diff(a),-S.Rational(1,4))
eq(D.nth(0),-2*a*a*c0)
eq(expr(k),-3*alpha**2)
eq(expr(l),-2*alpha**3)
assert all(expr(F.nth(i))==0 for i in range(5))
x=a-d0
K0=1728*x*x+24*x+1
L0=1728*x*x+48*x+1
eq(expr(g[3].diff(p)),K0/995328)
bder=g[2].diff(b)-g[2].diff(p)*g[3].diff(b)/g[3].diff(p)
eq(expr(bder),a*x*L0/(576*K0))
z0=S.symbols("z0")
assert all(S.discriminant(p0.subs(d0,0).subs(a,z0),z0)<0 for p0 in [K0,L0])
assert all(not a0.has(m) for a0 in g[1:])
eq(g[0].diff(m), -k.subs(q,q0)/27)
print("PASS: full m=0 shape boundary, finite real nonzero-k transversality.")



pb=-expr(g[3].diff(b))/expr(g[3].diff(p))
pbb=-expr(g[3].diff(b,2))/expr(g[3].diff(p))
pv=-expr(g[3].diff(v))/expr(g[3].diff(p))
GR=[]
for i in [1,2]:
    x0=S.factor(expr(g[i].diff(b))+pb*expr(g[i].diff(p)))
    x1=S.factor((expr(g[i].diff(b,2))+2*pb*expr(g[i].diff(b,p))+pb**2*expr(g[i].diff(p,2))+pbb*expr(g[i].diff(p)))/2)
    ev=S.factor(expr(g[i].diff(v))+pv*expr(g[i].diff(p)))
    GR.append([x0.diff(a),x1,ev])
KA=k.subs(q,q0)
kx=S.factor(expr(KA.diff(b))+pb*expr(KA.diff(p)))

for side in [{a:0},{a:d0}]:
 MR=S.Matrix(GR).subs(side)
 eq(MR[:,:2].det(),0)
 eq(kx.subs(side),0)
 assert S.cancel(MR[:,[0,2]].det().subs(d0,1))!=0

from sympy.polys.fields import field
from sympy import QQ
Kf,Df=field('D',QQ)
def fl(x):
 return Kf.from_expr(S.sympify(x)) if not isinstance(x,type(Df)) else x
N=4
def ca(a):return [fl(a)]+[Kf.zero]*N
def add(a,b):return [x+y for x,y in zip(a,b)]
def sc(a,s):return [fl(s)*x for x in a]
def mul(a,b):return [sum(a[j]*b[i-j] for j in range(i+1)) for i in range(N+1)]
def inv(a):
 ans=ca(1/a[0])
 for i in range(1,N+1):ans[i]=-ans[0]*sum(a[j]*ans[i-j] for j in range(1,i+1))
 return ans
V=[b,c,h,v,m,p]
G=[S.Poly(x,*V).terms() for x in g]
Q=[(ex,c) for ex,c in S.Poly(q0,*V).terms()]
kk=[(ex,c) for ex,c in S.Poly(k,b,c,p,q).terms()]
ll=S.Poly(l,b,c,p,q).terms()
def addpw(a):return [ca(1),a]+[None]*16
def E(pol,args):
 powers=[addpw(x) for x in args]
 for j,base in enumerate(args):
  for n in range(2,17):powers[j][n]=mul(base,powers[j][n-1])
 acc=ca(0)
 for es,co in pol:
  t=ca(co)
  for j,z in enumerate(es):
   if z:t=mul(t,powers[j][z])
   if not any(t):break
  acc=add(acc,t)
 return acc
def val(kind,dd,e,vv,mm=None):
 if mm is None:mm=ca(0)
 aa=add(dd if kind else ca(0),e);uu=add(aa,sc(dd,-1));hh=add(ca(1),sc(dd,-12))
 cc=sc(add(sc(uu,48),ca(1)),S.Rational(-1,192))
 bb=add([Kf.zero,Kf.one]+[Kf.zero]*(N-1),sc(add(add(sc(mul(aa,uu),48),sc(aa,2)),sc(dd,-1)),S.Rational(-1,192)))
 args=[bb,cc,hh,vv,mm,ca(0)]
 p0=E(G[3],args)
 pp=sc(mul(p0,inv(add(E(G[3],args[:-1]+[ca(1)]),sc(p0,-1)))),-1)
 args[-1]=pp
 qq=E(Q,args)
 return E(G[0],args),E(G[1],args),E(G[2],args),E(kk,[bb,cc,pp,qq]),E(ll,[bb,cc,pp,qq])


kind=1; dd=ca(Df)
ee,vv=ca(0),ca(0)
Y0=val(kind,dd,ee,vv)
ee[1]=-Y0[2][2]/(val(kind,dd,[Kf.zero,Kf.one]+[Kf.zero]*(N-1),vv)[2][2]-Y0[2][2])
print('e1',S.factor(ee[1].as_expr()),flush=True)
res=val(kind,dd,ee,vv)
assert res[1][2]==res[2][2]==0
for j in [3,4]:
   B0=val(kind,dd,ee,vv)
   ee[j-1]=Kf.one;B1=val(kind,dd,ee,vv);ee[j-1]=Kf.zero
   vv[j]=Kf.one;B2=val(kind,dd,ee,vv);vv[j]=Kf.zero
   aa,bb,cc,dd0=B1[1][j]-B0[1][j],B2[1][j]-B0[1][j],B1[2][j]-B0[2][j],B2[2][j]-B0[2][j]
   u,v0=-B0[1][j],-B0[2][j]
   de=aa*dd0-bb*cc
   ee[j-1],vv[j]=(u*dd0-v0*bb)/de,(v0*aa-u*cc)/de
   print('e,v',j,S.factor(ee[j-1].as_expr()),S.factor(vv[j].as_expr()),flush=True)
B=val(kind,dd,ee,vv)
A,K,L=B[0][3],B[3][2],B[4][3]

assert S.factor(vv[3].as_expr())==288**3
assert S.factor(A.as_expr()+(72*Df.as_expr()-1)**2/288)==0
assert S.factor(K.as_expr()+(72*Df.as_expr()-1)**2/3072)==0
w0=Kf(288);w1=vv[4]/(3*w0*w0)
Q4=B[0][4]-(w0*B[3][3]+w1*K)/27
Dd=Df.as_expr()
assert S.cancel(Q4.as_expr()-108*(32*Dd-1)*(72*Dd-1))==0
print("PASS: generic a=d far-scale identities, exact fourth residue factor")
