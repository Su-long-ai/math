#!/usr/bin/env python3
"""Exact regression for the A03 affine tracking negative control."""

def P0(x):
    return x**3

def carry(anchor, partner):
    x,y=anchor
    z,w=partner
    return P0(x)-P0(y)-P0(z)+P0(w)

def rho(anchor, partner):
    x,y=anchor
    z,w=partner
    return (x-z)*(w-y)*(w-z)

def raw_R(anchor, partner):
    x,y=anchor
    return (x-y)*rho(anchor,partner)

for r in range(10,101):
    C1=(-3,5)
    C2=(1,3)
    c1=(r,7+2*r)
    c2=(8+r,9+2*r)

    expected=7*r**3+84*r**2+294*r+191
    assert carry(C1,c1)==expected
    assert carry(C2,c2)==expected

    expected_rho=-2*(r+1)*(r+3)*(r+7)
    assert rho(C1,c1)==expected_rho
    assert rho(C2,c2)==expected_rho
    assert raw_R(C1,c1)==4*raw_R(C2,c2)

    # Shift by 100 and use P(X)=(X-100)^3: values and all differences are
    # exactly the original fixture, while every root is positive.
    roots=[x+100 for x in (*C1,*c1,*C2,*c2)]
    assert min(roots)>0
    assert len(set(roots))==8

print({
    "r_range":"10..100",
    "identical_carry":True,
    "identical_normalized_resultant":True,
    "raw_resultant_ratio":4,
    "positive_shifted_fixture":True,
})
print("A03 affine score-row negative control: PASS")
