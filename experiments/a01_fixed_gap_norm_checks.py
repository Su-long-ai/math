"""Exact checks for the A01 fixed pair-gap norm classification."""
from itertools import product

def P(coef,x):
    a,b,c,d=coef
    return ((a*x+b)*x+c)*x+d

checks=0
for coef in ((1,0,0,0),(1,-2,5,7),(-3,5,1,-2)):
    a,b,c,d=coef
    C0=12*a*c-4*b*b
    A=range(1,13)
    for x,y,z,w in product(A,repeat=4):
        if x==y or z==w:
            continue
        j=x-y
        jp=z-w
        t=P(coef,x)-P(coef,y)-P(coef,z)+P(coef,w)
        Y=3*a*(x+y)+2*b
        W=3*a*(z+w)+2*b
        K=12*a*t-3*a*a*(j**3-jp**3)-C0*(j-jp)
        assert j*Y*Y-jp*W*W==K

        if t:
            h=j-jp
            s=j+jp
            if K==0:
                assert h != 0
                assert (48*a*t) % h == 0
                assert 48*a*t == h*(9*a*a*s*s+3*a*a*h*h+4*C0)
        checks+=1

print(f"PASS: {checks} fixed-gap completed-square / resonance checks")
