"""Finite-field regression for the joint A01/main determinant code."""
from collections import Counter

def P(coef,x,p):
    a,b,c,d=coef
    return (((a*x+b)*x+c)*x+d)%p

def cof(coef,x,y,p):
    a,b,c,_=coef
    return (a*(x*x+x*y+y*y)+b*(x+y)+c)%p

for p in (17,23,29,41):
    coef=(1,3,5,7)
    rows={}
    for x in range(p):
        for y in range(p):
            if x==y:
                continue
            g=(P(coef,x,p)-P(coef,y,p))%p
            rows.setdefault(g,[]).append((x,y))

    worst=0
    witness=None
    for g,chords in rows.items():
        if g==0:
            continue
        hist=Counter()
        for x,y in chords:
            j=(x-y)%p
            s=(x+y)%p
            q=cof(coef,x,y,p)
            for z,w in chords:
                if (x,y)==(z,w):
                    continue
                jp=(z-w)%p
                sp=(z+w)%p
                qp=cof(coef,z,w,p)
                Omega=(j*qp-jp*q)%p
                Dsec=(j*jp*(sp-s))%p
                if Omega==0 or Dsec==0:
                    continue
                hist[Omega,Dsec]+=1

        if hist:
            local=max(hist.values())
            if local>worst:
                worst=local
                witness=(p,g,max(hist,key=hist.get))
        assert max(hist.values(),default=0) <= 24

    print("p",p,"worst joint fibre",worst,"witness",witness)

print("PASS: all tested nonzero (g,Omega,Dsec) fibres <= 24")
