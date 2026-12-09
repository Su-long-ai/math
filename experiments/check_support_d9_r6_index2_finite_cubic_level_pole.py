"""D9 zero-scale collision a=0,d=-1/24: exact rational directional Taylor proof."""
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

# At a=0 the implicit map is (e,T) with T=v/x. Its coefficients are first
# derivatives of G_i/x, where x=b-b0 and p has been solved from g_3.
dstar=-S.Rational(1,24)
MJ=S.Matrix(GR).subs(a,0)
assert S.cancel(MJ[:,[0,2]].det().subs(d0,dstar))==-S.Rational(1,733835427840)
assert S.cancel(MJ[:,:2].det())==0 and S.cancel(kx.subs(a,0))==0
gU=g[0].subs(m,0)
gUx=S.factor(expr(gU.diff(b))+pb*expr(gU.diff(p)))
gUxx=S.factor((expr(gU.diff(b,2))+2*pb*expr(gU.diff(b,p))+pb**2*expr(gU.diff(p,2))+pbb*expr(gU.diff(p)))/2)
e1fun=S.factor(-GR[1][1].subs(a,0)/GR[1][0].subs(a,0))
assert S.cancel(e1fun-2*(24*d0-1)/d0)==0
assert S.cancel(gUx.subs(a,0))==0
assert S.cancel(gUxx.subs(a,0)+e1fun*gUx.diff(a).subs(a,0))==0

N=5
def ca(a):return [S.Rational(a)]+[S.Integer(0)]*N
def add(a,b):return [x+y for x,y in zip(a,b)]
def sc(a,s):return [s*x for x in a]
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
 bb=add([0,1,0,0,0,0],sc(add(add(sc(mul(aa,uu),48),sc(aa,2)),sc(dd,-1)),S.Rational(-1,192)))
 args=[bb,cc,hh,vv,mm,ca(0)]
 p0=E(G[3],args)
 pp=sc(mul(p0,inv(add(E(G[3],args[:-1]+[ca(1)]),sc(p0,-1)))),-1)
 args[-1]=pp
 qq=E(Q,args)
 return E(G[0],args),E(G[1],args),E(G[2],args),E(kk,[bb,cc,pp,qq]),E(ll,[bb,cc,pp,qq])

out=[]
kind=0
for lam in [0,1,-1,2,-2,3]:
 d00=[-S.Rational(1,24),S.Integer(lam),0,0,0,0]
 ee,vv=ca(0),ca(0)
 Y0=val(kind,d00,ee,vv)
 e1=S.cancel(-Y0[2][2]/(val(kind,d00,[0,1,0,0,0,0],vv)[2][2]-Y0[2][2]))
 ee[1]=e1
 for j in [3,4]:
   B0=val(kind,d00,ee,vv)
   ee[j-1]=1;B1=val(kind,d00,ee,vv);ee[j-1]=0
   vv[j]=1;B2=val(kind,d00,ee,vv);vv[j]=0
   mat=S.Matrix([[B1[r][j]-B0[r][j],B2[r][j]-B0[r][j]] for r in [1,2]])
   ee[j-1],vv[j]=(-mat.inv()*S.Matrix([B0[r][j] for r in [1,2]])).applyfunc(S.factor)
 B=val(kind,d00,ee,vv)
 out.append([lam,B[0][4],B[3][3],B[4][4],vv[4]])

 # Once v=x³ times an analytic function and k=x² times one, the
 # following finite evaluations certify polynomial identities in lambda.
 assert vv[:4]==[0]*4
 assert B[0][:4]==[0]*4 and B[3][:3]==[0]*3 and B[4][:4]==[0]*4
l0=S.symbols('lambda')
polys=[S.factor(S.interpolate([(r[0],r[i]) for r in out],l0)) for i in range(1,5)]
for x0,y0 in zip(polys,[(240-l0)/162,1,(l0-312)/124416,42467328*(l0-96)]):
 eq(x0,y0)
v4=polys[3].subs(l0,240)
l4=polys[2].subs(l0,240)
assert v4 and l4 and l4*l4*v4==2**11
print("PASS: rational collision solution, cubic pole and coefficient 2^11")
