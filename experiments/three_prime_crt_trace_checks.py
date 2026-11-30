from itertools import permutations, product
import numpy as np
import random, cmath, math
rng=random.Random(194191)
def eq(x,y):
    assert abs(x-y)<1e-8*max(1,abs(x),abs(y)),(x,y)
EPS=list(product(range(2),repeat=3))
def sg(z,b):
    return z.conjugate() if b%2 else z
def dirbox(u,P=(2,3,5)):
    R=math.prod(P)
    nora=sum(math.prod(sg(u[(z+sum(i*h for i,h in zip(e,hs)))%R],sum(e)) for e in EPS)
             for z in range(R) for hs in product(*(range(0,R,p) for p in P)))
    return nora
def pure(u,verify=True):
    p,q,r=u.shape
    W=0
    ssum=0j
    pair2=list(product(range(q),repeat=2))
    pair3=list(product(range(r),repeat=2))
    for labels in product(range(p),repeat=4):
        pieces=[math.prod(sg(u[labels[2*j+k],bs[k],cs[j]],j+k)
                   for j,k in product(range(2),repeat=2)) for bs,cs in product(pair2,pair3)]
        ss=sum(pieces)
        W+=abs(ss)**2
        ssum+=ss
        if verify:
            alternate=sum(x*y.conjugate() for x,y in product(pieces,repeat=2))
            eq(alternate,abs(ss)**2)
    v=u.sum(axis=0)
    box=sum(math.prod(sg(v[bs[k],cs[j]],j+k)
            for j,k in product(range(2),repeat=2)) for bs,cs in product(pair2,pair3))
    eq(ssum,box)
    assert W>=abs(u.sum())**8/(p*q*r)**4-1e-7
    return W
def partial(u,verify=True):
    p,q,r=u.shape
    cols=list(product(range(q),range(r)))
    hh=np.array([[[u[a,bp,c].conjugate()*u[a,b,cp]*(b!=bp and c!=cp) for bp,cp in cols]
                  for b,c in cols] for a in range(p)])
    H=hh.sum(axis=0)
    z=np.trace(H@H@H@H)
    diag=0
    nnew=0
    if verify:
        for aa in product(range(p),repeat=4):
            zpiece=np.trace(hh[aa[0]]@hh[aa[1]]@hh[aa[2]]@hh[aa[3]])
            diag+=zpiece
        eq(diag,z)
        if p>=4:
            for aa in permutations(range(p),4):
                nnew+=np.trace(hh[aa[0]]@hh[aa[1]]@hh[aa[2]]@hh[aa[3]])
            brute=sum(math.prod(u[aa[i],bb[i],cc[(i+1)%4]]*u[aa[i],bb[(i+1)%4],cc[i]].conjugate()
                                for i in range(4))
                for aa in permutations(range(p),4)
                for bb in product(range(q),repeat=4) if all(bb[i]!=bb[(i+1)%4] for i in range(4))
                for cc in product(range(r),repeat=4) if all(cc[i]!=cc[(i+1)%4] for i in range(4)))
            eq(nnew,brute)
        for X in hh:
            assert abs(np.trace(X@H@X@H)) <= np.trace(X@X@H@H).real+1e-7
    return z
for j in range(4):
    p,q,r=2,3,5; R=p*q*r
    w=np.array([complex(rng.randrange(-2,4),rng.randrange(-2,3)) for x in range(R)])
    if j==3: w+=1.2
    u=np.zeros((p,q,r),complex); ug=u.copy()
    wg=w*np.array([cmath.exp(2j*math.pi*x**3/R) for x in range(R)])
    for x in range(R):
        u[x%p,x%q,x%r]=w[x]
        ug[x%p,x%q,x%r]=wg[x]
    W=dirbox(w)
    assert W.real>=abs(sum(w))**8/R**5-1e-6 and abs(W.imag)<1e-6
    eq(W,dirbox(wg))
    eq(pure(u,False),pure(ug,False))
    eq(partial(u,False),partial(ug,False))
for j in range(10):
    p,q,r=4,3,3
    arr=np.array([complex(rng.randrange(-2,4),rng.randrange(-2,3)) if rng.random()<.8 else 0 
          for i in range(p*q*r)]).reshape((p,q,r))
    pure(arr,True)
    partial(arr,True)
print('PASS: directional sums exactly match gauge shifts + lower bounds; pure full cross-slice expansions and 2D-box reductions; partial transpose traces and p-distinct expansions agree; all repeated-p Frobenius bounds.')
