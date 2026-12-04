#!/usr/bin/env python3
import sympy as S

a,c,cp,j,J,y,Y,k=S.symbols("a c cp j J y Y k")
x=y+j
X=Y+J
f=lambda z:z**3+k*z
Q=lambda u,v:u*u+u*v+v*v+k
r=a-c
def zv(h,z,c,a):
    d=a-c
    return (f(z+h)-f(z)-f(a)+f(c))*d/(h-d)
def numerator(h,z,c,a):
    return h*Q(a,c)-(a-c)*Q(z+h,z)
def denominator(h,z,c,a):
    return (a-z-h)*Q(c,z)-(c-z)*Q(a,z+h)
Z=zv(J,Y,c,a)-zv(j,y,c,a)
P=S.div(*S.fraction(S.factor(Z)),a)[0]
assert S.expand(P).coeff(a,2)==J-j
assert S.expand(S.expand(P).coeff(a,1)-(J-j)*(c+j+J))==0
assert S.cancel(S.limit((a-c-J)*Z,a,c+J)-3*J**2*(c-Y)*(c+X))==0
assert S.cancel(S.limit((a-c-j)*Z,a,c+j)+3*j**2*(c-y)*(c+x))==0
Ax=lambda h,z: (c-Q(z+h,z)/h)-(z+h-Q(c,z)/(c-z))
N=numerator(j,y,c,a)
B=denominator(j,y,c,a)
assert S.cancel(S.expand(N).coeff(a,1)/j-(c-Q(x,y)/j))==0
assert S.cancel(S.expand(B).coeff(a,1)/(y-c)-(x-Q(c,y)/(c-y)))==0
assert S.cancel(S.limit((c-Y)*(Ax(J,Y)-Ax(j,y)),c,Y)-(3*Y**2+k))==0
beta=c+cp+j+J
linear=S.expand((a*a+(cp+j+J)*a).subs(a,-a+beta)-(a*a+(c+j+J)*a)).coeff(a,1)
assert S.expand(linear+3*(c+cp)+4*(j+J))==0
cl=-c-S.Rational(4,3)*(j+J)
R=J**2*(cl-Y)*(cl+X)-j**2*(c-y)*(c+x)
assert S.expand(R).coeff(c,2)==J**2-j**2
print("CP94 fixed lower-tail curves: genuine infinity/residue coefficients and reflected quadratic verified")

# Two independent true exact-score rectangles on one common nonzero level.
first = [(10,32,14,30),(45,105,27,107),(91,194,86,195),(52,209,17,210)]
second = [(19,21,16,20),(34,182,69,179),(46,54,9,63),(78,180,116,168)]
p,t=503,4024
sig=(1,-1,-1,1)
allroots=[x for rows in (first,second) for row in rows for x in row]
assert len(set(allroots))==32 and max(allroots)<p//2
assert len({pow(x,3,p) for x in allroots})==32
for rows in (first,second):
    h=[x**3+w**3 for x,w,y,z in rows]
    assert sum(s*v for s,v in zip(sig,h))==0
    assert all(x**3+w**3-y**3-z**3==t for x,w,y,z in rows)
assert t % p==0
yy=S.Symbol("yy")
E=S.Symbol("E")
D=lambda a,c: S.Rational(a*a+a*c+c*c,a-c)
# Expansion of the normalized y^{-1} coefficient of the true rectangle.
C=sum(s*(D(a0,c0)-c0-(a0*a0+a0*E+E*E)/(a0-E))
      for s,(a0,b0,c0,d0) in zip(sig,second))
num,den=S.fraction(S.cancel(C))
roots=S.prod(E*E+a0*E+a0*a0 for a0,b0,c0,d0 in first)
def modpoly(Q,p):
    return S.Poly(Q,E,modulus=p)
assert modpoly(num,p).degree()<=4 and modpoly(roots,p).degree()==8
assert S.gcd(modpoly(roots,p),modpoly(den,p)).degree()==0
assert S.gcd(modpoly(roots,p),modpoly(num,p)).degree()<8

# Verify the literal coefficient for general κ.
r0,j0,z0,q0=S.symbols("r0 j0 z0 q0")
aa,cc,xx,yy,kk=S.symbols("aa cc xx yy kk")
r0=aa-cc
QQ=lambda u,v:u*u+u*v+v*v+kk
N=(xx-yy)*QQ(aa,cc)-r0*QQ(xx,yy)
B=(aa-xx)*QQ(cc,yy)-(cc-yy)*QQ(aa,xx)
leading=lambda P,i:S.expand(P).coeff(yy,i)
c_first=leading(N,1)/leading(N,2)-leading(B,1)/leading(B,2)
assert S.cancel(c_first-(QQ(aa,cc)/r0+xx-cc-QQ(aa,xx)/(aa-xx)))==0
print("CP94 reverse two rectangles: literal Laurent coefficient and 32-root fixed-carry fixture checked")
