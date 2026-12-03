#!/usr/bin/env python3
"""Relative five-pole receiver: literal old phases, parity of gaps, and limits."""
from fractions import Fraction
from sympy import Symbol, expand, Poly, fraction, cancel

p=101
k=-1
t=1999800
i=(271,1709,1711,71)
j=(1359,236,36,1361)
s=(239,1389,39,1391)
w=(233,1329,33,1331)

def f(x):
    return x**3+k*x

def inv(x):
    assert x%p
    return pow(x,-1,p)

def S(a,b):
    return a*a+a*b+b*b+k

def source_ports(row):
    x,u,y,v=row
    return (x,y),(v,u)

def gap(V):
    return V[0]-V[1]

def score(V):
    return f(V[0])-f(V[1])

def z(P,T):
    x,y=P; a,b=T
    return (a-x)*inv((b-a)+(x-y))%p

def theta(P,T):
    x,y=P;a,b=T
    j=x-y;q=a-b;r=a-x;s=b-y
    G=f(x)-f(y);D=f(a)-f(b);U=f(a)-f(x)
    num=j*S(a,b)-q*S(x,y)
    den=r*S(b,y)-s*S(a,x)
    assert all(v%p for v in (j,q,r,s,j-q,G,D,G-D,U,num,den))
    return U*num*inv(G*den)%p

def native(P,T):
    a,b=source_ports(P);x,y=source_ports(T)
    G,D=score(a)%p,score(x)%p
    assert score(b)%p==G and score(y)%p==D
    return ((G-D)*(z(a,x)-z(b,y))%p,
            -G*inv(D)*theta(a,x)*theta(b,y)%p)

def relative(P0,P1,T):
    a,b=source_ports(P0); c,d=source_ports(P1); x,y=source_ports(T)
    G0,G1,D=score(a)%p,score(c)%p,score(x)%p
    Ad=(G0-D)*z(a,x)-(G1-D)*z(c,x)
    Bd=(G0-D)*z(b,y)-(G1-D)*z(d,y)
    eta=theta(a,x)*inv(theta(c,x))%p
    etaprime=theta(b,y)*inv(theta(d,y))%p
    H0,Q0=native(P0,T); H1,Q1=native(P1,T)
    assert (Ad-Bd)%p==(H0-H1)%p
    assert G0*inv(G1)*eta*etaprime%p==Q0*inv(Q1)%p
    return (Ad-Bd)%p,G0*inv(G1)*eta*etaprime%p

roots=[x for R in (i,j,s,w) for x in R]
assert len(set(roots))==16
for u in (roots,[f(x) for x in roots]):
    signed={min(x%p,-x%p) for x in u}
    assert len(signed)==16 and 0 not in signed
assert all(sum(map(f,r[:2]))-sum(map(f,r[2:]))==t for r in (i,j,s,w))
assert t%p==0 and p%3==2
assert [tuple(gap(port)%p for port in source_ports(r)) for r in (i,j)]==[(75,79),(10,14)]
out=[relative(i,j,T) for T in (s,w)]

# Formal rational theta ratio on a fixed-gap line(V=A-q).
A=Symbol('A')
def theta_line(P,q):
    x,y=P;j=x-y;G=f(x)-f(y); b=A-q
    aa=j*S(A,b)-q*S(x,y)
    bb=(A-x)*S(b,y)-(b-y)*S(A,x)
    return (f(A)-f(x))*aa/(G*bb)
a,b=source_ports(i); c,d=source_ports(j)
for P,P1 in ((a,c),(b,d)):
    j0,j1=gap(P),gap(P1)
    assert j0 and j1 and j0!=j1 and j0+2*j1
    def leading(r):
        m,n=map(lambda x:Poly(x,A),fraction(cancel(r)))
        assert m.degree()==n.degree()
        return Fraction(m.LC(),n.LC())
    at_O=leading(theta_line(P,0)/theta_line(P1,0))
    at_line=leading(theta_line(P,j0)/theta_line(P1,j0))
    assert at_O==Fraction(score(P1),score(P))
    assert at_line==at_O*Fraction(j0+2*j1,3*j1)
    assert at_line!=at_O

# Finite pole degeneration in chart X=1, q=j0.
T,Z,J,k=map(Symbol,['T','Z','J','k'])
Y=1-T*J*Z
assert expand((1-Y**3+k*T*T*(1-Y)*Z*Z-Z**3)
              -Z*(3*T*J-3*T*T*J*J*Z+(T**3*J**3+k*T**3*J-1)*Z**2))==0
print({"actual_relative_labels":out,"formal_line_limits":"checked","pole_jet":"checked"})
