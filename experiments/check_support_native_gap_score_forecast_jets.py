#!/usr/bin/env python3
import sympy as Y

j,k,r,s,X,Ys,K,U,V,w,eta=Y.symbols('j k r s X Y K U V w eta')

def Q(x,y):
    return x*x+x*y+y*y+K

def raw(g,z):
    return (z+g)/2,(z-g)/2

def nd(g,z,h,u):
    a,b=raw(g,z); c,d=raw(h,u)
    f=lambda x:x**3+K*x
    n=Y.expand((f(c)-f(a))*(g*Q(c,d)-h*Q(a,b)))
    d=Y.expand((c-a)*Q(d,b)-(d-b)*Q(c,a))
    return n,d

n,d=nd(j,X,r,U)
n5=Y.expand(n).coeff(U,5); n4=Y.expand(n).coeff(U,4)
d2=Y.expand(d).coeff(U,2); d1=Y.expand(d).coeff(U,1)
assert Y.simplify(n5-3*j/32)==0
assert Y.simplify(d2+(r+2*j)/4)==0
target=3*r+2*X*(r-j)/(r+2*j)
assert Y.simplify(n4/n5-d1/d2-target)==0
guess=Y.factor(Y.together(target).as_numer_denom()[0])
assert Y.Poly(guess,r).degree()==2
# If s0=-2k, the other horizontal's leading terms can involve w
# (v~v0/w), but their coefficients do not require sqrt(r).
nb,db=nd(k,Ys,s,V)
assert Y.simplify(db.subs(s,-2*k).coeff(V,2))==0
assert Y.simplify(db.subs(s,-2*k).coeff(V,1)+3*k*Ys/2)==0
a,b,c,d0=Y.symbols('a b c d_0',nonzero=True)
expr=-((r+s)/(4*r*s))*((b-a+w**2*(d0-c))-w**2*(s-r)**2/(b-a+w**2*(d0-c)))
series=Y.series(expr.subs(s,-2*k+eta*w**2),w,0,2).removeO()
assert Y.simplify(series.coeff(w,1))==0
# The vertical same-residue score relation used in the +r same-sheet case.
h=Y.symbols('h')
u2=(4*h/r-r*r-4*K)/3
v2=(4*h/s-s*s-4*K)/3
assert Y.cancel((v2-u2)/(s-r)+(4*h/(r*s)+r+s)/3)==0
# Generic large target gap: both leading scaled roots are nonzero and
# neither the B09 denominator nor v-s^2/v leading factor can vanish.
rho=Y.symbols('rho')
a0,b0=(rho+1)/2,(rho-1)/2
assert Y.rem(Y.expand(a0*b0),(3*rho*rho+1),rho)==Y.Rational(-1,3)
assert Y.rem(rho*rho-1,(3*rho*rho+1),rho)==Y.Rational(-4,3)
x,y=Y.symbols('x y')
xx=x*(x**3-2*y**3)/(x**3+y**3)
yy=y*(y**3-2*x**3)/(x**3+y**3)
assert Y.cancel(xx**3-yy**3-x**3+y**3)==0
assert (xx.subs({x:2,y:1}),yy.subs({x:2,y:1}))==(Y.Rational(4,3),Y.Rational(-5,3))
print("literal first correction, -2k resonance, vertical parity, "
      "equal-gap and infinite-gap limits verified")
