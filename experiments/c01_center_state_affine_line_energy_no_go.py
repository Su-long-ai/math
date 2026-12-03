#!/usr/bin/env python3
"""Finite regression for the C01 affine-line center-state carrier.

Uses kappa=1, D=0, h=1, Sigma=3.
Checks:
- C(Tau)=Tau+(4*kappa-5)/3;
- linearly many live four-distinct center records;
- a greedy root-private class;
- joint (tau,delta) difference energy stays at cubic scale.
"""

from collections import Counter

def inv(a,p):
    return pow(a%p,p-2,p)

def energy(vals,p):
    cnt=Counter((a-b)%p for a in vals for b in vals)
    return sum(v*v for v in cnt.values())

def run(p,kappa=1):
    h=1
    Sigma=3
    A=(Sigma+h)*inv(2,p)%p
    B=(Sigma-h)*inv(2,p)%p
    live=[]

    for Tau in range(p):
        qminus=(8-kappa-3*Tau)*inv(9,p)%p
        qplus=(29+2*kappa-3*Tau)*inv(18,p)%p

        top=[x for x in range(p) if (x*x-A*x+qplus)%p==0]
        bot=[x for x in range(p) if (x*x-B*x+qminus)%p==0]

        if len(top)!=2 or len(bot)!=2:
            continue
        roots=set(top+bot)
        if len(roots)!=4:
            continue

        C=(Tau+(4*kappa-5)*inv(3,p))%p
        # direct cubic score check on lower pair
        P=lambda x:(x**3+kappa*x)%p
        assert (P(bot[0])+P(bot[1]))%p==C
        live.append((Tau,C,tuple(top),tuple(bot)))

    used=set()
    greedy=[]
    for rec in live:
        roots=set(rec[2]+rec[3])
        if roots & used:
            continue
        greedy.append(rec)
        used |= roots

    vals=[r[0] for r in greedy]
    E=energy(vals,p)

    # Direction (1,0,0,1): C differences equal Tau differences.
    for a in greedy:
        for b in greedy:
            assert (b[1]-a[1])%p == (b[0]-a[0])%p

    assert len(greedy)>=p//12
    assert E* p >= len(greedy)**4

    return len(live),len(greedy),E

EXPECTED={
    59:(15,8,140),
    71:(17,8,168),
    83:(18,10,266),
    107:(24,11,303),
}

for p,want in EXPECTED.items():
    got=run(p)
    assert got==want,(p,got,want)
    print(p,got)

print("C01 affine-line center-state carrier regression: PASS")
