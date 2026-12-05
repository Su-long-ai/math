#!/usr/bin/env python3
"""Same old two-port label with opposite signs of a genuine bilateral e3."""
from collections import Counter
from itertools import product
from math import prod
from check_support_relative_discriminant_old_mixed_pure import C, row, scales

def w(R):
    Z=C.z(R)
    return prod(2*(Z[0]+z)-sum(Z) for z in Z[1:])

def main():
    p,m,r=109,43,6
    a,h,b,k=scales(m,r)
    assert (a,h,b,k)==(781,2401,2845,1369)
    E=row(b,k,54)
    F=[row(a,h,u) for u in (49,73)]
    t=28158953943
    assert t%p==0 and all(sum(C.z(R))==t for R in (E,*F))
    A=set().union(E,*F,{46})
    assert len(A)==12
    assert len({sg*x%p for x in A for sg in (-1,1)})==24
    assert len({sg*C.f(x)%p for x in A for sg in (-1,1)})==24
    N=Counter((C.f(x)-C.f(y))%p for x,y in product(A,repeat=2))
    assert [N[(C.f(x)-C.f(y))%p] for x,y,_,_ in (E,*F)]==[3,4,4]
    for R in F:
        assert all(o%p for o in C.panels(E,R))
        assert C.mixed(E,R,p)==(89,25)
        z=C.z(R)[1:]
        target=-8*prod(x+y for i,x in enumerate(z) for y in z[i+1:])
        assert (target-w(R))%p==0
    zz=[(w(R)-w(E))%p for R in F]
    assert zz==[68,43] and [pow(z,(p-1)//2,p) for z in zz]==[p-1,1]
    print("PASS genuine old pure p=109, same weights and literal (H,Q), opposite quadratic Z signs")

if __name__=='__main__':
    main()
