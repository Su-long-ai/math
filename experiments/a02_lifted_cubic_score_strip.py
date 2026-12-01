#!/usr/bin/env python3
"""Regression for the lifted cubic score-strip identities."""

def lift_score(P, x, p):
    value=P(x)
    r=value % p
    q=(value-r)//p
    return r,q


def chord_code(P,x,y,p):
    s=P(x)-P(y)
    g=s % p
    assert g != 0
    k=(s-g)//p
    return g,k


def main():
    polys=[
        lambda x:x**3,
        lambda x:2*x**3-3*x*x+5*x+7,
    ]
    for P in polys:
        for p in [101,107,131]:
            A=list(range(1,20))
            # Only test chords with nonzero residue.
            for x in A:
                for y in A:
                    if x==y or (P(x)-P(y))%p==0:
                        continue
                    rx,qx=lift_score(P,x,p)
                    ry,qy=lift_score(P,y,p)
                    g,k=chord_code(P,x,y,p)
                    eps=0 if rx>ry else 1
                    assert (g,k)==(rx-ry+eps*p, qx-qy-eps)

            chords=[]
            for x in A:
                for y in A:
                    if x!=y and (P(x)-P(y))%p:
                        g,k=chord_code(P,x,y,p)
                        chords.append((x,y,g,k))

            # Same-column pairs must satisfy one of the three lifted targets.
            for x,y,g,k0 in chords:
                for z,w,g1,k1 in chords:
                    if g1!=g:
                        continue
                    L=k0-k1
                    rx,qx=lift_score(P,x,p)
                    ry,qy=lift_score(P,y,p)
                    rz,qz=lift_score(P,z,p)
                    rw,qw=lift_score(P,w,p)
                    lhs=(rx-ry-rz+rw, qx-qy-qz+qw)
                    assert lhs in [
                        (-p,L+1),
                        (0,L),
                        (p,L-1),
                    ]
    print("A02 lifted cubic score-strip regression: PASS")


if __name__=="__main__":
    main()
