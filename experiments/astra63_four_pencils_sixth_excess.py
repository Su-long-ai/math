#!/usr/bin/env python3
"""Exact finite diagnostics: true raw directions and four-pencil examples."""
from collections import Counter, defaultdict
from fractions import Fraction
from itertools import permutations, product
from math import gcd


def poly(x, a, b, c, d):
    return ((a*x+b)*x+c)*x+d


def square_difference(x, h, a, b, c, d):
    u = 3*a*(2*x+h)+2*b
    assert 12*a*(poly(x+h,a,b,c,d)-poly(x,a,b,c,d)) == (
        h*(u*u+3*a*a*h*h+12*a*c-4*b*b)
    )
    return u


def directed(rows, coeff):
    a, b, c, d = coeff
    f=lambda x:poly(x,*coeff)
    by_score=defaultdict(list)
    for tup in product(rows, repeat=3):
        by_score[sum(map(f,tup))].append(tup)
    counts=Counter()
    zeros=Counter()
    checks=0
    for words in by_score.values():
        for (u,v,w),(U,V,W) in product(words, repeat=2):
            h,k = u-U,v-V
            third=f(w)-f(W)
            if not h or not k or not third:
                continue
            g=gcd(h,k)
            e,j,t=h//g,k//g,g
            if e<0:
                e,j,t=-e,-j,-t
            assert gcd(e,j)==1 and third%t==0
            pu=square_difference(U,h,*coeff)
            pv=square_difference(V,k,*coeff)
            N=-12*a*(third//t) - (3*a*a*t*t*(e**3+j**3)
                                      +(12*a*c-4*b*b)*(e+j))
            assert e*pu*pu+j*pv*pv==N
            counts[e,j]+=1
            zeros[e,j]+=N==0
            checks+=1
    return by_score,counts,zeros,checks


def determinant(a):
    a=[list(map(Fraction,row)) for row in a]
    val=Fraction(1)
    for j in range(len(a)):
        i=next((i for i in range(j,len(a)) if a[i][j]),None)
        if i is None:
            return 0
        if i!=j:
            a[j],a[i]=a[i],a[j]
            val=-val
        piv=a[j][j]
        val*=piv
        for i in range(j+1,len(a)):
            s=a[i][j]/piv
            for k in range(j,len(a)):
                a[i][k]-=s*a[j][k]
    assert val.denominator==1
    return val.numerator


def sylvester(f,g):
    m,n=len(f)-1,len(g)-1
    return determinant([
        [0]*i+f+[0]*(n-i-1) for i in range(n)
    ]+[
        [0]*i+g+[0]*(m-i-1) for i in range(m)
    ])


def q_and_c(u,v):
    direction=(9*u,9*v,-u-4*v)
    singular=(1,2,3)
    Q=3*sum(p*z*z for p,z in zip(singular,direction))
    C=sum(z**3 for z in direction)
    return singular,direction,Q,C


def tangent_cubic_normalization():
    # In the tangent plane y+4z+9w=36, second Taylor jet gives
    # the genuine singular section of y^3+z^3+w^3=36.
    # Homogeneous coefficients in u^3,u^2v,uv^2,v^3.
    # d=(9u,9v,-u-4v), Q=252u^2+72uv+630v^2.
    C=(728,-12,-48,665)
    G1=(728-9*252,-12-9*72,-48-9*630,665)
    R=sylvester(list(C),list(G1))
    assert R!=0
    n=0
    for u,v in product(range(-30,31), repeat=2):
        if gcd(u,v)!=1:
            continue
        singular,dr,Q,den=q_and_c(u,v)
        q_check=252*u*u+72*u*v+630*v*v
        c_check=sum(k*u**(3-i)*v**i for i,k in enumerate(C))
        assert Q==q_check and den==c_check
        assert sum(p*p*d for p,d in zip(singular,dr))==0
        if not den:
            continue
        G=tuple(p*den-Q*d for p,d in zip(singular,dr))
        assert G[0]==sum(k*u**(3-i)*v**i for i,k in enumerate(G1))
        assert sum(d**3 for d in G)==36*den**3
        assert G[0]+4*G[1]+9*G[2]==36*den
        if all(x%den==0 for x in G):
            assert R%den==0
        n+=1
    return n,R


def product_and_affine_fixtures():
    lhs={(1,12),(12,1),(9,10),(10,9)}
    rhs={(2,16),(16,2),(9,15),(15,9)}
    tuples={(x,y,z,w) for (x,z),(y,w) in product(lhs,rhs)}
    assert len(tuples)==16
    assert {x**3+z**3 for x,_,z,_ in tuples}=={1729}
    assert {y**3+w**3 for _,y,_,w in tuples}=={4104}
    assert {sum(a**3 for a in tup) for tup in tuples}=={5833}
    assert len({(x,y) for x,y,_,_ in tuples})==16
    assert len({(x,z) for x,_,z,_ in tuples})==4
    affine={p for p in permutations((1,2,3,4)) if p[0]+p[1]==p[2]+p[3]}
    assert len(affine)==8
    assert all(sum(x**3 for x in p)==100 for p in affine)
    return len(tuples),len(affine)


