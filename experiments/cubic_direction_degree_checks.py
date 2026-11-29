#!/usr/bin/env python3
"""Exact direction, secant and rational-line denominator regressions (requires SymPy)."""
from fractions import Fraction as Q
from itertools import combinations, product
from math import gcd
import sympy as sp

EPS = (1, 1, -1, -1)


def projective_vectors(p, start=0):
    for first in range(start, 4):
        for tail in product(range(p), repeat=3-first):
            yield (0,)*first + (1,) + tail


def has_direction(x, p, start=0):
    x = [z.numerator*pow(z.denominator,-1,p) % p for z in map(Q,x)]
    return any(all(sum(s*a**(3-k)*b**k for s,a,b in zip(EPS,x,v))%p==0
                   for k in (1,2,3)) for v in projective_vectors(p, start=start))


def level(x):
    return sum(s*a**3 for s,a in zip(EPS,x))


def check_degree_six_direction():
    x=(2,3,1,4)
    assert level(x)==-30
    y,z=sp.symbols("y z")
    w=(4+9*y-z)/16
    quadratic=sp.Poly(2+3*y*y-z*z-4*w*w,y,z).clear_denoms()[1].primitive()[1]
    cubic=sp.Poly(1+y**3-z**3-w**3,y,z).clear_denoms()[1].primitive()[1]
    expected=173641*y**6-329004*y**5+733995*y**4-711480*y**3+721035*y**2-301644*y+159201
    assert sp.Poly(sp.resultant(quadratic,cubic,z),y).primitive()[1].as_expr()==expected
    p=43
    assert sp.Poly(expected,y,modulus=p).is_irreducible
    assert not has_direction(x,p,start=1)
    for prime, expected_degrees in [(23,[1,5]),(53,[1,2,3])]:
        P = sp.Poly(expected,y,modulus=prime)
        assert P.degree()==6 and P.is_sqf
        assert sorted(g.degree() for g,e in P.factor_list()[1])==expected_degrees
    return p


def check_secant_without_rational_conic():
    x=(1,2,3,4)
    y=(8,12,5,13)
    assert len(set(x+y))==8 and level(x)==level(y)==-82
    d=[b-a for a,b in zip(x,y)]
    c=level(d)
    a=3*sum(s*i*i*j for s,i,j in zip(EPS,x,d))
    r=Q(a,c)
    assert r not in (0,1) and r==Q(-115,202)
    third=[i+r*j for i,j in zip(x,d)]
    assert third==[Q(-603,202),Q(-373,101),Q(188,101),Q(-227,202)]
    assert level(third)==-82
    assert not has_direction(x,23) and not has_direction(y,19) and not has_direction(third,23)


def check_nonintegral_line_denominators():
    p=5
    a,b=1,1+p**3
    u=Q(2,p)
    s=2*b**2
    x=((a*s+b*b*u)/2, (b*s-a*a*u)/2,
       (a*s-b*b*u)/2, (b*s+a*a*u)/2)
    v=(a,b,a,b)
    ell=(b**6-a**6)*u**3/4
    assert ell.denominator==1 and ell.numerator%p
    assert level(x)==ell
    assert all(level(tuple(y+t*w for y,w in zip(x,v)))==ell
               for t in (1,2,3))
    # The sum of positions 1 and 3 in the signed coordinates is invariant,
    # equivalently the actual difference x1-x3=b²u. Therefore no integer
    # point exists on this affine line.
    assert (x[0]-x[2]).denominator==p
    indices=list(combinations(range(4),2))
    g={(i,j):gcd(v[i],v[j]) for i,j in indices}
    F={}
    for i,j in indices:
        k,l=[a for a in range(4) if a not in (i,j)]
        # This simple family has no private slope powers.
        F[i,j]=abs(x[i]*v[j]-x[j]*v[i])/(g[i,j]*g[k,l]**2)
    f=[F[0,1],F[0,2],F[0,3]]
    assert any(z.denominator%p==0 for z in f)
    def v5(x):
        out, a, b=0, x.numerator,x.denominator
        while a%5==0:
            a//=5
            out+=1
        while b%5==0:
            b//=5
            out-=1
        return out
    assert sorted(map(v5,f))==[-1,-1,2]
    f1,f2,f3=f
    assert f1*f2*f3==abs(ell)
    return ell


if __name__=="__main__":
    print("sextic direction irreducibility PASS (modulus):",check_degree_six_direction())
    check_secant_without_rational_conic()
    print("secant outside rational lines/conics PASS")
    print("rational line without integer point and denominator pattern PASS; level:",
          check_nonintegral_line_denominators())
