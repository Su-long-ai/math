"""Exact norm, chord common-root and denominator checks in small examples."""
from fractions import Fraction as F
from itertools import product
from sympy import factor, resultant, sqrt, symbols

h,x,k,d,z,w = symbols('h x k d z w')
a = lambda y: 3*h*y*y-3*h*h*y+h**3+k*h-d
ee=2*h**3+3*h**2*x-3*h*x**2-4*k*h-2*d
bb=d*d+h*(h*(h*h+3*x*x+4*k)*(h*h+3*h*x+3*x*x+k)
            -d*(2*h*h+3*h*x-3*x*x-4*k))
th = sqrt(-3*x*x-4*k)
assert factor(4*bb-ee**2-9*h*h*(x+h)**2*(3*x*x+4*k)) == 0
assert factor(a((-x+th)/2)*a((-x-th)/2)-bb) == 0
assert factor(bb.subs(h,-x)-(2*(x**3+k*x)-d)**2)==0
Fz=x*x+z*x+z*z+k
Fw=x*x+w*x+w*w+k
assert factor(resultant(Fz,Fw,x)-(z-w)**2*(z*z+z*w+w*w+k))==0

num=0
for hh,xx,kk,dd in product(range(-6,7),range(-5,6),(-3,0,2),(-4,1,3)):
    if hh==0:continue
    e=int(ee.subs({h:hh,x:xx,k:kk,d:dd}))
    v=(e*e+9*hh**2*(hh+xx)**2*(3*xx*xx+4*kk))//4
    for p in (5,7,11,13,17,19):
        if 3*dd*(3*xx*xx+4*kk)*(2*(xx**3+kk*xx)-dd)%p==0 or v%p:continue
        root=e*pow(3*hh*(hh+xx),-1,p)%p
        assert (root*root+3*xx*xx+4*kk)%p==0
        num+=1
print(f'symbolic conjugate norm and resultant; {num} explicit local roots')
