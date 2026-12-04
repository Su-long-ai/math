#!/usr/bin/env python3
"""Same actual K2,2 supports exact H rank and every primitive native mixed mode."""
from fractions import Fraction as Fr
from itertools import product
from math import isqrt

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
def clean(x,q,A):
    for f in (lambda z:z,lambda z:z**3):
        if f(x)%q==0 or any(y!=x and (not (f(x)-f(y))%q or not (f(x)+f(y))%q) for y in A):
            return False
    return True



from math import gcd

ER=(((5,178),(312,310)),((17,328),(117,313)))
FR=(((271,181),(277,102)),((235,229),(193,6)))
A=tuple(z for row in (ER+FR) for c in row for z in c)
p,t=71,-6219955
qs=(263,179,401,317)  # corner order 00,01,10,11
corners=list(product(range(2),repeat=2))
assert len(A)==len(set(A))==16 and len(set(qs))==4
assert t%p==0 and all(g(e)-g(i)==t for e,i in ER+FR)
assert prime(p) and all(prime(q) and q!=p for q in qs)
assert all(clean(x,p,A) for x in A)
HH=[H(ER[i],FR[j]) for i,j in corners]
VV=[V(ER[i],FR[j]) for i,j in corners]
for k,(q,(i,j)) in enumerate(zip(qs,corners)):
    assert all(clean(x,q,A) for c in ER[i]+FR[j] for x in c)
    assert val(HH[k],q)<0
    assert all(v==k or val(h,q)>=0 for v,h in enumerate(HH))
det=HH[0]*HH[3]-HH[1]*HH[2]
assert det==Fr(-530913224723249797336766881983783168,275144110857450913590805)
assert all(val(u,p)==0 for u in HH+VV)
hn,vn=[red(u,p) for u in HH],[red(u,p) for u in VV]
assert hn==[64,59,28,23] and vn==[38,42,20,16]
assert (hn[0]+hn[-1]-hn[1]-hn[2])%p==0  # every purely additive minor vanishes
cross=(vn[0]*vn[-1]*pow(vn[1]*vn[2],-1,p))%p
assert cross==44
def order(x,p):
    return next(i for i in range(1,p) if pow(x,i,p)==1)
assert order(cross,p)==p-1
print("p, exact t, four actual H q names:",p,t,qs)
print("exact H determinant:",det)
print("native H and V",hn,vn)
print("zero additive rectangle, V cross",cross,"order",order(cross,p))
# On this genuine 2x2 the ratio of primitive character terms is a primitive
# (p-1)-th root, since the additive rectangle is zero. Check independently
# by exact character exponents, not floating-point small singular values.
gen=next(x for x in range(2,p) if order(x,p)==p-1)
index={pow(gen,i,p):i for i in range(p-1)}
modes=0
for a in range(1,p):
    for b in range(1,p-1):
        if gcd(b,p-1)!=1:
            continue
        assert (a*(hn[0]+hn[-1]-hn[1]-hn[2])*(p-1)
                +p*b*index[cross])%(p*(p-1))!=0
        modes+=1
print("all nonzero-additive by primitive-Mellin determinant checks:",modes)
