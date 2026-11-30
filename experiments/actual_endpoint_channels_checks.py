"""Symbolic A*B, exceptional pure resultant and genuine finite-prime checks."""
from collections import Counter
from fractions import Fraction
from itertools import product
from math import gcd
from sympy import factor, resultant, symbols

h,x,k,d,t = symbols('h x k d t')
def ab(x,h,k,d):
    a=3*h*x*x-3*h*h*x+h**3+k*h-d
    b=d*d+h*(h*(h*h+3*x*x+4*k)*(h*h+3*h*x+3*x*x+k)
                -d*(2*h*h+3*h*x-3*x*x-4*k))
    return a,b
def f(x,k):
    return x**3+k*x

a,b=ab(x,h,k,d)
p=(h**3+k*h-d)/(3*h)
jj=p*((p-k)**2+k*h*h)
assert factor(a*b-27*h**3*(jj-f(x,k)*(d-f(x,k))))==0
assert resultant(t*(t*t+3)*(t*t+3*t+3),2*t*t+3*t-3,t)==-8748
stat=Counter()
for hh,xx,kk,dd in product([i for i in range(-10,11) if i],range(-6,7),(-3,0,2),(-4,3,11)):
    aa,bb=ab(xx,hh,kk,dd)
    pp=Fraction(hh**3+kk*hh-dd,3*hh)
    rr=pp*((pp-kk)**2+kk*hh*hh)-f(xx,kk)*(dd-f(xx,kk))
    assert rr.denominator==pp.denominator**3
    g=gcd(hh,dd);lam=3*abs(hh)//(g*pp.denominator)
    assert lam in (1,3)
    assert aa*bb==(1 if hh>0 else -1)*(lam*g)**3*rr.numerator
    stat['exact denominator']+=1
    for ell in (5,7,11,13,17,19,23,29,31,37,41):
        tag=3*dd*(3*xx*xx+kk)*(3*xx*xx+4*kk)*(2*f(xx,kk)-dd)
        if tag%ell==0:continue
        if aa%ell==0 or bb%ell==0:assert hh%ell
        if aa%ell==bb%ell==0:raise AssertionError('shared unramified prime')
        if bb%ell!=0:continue
        ps=pp.numerator*pow(pp.denominator,-1,ell)%ell
        virtual=[z for z in range(ell) if (z*z-hh*z+ps)%ell==0]
        past=[z for z in range(ell) if (f(z,kk)-f(xx,kk))%ell==0]
        assert len(virtual)==2 and xx%ell not in virtual
        assert len(past)==3 and len(set(virtual)&set(past))==1
        assert pow((-3*xx*xx-4*kk)%ell,(ell-1)//2,ell)==1
        stat['wrong inverse with three roots']+=1
for xx,xp,y,yp in product(range(1,8),repeat=4):
    if len({xx,xp,y,yp})<4:continue
    hh=xx-xp+yp-y;dd=f(xx,2)-f(xp,2)+f(yp,2)-f(y,2)
    if not hh or not dd:continue
    assert ab(xx,hh,2,dd)[0]==3*(yp-y)*(xp-yp)*(xp+y)
    stat['four distinct integer blocks']+=1
print(dict(stat))
