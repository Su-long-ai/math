#!/usr/bin/env python3
"""Real stabilized lower gap and genuine growing exterior denominator names."""
from fractions import Fraction
from itertools import combinations, permutations, product
from math import prod,gcd
import sympy as sp
from sympy import factorint
from check_support_relative_discriminant_old_mixed_pure import row

def signed(E):
 return E[0],-E[1],-E[2],E[3]

def strip(x,K):
 x=abs(x)
 while (d:=gcd(x,K))>1:x//=d
 return x

def main():
 E=row(59,25,5)
 signed_E=signed(E)
 t=sum(x**3 for x in signed_E)
 assert t==236629
 J=[];K0=[];G=[]
 for a in combinations(range(4),2):
  J.append(sum(signed_E[i] for i in a))
  K0.append(-sum(signed_E[i] for i in range(4) if i not in a))
  G.append(sum(signed_E[i]**3 for i in a))
 assert J==[-18666,-3691,18834,-22475,50,15025]
 s0=-98
 C=[z-(11**3-(11-j)**3) for j,z in zip(J,G)]
 assert all(C) and all(j!=0 and j!=11 for j in J) and all(k!=s0 for k in K0)
 K=294*prod(abs(x) for x in J+C+[k-s0 for k in K0]+[a-b for a,b in combinations(J,2)])
 names=set()
 for u in range(300,320):
  F=row(11,49,u)
  r=F[0]-F[2]
  g=F[0]**3-F[2]**3
  assert F[1]-F[3]==s0 and sum(x**3 for x in signed(F))==t
  P=1
  for j,k,v in zip(J,K0,G):
   H=(v-g)*(Fraction(r,j-r)+Fraction(k,k-s0))
   d=strip(H.denominator,K)
   assert d==strip(j-r,K)
   p=prod(factorint(d))
   assert gcd(P,p)==1
   P*=p
  assert P>4*max(*E,*F)
  names.add(P)
 assert len(names)==20
 print("PASS genuine t=236629 / fixed head, 20 exact exterior overheight denominator names")


def counterfamily_all_recuts():
    u=sp.Symbol("u")
    x=signed(row(59,25,5))
    y=(11,49-294*u**3,-294*u**2,49+294*u**3)
    subsets=tuple(combinations(range(4),2))
    comp=lambda a: tuple(j for j in range(4) if j not in a)
    K=1; tests=[]
    for a,b in product(subsets,repeat=2):
        J=sum(x[k] for k in a); k0=-sum(x[k] for k in comp(a))
        r=sum(y[k] for k in b); s0=-sum(y[k] for k in comp(b))
        score_diff=sum(x[k]**3 for k in a)-sum(y[k]**3 for k in b)
        ff=[sp.Poly(z,u) for z in (J-r,k0-s0,score_diff)]
        for a1,b1 in ((0,1),(0,2),(1,2)):
            a2,b2=ff[a1],ff[b1]
            assert sp.gcd(a2,b2).degree()==0
            r0=int(sp.resultant(a2,b2))
            assert r0; K*=abs(r0)
        assert any(a2.degree()>=2 for a2 in ff[:2])
        for a2 in ff[:2]:
            assert a2.degree()<=3 and sp.gcd(a2,a2.diff()).degree()==0
        K*=abs(J*k0)
        tests.append((J,k0,r,s0,ff))
    # All actual moving raw -> fixed source signed comparisons in disjoint positions.
    E=row(59,25,5);F=(11,294*u**3-49,294*u**2,294*u**3+49);n=0
    for i,j in combinations(range(4),2):
        for a,b in permutations(E,2):
            for s1,s2 in product((-1,1),repeat=2):
                assert sp.gcd(sp.Poly(F[i]+s1*a,u),sp.Poly(F[j]+s2*b,u)).degree()==0
                n+=1
    assert n==288
    for J,k0,r,s0,ff in tests:
        v=301; r0=int(sp.sympify(r).subs(u,v)); s1=int(sp.sympify(s0).subs(u,v))
        d0=int(ff[-1].eval(v))
        H=d0*(Fraction(r0,J-r0)+Fraction(k0,k0-s1))
        assert strip(H.denominator,K)==strip((J-r0)*(k0-s1),K)
    print("PASS all 36 literal recuts have coprime exterior denominators; 288 raw pair-gcd checks")

if __name__=="__main__":
 main()
 counterfamily_all_recuts()
