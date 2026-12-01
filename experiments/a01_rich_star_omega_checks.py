"""Finite-field regression for the one-star (p,Omega) fibre."""
from collections import Counter

def P(x,p):
    return x**3 % p

def Q(x,y,p):
    return (x*x+x*y+y*y) % p

def omega(x,w,y,z,p):
    j=(x-y)%p
    jp=(z-w)%p
    return (j*Q(z,w,p)-jp*Q(x,y,p))%p

for p in (17,23,29,41):
    worst=0
    witness=None
    for x in range(p):
        for w in range(p):
            C=(P(x,p)+P(w,p))%p
            # For the pure cube, C != 0 is the nonexceptional irreducible case.
            if C==0:
                continue
            hist=Counter()
            for y in range(p):
                for z in range(p):
                    if (P(y,p)+P(z,p)-C)%p:
                        continue
                    hist[omega(x,w,y,z,p)]+=1
            local=max(hist.values(),default=0)
            if local>worst:
                worst=local
                witness=(p,x,w,C,max(hist,key=hist.get))
            assert local<=9
    print("p",p,"worst fibre",worst,"witness",witness)

print("PASS: all tested nonexceptional one-star Omega fibres <= 9")
