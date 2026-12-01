#!/usr/bin/env python3
"""A08 regression: every Choudhry anchor has h | q and h | scalar level."""

def block(P,Q,r):
    x=2*(P+Q)*r*r+4*Q*r+Q
    w=2*(P+Q)*r*r+4*Q*r-P+2*Q
    y=2*(P+Q)*r*r-(P-3*Q)*r-P
    z=2*(P+Q)*r*r+(P+5*Q)*r-P+2*Q
    return x,y,z,w

for P,Q in ((2,1),(7,4),(48,115),(13,9)):
    for r in range(2,9):
        x,y,z,w=block(P,Q,r)
        h=x-y-z+w
        q=x*x-y*y-z*z+w*w
        ell=x**3-y**3-z**3+w**3
        S=P+Q
        assert h==S
        assert ell==P**3+Q**3
        assert ell%h==0
        assert q%h==0

        for a,b,c,d in ((1,0,0,0),(2,-3,5,7),(-1,4,9,-2)):
            f=lambda u:a*u**3+b*u*u+c*u+d
            t=f(x)-f(y)-f(z)+f(w)
            assert t==a*ell+b*q+c*h
            assert t%h==0

print("PASS")
