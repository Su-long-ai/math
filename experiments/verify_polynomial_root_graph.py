"""Exact discriminant and divided difference sanity checks on arbitrary denominator exits."""
import sympy as s
from itertools import product
from random import Random
from fractions import Fraction
x,y,z=s.symbols('x y z');rr=Random(7956);n=0;nb=0
for _ in range(120):
    p3=rr.choice([-2,-1,1,3]);P=p3*x**3+sum(rr.randrange(-8,9)*x**i for i in range(3))
    A=rr.choice([-2,-1,1,2]); a=rr.choice([-9,-2,1,7]);b,c,d,e,f=[rr.randrange(-4,5) for i in range(5)]
    D=s.Poly((b*P+c)**2-4*A*(d*P**2+e*P+f-a*x),x)
    ff=s.sqf_list(D)
    assert any(deg%2 for _,deg in ff[1]);n+=1
    if b:
        N=a*x-d*P**2-e*P-f;dd=b*P+c
        assert s.gcd(s.Poly(N,x),s.Poly(dd,x)).degree()<=1;nb+=1
nn=0
for _ in range(1200):
    p3=rr.choice([-3,-1,1,2]);p2=rr.randrange(-20,20);p1=rr.randrange(-15,15);p0=rr.randrange(-25,25)
    H=rr.randrange(1,91);r=rr.randrange(10000,20000);ll=Fraction(rr.choice([-11,-3,1,5]),6*H**3*p3)
    mm=Fraction(rr.randrange(-10,11),6*H);nu=Fraction(rr.randrange(-11,18),7)
    js=sorted(rr.sample(range(-20,21),3));xs=[r+H*j for j in js]
    ys=[ll*(p3*t**3+p2*t*t+p1*t+p0)+mm*t+nu for t in xs]
    dt=sum(a/Fraction((b-c)*(b-d)) for a,b,c,d in [(ys[0],js[0],js[1],js[2]),(ys[1],js[1],js[0],js[2]),(ys[2],js[2],js[0],js[1])])
    assert dt==ll*H**2*(p2+p3*sum(xs));nn+=1
print('quadratic-discriminant nonsquares:',n,'nonconstant denominator gcd <=1:',nb,'exact high-curvature divided differences:',nn)
