"""Exact attached-prime quotient, isolated reconstruction, and all Laurent branches."""
from fractions import Fraction
from math import gcd
import sympy as s

def f(x): return x**3
def G(R): return f(R[0])-f(R[1])
def C(R): return G(R)-f(R[2])+f(R[3])
def vp(x, p):
    assert x
    x=abs(x); n=0
    while x%p==0:
        x//=p; n+=1
    return n

p,q=6841,947
E=[15,39,36,369];F=[6,327,249,465]
j,r=E[0]-E[1],E[2]-E[3]; k,s0=F[0]-F[1],F[2]-F[3]
a,b,c,d=[e-f0 for e,f0 in zip(E,F)]
t=G(E)-G(F); C0=C(E)
assert C(F)==C0 and t and C0
assert t%p==0 and C0%q==0 and t%q and C0%p
assert len(set(E+F))==8
for prime in [p,q]:
    for fn in [lambda x:x, f]:
        classes=[min(fn(x)%prime,-fn(x)%prime) for x in E+F]
        assert len(set(classes))==8 and all(classes)
A=(j-r)*k*s0*(k-s0)*(j*k-r*s0)
J=(a*c-b*d)*(a-b)*(c-d)*c*d
assert A and J
rat0=Fraction(t,C0)
for cal in [1,2]:
    if A+cal*J*J: break
for m in range(12):
    if all((A+cal*m*m)%prime and (J+m)%prime for prime in [p,q]):
        break
else:
    raise AssertionError('small palette')
U=rat0.numerator*(J+m);V=rat0.denominator*(A+cal*m*m)
h=gcd(U,V);rho=Fraction(U,V)
assert vp(rho.numerator,p)==vp(t,p) and vp(rho.denominator,p)==0
assert vp(rho.denominator,q)==vp(C0,q) and vp(rho.numerator,q)==0
assert (gcd(rat0.numerator,A+cal*m*m)
        *gcd(rat0.denominator,J+m)
        *gcd(A+cal*m*m,J+m))%h==0
assert (A+cal*J*J)%gcd(A+cal*m*m,J+m)==0

x,y=s.symbols('x y')
F0=lambda z:s.Rational(1,4)*z**3
alpha=s.Rational(a+b,2);gamma=s.Rational(c+d,2)
T1=3*j*x*x-3*k*(x-alpha)**2+F0(j)-F0(k)
T2=3*r*y*y-3*s0*(y-gamma)**2+F0(r)-F0(s0)
Ce=3*j*x*x-3*r*y*y+F0(j)-F0(r)
P1=s.expand(T1-T2);P2=s.expand(T1-s.Rational(t,C0)*Ce)
actual={x:s.Rational(E[0]+E[1],2),y:s.Rational(E[2]+E[3],2)}
assert P1.subs(actual)==P2.subs(actual)==0
assert s.groebner([P1,P2],x,y).is_zero_dimensional

# z=1/m here is the line slope's reciprocal; unrelated to the small calibration.
z,X,S,K,e=s.symbols('z X S K e',nonzero=True)
R=-K/S
large=-2*S/z+2*X+K/S*z**2+K*X/S**2*z**3+K*X**2/S**3*z**4
small=R*z**2+R*X/S*z**3+R*X**2/S**2*z**4
eq=lambda r:r*r-2*(X-S/z)*r+2*K*z
for root in [large,small]:
    assert not s.series(eq(root),z,0,4).removeO()
w=e*z**2
assert s.expand(large*(large-w)).coeff(z,-1)==-8*S*X
assert s.factor(s.expand(small*(small-w)).coeff(z,5)-R*X/S*(2*R-e))==0
rare=s.expand(small.subs(K,-e*S/2))
assert s.expand(((rare-w/2)/w)**2).coeff(z,3)==X**3/(2*S**3)
print(dict(p=p,q=q,t=t,C=C0,A=A,J=J,cal=cal,m=m,rho=str(rho),gcd=h,
           genuine=["upper/lower conics isolated","large Laurent branch","both delayed small branches"]))
