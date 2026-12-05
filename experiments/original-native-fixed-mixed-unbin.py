"""Regression for the same-native-prime nominated mixed unbinning lemma."""
from fractions import Fraction as Q
from itertools import product
from cmath import exp
from math import pi, isqrt

f=lambda x:x**3
tr=lambda E:(E[0],E[2],E[1],E[3])
def level(E):
    x,y,u,v=E
    return f(x)-f(y)-f(u)+f(v)
def labels(E):
    x,y,u,v=E
    return x-y,u-v,f(x)-f(y),f(y)+f(u)
def phi(x,y,u,v):
    q=lambda a,b:a*a+a*b+b*b
    N=(x-y)*q(u,v)-(u-v)*q(x,y)
    D=(u-x)*q(v,y)-(v-y)*q(u,x)
    assert N and D and u!=x
    return Q((f(u)-f(x))*N,D)
def compound(E,F):
    X={(i,j,k):row[i+2*j] for k,row in enumerate((E,tr(F)))
       for i,j in product(range(2),repeat=2)}
    def face(a,b,c,h):
        def get(i,j):
            z=[0]*3;z[a]=i;z[b]=j;z[c]=h
            return X[tuple(z)]
        return phi(get(0,0),get(1,0),get(0,1),get(1,1))
    V=Q(1)
    for a,b,c in [(0,1,2),(1,2,0),(2,0,1)]:
        V*=face(a,c,b,0)*face(a,c,b,1)/(face(a,b,c,0)*face(a,b,c,1))
    s=lambda z:f(X[z])
    J=(s((1,1,0))-s((1,0,0)))*(s((1,1,0))-s((0,1,0)))*(s((1,0,1))-s((0,0,1)))*(s((0,1,1))-s((0,0,1)))
    return V/J
def leg(q,p):
    a,b=q.numerator,q.denominator
    assert a and b
    while a%p==0:a//=p
    while b%p==0:b//=p
    v=pow(a*pow(b,-1,p)%p,(p-1)//2,p)
    return 1 if v==1 else -1
def res(q,p):
    return q.numerator*pow(q.denominator,-1,p)%p
E=(8,19,29,12);F=(1,33,22,26);p=7
assert len(set(E+F))==8 and level(E)==level(F)==-29008
assert level(E)%p==0
for x,y,u,v in (E,F):
    assert (x%p,y%p,u%p,v%p)==(1,5,1,5)
    assert tuple(f(z)%p for z in (x,y,u,v))==(1,6,1,6)
j,k,g,S=labels(E);r,s,G,T=labels(tr(F))
lam=(g-G)*pow(j-r,-1,p)%p
H=Q((g-G)*(j*k-r*s),(j-r)*(k-s))
assert lam==3 and H==-1720
assert (j-k-r+s)%p==(S-T)%p==(g-lam*j-G+lam*r)%p==0
assert (res(H,p)-lam*(k+r))%p==0
D=(f(F[2])-f(E[1]))*(f(F[1])-f(E[2]))
q=compound(E,F)
sq=q/D
assert sq>0 and isqrt(sq.numerator)**2==sq.numerator and isqrt(sq.denominator)**2==sq.denominator
assert leg(q,p)==-1
# Include all genuine whole-product edges, extending exact holes by the
# cross-score character, as in the proof. Use unequal positive row weights.
rows=[E,F];weights=[2,3];edges=[]
for (i,e),(l,v0) in product(enumerate(rows),repeat=2):
    v=tr(v0)
    j,k,g,S=labels(e);r,s,G,T=labels(v)
    assert (j-r)*(k-s)*(g-G)%p
    H=Q((g-G)*(j*k-r*s),(j-r)*(k-s))
    D=(f(v0[2])-f(e[1]))*(f(v0[1])-f(e[2]))
    assert D%p
    edges.append(((j-k-r+s)%p,(g-lam*j-G+lam*r)%p,(S-T)%p,
                  (res(H,p)-lam*(k+r))%p,-leg(Q(D),p),weights[i]*weights[l]))
W=sum(w for a,b,c,d,z,w in edges if a==b==c==0)
scores=[sum(w*z*exp(2j*pi*(d+A*a+B*b+C*c)/p) for a,b,c,d,z,w in edges)
        for A,B,C in product(range(p),repeat=3)]
assert abs(sum(scores)/p**3-W)<1e-8 and max(x.real for x in scores)>=W-1e-8
print("Physical cube squareclass, nominated frequency, and weighted three-slot unbinning verified.")

# Nontrivial three-row physical product: p=11, t=1232, unequal weights,
# selected mass 25 out of 100. Every off-bin edge is actually evaluated.
p=11;rows=[(5,2,6,11),(38,24,50,44),(71,112,126,145)];weights=[2,3,5]
E,F=rows[:2];lam=8
assert all(level(e)==1232 for e in rows) and 1232%p==0
for x,y,u,v in rows:
    assert x%p in (5,6,7) and u%p in (5,6,7) and y%p in (0,1,2) and v%p in (0,1,2)
    assert (7*f(x)+1)%p in (5,6,7) and (7*f(u)+1)%p in (5,6,7)
    assert (7*f(y)+1)%p in (0,1,2) and (7*f(v)+1)%p in (0,1,2)
assert len(set(E+F))==8 and leg(compound(E,F),p)==-1
edges=[]
for (i,e),(l,v0) in product(enumerate(rows),repeat=2):
    v=tr(v0);j,k,g,S=labels(e);r,s,G,T=labels(v)
    assert (j-r)*(k-s)*(g-G)%p
    H=Q((g-G)*(j*k-r*s),(j-r)*(k-s))
    D=(f(v0[2])-f(e[1]))*(f(v0[1])-f(e[2]))
    assert D%p
    edges.append(((j-k-r+s)%p,(g-lam*j-G+lam*r)%p,(S-T)%p,
                  (res(H,p)-lam*(k+r))%p,-leg(Q(D),p),weights[i]*weights[l]))
W=sum(w for a,b,c,d,z,w in edges if a==b==c==0)
scores=[sum(w*z*exp(2j*pi*(d+A*a+B*b+C*c)/p) for a,b,c,d,z,w in edges)
        for A,B,C in product(range(p),repeat=3)]
assert W==25<sum(weights)**2
assert abs(sum(scores)/p**3-W)<1e-8 and max(x.real for x in scores)>=W-1e-8
print("Nontrivial physical three-row product: selected weight 25/100; all 1331 Fourier coefficients checked.")
