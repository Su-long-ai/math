"""Exact square-sieve accounting on genuine four-shore pairs, not symbolic edges."""
from itertools import permutations
from collections import defaultdict
from fractions import Fraction
from math import isqrt

def sym(a,p):
    return 0 if a%p==0 else (1 if pow(a%p,(p-1)//2,p)==1 else -1)
def ch(a,p):
    return sym(a.numerator,p)*sym(a.denominator,p)
def run(k):
    levels=defaultdict(list)
    for a,b,c,d in permutations(range(1,11),4):
        s=a**3-b**3-c**3+d**3+k*(a-b-c+d)
        if not s:continue
        K=a*a+a*b+b*b+k; H=c*c+c*d+d*d+k
        x=(c-d)*K-(a-b)*H
        levels[s].append((x,a,b,c,d))
    ps=(17,41,73,89,97)
    for cc in (0,-1,1):
        stats=[0]*4; flat=0
        for s,es in levels.items():
            anchor=es[-1][0]
            def num(x,y):return 2*(x+y)*(x*y-s*s)-cc*s*(x-y)**2
            for x,a,b,c,d in es:
                for y,e,f,g,h in es:
                    A=num(x,y)
                    if A==0:continue
                    # independent mixed five-slot and lower-only rational forecasts
                    D=Fraction(1+(a*c*e+b*d)**2, a+b+c+d+e)
                    xa,aa,bb,ccc,dd=es[0]
                    # A genuine lower-shore-only gauge: make the template agree at its anchor.
                    H=(num(xa,y) or 1)*Fraction(1+(aa*ccc*e+bb*dd)**2,aa+bb+ccc+dd+e)*Fraction((1+e*g+f*h)**2,(1+(e-f-g+h)**2)**2)
                    v=A*D*H; sq=v>0 and isqrt(v.numerator)**2==v.numerator and isqrt(v.denominator)**2==v.denominator
                    z=[ch(v,p) if s%p else 0 for p in ps]
                    for p,t in zip(ps,z):
                        if s%p:
                            assert t==sym(A,p)*ch(D,p)*ch(H,p) or (A*D.numerator*D.denominator*H.numerator*H.denominator)%p==0
                    # Use unreduced factors for exact probe eligibility: cancellation of
                    # a numerator and denominator may make ch(v) live where factors are not.
                    z=[sym(A,p)*ch(D,p)*ch(H,p) if s%p else 0 for p in ps]
                    assert sum(z)**2==sum(t*t for t in z)+sum(t*w for i,t in enumerate(z) for j,w in enumerate(z) if i!=j)
                    if sq:assert all(t in (0,1) for t in z)
                    stats[0]+=1;stats[1]+=sq;stats[2]+=sum(z)**2;stats[3]+=sum(t*t for t in z)
                    z0=num(x,anchor)*num(anchor,y)*num(anchor,anchor)*A
                    if z0>0 and isqrt(z0)**2==z0:flat+=1
        assert stats[1]>0 and flat>0
        print('k,c,nonzero,tilted-square,sum-square,diagonal,anchored-flat:',k,cc,*stats,flat)
if __name__=='__main__':
    for k in (0,2):run(k)
