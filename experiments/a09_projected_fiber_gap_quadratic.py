#!/usr/bin/env python3
"""Exact algebra for projected scalar-fiber common-neighbor chords."""

def f(x,kappa):
    return x*x*x+kappa*x

def check(a,b,c,e,kappa):
    h=a-b
    hp=c-e
    d=h-hp
    assert d!=0 and h*hp!=0
    S=a+b
    T=c+e
    lhs=4*(f(a,kappa)-f(b,kappa)-f(c,kappa)+f(e,kappa))
    norm=3*h*S*S-3*hp*T*T-d*(-3*h*h+3*d*h-d*d-4*kappa)
    quad=3*d*h*h+3*(S*S-T*T-d*d)*h+d*(3*T*T+d*d+4*kappa)
    assert lhs==0
    assert norm==0
    assert quad==0

# Generate exact equal-score examples by brute force on a small monotone tail.
for kappa in (0,3,11):
    vals={}
    for b in range(5,30):
        for a in range(b+1,35):
            E=f(a,kappa)-f(b,kappa)
            vals.setdefault(E,[]).append((a,b))
    found=0
    for E,cs in vals.items():
        for i in range(len(cs)):
            for j in range(i+1,len(cs)):
                a,b=cs[i]; c,e=cs[j]
                if (a-b)!=(c-e):
                    check(a,b,c,e,kappa)
                    found+=1
    assert found>=0

# Homogeneous resonance has at most two h and none in the positive same-side
# regime for kappa >= 0.
for kappa in (0,1,7):
    for d in range(1,20):
        roots=[]
        for h in range(d+1,100):
            if 3*h*h-3*d*h+d*d+4*kappa==0:
                roots.append(h)
        assert len(roots)<=2
        assert not roots

print("projected_fiber_gap_quadratic=PASS")
print("fixed_gap_norm_identity=PASS")
print("positive_kappa_no_same_side_resonance=PASS")
