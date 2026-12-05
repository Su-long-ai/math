#!/usr/bin/env python3
"""Exact physical paired recuts and denominator-to-gap charge ledger."""
from itertools import combinations, product
from fractions import Fraction
from math import prod
from sympy import factorint
from check_support_relative_discriminant_old_mixed_pure import row, scales

def signed(E):
 return E[0],-E[1],-E[2],E[3]

def comp(x):
 return tuple(i for i in range(4) if i not in x)

def recuts(X,labels):
 J={a:sum(X[i] for i in a) for a in labels}
 U={a:sum(X[i]**3 for i in a) for a in labels}
 assert all(-J[comp(a)]==J[a]-sum(X) for a in labels)
 return J,U

def check(E,F,labels):
 E,F=signed(E),signed(F)
 assert sum(x**3 for x in E)==sum(x**3 for x in F)!=0
 J,G=recuts(E,labels)
 r,g=recuts(F,labels)
 assert len(set(J.values()))==len(labels)
 K=prod(abs(J[a]-J[b]) for a,b in combinations(labels,2))
 P={b:set() for b in labels}; cnt={}; D=[]
 for a,b in product(labels,repeat=2):
  j=J[a];k=-J[comp(a)];r0=r[b];s0=-r[comp(b)]
  assert j!=r0 and k!=s0
  H=(G[a]-g[b])*(Fraction(r0,j-r0)+Fraction(k,k-s0))
  primes=[p for p in factorint(H.denominator) if K%p]
  D.append(prod(primes))
  for p in primes:
   if (j-r0)%p==0:l,i=b,a
   else:
    assert (k-s0)%p==0
    l,i=comp(b),comp(a)
   assert (r[l]-J[i])%p==0
   cnt[p,l]=cnt.get((p,l),0)+1
   assert cnt[p,l]<=2
   P[l].add(p)
 PP={l:prod(p) for l,p in P.items()}
 assert all(prod(abs(r[l]-j) for j in J.values())%Q==0 for l,Q in PP.items())
 assert prod(PP.values())**2%prod(D)==0
 print("PASS",len(labels),"actual labels,",len(D),"literal H's,",len(cnt),"target-gap prime charges")

def main():
 plus=(0,3);minus=(1,2)
 four=sorted(tuple(sorted((i,j))) for i,j in product(plus,minus))
 six=list(combinations(range(4),2))
 a,h,b,k=scales(6,1)
 E=row(b,k,5);F=row(a,h,3)
 check(E,F,four);check(E,F,six)

if __name__=='__main__':
 main()
