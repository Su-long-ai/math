"""Exact checks of the same-law modular RMS/diffusion interface, run on Actions.

Finite regression only. Does not assert the long-range inverse theorem or a bank supplier.
"""
from collections import Counter
from fractions import Fraction as F
from itertools import product

def circ(t,q):
    r = t % q
    return min(r,q-r)

def rep(t,q):
    r = t % q
    return r-q if 2*r>q else r

def convolve(A,B):
    out=Counter()
    for x,a in A.items():
        for y,b in B.items():
            out[x+y] += a*b
    return out

def scores(points):
    pair=Counter(x+y for x in points for y in points)
    return convolve(pair,Counter({-x:a for x,a in pair.items()}))

check_pairs=0
asym_count=0
mod_checks=0
for roots in ([1,3,4,7],[-4,-2,3,5],[1,2,4,8,11]):
    B=[x**3+2*x for x in roots]
    lag= scores(B)
    for p in [1,2,3,5]:
        divided=Counter({x//p:a for x,a in lag.items() if x%p==0})
        n_p=sum(divided.values())
        assert p*n_p >= len(B)**4
        assert all(divided[t]==divided[-t] for t in divided)
        disguised=Counter({t:a*(1+(t%3)) for t,a in divided.items() if t%4!=3})
        shift_diff=convolve(disguised,Counter({-t:a for t,a in disguised.items()}))
        n_d=sum(disguised.values())
        assert n_d**2==sum(shift_diff.values())
        assert all(shift_diff[t]==shift_diff[-t] for t in shift_diff)
        for q in [7,11,17,29]:
            for a in [1,2,q-2]:
                mid=F(a,2)
                v=[(F(rep(a*t-mid,q)),w) for t,w in disguised.items()]
                first=sum(y*w for y,w in v)/n_d
                second=sum(y*y*w for y,w in v)/n_d
                mean_residue_square=sum(F(circ(a*t,q)**2)*w for t,w in shift_diff.items())/n_d**2
                exact_variance_diff=sum((x-y)**2*c*d for (x,c),(y,d) in product(v,repeat=2))/n_d**2
                assert exact_variance_diff==2*(second-first**2)
                assert mean_residue_square<=exact_variance_diff<=2*second
                asym_count+=1
            h=3
            # Repeated diffusion on the same, genuine p-divided raw probability.
            mod_count=Counter()
            for t,w in divided.items():
                r=rep(t,q)
                mod_count[r]+=w
                if 2*r==q:
                    raise AssertionError("fixture chooses q odd")
            assert sum(r*w for r,w in mod_count.items())==0
            norm=convolve(convolve(mod_count,mod_count),mod_count)
            assert sum(r*r*w for r,w in norm.items())==h*n_p**(h-1)*sum(r*r*w for r,w in mod_count.items())
            exact_walk=convolve(convolve(divided,divided),divided)
            actual_mod,centered_mod=Counter(),Counter()
            for t,w in exact_walk.items():
                actual_mod[t%q]+=w
            for t,w in norm.items():
                centered_mod[t%q]+=w
            assert actual_mod==centered_mod
            assert sum(w*w for w in actual_mod.values())>=sum(w*w for w in exact_walk.values())
            mod_checks+=1
            check_pairs+=len(shift_diff)
print(f"genuine mod-walk checks={mod_checks}; asymmetric centers={asym_count}; checked diff addresses={check_pairs}")
