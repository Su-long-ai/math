"""Exact 4+4 Gram test, joint atoms, t-dependent masks, and the native-prime obstruction."""
from itertools import combinations
from collections import defaultdict, Counter
def eta(a,p):
    a%=p
    return 0 if not a else (1 if pow(a,(p-1)//2,p)==1 else -1)
def f(x):return x**3+5*x
def raw_bits(X,p):
    return tuple(eta(a + sign*b,p) for i,j in combinations(range(4),2)
                 for a,b in ((X[i],X[j]),(f(X[i]),f(X[j]))) for sign in (-1,1))
def prod(ls):
    a=1
    for x in ls:a*=x
    return a
for sig in ((1,1,1,1),(1,1,1,-1),(1,1,-1,-1)):
    p=107; by=defaultdict(list)
    # Ordered-shape subroster, with identical true subroster on each shore.
    for X in combinations(range(1,25),4):
        t=sum(s*f(x) for s,x in zip(sig,X))
        b=raw_bits(X,p)
        if 0 not in b:by[t].append((X,b))
    E=g=d=a=bias=0; moments=0
    for t,L in by.items():
        N=len(L); E+=N*N
        for idx in ((0,2),(0,1,2,3),(0,5,10,22),(1,3,6,9,16,20)):
            modes=[prod(bs[j] for j in idx) for _,bs in L]
            K=sum(modes);g+=K*K;d+=sum(x*y for x in modes for y in modes)
            a+=sum(modes)*N;moments+=1
        atoms=Counter(bs for _,bs in L); pick=L[abs(t)%N][1]
        assert atoms[pick]*N==sum(a1==pick for _,a1 in L for _ in L)
        co=Counter(x[0] for x,_ in L)
        bias+=sum(a*a for a in co.values())
    assert g==d and a*a<=4*E*g
    print('signed quartet',sig,'levels',len(by),'E',E,'four Gram modes',g,'marginal square',bias)
p=101; seen=0
for X in combinations(range(1,27),4):
    u=tuple(s*f(x) for s,x in zip((1,1,-1,-1),X))
    if sum(u)%p:continue
    a=eta(u[0]+u[1],p); b=eta(u[2]+u[3],p)
    if a and b:
        assert a*b==eta(-1,p)
        seen+=1
assert seen;print('true old prime complementary signed port identity:',seen,'nonzero rows')
