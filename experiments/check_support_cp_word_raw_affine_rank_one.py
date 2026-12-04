#!/usr/bin/env python3
"""Actual raw rank-one coefficient ledger and native physical recut fixture."""
from itertools import product
from sympy import symbols, cancel, expand, Poly

x,t,u,v,A0,A1,A2,a,b,k,th,om,mu=symbols("x t u v A0 A1 A2 a b k th om mu")
P=lambda z:z**3+k*z
Y=th*(x+a)
Z=om*(x+b)
E=Poly(expand(A0*P(x)+A1*P(Y)+A2*P(Z)),x)
for deg,res in [(3,A0+A1*th**3+A2*om**3),
                (2,3*(A1*th**3*a+A2*om**3*b)),
                (1,k*(A0+A1*th+A2*om)+3*(A1*th**3*a*a+A2*om**3*b*b))]:
    assert expand(E.nth(deg)-res)==0
assert cancel(u*a*a+v*b*b).subs(b,-u*a/v).subs(u+v,-A0) != 0
assert cancel((u*a*a+v*b*b).subs(b,-u*a/v)-u*(u+v)*a*a/v)==0
la,lb=1/(1-th),1/(1-om)
assert cancel((la-lb)+(-la-mu)*th+(lb-mu)*om+mu*(th+om))==0
assert cancel((la-lb)+(lb+la)*om**3-((th-om)+(2-th-om)*om**3)/((1-th)*(1-om)))==0

# Verify genuinely non-pure rank-one families have at most two offsets
# over their directions; this checks the chart formulas, not the algebraic
# generic-fibre dimension theorem.
q,kp=43,6
P0=lambda z:(z**3+kp*z)%q
cnt=0
for th0,om0 in product(range(2,q),repeat=2):
    C=(th0**3+om0**3)%q
    if not C or th0==om0:continue
    mu0=(th0-om0)*(1+th0+om0)*pow(C,-1,q)%q
    l,r=pow((1-th0)%q,-1,q),pow((1-om0)%q,-1,q)
    a0,a1,a2=(l-r)%q,(-l-mu0)%q,(r-mu0)%q
    if not(a0*a1*a2):continue
    U,V=a1*th0**3%q,a2*om0**3%q
    assert (a0+U+V)%q==0
    menu=[]
    for t1 in range(q):
        t2=-U*t1*pow(V,-1,q)%q
        if (3*(U*t1*t1+V*t2*t2)-kp*mu0*(th0+om0))%q:continue
        assert (-3*a0*U*t1*t1*pow(V,-1,q)-kp*mu0*(th0+om0))%q==0
        vals={(a0*P0(x)+a1*P0(th0*(x+t1))+a2*P0(om0*(x+t2)))%q for x in range(q)}
        assert len(vals)==1
        menu.append((t1,t2))
        if t1:cnt+=1
    assert len(menu)<=2
assert cnt>100

# Actual pure old CRT level, same p-row, q-column privacy and original
# graph voltage, with rank-one through-origin profile on both real ports.
p,q,h=41,29,406
R=[(129,201,69,215),(499,530,101,648)]
th,om=12,21
P=lambda x:x**3
S=lambda r:P(r[0])+P(r[1])
Q=lambda a,b:a*a+a*b+b*b
allroots=sum((r for r in R),())
for ell in (p,q):
    assert len({min(t%ell,-t%ell) for t in allroots})==8 and all(t%ell for t in allroots)
    assert len({P(t)%ell for t in allroots})==8
assert len({S(r)%p for r in R})==1 and len({S(r)%q for r in R})==2
assert h%q==0 and h%p
assert all(P(x)+P(w)-P(y)-P(z)==h and (y-th*x)%q==0 and (z-om*x)%q==0 for x,w,y,z in R)
B=[]
for x,w,y,z in R:
    B.append(((P(x)-P(y))*pow((1-th)%q,-1,q)-(P(x)-P(z))*pow((1-om)%q,-1,q))%q)
mu=(th-om)*(1+th+om)*pow((th**3+om**3)%q,-1,q)%q
assert all((val-mu*S(r))%q==0 for val,r in zip(B,R))
for tail,th0 in ((2,th),(3,om)):
    x,y=R[0][0],R[0][tail]
    a,c=R[1][0],R[1][tail]
    j,r=(x-y)%q,(a-c)%q
    G,g=(P(x)-P(y))%q,(P(a)-P(c))%q
    d=(j-r)%q
    assert d and (G-g)%q
    factors=[(P(a)-P(x))%q,(j*Q(a,c)-r*Q(x,y))%q,
             ((a-x)*Q(c,y)-(c-y)*Q(a,x))%q]
    assert all(factors)
    zeta=(a-x)*(G-g)*pow(d,-1,q)%q
    assert (zeta+(G-g)*pow((1-th0)%q,-1,q))%q==0
print("raw-raw rank-one actual polynomial coefficients, non-pure offsets, true private pure CRT pass")
