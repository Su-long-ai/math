#!/usr/bin/env python3
"""Literal rectangle/cycle scores, two-hole division and winding."""
from collections import defaultdict

B,C,x0,k=121,169,200,47
f=lambda x:x**3+k*x
X=lambda u,v:x0+B*u+C*v

def rectangle(w,a,b):
    roots=(w+B*a,w+C*b,w+B*a+C*b)
    h1,h2,h3=roots
    p=a*b
    t=h1+h2
    assert f(w)+f(h3)-f(h1)-f(h2)==3*B*C*p*t
    assert w*w+h3*h3-h1*h1-h2*h2==2*B*C*p
    return roots,p,t

def check(a1,b1,a2,b2,u1,v1,u2,v2,zero_E=False,zero_all=False):
    w1,w2=X(u1,v1),X(u2,v2)
    R,p1,t1=rectangle(w1,a1,b1)
    S,p2,t2=rectangle(w2,a2,b2)
    assert min(R+S)>0 and len(set(R+S))==6
    P,K=p1+p2,p1*t1+p2*t2
    E=a1*K-P*(a1*(2*w1+B*a1)+C*P)
    assert (E==0)==zero_E and E%p2==0
    if zero_E:
        assert a1*(t2-t1)==C*P
    if zero_all:
        assert (P,K)==(0,0)
        da,db=a2-a1,b2-b1
        assert da and db and (2*a1+da)*(2*b1+db)==-da*db
    return R,S,P,K

R,S,P,K=check(4,3,2,4,0,0,1,2,zero_E=True)
check(4,3,2,5,0,0,1,2)
check(3,-3,-1,-9,10,10,12,13,zero_E=True,zero_all=True)

# Exceptional apparent line: a_2=-a_1 and two true corner repetitions.
w1,w2=X(0,0),X(3,2)
score=set()
for b1 in (3,4,5):
    R0,p1,t1=rectangle(w1,3,b1)
    S0,p2,t2=rectangle(w2,-3,b1-2)
    assert len(set(R0+S0))==4
    score.add((p1+p2,p1*t1+p2*t2))
assert len(score)==1

# A true C10, with its two separated same-parity triples as above.
u=(2,4,0,3,1)
v=(0,3,2,6,1)
vertices=[pt for i in range(5) for pt in ((u[i],v[i]),(u[(i+1)%5],v[i]))]
values=[X(*xy) for xy in vertices]
assert len(set(values))==10
assert set(values[i] for i in (1,2,3))==set(R)
assert set(values[i] for i in (5,6,7))==set(S)
known=(0,4,8,9)
w1,w2=X(0,0),X(1,2)
for f0,factor,target in ((f,3*B*C,K),(lambda z:z*z,2*B*C,P)):
    total=sum((-1)**i*f0(x) for i,x in enumerate(values))
    assert total-sum((-1)**i*f0(values[i]) for i in known)+f0(w1)+f0(w2)==factor*target

# Green: exact doubling avoids fractions at cell midpoints.
winding=defaultdict(int)
edges=list(zip(vertices,vertices[1:]+vertices[:1]))
for i in range(min(u),max(u)):
    for j in range(min(v),max(v)):
        # Ray to +infinity across vertical sides; upward is positive.
        for (a,b),(c,d) in edges:
            if a==c and a>i and min(b,d)<=j<max(b,d):
                winding[i,j]+=1 if d>b else -1
S2=sum((-1)**i*x*x for i,x in enumerate(values))
S3=sum((-1)**i*f(x) for i,x in enumerate(values))
assert S2==2*B*C*sum(winding.values())
assert S3==3*B*C*sum((2*X(i,j)+B+C)*w for (i,j),w in winding.items())
print("PASS: exact two-hole divisor regimes and signed winding")
