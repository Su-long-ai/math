#!/usr/bin/env python3
"""Exact-lex mismatched graph phase: pole, exceptional quartic, true fixture."""
from itertools import product
from collections import Counter
from sympy import symbols, expand, cancel

a,r,j0,j1,x0,x1,G0,G1,k,H,s,u,W=symbols("a r j0 j1 x0 x1 G0 G1 k H s u W")
g=lambda a,r:r*(3*a*a-3*a*r+r*r+k)
L=lambda a:(a-x1)*(G1-g(a,j0))/(j1-j0)
# At a=x0+s^2 and r=u/s, the old H equation has leading
# u(W-u^2) after multiplying by s.
num=s*((a-x0)*(G0-g(a,r))-(j0-r)*(H+L(a)))
lead=cancel(num.subs({a:x0+s*s,r:u/s})).subs(s,0)
assert cancel(lead-u*(H+L(x0)-u*u))==0
# H0 divided polynomial, constant-r leading coefficient conditions.
J=cancel((L(a)-L(x0))/(a-x0))
ja=expand(J)
assert cancel(ja.coeff(a,2)+3*j0/(j1-j0))==0
assert cancel(ja.coeff(a,1)-3*j0*(x1-(x0-j0))/(j1-j0))==0
la=symbols("la")
c=-(r*r+la*j0)/(3*r)
assert cancel(3*r*r*(3*c*c+k-la*(r+j0))-(r**4-3*la*r**3+(3*k-la*j0)*r*r+la**2*j0*j0))==0

# Real literal CP22 exact-lex example on signed-private native p/q masks.
p,q,h=41,29,1421
R=[(48,93,76,78),(59,95,5,102),(206,613,249,607)]
P=lambda x:x**3
Q=lambda x,y:x*x+x*y+y*y
S=lambda r:P(r[0])+P(r[1])
A=sum((list(v) for v in R),[])
for ell in (p,q):
    assert len({min(z%ell,-z%ell) for z in A})==12 and all(z%ell for z in A)
    assert len({P(z)%ell for z in A})==12
assert h%q==0 and h%p and {S(v)%p for v in R}=={34}
assert len({S(v)%q for v in R})==3
assert all(P(x)+P(w)-P(y)-P(z)==h for x,w,y,z in R)
E0=(59,102)
E1=(48,78)
opts=[(206,249),(206,607),(613,249),(613,607)]
def exactlive(E,T):
    return E[0]-E[1]!=T[0]-T[1] and P(E[0])-P(E[1])!=P(T[0])-P(T[1])
T0=next(T for T in opts if exactlive(E0,T))
T1=next(T for T in opts if exactlive(E1,T))
assert T0==(206,607) and T1==(206,249)
j0=(E0[0]-E0[1])%q
assert T1[0]-T1[1]==E0[0]-E0[1] and (T0[0]-T0[1])%q!=j0
assert T0[0]==T1[0] and T0[1]!=T1[1]

def phases(E,T):
    x,y=E
    a,c=T
    j,r=(x-y)%q,(a-c)%q
    G,g=(P(x)-P(y))%q,(P(a)-P(c))%q
    U=(P(a)-P(x))%q
    N=(j*Q(a,c)-r*Q(x,y))%q
    B=((a-x)*Q(c,y)-(c-y)*Q(a,x))%q
    if not ((j-r)%q and U*N*G*B and r): return None
    return ((a-x)*(G-g)*pow((j-r)%q,-1,q)%q,U*N*pow(G*B,-1,q)%q)
assert phases(E0,T0) is not None and phases(E1,T1) is not None
seen=Counter()
for a,r in product(range(q),repeat=2):
    z0=phases(E0,(a,(a-r)%q))
    z1=phases(E1,(a,(a-j0)%q))
    if not (z0 and z1):continue
    H=(z0[0]-z1[0])%q
    V=z0[1]*pow(z1[1],-1,q)%q
    seen[H,V]+=1
assert seen and max(seen.values())<=16
print("mixed-H pole and quartic arithmetic; native roles on exact CRT fixture pass")
