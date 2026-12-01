"""Exhaust exact finite-field moment-count formula and regularity using integers."""
from collections import Counter
from itertools import product

def run(p):
    n=Counter(); forbidden=Counter()
    inv3=pow(3,-1,p); inv12=pow(12,-1,p)
    for a,b,c,d in product(range(p),repeat=4):
        h=(a+b-c-d)%p;k=(a*a+b*b-c*c-d*d)%p
        L=(a**3+b**3-c**3-d**3)%p
        R=((a-c)*(a-d)*(b-c)*(b-d))%p
        assert R==(h**4+3*k*k-4*h*L)*inv12%p
        if not h*R:continue
        n[h,k,L]+=1
        forbidden[h,k,L,0,a]+=1
        if len({a,b,c,d})==4:
            assert 6*(a-b)*(a-c)*(b-c)%p
    chi=[0]+[1 if pow(t,(p-1)//2,p)==1 else -1 for t in range(1,p)]
    cells=0
    for h,k,L in product(range(1,p),range(p),range(p)):
        R=(h**4+3*k*k-4*h*L)*inv12%p
        if not R:continue
        rho=4*R*pow(h,-2,p)%p
        expected=p-2+sum(chi[(z*z-rho)*((z-h)**2-rho)%p] for z in range(p))
        assert n[h,k,L]==expected
        assert max(forbidden[h,k,L,0,u] for u in range(p))<=2
        cells+=1
    return cells
if __name__=="__main__":
    print("PASS exact local counts and one-root avoidance in",
          sum(run(p) for p in (5,7,11,13,17,19)),"cells")
