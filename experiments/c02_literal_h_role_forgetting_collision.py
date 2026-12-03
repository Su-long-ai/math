#!/usr/bin/env python3
"""Finite no-go: forgetting the fixed finite port role can create a genuine
cross-center word collision even in a common-literal-h, fixed-p-row CRT book.

Uses the K=8 physical book from the C08 literal-h batch verifier.
"""

from collections import defaultdict
from itertools import product

P0=251
Q0=347
H=-13660696
BOOK=[
 (91,350,276,331),(7,89,96,238),(106,227,124,291),(18,108,34,246),
 (2,225,142,281),(164,228,214,272),(174,198,79,297),(224,234,49,335),
]

def inv(a,p):
    a%=p
    if not a:
        raise ZeroDivisionError
    return pow(a,p-2,p)

def P(x):
    return x**3%Q0

def Q(a,b):
    return (a*a+a*b+b*b)%Q0

def voltage(source,target):
    x,y=source; z,w=target
    j=(x-y)%Q0; r=(z-w)%Q0
    if not j or not r or (j-r)%Q0==0:
        return None
    return ((P(x)-P(y)-P(z)+P(w))*r*inv(j-r,Q0))%Q0

def theta(source,target):
    x,y=source; z,w=target
    if len({x%Q0,y%Q0,z%Q0,w%Q0})<4:
        return None
    j=(x-y)%Q0; r=(z-w)%Q0
    if not j or not r or (z-x)%Q0==0:
        return None
    qxy=Q(x,y); qzx=Q(z,x)
    if not qxy or not qzx:
        return None
    lam=(Q(z,w)*inv(qxy,Q0)-r*inv(j,Q0))%Q0
    mu=(Q(w,y)*inv(qzx,Q0)-(w-y)*inv(z-x,Q0))%Q0
    if not lam or not mu:
        return None
    return lam*inv(mu,Q0)%Q0

def ports(R):
    x,w,y,z=R
    return (x,y),(x,z)

def chords(R):
    a,b,c,d=R
    return ((a,c),(a,d),(b,c),(b,d))

def main():
    K=len(BOOK)
    assert H%Q0==0
    for x,w,y,z in BOOK:
        assert x**3+w**3-y**3-z**3==H
        assert (x**3+w**3)%P0==2
        assert (y**3+z**3)%P0==23

    C=[(P(x)+P(w))%Q0 for x,w,y,z in BOOK]
    assert len(set(C))==K

    cells=defaultdict(list)

    for il,ir in product(range(4),repeat=2):
        walks={}
        for r in range(K):
            c1,c2=ports(BOOK[r])
            for s in range(K):
                if s==r:
                    continue
                d1=chords(BOOK[s])[il]
                z1=voltage(c1,d1); t1=theta(c1,d1)
                if z1 is None or t1 is None:
                    continue
                for u in range(K):
                    if u in (r,s):
                        continue
                    d2=chords(BOOK[u])[ir]
                    z2=voltage(c2,d2); t2=theta(c2,d2)
                    if z2 is None or t2 is None:
                        continue
                    walks[(r,s,u)]=((-z1+z2)%Q0,t2*inv(t1,Q0)%Q0)

        for r in range(K):
            for rp in range(K):
                if r==rp:
                    continue
                tau=(C[rp]-C[r])%Q0
                for s in range(K):
                    if s in (r,rp):
                        continue
                    for u in range(K):
                        if u in (r,rp,s):
                            continue
                        a=walks.get((r,s,u)); b=walks.get((rp,s,u))
                        if a is None or b is None:
                            continue
                        Z,Qv=a; Zp,Qp=b
                        lab=(tau,(Zp-Z)%Q0,Qp*inv(Qv,Q0)%Q0)
                        cells[lab].append((r,rp,s,u,il,ir))

    cross=[]
    for lab,ws in cells.items():
        if len({(r,rp) for r,rp,_,_,_,_ in ws})>1:
            cross.append((lab,ws))

    assert len(cross)==6

    wanted=(258,333,229)
    ws=dict(cross)[wanted]
    assert ws==[
        (0,2,6,7,0,3),
        (5,4,7,3,3,3),
    ]

    print("role_forgetting_cross_center_collision=PASS")
    print("cross_center_cells",len(cross))
    print("example",wanted,ws)

if __name__=="__main__":
    main()
