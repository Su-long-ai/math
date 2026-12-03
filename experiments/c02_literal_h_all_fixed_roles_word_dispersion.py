#!/usr/bin/env python3
"""All fixed physical port roles on five genuine common-h CRT books.

Finite evidence only. For each book and every global fixed role pattern
(left chord index, right chord index) in {0,1,2,3}^2, compute every live
complete two-port word with that same role pattern and test whether a joint
(tau,H,nu) cell contains two distinct ordered center pairs.

All 80 book/role-pattern tests are cross-center collision-free.
"""

from collections import defaultdict

P0=251
BOOKS=[
 dict(K=8,c=2,d=23,h=-13660696,q=347,records=[
 (91,350,276,331),(7,89,96,238),(106,227,124,291),(18,108,34,246),
 (2,225,142,281),(164,228,214,272),(174,198,79,297),(224,234,49,335)]),
 dict(K=7,c=13,d=24,h=-16708328,q=389,records=[
 (136,420,252,426),(21,155,179,245),(213,307,3,381),(12,280,90,336),
 (162,190,9,303),(40,134,92,264),(215,265,146,348)]),
 dict(K=6,c=8,d=9,h=-4190697,q=389,records=[
 (223,302,184,332),(79,350,242,322),(282,343,36,406),(23,60,78,158),
 (7,56,104,148),(106,146,72,201)]),
 dict(K=6,c=5,d=11,h=-12058046,q=317,records=[
 (54,232,225,237),(88,201,135,264),(87,246,173,282),(170,420,287,407),
 (153,361,212,376),(73,196,42,271)]),
 dict(K=6,c=5,d=23,h=2164104,q=233,records=[
 (66,412,52,408),(13,152,38,109),(69,132,45,72),(46,143,4,95),
 (62,148,50,106),(174,186,22,212)]),
]

def inv(a,p):
    a%=p
    if not a:
        raise ZeroDivisionError
    return pow(a,p-2,p)

def analyze(cfg):
    q=cfg["q"]; R=cfg["records"]; K=len(R)

    def P(x):
        return x**3%q

    def Q(a,b):
        return (a*a+a*b+b*b)%q

    def voltage(c,d):
        x,y=c; z,w=d
        j=(x-y)%q; r=(z-w)%q
        if not j or not r or (j-r)%q==0:
            return None
        return ((P(x)-P(y)-P(z)+P(w))*r*inv(j-r,q))%q

    def theta(c,d):
        x,y=c; z,w=d
        if len({x%q,y%q,z%q,w%q})<4:
            return None
        j=(x-y)%q; r=(z-w)%q
        if not j or not r or (z-x)%q==0:
            return None
        qxy=Q(x,y); qzx=Q(z,x)
        if not qxy or not qzx:
            return None
        lam=(Q(z,w)*inv(qxy,q)-r*inv(j,q))%q
        mu=(Q(w,y)*inv(qzx,q)-(w-y)*inv(z-x,q))%q
        if not lam or not mu:
            return None
        return lam*inv(mu,q)%q

    def ports(T):
        x,w,y,z=T
        return (x,y),(x,z)

    def chords(T):
        a,b,c,d=T
        return ((a,c),(a,d),(b,c),(b,d))

    assert cfg["h"]%q==0
    for x,w,y,z in R:
        assert x**3+w**3-y**3-z**3==cfg["h"]
        assert (x**3+w**3)%P0==cfg["c"]
        assert (y**3+z**3)%P0==cfg["d"]

    C=[(P(x)+P(w))%q for x,w,y,z in R]
    assert len(set(C))==K

    rows=[]
    for il in range(4):
      for ir in range(4):
        walks={}
        for r in range(K):
            c1,c2=ports(R[r])
            for s in range(K):
                if s==r:
                    continue
                d1=chords(R[s])[il]
                z1=voltage(c1,d1); t1=theta(c1,d1)
                if z1 is None or t1 is None:
                    continue
                for u in range(K):
                    if u in (r,s):
                        continue
                    d2=chords(R[u])[ir]
                    z2=voltage(c2,d2); t2=theta(c2,d2)
                    if z2 is None or t2 is None:
                        continue
                    walks[(r,s,u)]=((-z1+z2)%q,t2*inv(t1,q)%q)

        cells=defaultdict(list)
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
                a=walks.get((r,s,u)); b=walks.get((rp,s,u))
                if a is None or b is None:
                    continue
                Z,Qv=a; Zp,Qp=b
                lab=(tau,(Zp-Z)%q,Qp*inv(Qv,q)%q)
                cells[lab].append((r,rp,s,u))

        cross=0
        for ws in cells.values():
            if len({(r,rp) for r,rp,_,_ in ws})>1:
                cross+=1
        assert cross==0
        rows.append((il,ir,len(walks),sum(map(len,cells.values())),len(cells)))

    assert len(rows)==16
    return rows

def main():
    total=0
    for cfg in BOOKS:
        rows=analyze(cfg)
        total+=len(rows)
        print("K,q,role_patterns",cfg["K"],cfg["q"],len(rows))
    assert total==80
    print("literal_h_all_fixed_roles_cross_center_collision_free=PASS")

if __name__=="__main__":
    main()
