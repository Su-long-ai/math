"""Actual integer adjacencies: direct interpolation vs the two-square elimination."""
from collections import defaultdict
from itertools import product
from math import gcd

def run(X,k):
    f=lambda a:a**3+k*a
    dyads=defaultdict(list)
    for a,b,c,d in product(X,repeat=4):
        u,v=c-a,d-b
        A=(3*a*a+k)*u+(3*b*b+k)*v
        B=3*(a*u*u+b*v*v)
        C=u**3+v**3
        y=f(c)+f(d)-f(a)-f(b)
        assert A+B+C==y
        dyads[y].append((A,B,C,a,b,c,d))
    counts=defaultdict(int)
    ex=None
    for D,tail in dyads.items():
        if not D:
            continue
        for _,_,_,a,b,c,d in dyads[-D]:
            P=f(a)+f(b)
            S,T,r,s=a+b,c+d,a-b,c-d
            h=S-T
            if not r or not s:
                counts["repeated"]+=len(tail)
                continue
            if not S or not T or not h:
                continue
            for A,B,C,i,j,l,m in tail:
                counts["finite-tests"]+=1
                value=A*S*h*h+B*S*S*h+C*S**3
                # Direct chord polynomial and swapped chord polynomial:
                A1=(3*a*a+k)*(c-a)+(3*b*b+k)*(d-b)+A
                A2=(3*a*a+k)*(d-a)+(3*b*b+k)*(c-b)+A
                C1=(c-a)**3+(d-b)**3+C
                C2=(d-a)**3+(c-b)**3+C
                assert (A1-A2,C1-C2)==(3*S*r*s,3*h*r*s)
                coincident=A1*C2==A2*C1
                assert coincident==(value==h**3*P)
                if not coincident:
                    continue
                counts["finite-hits"]+=1
                if C1*C2:
                    counts["genuine"]+=1
                    if ex is None:
                        ex=(a,b,c,d,i,j,l,m,S,h)
                assert not D%gcd(S,T)
                top=C or B or A
                assert top and not top%(abs(h)//gcd(S,T))
                z=h**3
                assert 3*h*r*r*h*h==(4*C-z)*S*S+4*B*S*h+(4*A-4*k*h)*h*h
                assert 3*h*s*s*h*h==(4*C-z)*S*S+(4*B+4*C+2*z)*S*h+(4*D-z-4*k*h)*h*h
                d1=16*B*B-4*(4*C-z)*(4*A-4*k*h)
                d2=(4*B+4*C+2*z)**2-4*(4*C-z)*(4*D-z-4*k*h)
                assert d2-d1==16*(2*B+3*C)*(z-C)
                if z!=4*C:
                    if not d1 and not d2:
                        assert not (2*B+3*C)*((3*C*A-B*B)**3-(3*k*C)**3*C)
                        counts["double-degenerate"]+=1
                    else:
                        counts["nonzero-discriminant"]+=1
                else:
                    assert 3*h*((B+3*C)*r*r-B*s*s)==4*(3*C*(A-k*h)-B*B)
                    if not B*(B+3*C)*(3*C*(A-k*h)-B*B):
                        assert not B*(B+3*C)*((3*C*A-B*B)**3-4*(3*k*C)**3*C)
                    counts["linear"]+=1
                assert not (f(a)+f(h-a)-D)%T
                # Guard the two paths at other rational positions as well.
                for t in (-1,2):
                    def path(c,d):
                        return f(a+t*(c-a))+f(b+t*(d-b))
                    assert path(c,d)-path(d,c)==3*t*(1-t)*r*s*(S-t*h)
    print("PASS adjacency",k,len(X),dict(counts),ex,flush=True)
    return counts

if __name__=="__main__":
    signed=run(list(range(-4,5)),0)
    nonpure=run(list(range(-4,5)),-7)
    positive=run(list(range(1,16)),0)
    assert signed["genuine"]+nonpure["genuine"]>0
    assert signed["nonzero-discriminant"]+nonpure["nonzero-discriminant"]>0
    assert positive["finite-tests"]>0
