#!/usr/bin/env python3
"""Physical rooted H,Q collision (one row), with two true sources separating it."""
from itertools import product

p=101
kappa=-1
t=1999800
source1=(206,1059,6,1061)
source2=(217,1169,17,1171)
target1=(238,1379,1381,38)
target2=(225,1249,1251,25)

def f(x):
    return x**3+kappa*x

def sec(a,b):
    return a*a+a*b+b*b+kappa

def inv(a):
    assert a%p
    return pow(a,-1,p)

def theta(P,T):
    x,y=P; A,V=T
    j=x-y; q=A-V; r=A-x; s=V-y
    G=f(x)-f(y); D=f(A)-f(V); U=f(A)-f(x)
    aa=j*sec(A,V)-q*sec(x,y)
    bb=r*sec(V,y)-s*sec(A,x)
    assert all(z%p for z in (j,q,r,s,j-q,G,D,G-D,U,aa,bb))
    return U*aa*inv(G*bb)%p

def parts(row):
    x,u,y,v=row
    return (x,y),(v,u)

def directed(r,s):
    P,Q=parts(r); A,B=parts(s)
    G=(f(P[0])-f(P[1]))%p
    D=(f(A[0])-f(A[1]))%p
    assert (f(Q[0])-f(Q[1]))%p==G
    assert (f(B[0])-f(B[1]))%p==D
    def Z(P,A):
        x,y=P;a,b=A
        return (a-x)*inv((b-y)-(a-x))%p
    H=(G-D)*(Z(P,A)-Z(Q,B))%p
    w=-G*inv(D)*theta(P,A)*theta(Q,B)%p
    return H,w,D

rows=(source1,source2,target1,target2)
assert all(f(x)+f(u)-f(y)-f(v)==t for x,u,y,v in rows)
assert t%p==0 and p%3==2
actual_roots=[x for row in rows for x in row]
for vals in (actual_roots,[f(x) for x in actual_roots]):
    reduced={min(x%p,-x%p) for x in vals}
    assert len(reduced)==16 and 0 not in reduced

received=[]
for i,s in product((source1,source2),(target1,target2)):
    H,Q,D=directed(i,s)
    revH,revQ,_=directed(s,i)
    assert (revH,revQ)==(-H%p,Q)
    received.append((H,Q))
assert received==[(17,26),(17,26),(7,64),(100,5)]

# Evaluate the two possible primitive-ray critical exceptions in F_(p^2).
# Represent a+b lambda, lambda^2=-lambda-1.
def add(u,v):
    return ((u[0]+v[0])%p,(u[1]+v[1])%p)
def neg(u):
    return (-u[0]%p,-u[1]%p)
def sub(u,v):
    return add(u,neg(v))
def mul(u,v):
    return ((u[0]*v[0]-u[1]*v[1])%p,
            (u[0]*v[1]+u[1]*v[0]-u[1]*v[1])%p)
def F(a):
    return (a%p,0)
one=F(1)
zero=F(0)
def power(u,e):
    out=one
    while e:
        if e&1:
            out=mul(out,u)
        u=mul(u,u)
        e//=2
    return out
def div(u,v):
    assert v!=zero
    return mul(u,power(v,p*p-2))

exceptions=[]
for lam in ((0,1),power((0,1),2)):
    def L(s,port):
        a,b=parts(s)[port]
        return sub(F(b),mul(lam,F(a)))
    ci,di=L(source1,0),L(source1,1)
    cj,dj=L(source2,0),L(source2,1)
    mu=div(sub(di,dj),sub(ci,cj))
    assert power(mu,3)!=one
    beta=div(mul(power(mu,2),sub(mul(mu,ci),di)),sub(power(mu,3),one))
    assert beta!=zero
    (x,y),(v,u)=parts(source1)
    G=f(x)-f(y); J=x-y; J2=v-u
    # Inert privacy makes the lambda*d coefficient genuinely non-rational.
    assert mul(lam,di)[1]!=0
    left=sub(one,div(mul(mul(lam,F(J*J)),beta),F(G)))
    right=sub(one,div(mul(mul(lam,F(J2*J2)),beta),mul(power(mu,2),F(G))))
    qlim=mul(div(mul(mu,F(G)),
                  mul(mul(F(3*J*J2),power(lam,4)),beta)),mul(left,right))
    assert qlim!=F(26)
    exceptions.append(qlim)
print({"one_source_equal":received[:2],"second_source_breaks":received[2:],
       "primitive_ray_exception_values":exceptions})
