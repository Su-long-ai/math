"""Exact raw-identity/CRT and adaptive-marginal regression. No asymptotic inference."""
from collections import defaultdict, Counter
from itertools import permutations
from math import gcd,sqrt,pi
from cmath import exp

def ch(a,p):
    v=pow(a%p,(p-1)//2,p)
    return 0 if v==0 else 1 if v==1 else -1

def run(primes,kappa):
    Q=1
    for p in primes: Q*=p
    chi=lambda x: __import__('math').prod(ch(x,p) for p in primes)
    f=lambda x:x**3+kappa*x
    baskets=defaultdict(list)
    rows=[]
    for x,y,u,v in permutations(range(1,17),4):
        C=f(x)-f(y)-f(u)+f(v); G=f(x)-f(y); j=x-y;r=u-v
        if not C: continue
        rows.append((C,(x,y,u,v)))
        if gcd(C*G*(G-C)*j*r*(j-r),Q)!=1: continue
        a=G%Q; R=r*pow(j,-1,Q)%Q
        baskets[C,a].append(((x,y,u,v),R,G,j,r))
    if kappa==0 and len(primes)>2:
        # A true cubic pencil where the crossed score stays 126 for every m;
        # two members at distance Q agree in raw residues, but have distinct integer roots.
        for m in range(21,39):
            for w in (m,m+Q):
                x,y,u,v=w+9,2*w+11,w+1,2*w+9
                G=f(x)-f(y); C=G-f(u)+f(v);j=x-y;r=u-v
                assert C==126
                if len({x,y,u,v})==4 and gcd(C*G*(G-C)*j*r*(j-r),Q)==1:
                    baskets[C,G%Q].append(((x,y,u,v),r*pow(j,-1,Q)%Q,G,j,r))
    hb=[Counter(),Counter()]; native=0; levels=set()
    for (C,a),B in baskets.items():
        for top,A,G,j,r in B:
            for bot,Bv,h,k,s in B:
                t=G-h
                if not t or t%Q or len(set(top+bot))!=8 or gcd(1-A*Bv,Q)!=1:continue
                H=C*(j*k-r*s)*pow((j-r)*(k-s),-1,Q)%Q
                assert H==C*(pow(1-A,-1,Q)+pow(1-Bv,-1,Q)-1)%Q
                for p in primes: assert gcd(H*k*s,p)==1 and t%p==0
                hb[int(chi(k*s)>0)][H]+=1
                native+=1;levels.add((C,t))
    assert native and levels
    sign=1 if sum(hb[1].values())>=sum(hb[0].values()) else -1
    cnt=hb[int(sign>0)]; W=sum(cnt.values()); phases=[exp(2j*pi*x/Q) for x in range(Q)]
    tau=sum(chi(x)*phases[x] for x in range(Q))
    spec={z:sum(n*phases[z*h%Q]*chi(h)*sign for h,n in cnt.items()) for z in range(Q) if gcd(z,Q)==1}
    error=abs(sum(chi(z)*s for z,s in spec.items())-sign*W*tau)
    assert abs(abs(tau)-sqrt(Q))<1e-8 and error<1e-7*W
    assert max(map(abs,spec.values()))+1e-7>=W*sqrt(Q)/len(spec)
    # Two deliberate families of arbitrarily branching directions on actual score rows.
    # At a kept bit the child's largest fraction is explicitly measured; at a forgotten
    # bit summing child masses must not introduce a factor for the number of its labels.
    tree=defaultdict(list)
    for C,z in rows:tree[C,(),()].append(z)
    roots={C:len(v) for (C,_,_),v in tree.items()}
    sizes={}
    for i,p in enumerate(primes):
        nxt=defaultdict(list)
        for (C,bits,hist),pos in tree.items():
            d=(C+sum(a+3*b for a,b in hist))%2
            cs=defaultdict(list)
            for x,y,u,v in pos:
                if d:y,u=u,y
                j,r=x-y,u-v
                if gcd(j*r*(j-r),p)!=1:continue
                cs[( (f(x)-f(y))%p, r*pow(j,-1,p)%p )].append((x,u,y,v) if d else (x,y,u,v))
            if not cs:continue
            # Finite truncation uses an exact measured constant, not asymptotic coldness.
            for label,data in cs.items():
                if 4*len(data)>3*len(pos):continue
                nxt[C,bits+(d,),hist+(label,)]=data
        tree=nxt
    folds=Counter();nontrivial=0
    for (C,bits,hist),v in tree.items():
        for d in range(2):
            ids=tuple(i for i,b in enumerate(bits) if b==d)
            if ids:
                folds[C,bits,d,tuple(hist[i] for i in ids)]+=len(v)
                nontrivial+=len(ids)<len(bits)
    assert nontrivial
    for (C,bits,d,hist),n in folds.items():assert n*4**len(hist)<=roots[C]*3**len(hist)
    return Q,native,len(levels),W,len(folds)
if __name__=='__main__':
    for primes in [(5,7),(5,11),(7,11),(13,17,19)]:
        for k in ([0] if len(primes)>2 else [0,1,-2]): print(run(primes,k))
