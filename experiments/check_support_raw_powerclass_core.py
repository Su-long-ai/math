#!/usr/bin/env python3
"""Check physical gap k-core, resultant-supported prime sieve, and distinct scopes."""
from itertools import permutations
from math import prod
def f(x,kappa):return x**3+kappa*x
def fac(n):
    n=abs(n);r={};p=2
    while p*p<=n:
        while n%p==0:n//=p;r[p]=r.get(p,0)+1
        p+=1
    if n>1:r[n]=r.get(n,0)+1
    return r
def krad(n,k):return prod(p for p,e in fac(n).items() if e%k)
def kcore(n,k):return prod(p**(e%k) for p,e in fac(n).items())
checked=0
for kappa in (-4,0,7):
  for x,y,z,w in permutations(range(3,13),4):
    t=f(x,kappa)+f(y,kappa)-f(z,kappa)-f(w,kappa)
    L=x+y-z-w
    if not t or not L:continue
    K=(x-z)*(y-z)*(x-w)*(y-w)
    T=t*L
    D=prod(p for p in fac(krad(K,3)) if T%p)
    fixed=D*(x-y)*(x-z)*(y-z)*(f(y,kappa)-f(z,kappa))*(y-z)*(f(x,kappa)-f(z,kappa))*(x-z)
    assert fixed%krad(x-w,3)==0 and fixed%krad(y-w,3)==0
    for g,h in [(x-z,y-w),(x-w,y-z),(x+y,z+w)]:
      if kcore(g,3)==kcore(h,3):
        assert t%kcore(g,3)==0
    checked+=1
x,y,z,w=1,2,4,8
K=(x-z)*(y-z)*(x-w)*(y-w);t=x**3+y**3-z**3-w**3;L=x+y-z-w
assert (K,t,L)==(252,-567,-9) and krad(K,2)==7 and t*L%7==0
assert kcore(x-z,2)!=kcore(y-w,2) and kcore(x-w,2)!=kcore(y-z,2)
print(f'{checked} distinct physical rows; variable support sieve, gap classes and distinct-scope fixture verified')
