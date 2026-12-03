#!/usr/bin/env python3
"""Q-native self-book counterexample to center-pair word-label injectivity.

Pure finite-field control:
  P(X)=X^3 over F_59.

Six records are globally signed-root private, have pair-score equality
(level 0 mod 59), and distinct native scores C.  Centers and outers all come
from the SAME book.  Under the lexicographically first live outer-chord rule
the complete two-port reservoir has 360 ordered words.

There are genuine cross-center collisions in the full word label
  (tau, H_word, nu_word).
In particular (25,33,8) occurs on two different ordered center pairs.

Therefore q-native exact-level equality + root privacy + synchronized
self-book structure do NOT by themselves yield the missing strictness.
The empirical separation seen in literal-integer-h books must use stronger
integer / second-prime CRT data.
"""

from collections import Counter, defaultdict

Q0 = 59

BOOK = [
    (17,5,15,52),
    (38,36,46,49),
    (57,47,58,20),
    (31,56,4,32),
    (45,22,24,6),
    (48,19,29,51),
]


def inv(a,p=Q0):
    a%=p
    if not a:
        raise ZeroDivisionError
    return pow(a,p-2,p)


def P(x):
    return x**3 % Q0


def Q(a,b):
    return (a*a+a*b+b*b)%Q0


def signed_key(x):
    a=x%Q0
    return min(a,(-a)%Q0)


def voltage(source,target):
    x,y=source
    z,w=target
    j=(x-y)%Q0
    r=(z-w)%Q0
    if not j or not r or (j-r)%Q0==0:
        return None
    return (
        (P(x)-P(y)-P(z)+P(w))
        *r*inv(j-r)
    )%Q0


def theta(source,target):
    x,y=source
    z,w=target

    if len({x%Q0,y%Q0,z%Q0,w%Q0})<4:
        return None

    j=(x-y)%Q0
    r=(z-w)%Q0
    if not j or not r:
        return None

    qxy=Q(x,y)
    qzw=Q(z,w)
    if not qxy:
        return None

    lam=(qzw*inv(qxy)-r*inv(j))%Q0

    if (z-x)%Q0==0:
        return None

    qzx=Q(z,x)
    if not qzx:
        return None

    mu=(
        Q(w,y)*inv(qzx)
        -(w-y)*inv(z-x)
    )%Q0

    if not lam or not mu:
        return None

    return lam*inv(mu)%Q0


def source_ports(R):
    x,w,y,z=R
    return (x,y),(x,z)


def outer_chords(R):
    a,b,c,d=R
    return [(a,c),(a,d),(b,c),(b,d)]


def select(port,outer):
    for idx,d in enumerate(outer_chords(outer)):
        v=voltage(port,d)
        t=theta(port,d)
        if v is not None and t is not None:
            return idx,d,v,t
    raise AssertionError("no live outer chord")


def main():
    K=len(BOOK)

    roots=[x for R in BOOK for x in R]
    assert len({signed_key(x) for x in roots})==4*K

    C=[]
    for x,w,y,z in BOOK:
        cup=(P(x)+P(w))%Q0
        clo=(P(y)+P(z))%Q0
        assert cup==clo
        C.append(cup)

    assert C==[23,48,34,28,57,41]
    assert len(set(C))==K

    choice={}
    for r,R in enumerate(BOOK):
        for pi,port in enumerate(source_ports(R)):
            for s,S in enumerate(BOOK):
                if s==r:
                    continue
                choice[(r,pi,s)]=select(port,S)

    walks={}
    for r in range(K):
        for s in range(K):
            if s==r:
                continue
            _,d1,z1,t1=choice[(r,0,s)]

            for u in range(K):
                if u in (r,s):
                    continue

                _,d2,z2,t2=choice[(r,1,u)]

                Z=(-z1+z2)%Q0
                Qv=t2*inv(t1)%Q0
                boundary=(d1[0]%Q0,d2[0]%Q0)

                walks[(r,s,u)]=(Z,Qv,boundary)

    assert len(walks)==K*(K-1)*(K-2)==120

    cells=defaultdict(list)

    for r in range(K):
        for rp in range(K):
            if rp==r:
                continue

            tau=(C[rp]-C[r])%Q0

            for s in range(K):
                if s in (r,rp):
                    continue

                for u in range(K):
                    if u in (r,rp,s):
                        continue

                    Z,Qv,beta=walks[(r,s,u)]
                    Zp,Qp,betap=walks[(rp,s,u)]

                    if beta!=betap:
                        continue

                    H=(Zp-Z)%Q0
                    nu=Qp*inv(Qv)%Q0
                    cells[(tau,H,nu)].append((r,rp,s,u))

    total=sum(len(v) for v in cells.values())
    assert total==K*(K-1)*(K-2)*(K-3)==360
    assert len(cells)==358
    assert max(map(len,cells.values()))==2

    expected={
        (25,33,8):[(0,1,4,5),(4,0,2,5)],
        (34,26,37):[(0,4,2,5),(1,0,4,5)],
    }

    cross={}
    for lab,words in cells.items():
        if len({(r,rp) for r,rp,s,u in words})>1:
            cross[lab]=words

    assert cross==expected

    # These are true cross-center collisions, not same-center outer provenance.
    assert all(
        len({(r,rp) for r,rp,s,u in words})==2
        for words in cross.values()
    )

    print("native_scores",C)
    print("ordered_walks",len(walks))
    print("ordered_words",total)
    print("joint_cells",len(cells))
    print("cross_center_collisions",cross)
    print("q_native_self_book_cross_center_collision=PASS")


if __name__=="__main__":
    main()
