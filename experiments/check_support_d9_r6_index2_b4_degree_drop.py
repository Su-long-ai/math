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


K=-110592*c*c+196608*c*v-768*c+65536*v*v-3584*v-5
L=K-331776*c*c
def num(a):return S.fraction(S.factor(a))[0]
def red(a):
 n,d=S.fraction(S.cancel(a))
 return S.factor(S.rem(n,L,v)/S.rem(d,L,v))
def eq(a,b):
 assert S.cancel(a-b)==0,(a,b)
def noQroots(a,lengths):
 A=S.Poly(a,c,domain=S.QQ)
 assert A.degree()>0
 fs=A.factor_list()[1]
 assert [x.degree() for x,e in fs]==lengths
 assert all(x.degree()>1 for x,e in fs)
def resQ(a,lengths):
 noQroots(S.resultant(num(a),L,v),lengths)

D=131072*m**6-5632*m**3-7
eq(S.discriminant(L,c).subs(v,m**3),1179648*D)
assert S.gcd(D,D.diff(m))==1
eq(S.Poly(g[3],p).LC(),-K/3981312)
p_full=S.solve(g[3],p)[0]
gp=S.Poly(g[1],p)
assert [S.degree(gp.nth(j),b) for j in [0,1,2]]==[2,2,0]
b2=S.Poly(p_full,b).nth(2)
eq(gp.nth(2)*b2**2+S.Poly(gp.nth(1),b).nth(2)*b2,9216*L/K**2)
P=red(p_full)
G2=red(g[2].subs(p,P))
G1=red(g[1].subs(p,P))
assert S.Poly(G2,h,b).total_degree()==3
assert S.Poly(G1,h,b).total_degree()==4
H2=S.Poly(G2.subs(b,z*h).expand(),h).nth(3)
eq(red(H2),-(c+12*z)**2*(-720*c+256*v+3456*z-1)/(8957952*c))
z1=-c/12
z2=(720*c-256*v+1)/3456
noQroots(L.subs(v,(1008*c+1)/256),[2])
beta=S.symbols("beta")
a1=S.Poly(G2.subs(b,z1*h+beta).expand(),h)
assert red(a1.nth(3))==red(a1.nth(2))==0
A0,A1=[red(a1.nth(j)) for j in [0,1]]
assert [S.degree(A,beta) for A in [A0,A1]]==[3,2]
resQ(red(S.resultant(A1,A0,beta)),[2,34])

a2=S.Poly(G2.subs(b,z2*h+beta).expand(),h)
B2=red(a2.nth(2))
assert S.degree(B2,beta)==1
eq(red(B2.diff(beta)),red(H2.diff(z).subs(z,z2)))
B0=S.solve(B2,beta)[0]
resQ(red(a2.nth(1).subs(beta,B0)),[2,14])

F1lead=red(S.Poly(G1.subs(b,z2*h).expand(),h).nth(4))
resQ(F1lead,[2,2])
print("PASS: D9 r6 index2 b^4 degree-drop branch; genus2, no cubic line factors, v2-infinity veto.")
