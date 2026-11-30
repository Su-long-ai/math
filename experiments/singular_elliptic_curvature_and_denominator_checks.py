#!/usr/bin/env python3
"""Exact rational tests for the height/pitch and local-branch calculations."""

from fractions import Fraction as F
from math import inf
from singular_elliptic_jet_square_pitch_checks import jet, residue, val


def chart(sig, t0):
    sig, t0 = F(sig), F(t0)
    u = t0/sig
    b = -(u*u+1)/(2*u)
    a = (u*u-1)*(3*u*u+1)/(8*u**3*sig)
    t, z3, norm = jet(sig, t0)
    c = sig-b/(2*a)
    tv = sig*u*(5*u**4-6*u*u-3)/(2*(u*u-1)*(3*u*u+1))
    assert t(c) == tv
    for s in range(-50, 51, 10):
        assert t(s)-tv == a*(s-c)**2
    return a, b, t, z3, norm


def check():
    for u in [F(1,7), F(7,8), F(5,4), F(9), -F(17), -F(1,23)]:
        a,b,t,z3,norm = chart(F(11,4), F(11,4)*u)
        if abs(u) >= 2:
            c = F(11,4)-b/(2*a)
            assert a*t(c) > 0
            assert all(abs(t(s)) >= abs(t(c)) for s in (-6, 2, 11, 70))

    # Bad numerator overlap: only the excess v(g)-v(A0) is a pole.
    for p,u,c in [(7,8,1), (13,2,1), (3,10,2), (2,3,5)]:
        e = 17
        a,b,t,z3,norm = chart(p**e,p**e*u)
        assert val((u*u-1)*(3*u*u+1),p) == c
        assert val(a,p) == c-e-3*(p==2)
        for r in range((e-c+1)//2):
            assert val(t(p**e+p**r),p) == val(a,p)+2*r < 0

    for p,d1 in [(2,1),(3,2),(5,2),(7,1),(11,2)]:
        b = 3*d1
        sig, t0 = F(4*p**b,p**d1), F(4,p**d1)
        # Use odd g for the 2-adic case to make v(t0)=-d1.
        if p==2:
            sig,t0=F(p**b,p**d1),F(1,p**d1)
        a,bcoef,t,z3,norm=chart(sig,t0)
        if p==2:
            Q=[residue(8*norm(v),16) for v in range(16)]
            assert Q==[(3*v*v-4*v+8)%16 for v in range(16)]
            assert 0 not in Q
        elif p==3:
            mod=p**(d1+1)
            poly=[residue(3*norm(F(w,3)),mod) for w in range(mod)]
            hits=[w for w,y in enumerate(poly) if not y]
            assert len(hits)==2 and {w%3 for w in hits}=={0,1}
            assert all(val(t(sig*(1+F(w,3))),3)>=0 for w in hits)
        elif p==5:
            mod=p**d1
            assert not [v for v in range(mod) if residue(norm(v),mod)==0]
        else:
            mod=p**d1
            hits=[v for v in range(mod) if residue(norm(v),mod)==0]
            assert len(hits)==(2 if pow(-5%p,(p-1)//2,p)==1 else 0)
            assert all(val(t(sig*(1+v)),p)>=0 for v in hits)


if __name__ == "__main__":
    check()
    print("true elliptic jet real diameter and denominator branches: PASS")
