"""Actual CRT critical/nonunit profile, raw class excision and deep-digit division."""
from fractions import Fraction as F
from math import gcd

def v(x,p):
    n=0
    if not x:
        return 1000000
    while x%p==0:
        n+=1; x//=p
    return n

P=lambda x:x**3+2*x
d=40
B=(5*7*11)**2
R=5**3*7**4
S=5**6*7**4
D=7**8
r5=next(x for x in range(5**3) if (3*x*x+2)%5**3==0)
a0=7**4*(r5*pow(7**4,-1,5**3)%5**3)
def Q(z):
    w=P(a0+R*z)-P(a0)
    assert w%S==0
    return w//S
def Qp(z):
    w=R*(3*(a0+R*z)**2+2)
    assert w%S==0
    return w//S
def Qpp(z):
    w=6*R**2*(a0+R*z)
    assert w%S==0
    return w//S

a2=next(z for z in range(1,100) if
    v(3*(a0+R*z)**2+2,5)==3 and v(a0+R*z,7)==4
    and (a0+R*z)%11 and (3*(a0+R*z)**2+2)%11)
assert gcd(Qp(a2),B)==1 and gcd(Qpp(a2)//D,B)==1
B1=(5*11)**2
B2=7**2
T=B2**d
def G(t):
    w=Q(a2+T*t)-Q(a2)
    assert w%T==0
    return w//T
D1=1
k0=3
v0=k0
R0=B1**k0//5**6
s=B1**v0//R0
assert R0>B1 and s>B1
assert gcd(Qp(a2),B1)==gcd(T*Qpp(a2),B1)==1
C=P(a0+R*a2)
for i in (1,2,3,4,8,20,40):
    full=B**i
    divisor=gcd(S*T,full)
    m=full//divisor
    assert m==B1**i//gcd(S,B1**i)
    if i>=k0:
        assert m==R0*B1**(i-k0)
    for unit in (1,2,3,13):
        coeff=unit*S*T//divisor
        assert gcd(coeff,m)==1
        for t in (0,2,3,-7):
            x=a0+R*(a2+T*t)
            assert F(unit*(P(x)-C),full)==F(coeff*G(t),m)

# Full B1 digits with both shifted prefixes larger than the composite base.
j,ell=8,5
c0=1
num=0
for u in (1,2,3):
    for b in (-2,-1,1,2):
        y0=B1**ell//2
        y=y0+s*B1**u*b
        assert 0<=y<B1**ell and b%B1
        score=G(R0*B1**j*y)-G(R0*B1**j*y0)
        base=R0*B1**(j+u)
        assert score%base==0
        correction=score//base-s*b*c0
        assert correction%(s*D1)==0
        modulus=R0*B1**(j-u-v0)
        assert correction//(s*D1)%modulus == b*(Qp(a2)-c0)%modulus
        num+=1
assert num==12
print("PASS: actual composite CRT profiles, 112 original phase divisions, 12 large-prefix deep lifts")
