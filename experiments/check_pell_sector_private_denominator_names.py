#!/usr/bin/env python3
"""Exact Pell-sector five-prefix countermodel. Requires sympy for polynomial checks."""
from itertools import combinations, permutations
from functools import reduce
from math import gcd, prod, isqrt
import json
import sympy as sp

def family(e,z):
    # Integer formula for 62*(J +/- h) and 124*C, with b=11*e/62.
    L=372*z**4-66*e*z**3-372*z*z+33*e*z+62
    h=62*z-11*e
    return -L-h,-L+h,-2*((62*z-11*e)*(3*z*z-2)-11*e)

def notation(e,w,x,u):
    ax,bx,cx=family(e,x)
    au,bu,cu=family(e,u)
    return [20*e+31*w,20*e-31*w,ax,au,bx,cx,bu,cu]

K=[(i,j) for i in (0,1,2,3) for j in (4,5,6,7)]
EDGES=list(combinations(range(8),2))
FIXED={0,1,2,4,5}
E,W=22,4
assert E*E-30*W*W==4
d=363*E*E+3844
f=lambda z:z**3-d*z
q=lambda x,y:x*x+x*y+y*y-d
rho=lambda z:3*z*z-d
sigma=lambda z:3*z*z-4*d
x,u=sp.symbols('x u')
rx,ry=notation(E,W,x,u)[:2]
assert f(rx)+f(ry)==2*f(22*E)
e_generic=sp.symbols('e_generic')
a0,b0,c0=family(e_generic,u)
Fgeneric=lambda z:z**3-(363*e_generic**2+3844)*z
assert sp.expand(Fgeneric(a0)-Fgeneric(b0)-Fgeneric(c0)+Fgeneric(22*e_generic))==0
a,b,c=family(E,u)
assert sp.expand(f(a)-f(b)-f(c)+f(22*E))==0
assert sp.expand(family(E,x)[0]-family(E,x)[1]-22*E+124*x)==0

def pdeg(z,v):
    return sp.Poly(z,v,domain=sp.QQ)

def coprime(P,Q,v):
    return sp.gcd(pdeg(P,v),pdeg(Q,v)).degree()==0

tests=0
for i,j in K:
    is_fixed=i in FIXED and j in FIXED
    v=x if is_fixed else u
    R=notation(E,W,x,19) if is_fixed else notation(E,W,19,u)
    F=q(R[i],R[j])
    for a,b in EDGES:
        both_fixed=a in FIXED and b in FIXED
        if both_fixed!=is_fixed: continue
        Z=R[a]-R[b] if (i,j)==(a,b) else f(R[a])-f(R[b])
        assert coprime(F,Z,v),(i,j,a,b)
        tests+=1
    for a in (i,j):
        assert coprime(F,rho(R[a]),v)
        tests+=1

critical=0
for a,b in permutations(family(E,u),2):
    assert coprime(a,b,u)
    assert coprime(rho(a),rho(b),u)
    assert coprime(rho(a),sigma(b),u)
    critical+=3
e,w=sp.symbols('E w')
D=363*e*e+3844
R,S=20*e+31*w,20*e-31*w
for a,b in [(R,S),(S,R)]:
    for multiplier in [1,4]:
        assert list(sp.groebner([e*e-30*w*w-4,3*a*a-D,3*b*b-multiplier*D],w,e))==[1]
        critical+=1

def clean(x,y):
    while (g:=gcd(x,y))>1: x//=g
    return x

out=[]
e,w=2,0
while e<120**4:
    e,w=11*e+60*w,2*e+11*w
for _ in range(3):
    U=isqrt(isqrt(e))
    x=10*U+1
    assert U>=120 and e*e-30*w*w==4
    d=363*e*e+3844
    accepted=[]; minimum=None; worst=1; first=None
    DenHS=set();DenVS=set();Can3=set();Can4=set()
    for u in range(U,2*U+1):
        values=notation(e,w,x,u)
        R,S,ax,au,bx,cx,bu,cu=values
        assert len(set(values))==8 and all(z>0 and 3*z*z>d for z in values)
        assert min(abs(values[i]-values[j]) for i,j in EDGES)>e//10
        t=f(R)+f(S)-f(bx)-f(cx)
        assert t!=0 and t==f(bu)+f(cu)-f(ax)-f(au)
        dif=[f(values[i])-f(values[j]) for i,j in EDGES]
        assert all(dif)
        M=max(values)
        packets={}
        for (i,j) in K:
            h=6*(values[i]-values[j])*rho(values[i])*rho(values[j])
            for r,(a,b) in enumerate(EDGES):
                if (a,b)!=(i,j):h*=dif[r]
            packets[(i,j)]=clean(q(values[i],values[j]),h)
        assert all(gcd(a,b)==1 for a,b in combinations(packets.values(),2))
        if min(packets.values())<=M: continue
        rr=[rho(z) for z in values];ss=[rho(z)*sigma(z) for z in values]
        cmax=max(gcd(rr[i],ss[j]) for i,j in permutations(range(8),2))
        assert cmax < e*e
        top=q(bu,ax)*q(cu,au)
        bot=q(bu,au)*q(cu,ax)
        h=top//gcd(top,(bu-au)*(cu-ax))
        v=bot//gcd(bot,(bu-ax)*(cu-au))
        assert h%packets[(2,6)]==0 and v%packets[(2,7)]==0
        g=[f(R)-f(bx),f(S)-f(cx),f(ax)-f(bu),f(au)-f(cu)]
        assert sum(g)==0 and all(g) and all(a+b for a,b in combinations(g,2))
        early=g[0]*g[1]*(g[0]+g[1])
        U3=clean(q(ax,bu),early); U4=clean(q(au,cu),early)
        assert U3==clean(q(ax,bu),g[0]*g[1]*g[3])
        assert U4==clean(q(au,cu),g[0]*g[1]*g[2])
        assert U3%packets[(2,6)]==0 and U4%packets[(3,7)]==0
        Can3.add(U3);Can4.add(U4)
        DenHS.add(h);DenVS.add(v);accepted.append(u)
        worst=max(worst,cmax)
        if first is None:first={"u":u,"t":str(t),"max_raw":str(M),"min_packet":str(min(packets.values())),"critical_pair_gcd":str(cmax)}
    assert len(accepted)>U//2
    out.append({"pell_E":e,"pell_w":w,"U":U,"fixed_x":x,"distinct_H":len(DenHS),"distinct_V":len(DenVS),"canonical_3":len(Can3),"canonical_4":len(Can4),"max_critical_pair_gcd":str(worst),"first":first})
    e,w=11*e+60*w,2*e+11*w
print(json.dumps({"cofactor_unit_gcd_tests":tests,"critical_symbolic_tests":critical,"exact_examples":out},indent=2))
