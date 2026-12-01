"""Check exact signed conditional-collision identities and adaptive selections."""
from collections import Counter, defaultdict
from fractions import Fraction
from itertools import product

def run(A, f, signs, groups):
    rec=defaultdict(list)
    for X in product(A,repeat=4):
        rec[sum(s*f(x) for x,s in zip(X,signs))].append(X)
    T=sum(len(ls)**2 for ls in rec.values())
    for k in range(1,5):
        cnt={(t,z):c for t,ls in rec.items() for z,c in Counter(
            tuple(groups[i](x[i]) for i in range(k)) for x in ls).items()}
        N=sum(c*c for c in cnt.values())
        # Parseval numerator via convolution of true paired score differences,
        # with same-cell equalities on the first k slots. No level enumeration.
        hist={0:1}
        for i,s in enumerate(signs):
            h=Counter(s*(f(x)-f(y)) for x in A for y in A
                     if i>=k or groups[i](x)==groups[i](y))
            new=Counter()
            for u,cu in hist.items():
                for v,cv in h.items():new[u+v]+=cu*cv
            hist=new
        assert hist[0]==N
        csum=0; lsum=0
        for t,ls in rec.items():
            zlist=sorted({tuple(groups[i](x[i]) for i in range(k)) for x in ls})
            for y in ls:
                take=1+(sum(y)+t)%3
                beg=(3*y[0]+y[-1])%len(zlist)
                D={zlist[(beg+h)%len(zlist)] for h in range(take)}
                lsum+=len(ls)*len(D)
                csum+=sum(cnt[t,z] for z in D)
        assert csum**2<=lsum*N
        # Col=1 exactly when all k-variable symbols agree conditionally.
        assert Fraction(N,T)<=1
    return T
G=[lambda x:x//3,lambda x:x%3,lambda x:(x+2)//4,lambda x:x%4]
for S in ((1,1,1,1),(1,1,-1,-1),(1,-1,-1,-1)):
    print(S,run([1,2,3,5,7],lambda x:x**3+x*x+1,S,G))
