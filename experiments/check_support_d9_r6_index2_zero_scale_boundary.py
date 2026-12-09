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
