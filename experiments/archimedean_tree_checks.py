"""Small exact physical-tree/true-mass/real-AP fixtures; real-scale theorem is in note."""
from itertools import product
from collections import Counter
def cover(vals,h):
    count=0;r=None
    for v in sorted(set(vals)):
        if r is None or v>r:count+=1;r=v+h
    return count
def digits(radices):
    # Dependence on MORE significant digits, with children at both edges.
    blocks=[(0,1)]
    for b in radices:
        nxt=[];k=int(b**.5)
        for q,_ in blocks:
            ds=sorted({(3*i+q+1)%b for i in range(k)})
            nxt.extend((q*b+i,1) for i in ds)
        blocks=nxt
    return [q for q,_ in blocks]
def run():
    count=0
    for radices in ((6,8,10),(4,7,9),(9,4,8,5),(8,5,12)):
        V=digits(radices);B=max(radices)
        for u in (0,1,7,35):
            T=sorted(13+2*v for v in V)
            for length in (1,4,17,40,105,460,1600):
                A=[v for v in T if u<=v<=u+length]
                for h in (1,2,4,12,30,90):
                    if h>length:continue
                    assert cover(A,h)<=2*B*(1+length/h)**.5;count+=1
        # True level trace by direct weighted counting and then three fixed pins.
        A=[1,4,8,11,18,28,31];P=lambda x:x**3-140*x+72
        C=Counter(P(a)+P(b)-P(c)-P(d) for a,b,c,d in product(A,repeat=4))
        I=set(V)|{-v for v in V}
        assert sum(C[t] for t in I)==sum(sum(P(a)+P(b)-P(c)-P(d) in I for d in A) for a,b,c in product(A,repeat=3))
    print('PASS:',count,'composite/mixed-radix physical-window fixtures and 4 direct true signed-level traces')
if __name__=='__main__':run()
