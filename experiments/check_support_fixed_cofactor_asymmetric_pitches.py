#!/usr/bin/env python3
"""Typed quadratic cell exactness and literal critical integer identities."""
from collections import defaultdict
from math import gcd,isqrt
import sympy as S

def vp_cap(n,p,h):
    j=0
    while j<h and n%p==0:
        n//=p;j+=1
    return j
for D in [9,16,25,27,32,45,49,54,64,72,75,81,96,100,108,125]:
    fac=list(S.factorint(D).items())
    for kap in [-6,-3,-1,0,1,4]:
        boxes=defaultdict(set);sizes=defaultdict(int)
        m_dict={}
        for x in range(D):
            for y in range(D):
                if (x*x+x*y+y*y+kap)%D:
                    continue
                hs=tuple((vp_cap(2*x+y,p,e//2),vp_cap(x+2*y,p,e//2)) for p,e in fac)
                if hs not in m_dict:
                    dx=dy=1
                    for (p,e),(ha,hc) in zip(fac,hs):
                        dx*=p**(e-ha);dy*=p**(e-hc)
                    assert dx*dx>=D and dy*dy>=D
                    m_dict[hs]=(dx,dy)
                dx,dy=m_dict[hs]
                boxes[hs].add((x%dx,y%dy));sizes[hs]+=1
        for hs,edges in boxes.items():
            dx,dy=m_dict[hs]
            assert sizes[hs]==len(edges)*(D//dx)*(D//dy)
            assert max(sum(x==r for x,y in edges) for r in {x for x,y in edges}) <=2**len(fac)
            assert max(sum(y==r for x,y in edges) for r in {y for x,y in edges}) <=2**len(fac)
            for r,s in edges:
                for x in range(r,D,dx):
                    for y in range(s,D,dy):
                        assert (x*x+x*y+y*y+kap)%D==0
                        assert hs==tuple((vp_cap(2*x+y,p,e//2),vp_cap(x+2*y,p,e//2)) for p,e in fac)

a,b,c,d=9,2,7,6
f=lambda x:x**3+x
t=f(a)+f(b)-f(c)-f(d)
opp=(3,30,21,26)
assert len(set((a,b,c,d)+opp))==8 and f(opp[0])+f(opp[1])-f(opp[2])-f(opp[3])==t
G=f(a)-f(c)
Q1=a*a+a*c+c*c+1;Q2=b*b+b*d+d*d+1
K=12*(a-c)*(a-d)*(b-c)*(b-d)
v=S.Rational(K,G*(G-t))
assert v*Q1*Q2==-12*(a-d)*(b-c)
assert Q1*Q2%v.q==0
z=S.symbols('z')
den,num=S.Poly(v*(z+1)/(G+1),z).clear_denoms(convert=True)
H=int(den);FG=int(num.eval(G))
Df=gcd(FG,H);Da=gcd(Q1,H//Df);Db=H//Df//Da
assert Da*Db*Df==H and Q2%Db==0
assert G%Da==0 and (G-t)%Db==0
assert FG*Q1*Q2==-12*H*(a-d)*(b-c)
print("PASS: separate physical residue pitches including singular prime powers; literal critical disjoint source and exact denominator allocation.")
