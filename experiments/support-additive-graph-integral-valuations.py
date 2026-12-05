"""True additive graph prime valuation columns and CRT power-sieve convolution."""
from cmath import exp, pi
from fractions import Fraction
from functools import reduce
from itertools import combinations
from math import gcd, sqrt

ROWS = (
  (0, False, ((282,198,245,35),(241,354,19,312),(49,99,376,378),(194,381,186,379))),
  (1, True, ((122,222,16,209),(247,141,242,124),(90,356,151,363),(83,44,234,231))),
  (-5, True, ((138,355,32,348),(156,171,76,118),(278,312,133,224),(199,127,181,46))),
)

def factor(n):
    n=abs(n); p=2; F={}
    assert n
    while p*p<=n:
        if n%p==0:
            F[p]=0
            while n%p==0:
                n//=p;F[p]+=1
        p+=1
    if n>1:
        F[n]=1
    return F

def valuation(a,p):
    a=abs(a);e=0
    assert a
    while a%p==0:
        a//=p;e+=1
    return e

def graph(kappa,saturated,rows):
    f=lambda z:z**3+kappa*z
    j=[x-y for x,y,u,v in rows]; k=[u-v for x,y,u,v in rows]
    G=[f(x)-f(y) for x,y,u,v in rows]
    assert len(set(sum(rows,())))==16
    assert all(g-f(u)+f(v)==126 for g,(x,y,u,v) in zip(G,rows))
    edges=list(combinations(range(4),2))
    H=[(G[i]-G[l])*(Fraction(j[i],j[i]-j[l])+Fraction(k[i],k[i]-k[l])-1)
       for i,l in edges]
    odd=even=foreign=0
    gcds=[]
    for h,(i,l) in enumerate(edges):
        clean=[]
        for p,total in factor(H[h].denominator).items():
            w,z=j[i]-j[l],k[i]-k[l];D=G[i]-G[l]
            if p==2 or (D*j[i]*k[i])%p==0 or bool(w%p)==bool(z%p):
                continue
            assert valuation(w if w%p==0 else z,p)==total
            row=[valuation(R.numerator,p)-valuation(R.denominator,p) for R in H]
            assert row[h]==-total
            if any(e for u,e in enumerate(row) if u!=h):
                foreign+=1
                continue
            clean.append(total)
            odd+=bool(total%2)
            even+=not bool(total%2)
        gcds.append(reduce(gcd,clean,0))
    assert all(g==1 for g in gcds)==saturated, (kappa,gcds)
    return odd,even,foreign

def chars(p,m):
    factors=factor(p-1)
    a=next(a for a in range(2,p) if all(pow(a,(p-1)//q,p)!=1 for q in factors))
    table=[0j]*p
    for u in range(p-1):
        table[pow(a,u,p)] = exp(2j*pi*u/m)
    return table

def ft(C,a):
    return sum(x*exp(-2j*pi*a*r/len(C)) for r,x in enumerate(C))

def crt_test(p,q,m):
    A=chars(p,m);B=[z.conjugate() for z in chars(q,m)]
    M=p*q;K=[A[x%p]*B[x%q] for x in range(M)]
    n=0
    for a in sorted(set([0,1,p,q,M-1]+[round(i*M/23) for i in range(1,23)])):
        actual=ft(K,a)
        expected=ft(A,(a*pow(q,-1,p))%p)*ft(B,(a*pow(p,-1,q))%q)
        assert abs(actual-expected)<1e-8
        assert abs(abs(actual)-(sqrt(M) if gcd(a,M)==1 else 0))<1e-8
        n+=1
    return n

if __name__=="__main__":
    cols=[graph(*sample) for sample in ROWS]
    odd,even,foreign=(sum(col[i] for col in cols) for i in range(3))
    assert odd and even and foreign
    tests=sum(crt_test(p,q,m) for p,q,m in ((5,13,2),(7,13,3),(11,31,5),(29,43,7),(23,67,11)))
    print(f"{len(ROWS)} genuine K4s, {odd} odd/{even} even private exact valuations; "
          f"{foreign} foreign numerator/denominator incidences correctly rejected; {tests} CRT Fourier modes.")
