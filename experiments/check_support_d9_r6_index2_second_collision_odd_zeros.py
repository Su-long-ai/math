"""Exact directional Taylor identities for the D9 a=d=1/72 odd-zero gate."""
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

# Uniform derivative identities before the D~x and D>>x blow-ups.
dstar=S.Rational(1,72)
gU=g[0].subs(m,0)
gUx=S.factor(expr(gU.diff(b))+pb*expr(gU.diff(p)))
gUxx=S.factor((expr(gU.diff(b,2))+2*pb*expr(gU.diff(b,p))+pb**2*expr(gU.diff(p,2))+pbb*expr(gU.diff(p)))/2)
e1fun=S.factor(-GR[1][1].subs(a,d0)/GR[1][0].subs(a,d0))
assert S.cancel(e1fun+2*(24*d0-1)/d0)==0
assert S.cancel(gUx.subs(a,d0))==0
assert S.cancel(gUxx.subs(a,d0)+e1fun*gUx.diff(a).subs(a,d0))==0
DD=S.Matrix(GR).subs(a,d0)
assert S.cancel(DD[:,:2].det())==0 and S.cancel(kx.subs(a,d0))==0
assert DD[1,0].subs(d0,dstar)!=0 and DD[1,2].subs(d0,dstar)!=0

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



from itertools import product
T,D=S.symbols('T D')
def make(depth, ngrid, ks):
    vals={}
    for z0,d1 in product(range(ngrid),repeat=2):
        dd0=[dstar,S.Integer(d1),0,0,0,0]
        vv=ca(0); vv[depth+1]=S.Integer(z0)
        ee=ca(0)
        for j in range(1,5 if depth==2 else 4):
            B0=val(1,dd0,ee,vv)
            ee[j]=1;B1=val(1,dd0,ee,vv);ee[j]=0
            u=B1[2][j+1]-B0[2][j+1]
            assert u
            ee[j]=S.cancel(-B0[2][j+1]/u)
        B=val(1,dd0,ee,vv)
        assert all(B[2][j]==0 for j in range(5+int(depth==2)))
        vals[z0,d1]=[B[i][k] for i,k in ks]
    return [S.factor(S.interpolate([(d1,S.interpolate([(z0,vals[z0,d1][j]) for z0 in range(ngrid)],T)) for d1 in range(ngrid)],D)) for j in range(len(ks))]
r1=make(1,4,[(1,2),(1,3),(0,2),(0,3),(3,1),(3,2),(4,1),(4,2),(4,3)])
expected1=[0,-T*(864*D+5*T+145152)/5159780352,0,-T*(384*D+5*T+46080)/82556485632,0,
           -T*(25*T+497664)/47552535724032,0,0,
           5*T**2*(25*T-1492992)/851946664988327804928]
assert all(S.cancel(f-g)==0 for f,g in zip(r1,expected1))
T0=288**3
r2=make(2,5,[(1,3),(1,4),(0,2),(0,3),(0,4),(3,2),(3,3),(4,3),(4,4),(4,5)])
expected2=[0,((T0-T)*D+48*T0-168*T)/5971968,0,0,
           ((T0-T)*D+72*T0-120*T)/214990848,0,
           1-T/(4*T0),0,0,
           (T-4*T0)*(8957952*D-5*T+8*T0)/570630428688384]
assert all(S.cancel(f-g)==0 for f,g in zip(r2,expected2))
z=S.symbols('z')
P=z**4+2*z**3-4*z+1
assert S.expand(P-(z-1)*((z+1)**3-2))==0
assert S.Poly((z+1)**3-2,z).is_irreducible
for g0 in (z**3-1,z**3-4,z**6+10*z**3-2):
 assert S.gcd(g0,(z+1)**3-2)==1
print("PASS: exact shallow and deep odd-zero branch jets")
