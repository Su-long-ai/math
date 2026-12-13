#!/usr/bin/env python3
"""Finite receiver calibration with adversarial actual second-jet carry values."""
from collections import Counter


def power_poly(coefs, x, p):
    z = 0
    for c in reversed(coefs):
        z = (z*x+c) % p
    return z


def receiver(p, Fs, Gs, filt=lambda t, a, b, c, u: True):
    """Pick K(t) after seeing all genuine solutions of the first fitted equation."""
    tabF = [[power_poly(F,x,p) for x in range(p)] for F in Fs]
    tabG = [[power_poly(G,x,p) for x in range(p)] for G in Gs]
    per_t = []
    excluded = 0
    for t in range(p):
        ft = (t*t*t + 7*t) % p
        d = (3*t*t + 7) % p
        counts = Counter()
        for a in range(p):
            for b in range(p):
                c = (t-a-b) % p
                if (tabF[0][a]+tabF[1][b]+tabF[2][c]) % p != ft:
                    continue
                u = (a+2*b+4*c) % p
                if not filt(t, a, b, c, u):
                    excluded += 1
                    continue
                counts[(tabG[0][a]+tabG[1][b]+tabG[2][c]-d*u) % p] += 1
        per_t.append(max(counts.values(), default=0))
    return sum(per_t), max(per_t), sum(z > 9 for z in per_t), excluded


if __name__ == "__main__":
    p = 43
    general_g = [(8,3,2,5),(3,7,1,6),(1,2,4,7)]
    cubic = (0,0,0,1)
    zero = (0,)
    cases = [
        ("generic cubic heads", [(0,0,1,3),(1,0,8,4),(2,1,0,5)], general_g, None),
        ("persistent pair planes", [(0,7,0,1)]*3, general_g,
          lambda t,a,b,c,u: all((x+y)%p for x,y in ((a,b),(b,c),(c,a)))),
        ("repeated cubic head xi nonzero", [(0,0,0,4),(0,0,0,4),cubic], general_g,None),
        ("triple head entire pair graph", [zero,zero,(0,7,0,1)], general_g,
          lambda t,a,b,c,u: (c**3+7*c-t**3-7*t)%p != 0),
        ("quadratic head with matching cubic quotient", [(0,0,1)]*3,
          [(0,0,0,2),(0,0,0,-2),zero],None),
        ("repeated conic head xi nonzero", [(0,0,2),(0,0,2),(0,0,-1)],general_g,None),
        ("affine v transverse to zero jet", [(0,2),(0,4),(0,1)],general_g,None),
        ("affine v on zero-jet graph", [(0,1),(0,2),(0,4)],general_g,
          lambda t,a,b,c,u: (u-t**3-7*t)%p != 0),
    ]
    for lab,Fs,Gs,filt in cases:
        out = receiver(p,Fs,Gs) if filt is None else receiver(p,Fs,Gs,filt)
        assert out[2] <= 8, (lab,out)
        if filt is not None:
            assert out[3] > 0 and out[0] == 0, (lab,out)
        print(f"{lab}: aggregate/maximum/rows_above_Bezout/paid={out}")
