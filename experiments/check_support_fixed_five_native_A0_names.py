#!/usr/bin/env python3
"""Physical single-prefix native A_0 prime names, not a high-energy example."""
from itertools import combinations
from sympy import Poly, Symbol, expand, gcd, primerange

t = Symbol("t")
def run(nonpure):
    kappa=-3 if nonpure else 0
    shift=(4,18,30,32) if nonpure else (3,25,50,52)
    s=36 if nonpure else 10
    def target(z):
        return (3+3*z+18*z**3,3*z+18*z**3-3,2+18*z**2,2) if nonpure else (1+6*z**3,6*z**3-1,6*z**2,2)
    def f(x):return x**3+kappa*x
    def score(E):
        x,y,u,v=E
        return f(x)-f(y)-f(u)+f(v)
    def ncoord(E,j):
        x,y,u,v=E
        b=(x,v,-y,-u)
        c,d=(k for k in (1,2,3) if k!=j)
        return s-sum(b)*(sum(u*u for u in b)+2*kappa-b[0]*b[j]-b[c]*b[d])
    def Ac(X,Y,c):
        return 2*(X+Y)*(X*Y-s*s)-c*s*(X-Y)**2
    def F(a):
        a=a*a
        if nonpure:return (((1066932*a+355644)*a-88911)*a-32930)*a-3295
        return (((612972*a-204324)*a-68108)*a-17027)*a-9460

    X,Y=ncoord(shift,2),ncoord(target(t),2)
    assert score(shift)==s and expand(score(target(t)))==s
    assert X==(39516 if nonpure else 170270)
    assert expand(X*Y-s*s-(648 if nonpure else 180)*F(t))==0
    raws=shift+target(t)
    def tests(atoms):return list(atoms)+[z+sgn*w for z,w in combinations(atoms,2) for sgn in (1,-1)]
    bad=tests(raws)+tests(tuple(map(f,raws)))
    assert len(bad)==128
    for j in (1,2,3):
        x,y=ncoord(shift,j),ncoord(target(t),j)
        bad += [x*(x*x-s*s),y*(y*y-s*s),x-y]
        if j!=2: bad += [Ac(x,y,c) for c in (0,1,-1)]
    ff=Poly(F(t),t,modulus=71)
    assert ff.degree()==8 and all(gcd(ff,Poly(p,t,modulus=71)).degree()==0 for p in bad)

    Q=1800
    rows={}
    for p0 in primerange(Q,2*Q):
        p=int(p0)
        if p%12!=11 or any(not (k%p) for k in (s,X,X-s,X+s)):continue
        for u in range(p):
            if F(u)%p:continue
            v=u
            while v<Q:v+=p
            while v<=7*Q:
                V=target(v)
                if F(v)%(p*p):
                    A=shift+V
                    residues=set(z%p for x in A for z in (x,-x))
                    score_residues=set(z%p for x in A for z in (f(x),-f(x)))
                    if 0 in residues or 0 in score_residues or min(len(residues),len(score_residues))!=16:break
                    if any(not ((ncoord(shift,j)-ncoord(V,j))*ncoord(V,j)*(ncoord(V,j)**2-s*s)%p) for j in (1,2,3)):break
                    assert F(v)%p==0
                    if any(Ac(ncoord(shift,j),ncoord(V,j),c)%p==0 for j in (1,2,3) for c in (0,1,-1) if (j,c)!=(2,0)):break
                    A0=Ac(X,ncoord(V,2),0)
                    assert A0!=0 and A0%p==0 and A0%(p*p)!=0
                    rows.setdefault(v,p)
                    break
                v+=p
            if v in rows and rows[v]==p:break
    assert len(rows)>=10
    def isolated(v,p,w):
        aa={(z*sgn)%p for z in shift+target(v) for sgn in (-1,1)}
        fa={(f(z)*sgn)%p for z in shift+target(v) for sgn in (-1,1)}
        return all(y%p not in aa and f(y)%p not in fa for y in target(w)[:3])
    selected=[]
    for v,p in rows.items():
        if all(isolated(v,p,w) and isolated(w,q,v) for w,q in selected):selected.append((v,p))
    assert len(selected)>=10 and len({p for v,p in selected})==len(selected)
    for v,p in selected:
        assert all(isolated(v,p,w) for w,q in selected if w!=v)
    print("PASS κ="+str(kappa),len(bad),"polynomial unit guards; raw-private valid A0 prime names",selected[:12],len(selected))

run(False)
run(True)
