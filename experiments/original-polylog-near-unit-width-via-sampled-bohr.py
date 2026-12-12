from collections import Counter
from cmath import exp
from fractions import Fraction as Q
from itertools import product
from math import pi, asin


def e(t):
    return exp(2j*pi*float(t))


def center(x):
    return x-(x+Q(1,2)).__floor__()


def sampled_lifts():
    cases = [(23, 5, (Q(2,173),Q(3,167),Q(5,181)),Q(1,20)),
             (700, 5, (Q(1,179),Q(2,181),Q(1,97)),Q(1,15)),
             (91, 4, (Q(5,101),Q(1,97),Q(3,199)),Q(1,10))]
    for height, N, sample, beta in cases:
        assert N*beta < Q(1,2)
        P = [t for t in range(-height,height+1)
             if all(abs(center(t*s))<=beta for s in sample)]
        assert 0 in P
        # Exact bounded sums can be built iteratively, without evaluating cosines.
        states = {(Q(0),)*(len(sample)+1)}
        for _ in range(N):
            states = {tuple(a+b for a,b in zip(w,(Q(t,height),)+tuple(center(t*s) for s in sample)))
                      for w,t in product(states,P)}
        by_t = Counter(w[0]*height for w in states)
        assert all(t.denominator==1 and count==1 for t,count in by_t.items())
        for w in states:
            for index,s in enumerate(sample,1):
                assert w[index]==center(w[0]*height*s)
        print("centered exact sampled lifts",len(P),len(by_t))


def high_pair():
    def F(theta, scores):
        return sum(e(theta*s) for s in scores)/len(scores)
    for f in (lambda x:x**3,lambda x:x**3+3*x*x-2*x):
        S=[f(x) for x in range(1,17)]
        tested=0
        angles=[Q(j,300000) for j in range(-17,18)]
        for a,b in product(angles,repeat=2):
            deficit=max(1-abs(F(a,S)),1-abs(F(b,S)))
            diff=abs(F(a-b,S))
            assert diff+1e-13>=1-4*deficit
            tested+=1
        assert tested>500
        print("true near-unit differences",tested)


def sample_fourier_certificate():
    # The grid itself is used as an approximate finite sample of a known E.
    # This checks the no-wrap certification on the true continuum E; no
    # finite simulation is used for the asymptotic concentration estimate.
    from math import sin
    length=Q(1,10000)
    sample=[length*Q(j,128) for j in range(128)]
    for t in range(-500,501):
        mean=sum(e(t*s) for s in sample)/len(sample)
        x=pi*float(length*t)
        true=1 if not t else exp(1j*x)*(sin(x)/x)
        assert abs(mean-true)<0.003



def quadratic_phase_chart():
    # For every score, minimizing over alternative congruence lifts gives
    # exactly the centered squared radius. Wraps are deliberately allowed.
    cases=[((Q(5,7),Q(11,19),Q(13,31)),Q(5,24)),
           ((Q(1,3),Q(2,7),Q(3,29)),Q(1,5)),
           ((Q(1,2),Q(3,8),Q(7,16)),Q(1,3))]
    for sample, radius_sq in cases:
        accepted=0
        for t in range(-65,66):
            z=tuple(center(t*s) for s in sample)
            radius=sum(v*v for v in z)
            sphere={sum((v+k)**2 for v,k in zip(z,ks))
                    for ks in product((-1,0,1),repeat=len(z))}
            assert radius==min(sphere)
            assert (radius<=radius_sq)==any(r<=radius_sq for r in sphere)
            accepted+=radius<=radius_sq
        assert 1<accepted<131
        print("quadratic wrapped chart exact score readback",accepted)


def actual_grid_fibres():
    for grid,d in ((729,3),(512,2),(625,5)):
        q=d**3
        E={x for x in range(grid) if (x*x+5*x+3)%41<9}
        bucket=Counter(x%(grid//q) for x in E)
        v=sum(sum((x+a*(grid//q))%grid in E for x in E) for a in range(q))
        assert v==sum(i*i for i in bucket.values())
        assert max(bucket.values())*len(E)>=v>len(E)
        print("original grid overlaps equal fibre squares",grid,d,v,len(E))

if __name__ == "__main__":
    actual_grid_fibres()
    quadratic_phase_chart()
    sampled_lifts()
    high_pair()
    sample_fourier_certificate()
