#!/usr/bin/env python3
"""Regular pure-cube old-p menu with actual all-sixteen long private packets."""
from itertools import combinations, product
from math import gcd, prod
from random import Random
from sympy import Poly, gcd as pgcd, primerange, symbols
from sympy.ntheory.modular import crt

B,U=symbols("B U")
P,Q=23*B+1,20*B+1
x=P**3*Q**3-P**6+Q**6
z=P**3*Q**3+P**6-Q**6
w0=2*P**2+1
fixed=(x,6*w0**3-P**6,6*P**2*w0**2,6*w0**3+P**6,z)
moving=(6*U**3-Q**6,6*Q**2*U**2,6*U**3+Q**6)
roots=fixed+moving
PL=(0,3,5,6)
MI=(1,2,4,7)
edges=list(product(PL,MI))
pairs=list(combinations(range(8),2))
def phase(R):
    x,y,X,Y,z,w,Z,W=R
    G,D=x**3-y**3,X**3-Y**3
    C=G-D
    j,r,k,s=x-y,X-Y,z-w,Z-W
    M=C*(j-r)*k*s*(k-s)*(j*k-r*s)
    Hc=x**3-X**3-z**3+Z**3
    Hn=(x-z)*(y-w)-(X-Z)*(Y-W)
    Hd1=x-z-X+Z
    Hd2=y-w-Y+W
    Ge=[k**3*D-s**3*G,k**3*D**3-s**3*G**3,j**3*D-r**3*G,j**3*D**3-r**3*G**3]
    tr=G-z**3+w**3
    return G,D,C,M,Hc,Hn,Hd1,Hd2,Ge,tr

def test(F, G, var, subs=None):
    if subs is not None:
        # F's leading term is known: cubic-composition 216 U^9, or the
        # positive leading quadratic form in the highest moving roots.
        # It is a unit at B=1; monic factors over the local integrally
        # closed ring retain their degree on specialization.
        f,g=Poly(F.subs(*subs),var),Poly(G.subs(*subs),var)
        assert f.degree() in (4,6,9)
    else:
        f,g=Poly(F,var),Poly(G,var)
    assert pgcd(f,g).degree()==0

fixedpairs=list(combinations(fixed,2))+[(f,Q) for f in fixed]
for x,y in fixedpairs:
    test(x,y,B)
G,D,C,M,Hc,Hn,Hd1,Hd2,Ge,T=phase(roots)
s0=symbols("s0")
assert Poly((6*U**3+s0**3)**3-(6*U**3-s0**3)**3-(6*s0*U**2)**3-2*s0**9,U,s0).is_zero
assert Poly(fixed[0]**3+2*P**18-fixed[4]**3-2*Q**18,B).is_zero
phaseg=list(roots)+[roots[i]+d*roots[j] for i,j in pairs for d in [-1,1]]
phaseg += [U,Q,G,D,C,M,Hc,Hn,Hd1,Hd2]+Ge
assert len(phaseg)==78
for g in phaseg:
    test(T,g,U,(B,1))

cofchecks=0
for i,j in edges:
    f=roots[i]**2+roots[i]*roots[j]+roots[j]**2
    movingedge=max(i,j)>=5
    comp=[roots[k]**3-roots[l]**3 for k,l in pairs if set((k,l))!=set((i,j)) and (movingedge or l<5)]
    comp += [roots[i]-roots[j],roots[i],roots[j]]
    if not movingedge:
        comp += [Q]
    for g in comp:
        test(f,g,U if movingedge else B,(B,1) if movingedge else None)
        cofchecks+=1

def residue_at(b,p):
    ll,rr=23*b+1,20*b+1
    x=ll**3*rr**3-ll**6+rr**6
    y=6*(2*ll**2+1)**3-ll**6
    z=ll**3*rr**3+ll**6-rr**6
    g=(x**3-y**3)%p
    s=pow((z**3-g)%p,(2*p-1)//3,p)
    q=20*b+1
    u=pow(((s+q**6)*pow(6,-1,p))%p,(2*p-1)//3,p)
    return u

def good(p,n,polys):
    if p%3!=2: return False
    t=residue_at(n,p)
    return all(int(g.eval(t))%p for g in polys)
print("symbolic checks passed",cofchecks,flush=True)
eval_phase1=[Poly(g.subs(B,1),U) for g in phaseg]
q0=next(p for p in primerange(239,1000) if good(p,1,eval_phase1))
b0=10_000_000+(1-10_000_000)%q0
q=20*b0+1
fs=tuple(int(f.subs(B,b0)) for f in fixed)
eval_phase=[Poly(g.subs(B,b0),U) for g in phaseg]
pp=list(primerange(100_000,200_001))
from itertools import islice
bank=list(islice((p for p in pp if good(p,b0,eval_phase)),24))
low=4*q*q
high=(41*q*q)//10
rng=Random(20261208)
V=[]
for p in bank:
    mod=q0*p
    res=int(crt([q0,p],[residue_at(b0,q0),residue_at(b0,p)])[0])
    i=(low-res+mod-1)//mod
    j=(high-res)//mod
    u=res+mod*rng.randrange(i,j+1)
    vals=fs+(6*u**3-q**6,6*q*q*u*u,6*u**3+q**6)
    assert all(x>0 for x in vals)
    assert min(abs(x-y) for x,y in combinations(vals,2))>=q**6//2
    assert len(set(vals))==8
    V.append((p,u,vals))
pal=set(x for _,_,vals in V for x in vals)
assert len(pal)==5+3*len(V)
best=[]
def packet(vals,i,j):
    m=vals[i]**2+vals[i]*vals[j]+vals[j]**2
    h=6*vals[i]*vals[j]*(vals[i]-vals[j])*prod(vals[k]**3-vals[l]**3 for k,l in pairs
                                                if set((k,l))!=set((i,j)))
    return m//gcd(m,pow(h,m.bit_length(),m))
for p,u,vals in V:
    G,D,C,I,Hc,Hn,Hd1,Hd2,Ge,T=phase(vals)
    assert C==vals[4]**3-vals[5]**3-vals[6]**3+vals[7]**3
    assert T and T%q0==0
    if [qq for qq in pp if T%qq==0]!=[p] or T%(p*p)==0:
        continue
    if any(x!=y and (x-y)*(x+y)%p==0 for x in vals for y in pal):
        continue
    assert (C*I*Hc*Hn*Hd1*Hd2)%p!=0
    assert C*I*Hc*Hn*Hd1*Hd2%q0!=0
    Pk=[packet(vals,i,j) for i,j in edges]
    assert all(gcd(x,y)==1 for x,y in combinations(Pk,2))
    if min(Pk)<=max(pal) or max(gcd(x,y) for x,y in combinations(vals,2))>10000:
        continue
    d=abs(T)//p
    if gcd(vals[5],d)>10000:
        continue
    best.append((p,u,min(Pk),C,((Hc*Hn*pow(Hd1*Hd2,-1,q0))%q0,I%q0),d,gcd(vals[5],d)))
assert len(best)>=18 and len(set(t[4] for t in best))==1
assert len(set(t[5] for t in best))==len(best)
print("fixed_raw",len(fixedpairs),"phase_gcds",len(phaseg),"cofactor_gcds",cofchecks,
      "sole_regular_p",len(best),"old_q",q0,"old_HI",best[0][4],"max_raw",max(pal),
      "minimum_packet",min(t[2] for t in best),"first_native",best[0][0],
      "distinct_antilags",len(set(t[5] for t in best)),"max_good_slot_gcd",max(t[6] for t in best))
