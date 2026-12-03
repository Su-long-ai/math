#!/usr/bin/env python3
"""Finite-field stress regression for the two-port pair-state (H,nu) fibre.

This is a regression, not the proof.  It checks the exact physical formulas
on small active primes after enforcing the clean center/outer-root roles.
"""

from collections import defaultdict

def inv(a,p):
    a %= p
    if a == 0:
        return None
    return pow(a,p-2,p)

def P(x,k,p):
    return (x*x*x+k*x) % p

def voltage(src,z,w,k,p):
    x,y=src
    j=(x-y)%p
    q=(z-w)%p
    if j == 0 or q == 0 or (j-q)%p == 0:
        return None
    gs=(P(x,k,p)-P(y,k,p))%p
    gd=(P(z,k,p)-P(w,k,p))%p
    return (gs-gd)%p*q%p*inv(j-q,p)%p

def theta(src,z,w,k,p):
    x,y=src
    j=(x-y)%p
    q=(z-w)%p
    if 0 in (j,q,(z-x)%p,(w-y)%p):
        return None
    gs=(P(x,k,p)-P(y,k,p))%p
    if gs == 0:
        return None
    zx=(P(z,k,p)-P(x,k,p))%p
    if zx == 0:
        return None
    gd=(P(z,k,p)-P(w,k,p))%p

    lam=(j*inv(q,p)%p)*(gd*inv(gs,p)%p)%p
    lam=(lam-q*inv(j,p))%p

    mu=((z-x)%p*inv(w-y,p)%p)
    mu=mu*((P(w,k,p)-P(y,k,p))%p)%p*inv(zx,p)%p
    mu=(mu-(w-y)%p*inv(z-x,p))%p

    if lam == 0 or mu == 0:
        return None
    return lam*inv(mu,p)%p

def live_edge(src,z,w,k,p):
    x,y=src
    if len({x,y,z,w}) < 4:
        return False
    return voltage(src,z,w,k,p) is not None and theta(src,z,w,k,p) is not None

def max_fibre(p,k):
    vals=range(p)
    best=0
    # Exhaustive at p=11 is still tiny enough for a regression.
    for X in vals:
      for Y1 in vals:
        if Y1 == X:
            continue
        for Y2 in vals:
          if Y2 in (X,Y1):
            continue
          center={X,Y1,Y2}
          c1=(X,Y1); c2=(X,Y2)
          for A in vals:
            if A in center:
                continue
            for B in vals:
              if B in center or B == A:
                continue

              L1=[]
              L2=[]
              for V in vals:
                if V in center or V == A:
                    continue
                if live_edge(c1,A,V,k,p):
                    L1.append((voltage(c1,A,V,k,p),theta(c1,A,V,k,p)))
              for W in vals:
                if W in center or W == B:
                    continue
                if live_edge(c2,B,W,k,p):
                    L2.append((voltage(c2,B,W,k,p),theta(c2,B,W,k,p)))

              cells=defaultdict(int)
              for z1,t1 in L1:
                for z2,t2 in L2:
                    H=(z2-z1)%p
                    nu=t2*inv(t1,p)%p
                    cells[(H,nu)] += 1
              if cells:
                  best=max(best,max(cells.values()))
    return best

for kappa in (1,2,3,4,5):
    m=max_fibre(11,kappa)
    assert m <= 20, (kappa,m)
    print("p=11 kappa=%d max_pair_state_fibre=%d" % (kappa,m))

print("pair_state_joint_fibre_regression=PASS")
