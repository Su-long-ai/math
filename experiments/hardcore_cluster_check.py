"""Finite exact checks for hard-core fibres and unbalanced occupancy classification."""
from collections import Counter
from fractions import Fraction
from itertools import combinations, product

def hardcore():
    K=4; X=27; gap=1
    allowed=[tuple(x for x in range(X) if (x+i)%7) for i in range(K)]
    base=min(map(len,allowed))-(K-1)*(2*gap+1)
    assert base>0
    counts={}
    for r in (1,2):
        for free in combinations(range(K),r):
            locked=tuple(i for i in range(K) if i not in free)
            counts[free]=[locked,Counter(),Counter()]
    total=0
    for C in product(*allowed):
        if any(abs(C[i]-C[j])<=gap for i,j in combinations(range(K),2)):
            continue
        total+=1
        for free,(locked,ways,margin) in counts.items():
            ways[tuple(C[i] for i in locked)]+=1
            margin[tuple(C[i] for i in free)]+=1
    assert total
    cells=0
    for free,(locked,ways,margin) in counts.items():
        r=len(free)
        assert min(ways.values())>=base**r
        assert max(margin.values())*base**r<=total
        cells+=len(ways)
    return total,cells

def classifications():
    count=0
    for roles in product(range(4),repeat=8):
        C=Counter(roles[:4]); D=Counter(roles[4:])
        r=[C[j]+D[j] for j in range(4)]
        m=[C[j]-D[j] for j in range(4)]
        if not all(r) or r.count(1)>1 or sum(t!=0 for t in m)!=3:
            continue
        assert sorted(r)==[1,2,2,3]
        assert r[m.index(0)]==2 and C[m.index(0)]==D[m.index(0)]==1
        count+=1
    return count

def rational_lines():
    roots=0
    for mi,mj in product(range(1,5),repeat=2):
        for p,q in product(range(1,5),repeat=2):
            if Fraction(p,q)**3!=Fraction(mi,mj):continue
            assert mi==mj and p==q
    P=lambda x:x**3-31*x+2
    for s,t,shift in product(range(4),range(4),range(-5,6)):
        for u,v in product(range(183,197),repeat=2):
            # Forced reducible two-opposite-count curve: a true common pattern
            # in shifted centers, then a definite positive quadratic cofactor.
            L=P(u+s)+P(u+t)-P(v+s+shift)-P(v+t+shift)
            if not L:
                assert u==v+shift
                roots+=1
    return roots

if __name__=="__main__":
    total,cells=hardcore()
    print("PASS hard-core exact configurations and conditional cells:",total,cells)
    print("PASS exact remaining 4-cluster patterns:",classifications())
    print("PASS macro reducible rational-line solutions:",rational_lines())

def fixed_chords():
    P=lambda x:x**3
    C1,C2=1000,1519
    xi,yi,xj,yj=36,0,0,16
    di,dj=xi-yi,xj-yj
    lam=P(C1+xi)-P(C1+yi)+P(C2+xj)-P(C2+yj)
    assert lam==10640 and 4*lam==di**3+dj**3
    assert (4*lam)%(di+dj)==0
    assert di*(2*C1+xi+yi)**2+dj*(2*C2+xj+yj)**2==0
    print("PASS nonzero fixed-level homogeneous two-cluster cone example:",lam)
if __name__=="__main__":
    fixed_chords()

def balanced_constants():
    from itertools import combinations_with_replacement
    for k in (1,2,3):
        n=0; moment={}
        for a in combinations_with_replacement(range(1,10),k):
            pair=(sum(a),sum(x*x for x in a))
            v=sum(x**3 for x in a)
            if k<=2:
                assert a==moment.setdefault(pair,a)
            else:
                assert a==moment.setdefault((pair,v),a)
            n+=1
        assert n
    A=(1,5,6); B=(2,3,7)
    assert sum(A)==sum(B) and sum(x*x for x in A)==sum(x*x for x in B)
    assert sum(x**3 for x in A)-sum(x**3 for x in B)==-36
    for c in (10,100,1000):
        assert sum((c+x)**3 for x in A)-sum((c+x)**3 for x in B)==-36
    print("PASS local balanced exact constancy and nonzero three-root witness")
if __name__=="__main__":
    balanced_constants()

def unseparated_real_line():
    # Distinct actual supports can both use all their own four roles on a
    # rational centre line; this case cannot be removed by Newton for s=4.
    A=(0,7,9,16);B=(1,4,12,15)
    assert set(A).isdisjoint(B) and len(A)==len(B)==4
    for e in (1,2,3):
        assert sum(x**e for x in A)==sum(x**e for x in B)
    P=lambda x: 7*x**3-15*x*x+108*x-30
    for C in (100,199,100000):
        assert sum(P(C+x) for x in A)==sum(P(C+x) for x in B)
    print("PASS unseparated but disjoint pure rational-line exception of full order")
if __name__=="__main__":
    unseparated_real_line()
