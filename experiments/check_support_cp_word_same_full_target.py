#!/usr/bin/env python3
"""Literal B coefficients and two actual common-head/different-companion edges."""
from sympy import symbols, Poly, expand, cancel
x,y,a,c,k,u,v,s=symbols("x y a c k u v s")
Q=lambda t,w:t*t+t*w+w*w+k
B=Poly(expand((a-x)*Q(c,y)-(c-y)*Q(a,x)),x,y)
assert B.coeff_monomial(x*x*y)==1 and B.coeff_monomial(x*y*y)==-1
assert B.coeff_monomial(x*x)==-c and B.coeff_monomial(y*y)==a
assert cancel(Q(u,v)/(u-v)+(v+2*u)+(3*u*u+k)/(v-u))==0
assert cancel((Q(u,u+s)/(u-(u+s))).diff(s) +1-(3*u*u+k)/s**2)==0

# Original p,q,h, complete actual private two-centre/one-target role fixture.
# The native live lex adds the native defect test. The exact CP22-only
# admissibility can be different; this is the optional q-live variant.
p,q,h=71,29,6264
R=[(69,299,182,276),(204,300,128,322),(431,556,263,616)]
roots=sum((list(v) for v in R),[])
P=lambda x:x**3
S=lambda r:P(r[0])+P(r[1])
Q=lambda t,w:t*t+t*w+w*w
for ell in (p,q):
    assert len({min(t%ell,-t%ell) for t in roots})==12 and all(t%ell for t in roots)
    assert len({P(t)%ell for t in roots})==12
assert h%q==0 and h%p and len({S(t)%p for t in R})==1 and len({S(t)%q for t in R})==3
assert all(P(x)+P(w)-P(y)-P(z)==h for x,w,y,z in R)
E=(299,276)
F=(300,322)
opts=[(431,263),(431,616),(556,263),(556,616)]
def live(E,d):
    x,y=E
    a,c=d
    j,r=x-y,a-c
    G,g=P(x)-P(y),P(a)-P(c)
    return (G!=g and (j-r)%q and (P(a)-P(x))%q and
            (j*Q(a,c)-r*Q(x,y))%q and ((a-x)*Q(c,y)-(c-y)*Q(a,x))%q)
sel0=next(t for t in opts if live(E,t))
sel1=next(t for t in opts if live(F,t))
assert (E[0]-E[1]-opts[0][0]+opts[0][1])%q==0
assert sel0==(431,616) and sel1==(431,263)
assert sel0[0]==sel1[0] and sel0[1]!=sel1[1]
print("literal denominator branch/coeff formulas and genuine live native lex-mismatch fixture pass")
