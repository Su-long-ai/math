#!/usr/bin/env python3
"""Exact old 4|1 decoder: no averaging or asserted positive selector."""
from collections import defaultdict
from itertools import permutations, product
from sympy import Poly, expand, symbols

def symbolic():
    x,z,r,s,j,k,lam,mu,g,K,P,H = symbols("x z r s j k lam mu g K P H")
    h=lambda x:r**3-3*x*r**2+(3*x*x+K)*r
    line=Poly(expand((g-h(x))*(j*k-r*(lam*r+mu))-H*(j-r)*(k-lam*r-mu)),r)
    assert line.degree()==5 and line.LC()==lam
    line0=Poly(line.as_expr().subs(lam,0),r)
    assert line0.degree()==4 and line0.LC()==mu
    prod=Poly(expand((g-h(x))*(j*k-P)*r-H*(j-r)*(k*r-P)),r)
    assert prod.degree()==4 and prod.LC()==P-j*k
    diff=Poly(expand(h(x)-h(z)),r)
    assert diff.degree()==2 and expand(diff.LC()+3*(x-z))==0

def fixture():
    p,t=53,1855
    bank=list(range(1,27))
    ch=defaultdict(list)
    for x,y in permutations(bank,2):
        ch[x**3-y**3].append((x,y))
    rows=[]
    for g,ab in ch.items():
        for (x,y),(z,w) in product(ab,ch.get(g-t,[])):
            r,s=(x-y)%p,(z-w)%p
            if len({x,y,z,w})==4 and r*r%p!=s*s%p:
                rows.append((x,y,z,w,r,s,g%p))
    assert len(rows)==52
    tested=0
    for a,b,u,v,j,k,g in rows:
        for x,y,z,w,r,s,h in rows:
            if len({a,b,u,v,x,y,z,w})!=8 or j==r or k==s or g==h:
                continue
            modinv=lambda x:pow(x%p,-1,p)
            P=r*s%p
            H=(g-h)*(j*k-P)*modinv((j-r)*(k-s))%p
            Hx=lambda rr:((x*x*x)-(x-rr)**3)%p
            for slope in (0,1,2,11,-3):
                mu=(s-slope*r)%p
                roots=[]
                for rr in range(1,p):
                    ss=(slope*rr+mu)%p
                    if not ss or rr==j or ss==k or Hx(rr)==g:
                        continue
                    if ((g-Hx(rr))*(j*k-rr*ss)-H*(j-rr)*(k-ss))%p==0:
                        roots.append(rr)
                assert r in roots and len(roots)<=5
                tested+=1
            if P!=j*k%p:
                roots=[rr for rr in range(1,p) if
                       ((g-Hx(rr))*(j*k-P)*rr-H*(j-rr)*(k*rr-P))%p==0]
                assert r in roots and len(roots)<=4
                tested+=1
            # Given either possible native gap pair at this known actual head,
            # the other true chord has at most twice the single-residue lift.
            others=[zz for zz in range(p) if (zz**3-(zz-s)**3)%p==Hx(r)]
            assert z%p in others and len(others)<=2
    assert tested>1000
    return tested

if __name__=="__main__":
    symbolic()
    print("actual 4|1 native tag receiver regression PASS:",fixture(),
          "endpoint-addressed voltage eliminants")
