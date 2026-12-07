#!/usr/bin/env python3
"""Genuine inert charts: verify the finite target failure ledger of 16 signed views."""
from itertools import product

def test(p,a=1,b=3,kappa=0):
    assert a*b*(a-b)%p and p>3
    cfun=lambda x:(x**3+kappa*x)%p
    alpha=[(x,y) for x,y in product(range(p),repeat=2) if (cfun(x)-cfun(y))%p==a]
    beta=[(x,y) for x,y in product(range(p),repeat=2) if (cfun(x)-cfun(y))%p==b]
    rows=[(first,second) for first,second in product(alpha,beta)]
    def signed_distinct(roots_):
        return all(roots_) and len({min(x,p-x) for x in roots_})==len(roots_)
    def views(e,f):
        x,y=e;u,v=f
        for i,j in product((0,1),repeat=2):
            x0,y0=(x,y) if i==0 else (-y,-x)
            u0,v0=(u,v) if j==0 else (-v,-u)
            yield ((x0-u0)%p,(y0-v0)%p,(cfun(x0)-cfun(u0))%p)
    def typ(e,f):
        x,y=e;u,v=f
        m,s=(x+y)%p,(u+v)%p
        g,h=(cfun(x)+cfun(y))%p,(cfun(u)+cfun(v))%p
        return [((m-s)%p,(g-h)%p),((m+s)%p,(g+h)%p)]
    bad=0
    checked=0
    zero_score_type=0
    for e in rows:
        x,y=e[0];X,Y=e[1]
        eS=[(cfun(x)+cfun(y))%p,(cfun(X)+cfun(Y))%p]
        if not signed_distinct([x,y,X,Y]) or not all(eS) or (eS[0]**2-eS[1]**2)%p==0: continue
        card=0
        for f in rows:
            u,v=f[0];U,V=f[1]
            fS=[(cfun(u)+cfun(v))%p,(cfun(U)+cfun(V))%p]
            if not signed_distinct([x,y,X,Y,u,v,U,V]) or not all(fS): continue
            checked+=1
            zero_score_type+=any((m+n)%p==0 or (m-n)%p==0 for m,n in zip(eS,fS))
            tv,bv=list(views(e[0],f[0])),list(views(e[1],f[1]))
            if any(B*D*(A-C)*(B-D)*(A*B-C*D)*(g-h)%p
                   for (A,B,g),(C,D,h) in product(tv,bv)):
                continue
            card+=1
            P,Q=typ(e[0],f[0]),typ(e[1],f[1])
            zero1=any(s==0 for s,_ in P);zero2=any(s==0 for s,_ in Q)
            if not zero1 and not zero2:
                fS=[(cfun(u)+cfun(v))%p,(cfun(U)+cfun(V))%p]
                assert (fS[0]**2-eS[1]**2)%p==0
                assert (fS[1]**2-eS[0]**2)%p==0
            elif zero1 and not zero2:
                J=next(g for s,g in P if s)
                assert any((J*J-k*k)%p==0 for _,k in Q)
            elif zero2 and not zero1:
                K=next(g for s,g in Q if s)
                assert any((J*J-K*K)%p==0 for _,J in P)
        assert card<=2000
        bad+=card
    print(p, a, b, kappa, checked, bad, "zero-score-type", zero_score_type)
for p in (17,23,29,41):
    test(p)
for p in (23,31,43):
    test(p,kappa=-1)
