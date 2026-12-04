#!/usr/bin/env python3
"""Real hidden odd head-score prime; distinct V-zero places and C parities."""
from fractions import Fraction as Fr
from itertools import product
from math import isqrt

E1=((165,127),(177,6))
E2=((3,78),(145,75))
B=((65,158),(15,83))
L=((129,55),(172,19))
R=(E1,E2,B,L)
A=sum((sum(z,()) for z in R),())
old=(3359,1039,25411,1721)
qh=(113,131,149,167)
qv=(479,839)
marks=qh+qv
assert len(set(marks+old))==10 and len(A)==len(set(A))==16
def g(e): return e[0]**3-e[1]**3
def gap(e): return e[0]-e[1]
def Q(x,y): return x*x+x*y+y*y
def K(e): return Fr(Q(*e),gap(e))
def N(a,b): return gap(a)*Q(*b)-gap(b)*Q(*a)
def D(a,b):
    x,y=a;u,v=b
    return (u-x)*Q(v,y)-(v-y)*Q(u,x)
def phi(a,b): return Fr((b[0]**3-a[0]**3)*N(a,b),D(a,b))
def H(E,F):
    e,i=E;c,d=F
    j,k,r,s=map(gap,(e,i,c,d))
    t,de=g(e)-g(i),g(e)-g(c)
    assert t==g(c)-g(d)
    return de*(Fr(r,j-r)+Fr(k,k-s))-t*(Fr(k,j-k)+Fr(r,r-s))
def V(E,F):
    e,i=E;c,d=F
    return phi(e,c)*phi(i,d)/(phi(e,i)*phi(c,d))
def val(x,p):
    x=Fr(x)
    if not x:
        return None
    def n(z):
        k=0
        while z%p==0:
            z//=p;k+=1
        return k
    return n(x.numerator)-n(x.denominator)
def red(z,p):
    z=Fr(z)
    return z.numerator*pow(z.denominator,-1,p)%p
def prime(p):
    return p>1 and all(p%d for d in range(2,isqrt(p)+1))
def clean(x,q):
    for f in (lambda z:z,lambda z:z**3):
        if f(x)%q==0 or any(y!=x and (not (f(x)-f(y))%q or not (f(x)+f(y))%q) for y in A):
            return False
    return True

edges=((0,1),(0,2),(3,1),(3,2),(0,3),(1,2))
hh,vv=[],[]
for a,b in edges:
    ha,va=H(R[a],R[b]),V(R[a],R[b])
    assert val(va,old[a])<0 and val(va,old[b])<0
    assert all(clean(x,old[a]) for x in sum(R[a],()))
    assert all(clean(x,old[b]) for x in sum(R[b],()))
    hh.append(ha);vv.append(va)
for j,((a,b),q) in enumerate(zip(edges,marks)):
    assert all(clean(x,q) for x in sum(R[a]+R[b],()))
    for i,(ha,va) in enumerate(zip(hh,vv)):
        if i!=j:
            assert val(va,q)==0 and val(ha,q)>=0
        elif i<4:
            assert val(ha,q)==-1 and val(va,q)==0
        else:
            assert val(ha,q)==0 and val(va,q)>0
Hd=hh[0]-hh[1]-hh[2]+hh[3]
Vd=vv[4]*vv[5]/(vv[3]*vv[0])
Dstar=Hd.denominator*abs(Vd.numerator)*Vd.denominator
Dplus=Dstar*vv[4].denominator   # true own-curvature marker E1, unbalanced only here
assert all(Hd.denominator%p==0 for p in qh)
assert all(Vd.numerator%p==0 for p in qv)


lower=tuple(e[1] for e in R)
upper=tuple(e[0] for e in R)

def head(e,c):return c[0]**3-e[0]**3
def face(fun,Z):
    a,b,c,d=Z
    return fun(a,d)*fun(b,c)/(fun(d,c)*fun(a,b))
def headratio(Z):
    return face(lambda e,c:Fr(head(e,c)),Z)

C=headratio(lower)
lowV=face(phi,lower);upV=face(phi,upper)
assert Vd==lowV*upV
p=61
assert C==Fr(99358894375,906816709456)
assert val(C,p)==-1 and val(lowV,p)==val(upV,p)==val(Hd,p)==0
assert Dstar%p==51
assert all((g(upper[i])-g(upper[j]))%p for i in range(4) for j in range(i))
a,b,c,d=lower
edges=((a,d),(b,c),(d,c),(a,b))
report=[[val(v,p) for v in [head(e,f),N(e,f),D(e,f),phi(e,f)]] for e,f in edges]
assert report==[[0,1,0,1],[0,0,0,0],[0,0,0,0],[1,0,0,1]],report
print("t=-3101275, same true marked K4; hidden 61",report,"D* mod 61",Dstar%p)

# Fixed actual a,a3, and score of d=a4: literal geometric chord curve.
# A good finite-field specialization verifies existence of two smooth
# characteristic-zero algebraic places, not two new actual integer roots.
p=73
S,J=g(a),g(d); x=a[0]
assert (S,J)==(5545017,5081589)
h=(31,33)       # same head residue, simple head-score zero
k=(51,50)       # curvature zero with r,s simple units
assert h[0]==x%p and x%p and 3*h[1]**2%p
assert (g(h)-J)%p==0 and (g(k)-J)%p==0 and (S-J)%p
assert all(v%p for v in (gap(h),N(a,h),D(a,h),N(h,c),D(h,c),head(h,c)))
assert not N(a,k)%p
assert all(v%p for v in (gap(k),sum(k),S,J,head(a,k),D(a,k),N(k,c),D(k,c),head(k,c)))
print("score",J,"mod 73 simple head/curvature places",h,k)
