"""Finite Fourier sanity check of the pre-Nguyen–Vu step (no asymptotic inference)."""
from cmath import exp
from itertools import combinations_with_replacement
from math import tau

def run():
    count=0; ndecks=0; niso=0; ncert=0
    for q in [991,1024,1053,1458,2187]:
        for shift in [0,23]:
            for t in [1,3,7]:
                for p in [lambda x:x**3,lambda x:x**3-6*x*x+8*x]:
                    roots=[t*x for x in (1,2,3,5,6,8,9,11,12)]
                    vals=[p(x) for x in roots]
                    # Fourier kernel on the exact q-grid; mildly damp and twist.
                    ex=[exp(1j*tau*j/q) for j in range(q)]
                    for damp in [0,.0002]:
                        F=[[ex[(v*(j-shift))%q] for v in vals] for j in range(q)]
                        E=[j for j in range(q) if abs(sum((1-damp*(i%3))*f for i,f in enumerate(F[j])))>=len(vals)*.998]
                        assert E
                        costs=[[sum(abs(F[j][i]-F[j][l])**2 for j in E)/len(E) for i in range(len(vals))] for l in range(len(vals))]
                        l=min(range(len(vals)),key=lambda z:sum(costs[z]))
                        idx=sorted(range(len(vals)),key=costs[l].__getitem__)[:(len(vals)+1)//2]
                        B=sorted({0}|{(vals[i]-vals[l])%q for i in idx})
                        # Vectors are near one after a fixed frequency-dependent constant.
                        err=max(costs[l][i] for i in idx)**.5
                        assert err<.17
                        m=3
                        S={sum(h)%q for h in combinations_with_replacement(B,m)}
                        for s in S:
                            loc=abs(sum(ex[(s*j)%q] for j in E))/len(E)
                            assert loc+1e-10>=1-m*err
                            ncert+=1
                        assert len(S)<=q/len(E)/(1-m*err)**2+1e-8
                        count+=1; ndecks+=len(E)>1; niso+=len(E)==1
    print(f'{count} weighted modular examples; {ndecks} multiple-point sets, {niso} singleton sets; {ncert} distinct threefold-sum Fourier lower bounds verified')
if __name__=='__main__': run()
