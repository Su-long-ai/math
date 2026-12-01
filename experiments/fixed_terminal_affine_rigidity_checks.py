#!/usr/bin/env python3
"""Finite exact weight/moment checks for the affine family exclusion."""
from itertools import product

for r in (13,11):  # split and inert
    x,u=1,2
    assert x%r and u%r
    w,z=x**3,u**3
    assert (w-z)%r and (w+z)%r
    y,c=x+r*r,u+2*r*r
    ww,zz=y**3,c**3
    V=ww-zz-w+z
    assert V%r**2==0 and V%r**3
    def moments(w,z,a,b,mod):
        return tuple((w*a**j-z*b**j)%mod for j in (1,2,3))
    # Global mod-r uniqueness for all originals and all candidate slopes.
    buckets={}
    for a,b in product(range(r),repeat=2):
        key=moments(w,z,a,b,r)
        assert key not in buckets
        buckets[key]=(a,b)
    assert len(buckets)==r*r
    # The representative with transverse owner slopes has a unique true lift.
    modulus=r*r
    a,b=2,4
    assert (a-b)%r
    key=moments(w,z,a,b,modulus)
    lifts=[(s,t) for s,t in product(range(a%r,modulus,r),range(b%r,modulus,r))
           if moments(ww,zz,s,t,modulus)==key]
    assert lifts==[(a,b)]
    # Nontransverse owners: no possible lift of all three exact moments
    # already modulo r^3 after a genuine depth-two change in m_0.
    modulus=r**3
    for a,b in ((2,2),(2,2+r),(2,2+r*r)):
        key=moments(w,z,a,b,modulus)
        assert not any(moments(ww,zz,s,t,modulus)==key
                       for s,t in product(range(a%r,modulus,r),range(b%r,modulus,r)))
        m0=w-z
        m1,m2,m3=(w*a**j-z*b**j for j in (1,2,3))
        delta=m1*m1-m0*m2
        assert delta==w*z*(a-b)**2
        assert m2*m2-m1*m3==a*b*delta
        assert (V*m2)%r**2==0 and (V*m2)%r**3
print("PASS: split and inert affine weighted moments, lift, and true depth-two Hankel exclusion")
