#!/usr/bin/env python3
"""SymPy coefficient checks for the actual score-discriminant surface."""
from itertools import combinations
from sympy import Poly, expand, prod, symbols

x, A, B = symbols("x A B")
w, s, d, t = symbols("w s d t")
ee2, ee3, ee4, delta = symbols("e2 e3 e4 delta")


def elementary(zs, k):
    return sum(prod(q) for q in combinations(zs,k))


def main():
    boundary=((x+A)/2,(x-A)/2,(-x+B)/2,(-x-B)/2)
    dn=elementary(boundary,3)**2-4*elementary(boundary,2)*elementary(boundary,4)
    assert expand(16*dn-(x*x-A*B)*(x*x+A*B)*(2*x*x-A*A-B*B))==0
    local=(1,t*w-1-s,(s+d)/2,(s-d)/2)
    a=ee2*w*w-elementary(local,2)
    b=elementary(local,3)-ee3*w**3
    c=ee4*w**4-elementary(local,4)
    local_poly=Poly(b*b-4*a*c-delta*w**6,s,d,w)
    principal=0
    for (i,j,k),coeff in local_poly.terms():
        deg=i+2*j+k
        assert deg>=4
        if deg==4:
            principal+=coeff*s**i*d**j*w**k
    P=(s/2)**4-t*w*(s/2)**3+ee2*w*w*(s/2)**2-ee3*w**3*(s/2)+ee4*w**4
    assert expand(principal-d*d+4*P)==0
    print("PASS exact three-conic boundary and general exceptional weighted principal part")


if __name__=="__main__":
    main()
