#!/usr/bin/env python3
"""Batch literal-integer-h two-port dispersion regression.

Five independent exact-integer books found in the genuine p=251 translated
score search are hard-coded below.  Every book has:
  * P(X)=X^3;
  * one fixed pair of p-score planes (c,d);
  * one common literal nonzero exact level h;
  * one q from the native second-prime bank with q|h;
  * global signed root and signed cube-score privacy at p and q.

For each center port / outer record use the lexicographically first LIVE
positive-negative outer chord among
  (pos1,neg1),(pos1,neg2),(pos2,neg1),(pos2,neg2).
This is a nontrivial rule: the K=8 book needs six second-chord fallbacks.

For all ordered complete four-leaf words compute the physical q-native
  (tau, H_word, nu_word)
label.  All five books are completely collision-free.

This is finite evidence, not an asymptotic theorem.
"""

from collections import Counter

P0 = 251

BOOKS = [
    dict(
        K=8, c=2, d=23, h=-13_660_696, q=347,
        records=[
            (91,350,276,331),
            (7,89,96,238),
            (106,227,124,291),
            (18,108,34,246),
            (2,225,142,281),
            (164,228,214,272),
            (174,198,79,297),
            (224,234,49,335),
        ],
        expected_fallbacks={0:386,1:6},
    ),
    dict(
        K=7, c=13, d=24, h=-16_708_328, q=389,
        records=[
            (136,420,252,426),
            (21,155,179,245),
            (213,307,3,381),
            (12,280,90,336),
            (162,190,9,303),
            (40,134,92,264),
            (215,265,146,348),
        ],
        expected_fallbacks={0:252},
    ),
    dict(
        K=6, c=8, d=9, h=-4_190_697, q=389,
        records=[
            (223,302,184,332),
            (79,350,242,322),
            (282,343,36,406),
            (23,60,78,158),
            (7,56,104,148),
            (106,146,72,201),
        ],
        expected_fallbacks={0:150},
    ),
    dict(
        K=6, c=5, d=11, h=-12_058_046, q=317,
        records=[
            (54,232,225,237),
            (88,201,135,264),
            (87,246,173,282),
            (170,420,287,407),
            (153,361,212,376),
            (73,196,42,271),
        ],
        expected_fallbacks={0:150},
    ),
    dict(
        K=6, c=5, d=23, h=2_164_104, q=233,
        records=[
            (66,412,52,408),
            (13,152,38,109),
            (69,132,45,72),
            (46,143,4,95),
            (62,148,50,106),
            (174,186,22,212),
        ],
        expected_fallbacks={0:144,1:6},
    ),
]


def inv(a,p):
    a %= p
    if not a:
        raise ZeroDivisionError
    return pow(a,p-2,p)


def signed_key(v,p):
    a=v%p
    return min(a,(-a)%p)


def analyze(cfg):
    q=cfg["q"]
    records=cfg["records"]
    K=len(records)
    assert K==cfg["K"]
    assert cfg["h"] % q == 0

    def P(x):
        return x**3 % q

    def Q(a,b):
        return (a*a+a*b+b*b) % q

    def voltage(source,target):
        x,y=source
        z,w=target
        j=(x-y)%q
        r=(z-w)%q
        if not j or not r or (j-r)%q==0:
            return None
        return (
            (P(x)-P(y)-P(z)+P(w))
            * r * inv(j-r,q)
        ) % q

    def theta(source,target):
        x,y=source
        z,w=target
        if len({x%q,y%q,z%q,w%q})<4:
            return None
        j=(x-y)%q
        r=(z-w)%q
        if not j or not r:
            return None

        qxy=Q(x,y)
        qzw=Q(z,w)
        if not qxy:
            return None
        lam=(qzw*inv(qxy,q)-r*inv(j,q))%q

        if (z-x)%q==0:
            return None
        qzx=Q(z,x)
        if not qzx:
            return None
        mu=(
            Q(w,y)*inv(qzx,q)
            -(w-y)*inv(z-x,q)
        )%q

        if not lam or not mu:
            return None
        return lam*inv(mu,q)%q

    def source_ports(R):
        x,w,y,z=R
        return (x,y),(x,z)

    def outer_chords(S):
        a,b,c,d=S
        return [(a,c),(a,d),(b,c),(b,d)]

    def select(port,S):
        for idx,d in enumerate(outer_chords(S)):
            v=voltage(port,d)
            t=theta(port,d)
            if v is not None and t is not None:
                return idx,d,v,t
        raise AssertionError("no live outer chord")

    # Exact integer and two-prime privacy checks.
    roots=[x for R in records for x in R]
    assert len(set(roots))==4*K

    for prime in (P0,q):
        assert len({signed_key(x,prime) for x in roots})==4*K
        assert len({signed_key(x**3,prime) for x in roots})==4*K

    C=[]
    for x,w,y,z in records:
        assert x**3+w**3-y**3-z**3==cfg["h"]
        assert (x**3+w**3)%P0==cfg["c"]
        assert (y**3+z**3)%P0==cfg["d"]

        cup=(P(x)+P(w))%q
        clo=(P(y)+P(z))%q
        assert cup==clo
        C.append(cup)

    assert len(set(C))==K

    # Precompute deterministic port choices.
    choice={}
    fallback=Counter()
    for r,R in enumerate(records):
        for port_i,port in enumerate(source_ports(R)):
            for s,S in enumerate(records):
                if s==r:
                    continue
                idx,d,v,t=select(port,S)
                choice[(r,port_i,s)]=(d,v,t)
                fallback[idx]+=1

    assert dict(fallback)==cfg["expected_fallbacks"]

    # Complete two-port walks.
    walks={}
    for r in range(K):
        for s in range(K):
            if s==r:
                continue
            d1,z1,t1=choice[(r,0,s)]
            for u in range(K):
                if u in (r,s):
                    continue
                d2,z2,t2=choice[(r,1,u)]
                Z=(-z1+z2)%q
                Qv=t2*inv(t1,q)%q
                beta=(d1[0]%q,d2[0]%q)
                walks[(r,s,u)]=(Z,Qv,beta)

    assert len(walks)==K*(K-1)*(K-2)

    # Complete common-boundary words and joint labels.
    total=Counter()
    word_count=0

    for r in range(K):
        for rp in range(K):
            if r==rp:
                continue
            tau=(C[rp]-C[r])%q

            for s in range(K):
                if s in (r,rp):
                    continue
                for u in range(K):
                    if u in (r,rp,s):
                        continue

                    Z,Qv,beta=walks[(r,s,u)]
                    Zp,Qp,betap=walks[(rp,s,u)]
                    assert beta==betap

                    H=(Zp-Z)%q
                    nu=Qp*inv(Qv,q)%q
                    total[(tau,H,nu)]+=1
                    word_count+=1

    expected=K*(K-1)*(K-2)*(K-3)
    assert word_count==expected
    assert len(total)==expected
    assert max(total.values())==1
    assert sum(v*v for v in total.values())==expected

    return dict(
        K=K,
        q=q,
        h=cfg["h"],
        walks=len(walks),
        words=word_count,
        cells=len(total),
        max_fibre=max(total.values()),
        fallback=dict(fallback),
    )


def main():
    out=[analyze(cfg) for cfg in BOOKS]
    for row in out:
        print(row)
    assert [x["K"] for x in out]==[8,7,6,6,6]
    print("literal_integer_h_two_port_batch_dispersion=PASS")


if __name__=="__main__":
    main()
