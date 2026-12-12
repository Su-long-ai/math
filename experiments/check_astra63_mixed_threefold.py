#!/usr/bin/env python3
"""Exact finite incidence/Gram checks; no claim of numerical proof of Weil."""
import cmath
import itertools as I
import math
from collections import Counter


def save_sum(roots, counts):
    return sum(a*b for a,b in zip(roots,counts))


def run(q, kappa):
    scalars=range(q)
    roots=[cmath.exp(2j*math.pi*j/q) for j in scalars]
    z=next(z for z in range(1,q) if all(
        (27*z*z+4*kappa**3*h*h)%q for h in (2,4)))
    def F(x):
        return sum(t**3+kappa*t for t in x)%q
    def dot(x,y):
        return sum(a*b for a,b in zip(x,y))%q
    ambient=list(I.product(scalars,repeat=4))
    X=[x for x in ambient if F(x)==z]
    assert X
    cone=[x for x in ambient if sum(t**3 for t in x)%q==0]
    surface=[]
    for x in cone:
        nonzero=next((t for t in x if t),0)
        if nonzero==1:
            surface.append(x)
    assert len(cone)==1+(q-1)*len(surface)
    good=[]
    bad=[]
    for eta in ambient:
        if not all(eta):
            continue
        exceptional=any(
            sum(eta[i]**3 for i in subset)%q==0
            for k in (2,3,4) for subset in I.combinations(range(4),k))
        (bad if exceptional else good).append(eta)
    assert good and bad
    samples=good[::max(1,len(good)//13)]+bad[::max(1,len(bad)//13)]+[(0,0,0,0),(0,1,0,1),(0,0,0,1),(0,1,1,1)]
    zero_stats=Counter()
    max_nonzero=0.0
    for eta in samples:
        nu=tuple((17+i*i+sum(eta)*i)%q for i in range(4))
        def G(x):
            return sum(a*t*t+b*t for a,b,t in zip(eta,nu,x))%q
        gc=Counter(map(G,X))
        direct=save_sum(roots,[gc[j] for j in scalars])
        zero=1
        for a,b in zip(eta,nu):
            zero*=sum(roots[(a*t*t+b*t)%q] for t in scalars)
        via=0
        for lam in range(1,q):
            prod=roots[(-lam*z)%q]
            for a,b in zip(eta,nu):
                prod*=sum(roots[(lam*t**3+a*t*t+(lam*kappa+b)*t)%q] for t in scalars)
            via+=prod
        assert abs(direct-(via+zero)/q)<1e-7
        max_nonzero=max(max_nonzero,abs(via/q)/(q**1.5))
        zero_stats[sum(a==0 for a in eta)]+=1
        if any(a==0 and b!=0 for a,b in zip(eta,nu)):
            assert abs(zero)<1e-7
        if sum(a==0 for a in eta)<=2:
            assert abs(direct)<=20*q*q
    projective_samples=surface[::max(1,len(surface)//19)]
    for xi in projective_samples:
        counts=Counter(dot(x,xi) for x in cone)
        expect=1+q*sum(dot(x,xi)==0 for x in surface)-len(surface)
        assert abs(save_sum(roots,[counts[j] for j in scalars])-expect)<1e-7
    # All rational lines explicitly constructed by the two-pair rule.
    ratios=[t for t in scalars if t**3%q==q-1]
    line_count=0
    for part in (((0,1),(2,3)),((0,2),(1,3)),((0,3),(1,2))):
        (i,j),(k,l)=part
        for a,c in I.product(ratios,repeat=2):
            line_count+=1
            for u,v in I.product(scalars,repeat=2):
                x=[0]*4
                x[i],x[j],x[k],x[l]=a*u%q,u,c*v%q,v
                assert sum(t**3 for t in x)%q==0
    assert line_count==3*len(ratios)**2
    print("smooth finite model q,kappa,z,size,good,bad,rational lines",
          q,kappa,z,len(X),len(good),len(bad),line_count)
    print("nonzero lambda counts/zero-degree patterns/scale ratio", len(samples),sorted(zero_stats.items()),max_nonzero)


    # Exact rank-one obstruction for independently source-scaled swaps.
    perm=((0,1,2,3),(1,0,2,3),(0,1,3,2),(1,0,3,2))
    def chars(x):
        return ((x[0]+x[1])%q,(x[2]+x[3])%q,
                (x[0]-x[1])%q,(x[2]-x[3])%q)
    active=[x for x in X if all(chars(x)[2:]) and any(chars(x)[:2])]
    def scr(x):
        return tuple(i*pow(chars(x)[2],-1,q)%q for i in x)
    def prop(x,y):
        return all((x[i]*y[j]-x[j]*y[i])%q==0
                   for i,j in I.combinations(range(len(x)),2))
    bucket={}
    forced=None
    for x in active:
        key=chars(scr(x))[3]
        if key in bucket and scr(x)!=scr(bucket[key]):
            forced=(x,bucket[key])
            break
        bucket[key]=x
    assert forced and not prop(*forced)
    sample=active[::max(1,len(active)//23)]+list(forced)
    designs=[
        lambda x,j: (j+1)*pow(chars(x)[2],-1,q)%q,
        lambda x,j: 1+(j+j*x[(j+1)%4]+sum(x))%(q-1),
    ]
    rankone=0
    for length in (3,4):
        for b in designs:
            for x,y in I.combinations(sample,2):
                if prop(x,y):
                    continue
                columns=[tuple((b(x,j)*x[i]-b(y,j)*y[i])%q for i in perm[j])
                         for j in range(length)]
                assert all(any(col) for col in columns)
                if not all(prop(columns[0],col) for col in columns[1:]):
                    continue
                rankone+=1
                d=chars(columns[0])
                nonzero=[i for i,v in enumerate((any(d[:2]),d[2],d[3])) if v]
                assert len(nonzero)==1
                j0=nonzero[0]
                character=((1,1,1,1),(1,-1,1,-1),(1,1,-1,-1))[j0]
                coeff=[b(x,j)*character[j]%q for j in range(length)]
                for i in range(4):
                    assert prop([col[i] for col in columns],coeff)
    assert rankone>0
    print("nontrivial all-orientation adaptive rank-one cases",rankone)


    # Source-adaptive equations after reading one target residue.
    def discriminant(u,v):
        a,b,c=(u[(i+1)%3]*v[(i+2)%3]-u[(i+2)%3]*v[(i+1)%3]
               for i in range(3))
        return (a**3+b**3-c**3)**2-4*a**3*b**3

    human_pairs=list(I.combinations(I.product(range(1,5),repeat=3),2))
    assert all(discriminant(u,v)>0 for u,v in human_pairs if not prop(u,v))
    fibres=[[x for x in X if x[3]==r] for r in scalars]
    checked=0
    for u,v in I.combinations(active[::max(1,len(active)//25)],2):
        if not discriminant(u[:3],v[:3])%q:
            continue
        for r, fibre in enumerate(fibres):
            lower_u=tuple((u[i]+u[3]*r+i*r*r)%q for i in range(3))
            lower_v=tuple((v[i]*v[3]+i*r+i*i*r*r)%q for i in range(3))
            const_u=(r*r+dot(u,v))%q
            const_v=(r*r*r+dot(v,u))%q
            count=sum(
                (sum(a*t*t+b*t for a,b,t in zip(u[:3],lower_u,y))+const_u)%q==0
                and
                (sum(a*t*t+b*t for a,b,t in zip(v[:3],lower_v,y))+const_v)%q==0
                for y in fibre
            )
            assert count<=12
            checked+=1
    assert checked
    print("conditional adaptive last-residue slice checks",checked)


if __name__ == "__main__":
    for q,k in ((5,0),(7,1),(11,0),(13,1)):
        run(q,k)
