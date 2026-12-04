#!/usr/bin/env python3
"""Seven root + integer support readout on a fully genuine extra-leaf bouquet."""
from fractions import Fraction as F
from itertools import product
from pathlib import Path
from runpy import run_path
b=run_path(str(Path(__file__).with_name("support-cross-bank-genuine-phase-bouquet.py")))
H,V=b["H"],b["V"]
g,gap,K=b["g"],b["gap"],b["K"]
val,red,prime=b["val"],b["red"],b["prime"]

E1=((6,111),(122,149))
E2=((21,108),(31,112))
B=((219,13),(276,220))
F1=((284,138),(293,171))
F2=((123,37),(269,261))
R=(E1,E2,B,F1,F2)
pold=(302833,17377,1471511,70327,15187)
A=sum((sum(z,()) for z in R),())
assert len(A)==len(set(A))==20
t=124686
for e,i in R:
    assert g(e)-g(i)==t
qh=(251,191,233,173,311,293)
qv=(1511,1997)
edges=((0,3),(0,4),(1,3),(1,4),(0,2),(1,2),(2,3),(2,4))
marks=qh+qv
assert len(set(marks+pold))==13
def clean(rr,q):
    assert prime(q)
    for x in rr:
        for fun in (lambda z:z,lambda z:z**3):
            assert fun(x)%q
            assert all(y==x or ((fun(x)-fun(y))%q and (fun(x)+fun(y))%q) for y in A)
for rr,p in zip(R,pold):
    clean(sum(rr,()),p)
HH,VV=[],[]
for a,c in edges:
    hh,w=H(R[a],R[c]),V(R[a],R[c])
    assert val(w,pold[a])<0 and val(w,pold[c])<0
    HH.append(hh);VV.append(w)
for k,((a,c),q) in enumerate(zip(edges,marks)):
    clean(sum(R[a]+R[c],()),q)
    for i,(hh,w) in enumerate(zip(HH,VV)):
        if i!=k:
            assert val(w,q)==0 and val(hh,q)>=0
        elif k<6:
            assert val(hh,q)==-1 and val(w,q)==0
        else:
            assert val(hh,q)>=0 and val(w,q)>0
# Columns are F1,F2,B with coefficients (1,1,-2); rows E1,E2 with (1,-1).
Hd=HH[0]+HH[1]-HH[2]-HH[3]-2*HH[4]+2*HH[5]
Vd=VV[6]*VV[1]/(VV[7]*VV[0])
token=Hd.denominator*abs(Vd.numerator)*Vd.denominator
assert all(Hd.denominator%q==0 for q in qh)
assert Vd.numerator%qv[0]==Vd.denominator%qv[1]==0

def decoder(e1,e2,i1,Bhead,token,A):
    """Only seven physical roots plus the integer token; no B companion or exact phase."""
    t=g(e1)-g(i1)
    M=max(A)-min(A)
    Hq=[q for q in range(61,680) if prime(q) and token%q==0]
    Vq=[q for q in range(681,2200) if prime(q) and token%q==0]
    assigned={}
    for p,q in product(Hq,repeat=2):
        if p==q or p*q<=2*M:
            continue
        r=(gap(e1)+p*((gap(e2)-gap(e1))*pow(p,-1,q)%q))%(p*q)
        if r>M:r-=p*q
        if r and abs(r)<=M:
            assigned.setdefault(r,[]).append((p,q))
    out=set()
    vis=e1+e2+i1+(Bhead,)
    for rB in assigned:
        Bend=Bhead-rB
        if Bend not in A or Bend in vis:
            continue
        for alpha in assigned[rB]:
            for r in assigned:
                for p,q in assigned[r]:
                    if len(set(alpha+(p,q)))!=4:
                        continue
                    for ell in Vq:
                        if not r*rB%ell:
                            continue
                        v=red(K((Bhead,Bend)),ell)
                        ms=[z for z in range(ell) if (3*z*z+r*r-4*r*v)%ell==0]
                        for z in ms:
                            for x in A:
                                if (2*x-z-r)%ell or x-r not in A:
                                    continue
                                c=(x,x-r)
                                if len(set(vis+(Bend,)+c))!=10:
                                    continue
                                for d in product(A,repeat=2):
                                    if g(c)-g(d)==t and len(set(vis+(Bend,)+c+d))==12:
                                        out.add((Bend,(c,d),alpha,(p,q),ell))
    return out
out=decoder(E1[0],E2[0],E1[1],B[0][0],token,A)
assert (13,F1,(311,293),(251,233),1511) in out
assert (13,F2,(311,293),(191,173),1997) in out
print("Seven-root exact token list",sorted(out))
