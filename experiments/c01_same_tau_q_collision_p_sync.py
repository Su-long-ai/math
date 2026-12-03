#!/usr/bin/env python3
"""C01 scope-corrected terminal translated-overlap regression.

The earlier version counted same-tau q translated-label collisions without
requiring the two center edges to be vertex-disjoint and without requiring
both outer leaves to avoid all four center leaves.  Every observed
"cross-prime synchronized" collision used exactly that forbidden role reuse.

This corrected version imposes the terminal CP73/74 root-private shape:
  * e0 and f are vertex-disjoint ordered center pairs in one q-native tau
    matching;
  * both outer leaves avoid all four center leaves;
  * the same deterministic q-live target-chord selection is retained.

Across the seven genuine/private literal-h books currently in the corpus,
there are zero repeated q translated-label cells under these live
restrictions.  This is finite dispersion evidence only.
"""

from collections import defaultdict

BOOKS = [
    (347, [(91,350,276,331),(7,89,96,238),(106,227,124,291),
           (18,108,34,246),(2,225,142,281),(164,228,214,272),
           (174,198,79,297),(224,234,49,335)]),
    (389, [(136,420,252,426),(21,155,179,245),(213,307,3,381),
           (12,280,90,336),(162,190,9,303),(40,134,92,264),
           (215,265,146,348)]),
    (389, [(223,302,184,332),(79,350,242,322),(282,343,36,406),
           (23,60,78,158),(7,56,104,148),(106,146,72,201)]),
    (317, [(54,232,225,237),(88,201,135,264),(87,246,173,282),
           (170,420,287,407),(153,361,212,376),(73,196,42,271)]),
    (233, [(66,412,52,408),(13,152,38,109),(69,132,45,72),
           (46,143,4,95),(62,148,50,106),(174,186,22,212)]),
    (233, [(10,130,114,169),(6,124,57,180),(76,100,16,177),
           (20,94,33,170),(88,118,1,186)]),
    (233, [(1,12,46,209),(26,198,188,218),(6,88,124,200),
           (95,105,8,224),(40,76,90,208)]),
]


def inv(a,p):
    a %= p
    if not a:
        return None
    return pow(a,p-2,p)


def P(x,p):
    return x**3 % p


def Q(a,b,p):
    return (a*a+a*b+b*b) % p


def voltage(source,target,p):
    x,y=source
    z,w=target
    j=(x-y)%p
    r=(z-w)%p
    den=inv(j-r,p)
    if not j or not r or den is None:
        return None
    return ((P(x,p)-P(y,p)-P(z,p)+P(w,p))*r*den)%p


def theta(source,target,p):
    x,y=source
    z,w=target
    if len({x%p,y%p,z%p,w%p})<4:
        return None
    j=(x-y)%p
    r=(z-w)%p
    if not j or not r:
        return None
    iqxy=inv(Q(x,y,p),p)
    ij=inv(j,p)
    izx=inv(z-x,p)
    iqzx=inv(Q(z,x,p),p)
    if None in (iqxy,ij,izx,iqzx):
        return None
    lam=(Q(z,w,p)*iqxy-r*ij)%p
    mu=(Q(w,y,p)*iqzx-(w-y)*izx)%p
    imu=inv(mu,p)
    if not lam or imu is None:
        return None
    return lam*imu%p


def source_ports(R):
    x,w,y,z=R
    return (x,y),(x,z)


def outer_chords(R):
    a,b,c,d=R
    return [(a,c),(a,d),(b,c),(b,d)]


def choose_q(source,R,q):
    for target in outer_chords(R):
        if voltage(source,target,q) is not None and theta(source,target,q) is not None:
            return target
    return None


def relative_label(records,e,port_i,s,q,choices):
    r,rp=e
    target=choices[(r,port_i,s)]
    if target is None:
        return None
    c0=source_ports(records[r])[port_i]
    c1=source_ports(records[rp])[port_i]
    z0=voltage(c0,target,q)
    z1=voltage(c1,target,q)
    t0=theta(c0,target,q)
    t1=theta(c1,target,q)
    if None in (z0,z1,t0,t1):
        return None
    return ((z1-z0)%q, t1*inv(t0,q)%q)


def group_shift(L0,L1,q):
    if L0 is None or L1 is None:
        return None
    return ((L0[0]-L1[0])%q, L0[1]*inv(L1[1],q)%q)


def analyze(q,records):
    K=len(records)
    scores=[R[0]**3+R[1]**3 for R in records]
    C=[S%q for S in scores]

    choices={}
    for r in range(K):
        for port_i,source in enumerate(source_ports(records[r])):
            for s in range(K):
                if s!=r:
                    choices[(r,port_i,s)]=choose_q(source,records[s],q)

    labels={}
    for r in range(K):
        for rp in range(K):
            if r==rp:
                continue
            for port_i in (0,1):
                for s in range(K):
                    if s in (r,rp):
                        continue
                    labels[(r,rp,port_i,s)] = relative_label(
                        records,(r,rp),port_i,s,q,choices)

    collision_cells=0
    keys=[(r,rp,port_i)
          for r in range(K) for rp in range(K) if r!=rp
          for port_i in (0,1)]

    for i,e0 in enumerate(keys):
        tau=(C[e0[1]]-C[e0[0]])%q
        for f in keys[i+1:]:
            if f[2]!=e0[2]:
                continue
            if set(e0[:2]) & set(f[:2]):
                continue
            if (C[f[1]]-C[f[0]])%q != tau:
                continue

            forbidden=set(e0[:2]+f[:2])
            groups=defaultdict(list)

            for s in range(K):
                if s in forbidden:
                    continue
                L0=labels.get(e0+(s,))
                if L0 is None:
                    continue

                for sp in range(K):
                    if sp in forbidden:
                        continue
                    L1=labels.get(f+(sp,))
                    a=group_shift(L0,L1,q)
                    if a is not None:
                        groups[a].append((s,sp))

            collision_cells += sum(1 for edges in groups.values() if len(edges)>=2)

    return collision_cells


def main():
    total=0
    for q,records in BOOKS:
        c=analyze(q,records)
        total += c
        print("q",q,"K",len(records),"terminal_collision_cells",c)

    assert total == 0, total
    print("terminal_private_translated_overlap_dispersion=PASS")


if __name__=="__main__":
    main()
