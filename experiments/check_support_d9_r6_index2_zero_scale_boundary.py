"""Exact D9 r6/index2 certificate: vanishing p pivot in g3."""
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

# Check the finite nonzero-k complex rank-drop germ, not just real transversality.
u0=S.symbols("u0")
J=1728*u0**2+48*u0+1
def modJ(x):
    n,d=S.fraction(S.cancel(x))
    return S.factor(S.rem(n,J,u0)/S.rem(d,J,u0))
mat=lambda i,j:expr(g[i].diff(p)*g[j].diff(b)-g[i].diff(b)*g[j].diff(p))
eq((mat(2,3)/(a*(a-d0))).subs(a,u0+d0),-J/573308928)
M13=modJ((mat(1,3)/(a*(a-d0))).subs(a,u0+d0))
eq(M13,((1152*u0-12)*d0-48*u0-1)/6879707136)
dh=(48*u0+1)/(1152*u0-12)
assert S.gcd(1152*u0-12,J)==1
eq(modJ(expr(k).subs(a,u0+d0).subs(d0,dh)),-S.Rational(1,330225942528))
cb=-(48*u0+1)/192
Kb=-110592*cb**2-768*cb-5
for ff in [cb,1-12*dh,Kb,Kb-331776*cb**2]:
    assert S.gcd(S.fraction(modJ(ff))[0],J)==1

pb=-expr(g[3].diff(b))/expr(g[3].diff(p))
pbb=-expr(g[3].diff(b,2))/expr(g[3].diff(p))
Grad=[]
for i in [2,1,0]:
    D=S.factor(expr(g[i].diff(b))+pb*expr(g[i].diff(p))).subs(a,u0+d0)
    Dx=(expr(g[i].diff(b,2))+2*pb*expr(g[i].diff(b,p))
        +pb**2*expr(g[i].diff(p,2))+pbb*expr(g[i].diff(p)))/2
    eq(modJ(D.subs(d0,dh)),0)
    Grad.append([modJ(S.factor(t.subs(d0,dh))) for t in
                 [Dx.subs(a,u0+d0),D.diff(u0),D.diff(d0)]])
Gm=S.Matrix(Grad)
eq(modJ(Gm.det()),0)
J2=modJ(Gm[:2,1:].det())
assert S.gcd(S.fraction(J2)[0],J)==1

# Regular modulo 11, use x=b-b0(c,h), keep terms through x^3.
# The lifts u(x),d(x) below are to x^2: G_i and disc are divisible
# by x identically at v=m=0, so those are all the coefficients needed.
Pmod=11
def con(t):
    t=S.Rational(t)
    assert int(t.q)%Pmod
    return int(t.p)*pow(int(t.q),-1,Pmod)%Pmod
def ca(x):return [con(x),0,0,0]
def adda(a,b):return [(x+y)%Pmod for x,y in zip(a,b)]
def sca(a,t):return [x*con(t)%Pmod for x in a]
def mula(a,b):
    return [sum(a[j]*b[i-j] for j in range(i+1))%Pmod for i in range(4)]
def inva(a):
    ans=ca(pow(a[0],-1,Pmod))
    for i in range(1,4):ans[i]=-ans[0]*sum(a[j]*ans[i-j] for j in range(1,i+1))%Pmod
    return ans
def E(f,vs,vals):
    powers=[]
    for t in vals:
        v=[ca(1),t]
        for j in range(2,15):v.append(mula(t,v[-1]))
        powers.append(v)
    out=ca(0)
    for es,coef in S.Poly(f,*vs).terms():
        t=ca(coef)
        for j,e in enumerate(es):t=mula(t,powers[j][e])
        out=adda(out,t)
    return out
p_full=S.solve(g[3],p)[0]
f_regular=[S.fraction(S.factor(g[i].subs(p,p_full)))[0].subs({m:0,v:0}) for i in range(3)]
gg3=g[3].subs(v,0)
for uu,dd,want in [([3,3,8,0],[2,10,10,0],4),
                   ([4,0,1,0],[8,3,5,0],3)]:
    assert con(J.subs(u0,uu[0]))==0 and con(dh.subs(u0,uu[0]))==dd[0]
    assert con(J2.subs(u0,uu[0]))!=0
    cc=sca(adda(sca(uu,48),ca(1)),-S.Rational(1,192))
    aa=adda(uu,dd)
    hh=adda(ca(1),sca(dd,-12))
    bb=adda([0,1,0,0],sca(adda(adda(sca(mula(aa,uu),48),sca(aa,2)),sca(dd,-1)),-S.Rational(1,192)))
    assert [E(f_regular[i],(b,c,h),(bb,cc,hh)) for i in range(3)]==[[0,0,0,want],[0]*4,[0]*4]
    pp=sca(mula(E(gg3.subs(p,0),(b,c,h),(bb,cc,hh)),inva(E(gg3.diff(p),(b,c,h),(bb,cc,hh)))),-1)
    qq=E(q0.subs(v,0),(b,c,h,p),(bb,cc,hh,pp))
    kk=E(k,(b,c,p,q),(bb,cc,pp,qq));ll=E(l,(b,c,p,q),(bb,cc,pp,qq))
    assert kk[0]==6 and adda(sca(mula(mula(kk,kk),kk),4),sca(mula(ll,ll),27))==[0,0,0,8]
print("PASS: two finite conjugate rank-drop germs, genuine m order 3 and nonzero level-discriminant jet.")
