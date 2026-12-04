#!/usr/bin/env python3
"""Odd physical role recut, actual graph pole, and genuine CRT alpha=0 fixture."""
from itertools import product
from sympy import expand, symbols, rem
x,w,y,z,k,A,rho,beta,da,dx,dw=symbols('x w y z k A rho beta da dx dw')
P=lambda t:t**3+k*t
assert expand(P(x)+P(-y)-P(-w)-P(z)-(P(x)+P(w)-P(y)-P(z)))==0
r=A+rho*A+beta
score=P(A)+P(rho*A+beta)
num_f=da*A-r*dx+dw
# da is the source gap change, so its value is dx+source w change.
n3=expand(score*num_f.subs(da,dx+dw)).coeff(A,4)
assert rem(n3-2*(dw-rho*dx),rho**3-1,rho)==0
Q=lambda u,v:u*u+u*v+v*v+k
bcoef=expand((A-x)*Q(-beta,-rho*x)-(-beta+rho*x)*Q(A,x)).coeff(x,3)
assert expand(bcoef+rho*(1+rho))==0

p,q,h=47,29,377
R=[(81,194,140,172),(59,253,196,207)]
P=lambda t:t**3
Q=lambda s,t:s*s+s*t+t*t
S=lambda v:P(v[0])+P(v[1])
allroots=sum((list(v) for v in R),[])
for p0 in (p,q):
    assert len({min(z%p0,-z%p0) for z in allroots})==8 and all(z%p0 for z in allroots)
    assert len({P(z)%p0 for z in allroots})==8
assert all(P(x)+P(w)-P(y)-P(z)==h for x,w,y,z in R)
assert h%q==0 and h%p!=0 and {S(r)%p for r in R}=={40}
assert len({S(r)%q for r in R})==2

def score(E):
    return P(E[0])-P(E[1])
def gap(E):
    return E[0]-E[1]
def factors(E,d):
    x,y=E
    a,c=d
    j,r=gap(E),gap(d)
    return [(P(a)-P(x))%q, (j*Q(a,c)-r*Q(x,y))%q,
            ((a-x)*Q(c,y)-(c-y)*Q(a,x))%q]
def actual_cross(E,d):
    x,y=E
    a,c=d
    # Actual B04 edge D=x,C=a,A=c,B=y on both recuts.
    return P(c)-P(y)-P(a)+P(x)
def role(i,j,S=R):
    return [(s[i],s[j]) for s in S]
for i,j in product((0,1),(2,3)):
    E,T=role(i,j)
    assert score(E)!=score(T)
    assert score(E)%q==score(T)%q!=0 and gap(E)%q!=gap(T)%q
    assert all(factors(E,T)) and all(factors(T,E))
    assert actual_cross(E,T)==score(E)-score(T)!=0
signed=[(x,-y,-w,z) for x,w,y,z in R]
unchanged=role(0,3,signed)
newfirst=role(0,2,signed)
a=lambda E,T:(score(T)-score(E))*pow((gap(T)-gap(E))%q,-1,q)%q
assert a(*unchanged)==0 and a(*newfirst)!=0
for E,T in (unchanged,newfirst):
    assert gap(E)%q!=gap(T)%q and all(factors(E,T)) and all(factors(T,E))
    assert actual_cross(E,T)==score(E)-score(T)!=0
assert tuple(map(S,R))==tuple(map(score,newfirst))
assert all(P(x)+P(y)-P(w)-P(z)==h for x,y,w,z in signed)

# Genuine accumulation comparison on a signed recut of a different full
# three-row CRT crop. This tests the common signed target boundary, not
# the specialized alpha=0 supplier.
p,q,h=71,29,6264
R=[(69,299,182,276),(204,300,128,322),(431,556,263,616)]
assert all(P(x)+P(w)-P(y)-P(z)==h for x,w,y,z in R)
assert len({S(r)%q for r in R})==3 and len({S(r)%p for r in R})==1
for port in (0,1):
    gather=lambda R: (R[0],-R[1] if port==0 else R[3])
    E0,E1,T=map(gather,[R[1],R[2],R[0]])
    for E in (E0,E1):
        assert actual_cross(E,T)!=0 and (gap(E)-gap(T))%q
        assert all(factors(E,T))
    assert T[0]==R[0][0]
print("signed physical recut, quadratic leading voltage, live true alpha-zero departure pass")
