"""Actual score supports and mixed combs. No large-n conclusion is tested."""

from collections import Counter, defaultdict
from cmath import exp
from math import ceil, pi
from itertools import product


def phase(t):
    return exp(2j*pi*t)


def fixtures():
    # The pure-cubic test includes a proper eight-root equality.
    x=(137,302,142,184,324,170,57,46)
    for linear in (0,2):
        score=[v**3+linear*v for v in x]
        if linear==0:
            assert sum(score[:4])==sum(score[4:])
        # Integer and phase-weighted coefficients on the same four-root shores.
        a,b=Counter(),Counter()
        for y,z,u,v in product(score,repeat=4):
            t=y+z+u+v
            a[t]+=1
            b[t]+=phase(((u+v)%37)/37)
        w,h=Counter(),Counter()
        for c in a:
            for d in a:
                w[c-d]+=a[c]*a[d]
                h[c-d]+=b[c]*b[d].conjugate()
        assert sum(w.values())==len(x)**8 and w[0]>0
        assert 0<h[0].real<=w[0]+1e-6
        yield x,linear,w,h


def setup(w):
    # Select from actual nonzero aliases; hold one q fixed for multiple powers.
    for p in (5,7,11,13,17,19,23):
        ds=(p,p*p,p**3)
        nz={d:sorted(z//d for z in w if z>0 and z%d==0) for d in ds}
        if not all(nz.values()):
            continue
        for q in (7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73):
            if q==p:
                continue
            width=max(q+4,max(v[0] for v in nz.values())+1)
            safe=min((j for v in nz.values() for j in v if j%q==0),default=10**12)
            if safe>width and width<100000:
                return p,q,width,nz
    raise AssertionError("no simultaneous finite test found")


def finite():
    for x,linear,w,h in fixtures():
        p,q,width,nz=setup(w)
        total=0
        for d in (p,p*p,p**3):
            r=width*d
            # Without q there really is a short nonzero alias at every depth.
            assert any(0<z<r and z%d==0 for z in w)
            assert q*d<r
            assert not any(0<abs(z)<r and z%(q*d)==0 for z in w)
            # b modulo p is fixed; the remaining grid has denominator q*d/p.
            for coeff in (w,h):
                for num in (0,3,51):
                    for aux in (1,q):
                        d0=aux*d//p
                        terms=[(z,c*phase(((num*z)%97)/97)*(1-abs(z)/r))
                               for z,c in coeff.items() if abs(z)<r and z%d0==0]
                        # Aggregate by actual mode, including coincident modes.
                        modes=defaultdict(complex)
                        for z,c in terms:
                            modes[(z//d0)%p]+=c
                        teeth=[sum(c*phase((u*b%p)/p) for u,c in modes.items())
                               for b in range(p)]
                        assert all(abs(x.imag)<1e-4 and x.real>=-1e-4 for x in teeth)
                        avg=sum(teeth)/p
                        assert abs(avg-modes[0])<1e-4
                        norm=sum(abs(z)**2 for z in teeth)/p
                        assert abs(norm-sum(abs(z)**2 for z in modes.values())) < 1e-6*max(norm,1)
                        assert norm*len(modes)+1e-3 >= abs(teeth[0])**2
                        if aux==q:
                            assert abs(avg-coeff[0])<1e-4
                        elif not num and coeff is w:
                            assert avg.real>w[0]
                        total+=1
        print("mixed exact comb:",dict(linear=linear,p=p,q=q,width=width,
              true_octets=w[0],gaps=len(w),first_alias=[v[0] for v in nz.values()],
              unweighted_and_signed_tests=total))


if __name__=="__main__":
    finite()
