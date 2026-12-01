"""Deterministic regression of actual cubic phase bands and the short-arc counting decomposition."""
import math
from collections import defaultdict
from fractions import Fraction as R
import numpy as np


def actual_level_checks(n,v):
    V=n**v
    j=np.arange(1,n+1,dtype=np.float64)
    scores=j**3
    p=math.gamma(1/3)/(3*(2*math.pi)**(1/3))
    obs=[]
    for c in (1.3,1.4,1.5,1.6,1.7):
        beta=(p/c/V)**3
        obs.append(float(abs(np.exp(2j*np.pi*beta*scores).sum())/V))
    assert min(obs)>1 and max(obs)<2
    return [round(x,6) for x in obs]


def real_arc_count(n,r,a,z,w,gamma,jmin):
    """Real ζ*x³, partitioned by exact residue, with integer translates."""
    by_lane=defaultdict(list)
    exact=0
    U=abs(z)*n**3
    for j in range(jmin,n+1):
        t=R(a*j**3,r)%1
        val=z*j**3+t-gamma
        k=round(val)
        if abs(val-k)<=w:
            exact+=1
            by_lane[j%r,k].append(j)
    for (lane,k),ix in by_lane.items():
        assert all(j%r==lane for j in ix)
        # Mean value plus monotonic spacing in the fixed literal progression.
        assert abs(z)*(max(ix)**3-min(ix)**3)<=2*w
        assert R(len(ix)-1)*r*3*abs(z)*jmin**2 <=2*w
    assert len(by_lane)<=r*(int(U)+3)
    return exact,len(by_lane)


if __name__=='__main__':
    print('genuine F/V',actual_level_checks(65536,0.85))
    for v in (R(1,10**8),-R(1,10**8),R(1,22000)):
        print('integer arc/lanes',real_arc_count(250,7,2,v,R(1,12),R(1,7),50))
