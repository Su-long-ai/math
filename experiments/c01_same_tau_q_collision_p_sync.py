#!/usr/bin/env python3
"""C01 finite cross-prime regression for CP70 translated-label collisions.

On the five genuine p=251 literal-integer-h books from C08, build the
all-boundary relative one-port map F_e(s) for ordered center pairs e and
outer records s, using exactly the same q-live target-chord selection rule as
the batch dispersion regression.

For two center pairs e0,f in the SAME q-native tau matching and the same
port, group outer-record pairs (s,s') by the q translated label
    a_q = F_e0(s) F_f(s')^{-1}.
Whenever two distinct outer pairs collide in a_q and both p-side labels are
live, test whether their p translated labels also coincide.

Observed corpus result after adding two independently reconstructed private books:
- 18 directed collision cells in total;
- every one is p-synchronous;
- no p-asynchronous same-tau q collision occurs.

The two added books are globally root-private and signed cube-score-private at
both p=251 and q=233, have nonzero distinct upper/lower p-score rows, and a
common literal nonzero h divisible by q.

This is finite evidence only. It is deliberately a regression for a
cross-prime conjecture, not a theorem.
"""

from collections import defaultdict

P0 = 251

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
    # Independently reconstructed root-private / cube-score-private books.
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
    for d in outer_chords(R):
        if voltage(source,d,q) is not None and theta(source,d,q) is not None:
            return d
    return None


def rel_label(records,e,port_i,s,p,choices):
    r,rp=e
    target=choices[(r,port_i,s)]
    if target is None:
        return None
    c0=source_ports(records[r])[port_i]
    c1=source_ports(records[rp])[port_i]
    z0=voltage(c0,target,p)
    z1=voltage(c1,target,p)
    t0=theta(c0,target,p)
    t1=theta(c1,target,p)
    if None in (z0,z1,t0,t1):
        return None
    return ((z1-z0)%p, t1*inv(t0,p)%p)


def shift(L0,L1,p):
    if L0 is None or L1 is None:
        return None
    return ((L0[0]-L1[0])%p, L0[1]*inv(L1[1],p)%p)


def analyze(q,records):
    K=len(records)
    exact_scores=[R[0]**3+R[1]**3 for R in records]
    C=[S%q for S in exact_scores]

    choices={}
    for r in range(K):
        for port_i,source in enumerate(source_ports(records[r])):
            for s in range(K):
                if s!=r:
                    choices[(r,port_i,s)]=choose_q(source,records[s],q)

    Lq={}
    Lp={}
    for r in range(K):
        for rp in range(K):
            if r==rp:
                continue
            for port_i in (0,1):
                for s in range(K):
                    if s in (r,rp):
                        continue
                    Lq[(r,rp,port_i,s)]=rel_label(
                        records,(r,rp),port_i,s,q,choices)
                    Lp[(r,rp,port_i,s)]=rel_label(
                        records,(r,rp),port_i,s,P0,choices)

    collision_cells=0
    p_comparable=0
    p_synchronous=0
    bad=[]

    keys=[(r,rp,port_i)
          for r in range(K) for rp in range(K) if r!=rp
          for port_i in (0,1)]

    for e0 in keys:
        tau=(C[e0[1]]-C[e0[0]])%q
        for f in keys:
            if f==e0 or f[2]!=e0[2]:
                continue
            if (C[f[1]]-C[f[0]])%q != tau:
                continue

            groups=defaultdict(list)
            for s in range(K):
                if s in e0[:2]:
                    continue
                l0q=Lq.get(e0+(s,))
                l0p=Lp.get(e0+(s,))
                if l0q is None:
                    continue
                for sp in range(K):
                    if sp in f[:2]:
                        continue
                    l1q=Lq.get(f+(sp,))
                    l1p=Lp.get(f+(sp,))
                    aq=shift(l0q,l1q,q)
                    if aq is None:
                        continue
                    ap=shift(l0p,l1p,P0) if l0p and l1p else None
                    U=exact_scores[sp]-exact_scores[s]
                    groups[aq].append((s,sp,ap,U))

            for aq,edges in groups.items():
                if len(edges)<2:
                    continue
                collision_cells += 1
                aps=[e[2] for e in edges if e[2] is not None]
                if len(aps)>=2:
                    p_comparable += 1
                    if len(set(aps))==1:
                        p_synchronous += 1
                    else:
                        bad.append((e0,f,tau,aq,edges))

    return collision_cells,p_comparable,p_synchronous,bad


def main():
    totals=[0,0,0]
    all_bad=[]
    for q,records in BOOKS:
        row=analyze(q,records)
        print("q",q,"K",len(records),
              "collision_cells",row[0],
              "p_comparable",row[1],
              "p_synchronous",row[2])
        for i in range(3):
            totals[i]+=row[i]
        all_bad.extend(row[3])

    # Directed counting sees each geometric collision twice.
    assert totals == [18,18,18], totals
    assert not all_bad, all_bad
    print("same_tau_q_collision_p_sync=PASS")


if __name__=="__main__":
    main()