def exponent_ledger():
    n_cases=0
    # N s r >= n^(5+δ-R), R >= 1+δ, s from N r<=n^3.
    for delta in map(Fraction,("0.1","0.16","0.167","0.2","0.25","0.4")):
        for R in (1+delta,Fraction(7,5),Fraction(8,5),Fraction(2)):
            if R<1+delta:
                continue
            r=Fraction(1,3)
            s=2+delta-R
            N=3-r
            Q=5+delta-2*R
            B2=N+3*s-2*Q
            assert B2 == delta+R-r-1
            assert B2 >= 2*delta-Fraction(1,3)
            n_cases+=1
    return n_cases



def nonpure_flex_and_four_nonzero():
    flex_checks=0
    for q in (-3,-2,0,2,3):
        g=lambda v:v**3-3*q*q*v
        for c,y,w in product(range(7,19),range(3,13),range(8,16)):
            z=c-y
            if z<3:
                continue
            K=2*g(Fraction(c,2))+g(q)
            assert g(y)+g(z)+g(w)-K == (
                3*c*(y-Fraction(c,2))**2+(w-q)**2*(w+2*q)
            ) > 0
            flex_checks+=1

    # Exact joint (cubic score, nonzero weighted raw reading) sixth moments.
    # Multiplication by each nonzero integer coefficient preserves the circle.
    norms_checked=0
    for k in (0,-7,-12,5):
        A=range(3,15)
        triples=list(product(A, repeat=3))
        g=lambda v:v**3+k*v
        joint=Counter((sum(map(g,w)),sum(w)) for w in triples)
        assert max(joint.values())<=12  # a finite fixture, not a universal cap
        sixth=sum(v*v for v in joint.values())
        for a,b,c in ((1,2,3),(7,-2,1),(3,3,3),(-4,-7,3)):
            other=Counter((sum(map(g,(x,y,z))),a*x+b*y+c*z)
                          for x,y,z in triples)
            assert sum(v*v for v in other.values())<=sixth
            norms_checked+=1

    # Distinct physical cubic charts: leading then quadratic then constant
    # remembers eta, lambda, H, even for arbitrary rational signs/ratios.
    seen=set()
    for a,h,H in product((Fraction(-3,2),Fraction(-1),Fraction(1,3),Fraction(2)),
                         (Fraction(-7,3),Fraction(0),Fraction(5)),range(7,12)):
        k=-7
        coeff=(1/a**3,-3*h/a**3,3*h*h/a**3+k/a,
               H-h**3/a**3-k*h/a)
        assert coeff not in seen
        seen.add(coeff)
        for e in (-2,0,3):
            v=(h-e)/a
            assert sum(b*e**(3-i) for i,b in enumerate(coeff))==H-v**3-k*v

    # Corrected direction-crossing lower gain at every excess.
    comparisons=0
    for delta,R,s,r in product(
        map(Fraction,("0.01","0.05","0.1","0.167")),
        map(Fraction,("1.02","1.2","1.5","1.9")),
        map(Fraction,("0.2","0.5","0.8","0.95","1.0")),
        map(Fraction,("0.03","0.1","0.3","0.6"))):
        T=5+delta
        if R<T-4 or R+s<T-3:
            continue
        N=T-R-r-s
        Q=T-2*R
        gain=2*N+3*s+2*r-3-2*Q
        assert gain==2*R+s-3 and gain>=2*delta
        comparisons+=1
    return flex_checks,norms_checked,len(seen),comparisons


if __name__=='__main__':
    roots=range(2,15)
    checks=0
    for abc in ((1,0,0,0),(2,-3,7,-5),(1,0,-7,0)):
        scores,sizes,zeros,n=directed(roots,abc)
        checks+=n
        if abc==(1,0,-7,0):
            assert poly(13,*abc)+poly(2,*abc)+poly(5,*abc)==2190
            assert poly(11,*abc)+poly(10,*abc)+poly(3,*abc)==2190
            assert (13,2,5) in scores[2190] and (11,10,3) in scores[2190]
            assert zeros[1,-4]>0
        print("raw",abc,"nontrivial pairs",n,"directions",len(sizes),
              "zero-norm pairs",sum(zeros.values()))
    print("singular chart",tangent_cubic_normalization())
    print("genuine product & affine targets",product_and_affine_fixtures())
    print("dyad exponents",exponent_ledger(),"and total raw checks",checks)
    print("nonpure flex, joint sixth, distinct charts, all-excess exponents",
          nonpure_flex_and_four_nonzero())
