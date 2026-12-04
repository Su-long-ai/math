#!/usr/bin/env python3
"""Exact certificates for the five-root checkerboard B04/B09 eliminant."""
import sympy as S

w,Z,V = S.symbols("w Z V")
def specialization(a0,a1,b0,c0,c1):
    a=(S.Integer(a0),S.Integer(a1))
    b=(S.Integer(b0),w)
    c=(S.Integer(c0),S.Integer(c1))
    j=a[0]-a[1]; k=b[0]-b[1]; r=c[0]-c[1]; s=j*k/r
    d=((Z+s)/2,(Z-s)/2)
    f=lambda x:x**3
    Q=lambda x,y:x*x+x*y+y*y
    g=f(a[0])-f(a[1]); h=f(c[0])-f(c[1])
    def N(U,W):
        x,y=U; a,v=W
        return (f(a)-f(x))*((x-y)*Q(a,v)-(a-v)*Q(x,y))
    def B(U,W):
        x,y=U; a,v=W
        return (a-x)*Q(v,y)-(v-y)*Q(a,x)
    E=S.expand(3*s*Z**2+s**3-4*h)
    L=S.expand(N(a,c)*N(b,d)*B(a,b)*B(c,d)-V*N(a,b)*N(c,d)*B(a,c)*B(b,d))
    G=f(w)-f(b[0])+g
    R=S.resultant(G,S.resultant(E,L,Z),w)
    return S.Poly(R,V)

A=specialization(2,1,6,5,3)
B=specialization(3,1,5,6,4)
assert A.degree()==B.degree()==6
assert A.eval(1)!=0
assert S.gcd(A,B).degree()==0
for j in (1,2,3,4,5,6,7,8,9,10,12,14,18):
    assert S.gcd(A,S.Poly(S.cyclotomic_poly(j,V),V)).degree()==0

# Genuine integer 3-edge paths with original exact levels and one actual hole
# (four graph vertices in the same roles and all twelve witnesses distinct).
from math import gcd
all_roots=set(range(1,65))
f=lambda x:x**3
dif={f(x)-f(y) for x in all_roots for y in all_roots if x!=y}
X0,Y0,X1,Y1=43,20,30,12
inc=[(X0,Y0),(X1,Y0),(X1,Y1)]
words=[(113,29719,[(57,61),(36,33),(39,38)]),
       (107,24824,[(37,46),(18,2),(4,8)])]
incs=[]
for p,t,path in words:
    aa=[X0,Y0,X1,Y1]+[u for c in path for u in c]
    assert len(set(aa))==10 and set(aa)<=all_roots
    powers=[u for x in aa for u in (-x,x)]
    assert len({x%p for x in powers})==len(powers)
    assert len({f(x)%p for x in powers})==len(powers)
    assert t!=0 and t%p==0
    assert t-f(X0)+f(Y1) not in dif
    sc=[f(a)-f(b) for a,b in path]
    assert all(t==f(x)-f(y)+d for (x,y),d in zip(inc,sc))
    incs.append([sc[i+1]-sc[i] for i in (0,1)])
assert incs[0]==incs[1]==[52507,-6272]
assert gcd(words[0][1],words[1][1])==1
assert len({x for _,_,c in words for chord in c for x in chord})==12
print("Two disjoint specialization menus, degree six, no cyclotomic root;",
      "exact same-word path has no common native prime.")

# The physically different graph voltage has a separate elimination certificate.

w_graph,s_graph,V_graph=S.symbols("w_graph s_graph V_graph")
w,s,V=w_graph,s_graph,V_graph
F=lambda x:x**3
Q=lambda x,y:x*x+x*y+y*y
def N(U,W):
 x,y=U; a,v=W
 return (F(a)-F(x))*((x-y)*Q(a,v)-(a-v)*Q(x,y))
def B(U,W):
 x,y=U; a,v=W
 return (a-x)*Q(v,y)-(v-y)*Q(a,x)
def spec(root,sgn):
 a0,a1,b0,c0,c1=map(S.Integer,root)
 a=(a0,a1);b=(b0,w);c=(c0,c1)
 j=a0-a1;k=b0-w;r=c0-c1
 lam=-sgn*(c0-a0)/(j-r)
 x=b0-lam*(k-s);d=(x,x-s)
 g=F(a0)-F(a1); h=F(c0)-F(c1)
 E=S.expand(F(d[0])-F(d[1])-h)
 L=S.expand(N(a,c)*N(b,d)*B(a,b)*B(c,d)-V*N(a,b)*N(c,d)*B(a,c)*B(b,d))
 G=F(w)-F(b0)+g
 return S.Poly(S.resultant(G,S.resultant(E,L,s),w),V)
for sign in (1,-1):
 A=spec((2,1,6,5,3),sign)
 B0=spec((4,1,6,7,5),sign)
 assert A.degree()==B0.degree()==9 and S.gcd(A,B0).degree()==0

opp_only=spec((2,1,6,5,3),0)
assert opp_only.degree()==9 and list(opp_only.as_dict())==[(9,)]
print("Graph-voltage joint polynomial: disjoint degree-nine menus at both signs, opposite-only V^9.")
