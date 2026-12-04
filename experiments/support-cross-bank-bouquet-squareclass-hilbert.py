#!/usr/bin/env python3
"""Exact signed squareclass and Hilbert symbols on the genuine bouquet."""
from fractions import Fraction as F
from math import prod
from pathlib import Path
from runpy import run_path
from sympy import factorint

base=run_path(str(Path(__file__).with_name("support-cross-bank-genuine-phase-bouquet.py")))
Hd,Vd=base["Hd"],base["Vd"]
qmarks=base["qh"]+base["qv"]
vs=base["vs"]
val,red,recover=base["val"],base["red"],base["recover"]

def chi(r,p):
    u=pow(red(r,p),(p-1)//2,p)
    assert u in (1,p-1), (r,p,u)
    return 1 if u==1 else -1

def squareclass(x):
    a=factorint(abs(x.numerator))
    b=factorint(x.denominator)
    return (-1 if x<0 else 1)*prod(int(p) for p in set(a)|set(b) if (a.get(p,0)-b.get(p,0))%2)

def token_check(H,V,require_correction):
    P=H*V
    eps={q:(1-val(P,q))%2 for q in qmarks}
    assert any(eps.values())==require_correction
    C=squareclass(P*prod(q**e for q,e in eps.items()))
    assert all(C%q==0 and C%(q*q) for q in qmarks)
    for q in qmarks:
        direct=chi(H*F(q)**(-val(H,q)),q)*chi(V*F(q)**(-val(V,q)),q)
        decoded=chi(C//q,q)*prod(chi(l,q)**e for l,e in eps.items() if l!=q)
        assert direct==decoded
    leaves=recover(abs(C),(base["E1"][0],base["E2"][0]),base["B"][0],base["t"],base["A"])
    assert (base["F1"][0],base["F1"][1],173,107,761) in leaves
    assert (base["F2"][0],base["F2"][1],197,131,947) in leaves
    print("squareclass bits",abs(C).bit_length(),"parity correction",eps,"leaf candidates",len(leaves))
token_check(Hd,Vd,False)
token_check(Hd,Vd**2,True)   # true even curvature depths, no depth-one assumption

def hilb(a,b,p):
    if p=="inf":
        return -1 if a<0 and b<0 else 1
    u,v=val(a,p),val(b,p)
    if p==2:
        x,y=red(a*F(2)**(-u),8),red(b*F(2)**(-v),8)
        return (-1)**(((x-1)*(y-1)//4+u*(y*y-1)//8+v*(x*x-1)//8)%2)
    x,y=chi(a*F(p)**(-u),p),chi(b*F(p)**(-v),p)
    return (-1)**((u*v*((p-1)//2))%2)*x**(v%2)*y**(u%2)

Valt=vs[4]*vs[3]/(vs[5]*vs[2])
assert all(val(Vd,q)==val(Valt,q) for q in qmarks)
hh0=[hilb(Hd,Vd,q) for q in qmarks]
hh1=[hilb(Hd,Valt,q) for q in qmarks]
assert hh0==[1,1,1,-1,1,1] and hh1==[1,1,1,1,1,1]
for v,required in [(Vd,1),(Valt,-1)]:
    ss=[hilb(Hd,v,p) for p in ("inf",2,3)]
    assert ss==[1,-1,1]
    allp={int(q) for z in [Hd.numerator,Hd.denominator,v.numerator,v.denominator]
            for q in factorint(abs(z))}
    # Explicitly multiply all *actual* unmarked odd factors, not only infer it.
    assert prod(hilb(Hd,v,q) for q in allp-{2,3,*qmarks})==required
print("same red support and small/arch signs; true unmarked odd-place products exchange +1 and -1")
