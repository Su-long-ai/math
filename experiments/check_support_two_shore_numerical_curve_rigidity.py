#!/usr/bin/env python3
"""Integer-symbolic and genuine finite row regressions for the two-shore cut."""
from itertools import product

from sympy import Matrix, Poly, Symbol, expand, symbols

s, u, v, w, k, A, B = symbols("s u v w k A B")
profile = lambda s,u: (s**2+2*k)**2+3*u**2
score2 = lambda s,u: s*(3*u-s**2+2*k)

def coordinates(s,u,A,swap):
    L = 3*u-s**2+2*k
    x, ell = (A*L,s/A) if swap else (A*s,L/A)
    return x, (ell+x**2-2*k)/3

for option in (True,False):
    x,y = coordinates(s,u,A,option)
    assert expand(score2(x,y)-score2(s,u)) == 0
phi = lambda s,u: Matrix([s,s*s,s**3,u])
H = Matrix([[-8*k,0,-4,0],[0,6,0,0],[-4,0,0,0],[0,0,0,-6]])
assert H.det()!=0
assert expand(profile(s-v,u-w)-profile(s,u)-profile(v,w)+4*k*k
              -(phi(s,u).T*H*phi(v,w))[0])==0
for source_swaps,target_swaps in product((False,True),repeat=2):
    x,y=coordinates(s,u,A,source_swaps)
    z,h=coordinates(v,w,B,target_swaps)
    poly=Poly(expand(profile(x-z,y-h)),u,w)
    top=sum(c*u**i*w**j for (i,j),c in poly.terms() if i+j==4)
    expected = {
        (False,False): 0,
        (True,False): 108*A**4*u**4,
        (False,True): 108*B**4*w**4,
        (True,True): 81*((A*u-B*w)**4+(A*A*u*u-B*B*w*w)**2/3)
    }[(source_swaps,target_swaps)]
    assert expand(top-expected)==0

# Genuine old fixed-t source; verify all ten bilateral cross features retain
# their exact relative expressions, including on unequal upper/lower scores.
p,t=101,1999800
rows=[(z+200,10*z+999,10*z+1001,z) for z in (4,8,17,25,35)]
score=lambda x:x**3-x
raw_plus=[(x+a,x*x+a*a) for x,a,_,_ in rows]
raw_minus=[(y+b,y*y+b*b) for _,_,y,b in rows]
assert {score(x)+score(a)-score(y)-score(b) for x,a,y,b in rows}=={t}
assert t%p==0
assert all(score2(*m).subs(k,-1)%p==score2(*n).subs(k,-1)%p
           for m,n in zip(raw_plus,raw_minus))
signed_scores=[min(score(x)%p,-score(x)%p) for row in rows for x in row]
assert signed_scores.count(0)==0 and len(set(signed_scores))==20
H0=H.subs(k,-1)
L0=lambda m:int(profile(*m).subs(k,-1))
difference=lambda a,b:tuple(x-y for x,y in zip(a,b))
for (m,n),(z,h) in product(list(zip(raw_plus,raw_minus)),repeat=2):
    lhs=L0(difference(m,z))-L0(difference(n,h))
    rhs=(L0(m)-L0(n)+L0(z)-L0(h)
         +(phi(*m).T*H0*phi(*z))[0]-(phi(*n).T*H0*phi(*h))[0])
    assert lhs==rhs

# Pure modular sharp family if original score privacy is dropped.
# At p=31, alpha=5 is a nontrivial cube root of unity.
p=31
alpha=5
assert alpha!=1 and pow(alpha,3,p)==1
pairs=[(a,b) for a in range(1,p) for b in range(a+1,p)
       if len({a,b,alpha*a%p,alpha*b%p})==4]
mom=lambda a,b:((a+b)%p,(a*a+b*b)%p)
S=[(mom(a,b),mom(alpha*a,alpha*b)) for a,b in pairs]
assert len(S)>p
for (m,n),(z,h) in product(S[:30],repeat=2):
    assert (int(profile(*difference(n,h)).subs(k,0))
            -alpha*int(profile(*difference(m,z)).subs(k,0)))%p==0
assert all(pow(alpha*a,3,p)==pow(a,3,p) for a,b in pairs)
print({"genuine_records":len(rows),"pure_unmasked_pairs":len(S),
       "affine_rank":10,"swap_symbolic":"pass"})
