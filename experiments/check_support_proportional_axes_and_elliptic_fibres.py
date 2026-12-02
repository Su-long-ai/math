#!/usr/bin/env python3
"""Exact regression for the coherent two-axis lattice note. No dependencies."""
from functools import reduce
from itertools import combinations
from math import gcd

P = (1, 0, 0, 2)
K = 22208
def trim(a):
    a = list(a)
    while a and not a[-1]:
        a.pop()
    return a
def add(a,b):
    return trim([(a[i] if i < len(a) else 0) + (b[i] if i < len(b) else 0)
                 for i in range(max(len(a),len(b)))])
def scale(a,c):
    return trim([c*v for v in a])
def sub(a,b):
    return add(a,scale(b,-1))
def mul(a,b):
    if not a or not b:
        return []
    c = [0]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b):
            c[i+j] += x*y
    return trim(c)
def power(a,k):
    return reduce(mul,[a]*k,[1])
def value(a,z):
    return reduce(lambda v,c:v*z+c,reversed(a),0)
def primitive(a):
    return [i//reduce(gcd,a,0) for i in a]
def gcd_mod(a,b,p):
    a,b = trim([x%p for x in a]),trim([x%p for x in b])
    while b:
        while len(a)>=len(b):
            a = trim([x%p for x in sub(a,[0]*(len(a)-len(b))+scale(b,a[-1]*pow(b[-1],-1,p)))])
        a,b = b,a
    return [x*pow(a[-1],-1,p)%p for x in a]
def psum(ps):
    return reduce(add,ps,[])
def det(A):
    return A[0]*A[3]-A[1]*A[2]
def axes(A,B):
    E=[a**3-b**3 for a,b in zip(A,B)]
    assert sum(E)==0
    return E[0]+E[2], E[0]+E[1]
def frozen(A,B,l=7):
    assert min(A+B)>0 and len(set(A+B))==8
    assert sum(A)!=sum(B)
    for k in (1,2,3):
        assert not ({a**k+b**k for a,b in combinations(A,2)}
                    & {a**k+b**k for a,b in combinations(B,2)})
    if l:
        cubes={i**3%l for i in range(l)}
        assert all(sum(i**3 for i in S[:3])%l not in cubes for S in (A,B))
    else:
        M=max(A+B)
        cubes={i**3 for i in range(1,M+1)}
        assert all(sum(i**3 for i in S[:3]) not in cubes for S in (A,B))
def markings(A,B,p,q,beta,alpha):
    t,u=axes(A,B)
    assert t and u and t%p==0 and u%q==0 and t%q and u%p
    for S in (A,B):
        assert S[1]%p == beta*S[0]%p and S[3]%p == beta*S[2]%p
        assert S[2]%q == alpha*S[0]%q and S[3]%q == alpha*S[1]%q
        D=det(S)
        assert D and D%(p*q)==0
    for prime in (p,q):
        for k in (2,3):
            R=[a**k%prime for a in A+B]
            assert 0 not in R and len(set(R))==8
    return t,u
def mixed(A,B,C,D,p,q,S):
    y,z,x,w=S
    N=(B*x-A*y,D*z-C*y,B*D*w-A*D*z-B*C*x+A*C*y)
    assert all(a%b==0 for a,b in zip(N,(q,p,p*q)))
    k,e,j=(a//b for a,b in zip(N,(q,p,p*q)))
    assert B*D*det(S)==p*q*(y*j-k*e)
    return (k,e,j)

X=(304,171,158,339); Y=(278,234,283,267)
t,u=markings(X,Y,23,29,2,3)
frozen(X,Y,l=0)
assert (t,u,det(X),det(Y))==(-12111363,-1203181,76038,8004)
assert gcd(t,u)==1
for H in (X,Y):
    mixed(3,1,2,1,23,29,H)

# Integer polynomial profiles. The two off-diagonal pairs interchange at 0,1.
L=mul([0,-1,1],scale([128823,-25264,25264],3))
VX=([12*K],[3*K//4,-3*K//4,K],[K,-5*K//4,K],[K//16])
VY=([10*K],[5*K//8,59*K//8,K],[9*K,-75*K//8,K],[9*K//16])
X=tuple(add(v,scale(L,p)) for v,p in zip(VX,P))
Y=tuple(add(v,scale(L,p)) for v,p in zip(VY,P))
E=[sub(power(a,3),power(b,3)) for a,b in zip(X,Y)]
assert not psum(E)
T,U=add(E[0],E[2]),add(E[0],E[1])
# Any fixed prime retaining the two primitive degrees certifies the resultant is nonzero.
assert len(T)==len(U)==9
PrT,PrU=primitive(T),primitive(U)
assert PrT[-1]%5 and PrU[-1]%5 and gcd_mod(PrT,PrU,5)==[1]
assert all(f and f[-1]>0 for f in X+Y)
assert len(set(map(tuple,X+Y)))==8
assert all(sub(add(power(X[i],k),power(X[j],k)),add(power(Y[v],k),power(Y[w],k)))
           for k in (1,2,3) for i,j in combinations(range(4),2) for v,w in combinations(range(4),2))
assert sub(psum(X),psum(Y))
assert all(sub(mul(S[0],S[3]),mul(S[1],S[2])) for S in (X,Y))
for p,q in ((10007,10037),(20011,20021),(40009,40031)):
    z=p*(pow(p,-1,q)%q)
    z += p*q*((4-z)*pow(p*q,-1,7)%7+7)
    A=tuple(value(v,z) for v in X); B=tuple(value(v,z) for v in Y)
    t,u=markings(A,B,p,q,pow(16,-1,p),pow(16,-1,q))
    frozen(A,B)
    for S in (A,B):
        mixed(1,16,1,16,p,q,S)
    assert t==value(T,z) and u==value(U,z)

# Two fixed-C banks at critical height: samples certify exact predicates, while the
# note proves asymptotic cardinality by distinct monotone ranges and nonconstant polynomials.
L0=701; K0=117*111; m=2*K0*L0**2
def bank(c0,d0,r0,r1):
    s=c0+d0
    for z in range((r0*L0+99)//100,(r1*L0)//100+1):
        if z%7: continue
        W=s*K0*L0*z
        A=(c0*c0+d0*d0)*m//s-s*K0*z*z
        yield (A+W,A-W,c0*m-A,d0*m-A)
B0=list(bank(61,56,22,23)); B1=list(bank(69,42,56,57))
assert B0 and B1 and all(sum(v**3 for v in S)==402597*m**3 for S in B0+B1)
assert len(set(v for S in B0+B1 for v in S))==4*(len(B0)+len(B1))
assert all(sum(v**3 for v in S[:3])%7==5 for S in B0+B1)
print("OK: mixed carry, finite and polynomial-height primitive coherent fixtures, and exact critical fixed-C banks.")
