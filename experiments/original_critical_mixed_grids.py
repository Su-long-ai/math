"""Finite profile, exact packing and physical chord checks; no asymptotic model assertion."""

from collections import Counter, defaultdict
from itertools import combinations, product
from math import gcd


def om(d):
    j=2
    count=0
    while j*j<=d:
        if d%j==0:
            count+=1
            while d%j==0:
                d//=j
        j+=1
    return count+(d>1)


def root_inverse():
    inputs=0
    for d in (4,8,9,12,16,18,24,25,27,30,32,36,45,49,64,72,81,90,120,125):
        for a,b,c in product((1,-2,3,6,10),range(-3,4),range(-3,4)):
            q=Counter()
            for r in range(d):
                g=gcd(3*a*r*r+2*b*r+c,d)
                v=((a*r+b)*r+c)*r%d
                q[v,g]+=1
                inputs+=1
            assert all(s<=g*3**om(d) for (v,g),s in q.items())
    print("raw residue derivative inverse:",inputs)


def check(X,f,stats):
    a,b,c,e=f
    M=max(abs(x) for x in X)
    S={x:((a*x+b)*x+c)*x+e for x in X}
    Z1={u-v for u,v in product(S.values(),repeat=2)}
    Z={u-v for u,v in product(Z1,repeat=2)}
    A=2*(3*abs(a)+2*abs(b)+abs(c))
    for D in (1,2,3,4,5,6,9,10,12,18,25,36):
        for K in (1,2,3,5,7,11,15,20,30):
            width=M*M*K*D
            cells={}
            for y in S.values():
                cells[y%D,y//width]=y
            l=2*A+3
            bins=Counter(j%l for b,j in cells)
            best=bins.most_common(1)[0][0]
            chosen=[y for (u,j),y in cells.items() if j%l==best]
            kernel=[z for z in Z if z%D==0 and abs(z)<=A*width]
            assert len({y+z for y in chosen for z in kernel})==len(chosen)*len(kernel)
            chords=defaultdict(list)
            raw=Counter((x%D,x//(D*K)) for x in X)
            for i,j in product(X,repeat=2):
                h=i-j
                if h and h%D==0 and abs(h)<=D*K:
                    chords[h].append(j)
            num=sum(map(len,chords.values()))
            sq=sum(len(v)**2 for v in chords.values())
            assert num*num<=2*K*sq
            assert sum(v*(v-1) for v in raw.values())<=num
            zero=0
            codes=set()
            for h,Y in chords.items():
                for x,y in product(Y,repeat=2):
                    z=S[x+h]-S[x]-S[y+h]+S[y]
                    assert z==h*(x-y)*(3*a*(x+y+h)+2*b)
                    assert z in Z and z%D==0 and abs(z)<=A*width
                    if z:
                        code=(z,h,x-y)
                        assert code not in codes
                        codes.add(code)
                    else:
                        zero+=1
            assert zero<=2*num
            stats["grids"]+=1
            stats["actual single chords"]+=num
            stats["nonzero mixed"]+=len(codes)
            stats["zero mixed"]+=zero
            stats["packed sums"]+=len(chosen)*len(kernel)


if __name__=="__main__":
    root_inverse()
    stats=Counter()
    for f in ((1,0,0,0),(1,-3,-1,0),(-2,3,1,3)):
        for X in ([-44,-34,-27,-17,-11,-9,9,11,17,27,34,44],
                  [1,6,10,11,20,27,31,32,38,41,42]):
            check(X,f,stats)
    for n in (8,12,16,20):
        X=[n*j for j in range(1,n+1)]
        r=Counter(sum(x**3 for x in q) for q in product(X,repeat=4))
        assert 4*sum(v*v for v in r.values())>=n**5
        assert sum(1 for x,y in product(X,repeat=2) if x!=y and (x-y)%n==0)==n*(n-1)
        stats["dilation controls"]+=1
    print("mixed grids and true kernels:",dict(stats))
