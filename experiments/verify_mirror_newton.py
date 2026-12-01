"""Exact finite algebra: canonical norm degree/head, polynomial content, scale."""
from math import gcd
from functools import reduce
from random import Random
from itertools import product
from sympy import symbols, Poly, resultant, expand, Rational
rng=Random(45713)
x,k,j,t,v=symbols('x k j t v')
def norm(z,ff,H):return Poly(resultant(ff,H,x),k,j,t)
nd=0;scaled=0;mins=1e99
for it in range(48):
    P=x**3+(it%5-1)*x**2+(it%6-2)*x+it%3
    D=5+it%7;d=(D,D+1,2*D-1);b=it-32
    F=P-b-d[0]*k-d[1]*j-d[2]*t
    terms={}
    for i in range(3):
        for e in product(range(3),repeat=3):
            if sum(e)>2 or rng.randrange(8):continue
            terms[(i,e)]=rng.choice([-3,-2,-1,1,2,3])
    terms[(it%3,(1,0,0))]=1
    H=sum(c*x**i*k**e[0]*j**e[1]*t**e[2] for (i,e),c in terms.items())
    R=norm(0,F,H);assert R.content()==1
    m=max(map(lambda u:sum(u[1]),terms));ib=max(i for (i,e) in terms if sum(e)==m)
    D0=3*m+ib;assert R.total_degree()==D0
    AA=sum(c*k**e[0]*j**e[1]*t**e[2] for (i,e),c in terms.items() if i==ib and sum(e)==m)
    head=sum(c*k**e[0]*j**e[1]*t**e[2] for e,c in R.terms() if sum(e)==D0)
    assert expand(head-AA**3*(d[0]*k+d[1]*j+d[2]*t)**ib)==0
    nd+=1
# Direct physical normalization across genuinely macro d~L^8; no floating arithmetic in identities.
for L in [2,3,4,6,8]:
    d=L**8;H=3*x*x+(L+1)*j*k-2*d*t
    F=x**3+2*x-L**9-(d*k+(d+1)*j+(2*d-1)*t)
    R=norm(0,F,H)
    F0=expand(F.subs({x:x*L**3,j:j*L,k:k*L,t:t*L})/L**9)
    H0=expand(H.subs({x:x*L**3,j:j*L,k:k*L,t:t*L}))
    Rs=norm(0,F0,H0)
    assert Rs==Poly(R.as_expr().subs({k:k*L,j:j*L,t:t*L}),k,j,t)
    ww=max(abs(vv) for vv in Poly(H0,x,k,j,t).coeffs())
    ratio=max(abs(vv) for vv in Rs.coeffs())/ww**3
    mins=min(mins,float(ratio));scaled+=1
print('exact primitive norm/head/degree tests:',nd)
print('exact macro scaling identities:',scaled,'minimum witnessed scaled coefficient ratio:',round(mins,6))
