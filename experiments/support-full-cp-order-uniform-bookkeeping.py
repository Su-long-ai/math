"""Bookkeeping checks for the order-uniform literal word (not a cohomology test)."""
from fractions import Fraction
from math import gcd

def partitions(n,k=0):
    if n==0:
        yield ()
    else:
        for j in range(k+1):
            for t in partitions(n-1,max(k,j+1)):
                yield (j,)+t

count=0
for t in partitions(8):
    width=max(t)+1
    e=[0]*width
    for j,c in enumerate(t):
        e[c]+=1 if j<4 else -1
    for order in range(2,21):
        active=sum(d%order!=0 for d in e)
        assert active!=1
        if active<4: assert 8-width>=2
        if active==0: assert 8-width>=4
        count+=1

f=lambda a:a**3+a
Q=lambda a,b:a*a+a*b+b*b+1
def nd(x,y,a,b):
    return ((x-y)*Q(a,b)-(a-b)*Q(x,y),(a-x)*Q(b,y)-(b-y)*Q(a,x))
def phi(x,y,a,b):
    n,d=nd(x,y,a,b)
    return Fraction((f(a)-f(x))*n,d)

E=(17,25,33,38); F=(47,15,125,123)
x,y,u,v=E; a,b,c,d=F
assert f(x)-f(y)-f(u)+f(v)==f(a)-f(b)-f(c)+f(d)==8220
V=phi(x,y,a,b)*phi(u,v,c,d)/(phi(*E)*phi(*F))
B=(f(a)-f(x))/phi(*E)
N,D=nd(a,b,x,y)
W=Fraction(N,D)
assert V==B*W*phi(u,v,c,d)/phi(*F)
def mod(r,p):
    r=Fraction(r)
    return r.numerator*pow(r.denominator,-1,p)%p
orders=0
for p in (137,139):
    g=next(g for g in range(2,p) if len({pow(g,j,p) for j in range(p-1)})==p-1)
    logs={pow(g,j,p):j for j in range(p-1)}
    terms=(B,W,phi(u,v,c,d),1/phi(*F))
    for h in range(2,p):
        if (p-1)%h: continue
        assert (sum(logs[mod(w,p)] for w in terms)-logs[mod(V,p)])%h==0
        orders+=1
assert count==4140*19 and orders>=10
print("balanced residue partitions/order checks and actual literal phase orders:",count,orders)
