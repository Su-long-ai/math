#!/usr/bin/env python3
"""Exact finite diagnostics: true raw directions and four-pencil examples."""
from collections import Counter, defaultdict
from fractions import Fraction
from itertools import permutations, product
from math import gcd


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



def signed_ledger():
    B=tuple(range(3,15))
    signs=((1,1,1),(1,-1,1),(-1,1,1),(-1,-1,-1))
    tests=0
    plane_count=0
    for k in (0, 5,-12, -3,7):
        g=lambda t:t**3+k*t
        positive=Counter((sum(map(g,tr)),sum(tr)) for tr in product(B,repeat=3))
        sixth=sum(v*v for v in positive.values())
        for sig in signs:
            triples=[tuple(a*b for a,b in zip(sig,t)) for t in product(B,repeat=3)]
            for d in ((1,1,1),(2,3,-8),(-4,7,5)):
                joint=Counter((sum(map(g,w)),sum(a*b for a,b in zip(d,w)))
                              for w in triples)
                assert sum(v*v for v in joint.values())<=sixth
                tests+=1
            for y,z,w in triples:
                if len({abs(y),abs(z),abs(w)})<3:
                    continue
                assert g(y)+g(z)!=0
                K=g(y)+g(z)+g(w)
                t=y-2*z+7*w
                for lam in (0, -2, 3):
                    x=6
                    H=K+g(x)
                    h=t+lam*x
                    if lam:
                        assert K+g(Fraction(h-t,lam))==H
                    else:
                        assert h==t
                    plane_count+=1
    assert tests==60
    return tests,plane_count


def nonpure_discriminants():
    def cubic(B,C,D):
        return B*B*C*C-4*C**3-4*B**3*D-27*D**2+18*B*C*D
    checked=0
    for k in range(-15,16):
        if not k:
            continue
        for H in range(-35,36):
            disc1=cubic(0,k,-H)
            disc2=cubic(-12*k,36*k*k,27*H*H+4*k**3)
            assert disc2==disc1*81*(9*H*H+12*k**3)
            assert cubic(0,-12*k*k,20*k**3)==-3888*k**6
            for v in (-5,0,3):
                t=v+4*k
                assert (t**3-12*k*t*t+36*k*k*t+27*H*H+4*k**3
                        ==v**3-12*k*k*v+20*k**3+27*H*H)
            checked+=1
    return checked


if __name__=='__main__':
    print("PASS singular chart (primitive pairs, resultant)",tangent_cubic_normalization())
    print("PASS genuine product and affine targets",product_and_affine_fixtures())
    print("PASS dyad exponents",exponent_ledger())
    print("PASS nonpure flex, joint sixth, distinct charts, all-excess exponents",
          nonpure_flex_and_four_nonzero())
    print("PASS signed mixed-sixth and active/zero-anchor checks",signed_ledger())
    print("PASS nonpure discriminant and shift identities",nonpure_discriminants())
