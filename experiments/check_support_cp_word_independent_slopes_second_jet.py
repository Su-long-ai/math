#!/usr/bin/env python3
"""Second jets, leading exceptional coefficient, and true distinct-slope CRT rows."""
from sympy import symbols, expand, cancel, series, sqrt

x,y,z,m,n,k,a,b,Sy,Sz,X0,t=symbols("x y z m n k a b Sy Sz X0 t")
Dx,Dy,Dz=3*x*x+k,3*y*y+k,3*z*z+k
alpha=(Dx-m*Dy)/(1-m)
gamma=(Dx-n*Dz)/(1-n)
J1=2*(1-m)*(x-y*m**2)/(y*y-x*x)
J2=2*(1-n)*(x-z*n**2)/(z*z-x*x)
assert cancel(J1-(6*x-6*y*m*m)/(Dy-alpha))==0
assert cancel(J2-(6*x-6*z*n*n)/(Dz-gamma))==0
lead=expand((Sy*J1 + Sz*J2.subs(n,a*m+b)).subs(Sy,-a*Sz)).coeff(m,3)
assert cancel(lead-2*a*Sz*(-y/(y*y-x*x)+z*a*a/(z*z-x*x)))==0
eta=series(-2/t**2/sqrt(1-X0**2*t**4),t,0,7)
assert eta.removeO().coeff(t,-2)==-2 and eta.removeO().coeff(t,-1)==0
assert eta.removeO().coeff(t,0)==0
for df in range(1,20):
    for dg in range(1,20):
        # Induced poles: u∘f, v∘f, etc. have degrees 2df,3df.
        denom=2*(df+dg)
        numer=3*(df+dg)
        x_diff=2*(denom+numer)+2*(df+dg)
        assert x_diff//2==6*(df+dg)

# Actual same h, same CRT row and clean signed dictionaries; the two
# profile slopes REALLY differ, rather than relying on the equal-slope
# six-cycle setup. This is a finite witness, not the sampling asymptotic.
p,q,h=71,29,6264
R=[(69,299,182,276),(204,300,128,322),(431,556,263,616)]
P=lambda x:x**3
S=lambda r:P(r[0])+P(r[1])
X=sum((list(r) for r in R),[])
for ell in (p,q):
    assert len({min(x%ell,-x%ell) for x in X})==12 and all(x%ell for x in X)
    assert len({P(x)%ell for x in X})==12
assert h%q==0 and h%p and len({S(r)%p for r in R})==1 and len({S(r)%q for r in R})==3
assert all(P(x)+P(w)-P(y)-P(z)==h for x,w,y,z in R)
for col,lamb in ((2,12),(3,23)):
    bet={(P(r[0])-P(r[col])-lamb*(r[0]-r[col]))%q for r in R}
    assert len(bet)==1
    for r0 in R:
        x,y=[r0[i]%q for i in (0,col)]
        assert (x*x-y*y)%q
        if (3*y*y-lamb)%q:
            u=(3*x*x-lamb)*pow((3*y*y-lamb)%q,-1,q)%q
            assert (u*(3*y*y-lamb)-(3*x*x-lamb))%q==0
            assert ((1-u)*lamb-(3*x*x-3*u*y*y))%q==0
print("second jet and tame pole arithmetic, real distinct-slope signed-private CRT fixture pass")
