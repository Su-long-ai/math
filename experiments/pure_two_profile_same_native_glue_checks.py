#!/usr/bin/env python3
"""Exact symbolic and numeric verification of a pure same-r glue."""
from itertools import combinations
import sympy as s

T,W=s.symbols("T W")
X=(12*T-7140*W,T+28070*W,3*T-20790*W)
Y=(12*T-9660*W,T+16730*W,3*T+20790*W)
XX=(12*T-7140*W,T+25119*W,3*T-19458*W)
YY=(12*T-9462*W,T-2745*W,3*T+20790*W)
L=(X[2],X[1],YY[0],YY[1])
R=(XX[2],XX[1],Y[0],Y[1])
assert (X[0],Y[2])==(XX[0],YY[2])
for A,B in [(X,Y),(XX,YY)]:
    assert s.expand(sum(a**3-b**3 for a,b in zip(A,B)))==0
assert s.expand(sum(X)-sum(Y))==-27720*W
assert s.expand(sum(XX)-sum(YY))==-10062*W
assert s.expand(sum(L)-sum(R))==-17658*W
assert s.expand((X[2]-Y[2])*(YY[0]-XX[0])-(XX[2]-YY[2])*(Y[0]-X[0]))==-4876200*W**2
for k in (1,2):
    assert all(s.expand(a**k+b**k-c**k-d**k)!=0
               for a,b in combinations(L,2) for c,d in combinations(R,2))
cube19={j**3%19 for j in range(19)}
for side in (L,R):
    assert all(int(sum(z.subs({T:0,W:1})**3 for z in t))%19 not in cube19
               for t in combinations(side,3))

p,r=7,17
WW=next(w for w in range(p*r*r, p*r*r*200, p*r*r)
        if w%19==1 and w%p**2 and w%r**3)
TT=next(t for t in range(10**5*WW,10**5*WW+2000)
        if t%19==0 and t%r and t%p==0 and (t//p-WW//p)%p==0)
pe=lambda z:int(z.subs({T:TT,W:WW}))
x,u=pe(X[0]),pe(Y[2])
assert x**3%r not in (u**3%r,(-u**3)%r)
res=[]
vals=[]
cof=[]
for A,B in [(X,Y),(XX,YY)]:
    y,c,v,d=map(pe,(B[0],A[2],A[1],B[1]))
    assert len({x,u,y,c,v,d})==6 and min(x,u,y,c,v,d)>0
    D=x**3-u**3
    V=v**3-d**3
    assert y**3+d**3-c**3-v**3==D!=0
    assert all(g%r**2==0 and g%r**3 for g in (y-x,c-u,v-d,V))
    assert all(g%p==0 and g%p**2 for g in (x-u,y-v,c-d))
    assert len({3*z*z%r for z in (x,u,v)})==3 and all(z%r for z in (x,u,v))
    res.append((y-c)*(y-v)*(d-c)*(d-v))
    vals.append(V)
    cof.append(4*V//(v-d))
assert res[0]!=res[1] and all(res)
assert (cof[0]-cof[1])%r**2==0 and (cof[0]-cof[1])%r**3
assert (vals[0]-vals[1])%r**3==0 and (vals[0]-vals[1])%r**4
left,right=tuple(map(pe,L)),tuple(map(pe,R))
assert len(set(left+right+(x,u)))==10
assert sum(z**3 for z in left)==sum(z**3 for z in right)
for k in (1,2):
    assert {a**k+b**k for a,b in combinations(left,2)}.isdisjoint(
        c**k+d**k for c,d in combinations(right,2))
print("PASS: pure same-native glue survives owner-sign, ordinary and determinant cuts")
print("finite (T,W,p,r):", TT,WW,p,r)
