"""Regression for the exact scalar layer integral and raw dilated-energy comparison."""
from itertools import combinations,product
from collections import Counter
def convol(a,b):
    c=Counter()
    for s,v in a.items():
        for t,w in b.items():c[s+t]+=v*w
    return c
def main():
    checks=slopes=0
    for kap in (-3,0,5):
        f=lambda x:x**3+kap*x
        for k in range(2,8):
            for B in combinations(range(2,9),k):
                b=len(B);gaps={x-y for x in B for y in B}
                sd=Counter(f(x)-f(y) for x in B for y in B)
                eq=convol(sd,sd)
                T=sum(v*v for v in eq.values())
                lq=Counter()
                for d in gaps:
                    rows=[x for x in B if x-d in B]
                    for x,z in product(rows,repeat=2):
                        t=f(x)-f(x-d)-f(z)+f(z-d)
                        assert t==3*d*(x-z)*(x+z-d)
                        lq[t]+=1
                layer=sum(v*eq[t] for t,v in lq.items())
                assert lq[0]<=3*b*b and T<=len(gaps)*layer
                raw=Counter(x-y for x in B for y in B)
                energy=sum(w*w for w in raw.values())
                for a,c in [(1,2),(2,3),(-1,1),(-2,-5)]:
                    r=Counter(a*x-c*y for x in B for y in B)
                    assert sum(w*w for w in r.values())<=energy
                    slopes+=1
                checks+=1
    print(checks,'true layers and scalar partial moments;',slopes,'unequal-slope energies; PASS')
if __name__=='__main__':main()
