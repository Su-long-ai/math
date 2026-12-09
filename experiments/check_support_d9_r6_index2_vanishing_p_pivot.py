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
assert S.degree(g[3],p)==1
assert S.cancel(S.Poly(g[3],p).LC()+K/3981312)==0
assert S.degree(g[1],p)==2
assert S.cancel(S.Poly(g[1],p).LC()+(K+110592*c*c)/3981312)==0
def red(f):
    return S.factor(S.rem(f,K,v))
def eq(a,b):
    assert S.cancel(a-b)==0,(a,b)

D=458752*m**6-12800*m**3-11
eq(S.discriminant(K,c).subs(v,m**3),147456*D)
assert S.degree(D,m)==6 and S.gcd(D,D.diff(m))==1

P=red(g[3])
assert S.degree(P,p)==0 and S.total_degree(S.Poly(P,h,b))==2
eq(S.Poly(P,b).LC(),S.Rational(1,12))
Db=S.discriminant(P,b)
DD=red(S.discriminant(Db,h))
RR=S.Poly(S.resultant(DD,K,v),c,domain=S.QQ).clear_denoms()[1].primitive()[1]
assert RR.degree()==12 and RR.LC()%41!=0
assert all(RR.eval(i)%41!=0 for i in range(41))

a={}
for j in [3,1,0]:
    T=S.Poly(S.expand(g[j].subs({b:z*h,p:w*h*h})),h)
    assert T.degree()==5-j
    a[j]=red(T.LC())
eq(a[3],(c+12*z)*(-288*c+256*v+3456*z-1)/497664)
z2=(288*c-256*v+1)/3456
Rz=S.factor(S.resultant(a[1].subs(z,z2),a[0].subs(z,z2),w))
eq(Rz,c**3*(-576*c+256*v-1)**4*(-144*c+256*v-1)/34342637991864844665646743552)
for n in [576,144]:
    F=S.Poly(K.subs(v,(n*c+1)/256),c,domain=S.QQ)
    assert F.degree()==2 and all(f.degree()==2 for f,e in F.factor_list()[1])
print("PASS: rational K=0 genus-two projection, smooth conic and second-infinity veto.")
