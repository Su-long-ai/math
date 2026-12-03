#!/usr/bin/env python3
"""Regression: genuine word labels are Sidon on the C01 affine-line carrier."""

from collections import Counter

def inv(a,p):
    return pow(a%p,p-2,p)

def P(x,p,kappa):
    return (x**3+kappa*x)%p

def qdiv(a,b,p,kappa):
    return (a*a+a*b+b*b+kappa)%p

def theta(c,d,p,kappa):
    x,y=c; z,w=d
    if len({x,y,z,w})<4:
        return None
    j=(x-y)%p
    r=(z-w)%p
    if not j or not r or not (z-x)%p:
        return None
    qxy=qdiv(x,y,p,kappa)
    qzx=qdiv(z,x,p,kappa)
    if not qxy or not qzx:
        return None
    lam=(qdiv(z,w,p,kappa)*inv(qxy,p)-r*inv(j,p))%p
    mu=(qdiv(w,y,p,kappa)*inv(qzx,p)-(w-y)*inv(z-x,p))%p
    if not lam or not mu:
        return None
    return lam*inv(mu,p)%p

def voltage(c,d,p,kappa):
    x,y=c; z,w=d
    j=(x-y)%p
    r=(z-w)%p
    den=(j-r)%p
    if not r or not den:
        return None
    return (
        (P(x,p,kappa)-P(y,p,kappa)-P(z,p,kappa)+P(w,p,kappa))
        *r*inv(den,p)
    )%p

def half_label(center,p,kappa):
    X,X2,Y1,Y2=center
    d1=(11%p,7%p)
    d2=(13%p,9%p)
    t1=theta((X,Y1),d1,p,kappa)
    t2=theta((X,Y2),d2,p,kappa)
    v1=voltage((X,Y1),d1,p,kappa)
    v2=voltage((X,Y2),d2,p,kappa)
    if None in (t1,t2,v1,v2):
        return None
    return ((-v1+v2)%p,t2*inv(t1,p)%p)

def line_centers(p,kappa=1):
    h=1
    Sigma=3
    A=(Sigma+h)*inv(2,p)%p
    B=(Sigma-h)*inv(2,p)%p
    target_roots={11%p,7%p,13%p,9%p}
    raw=[]

    for Tau in range(p):
        qminus=(8-kappa-3*Tau)*inv(9,p)%p
        qplus=(29+2*kappa-3*Tau)*inv(18,p)%p
        top=[x for x in range(p) if (x*x-A*x+qplus)%p==0]
        bot=[y for y in range(p) if (y*y-B*y+qminus)%p==0]
        if len(top)!=2 or len(bot)!=2:
            continue
        if len(set(top+bot))!=4:
            continue
        if set(top+bot)&target_roots:
            continue

        found=None
        for X in top:
            X2=top[1] if X==top[0] else top[0]
            for Y1 in bot:
                Y2=bot[1] if Y1==bot[0] else bot[0]
                lab=half_label((X,X2,Y1,Y2),p,kappa)
                if lab is not None:
                    found=((X,X2,Y1,Y2),lab)
                    break
            if found:
                break
        if found:
            raw.append((Tau,found[0],found[1]))

    used=set(target_roots)
    chosen=[]
    for rec in raw:
        roots=set(rec[1])
        if roots&used:
            continue
        chosen.append(rec)
        used|=roots
    return chosen

def rel_energy(chosen,p):
    cnt=Counter()
    for _,_,(Z0,Q0) in chosen:
        for _,_,(Z1,Q1) in chosen:
            cnt[((Z1-Z0)%p,Q1*inv(Q0,p)%p)]+=1
    return sum(v*v for v in cnt.values()),max(cnt.values()),len(cnt)

EXPECTED={
    59:(7,91),
    71:(8,120),
    83:(10,190),
    107:(10,190),
    131:(14,378),
    167:(18,630),
}

for p,(K0,E0) in EXPECTED.items():
    chosen=line_centers(p)
    E,mx,labels=rel_energy(chosen,p)
    K=len(chosen)
    assert K==K0,(p,K,K0)
    assert E==E0,(p,E,E0)
    assert E==2*K*K-K
    assert mx==K
    assert labels==K*K-K+1
    print(p,K,E)

print("word-label Sidon regression on affine center carrier: PASS")
