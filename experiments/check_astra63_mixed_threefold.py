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


if __name__ == "__main__":
    for q,k in ((5,0),(7,1),(11,0),(13,1)):
        run(q,k)


def integer_owners(pool,a,b,c,p,q,expected_t,expected_w):
    """No thinning: use every ordered physical word, including degenerate lines."""
    from collections import defaultdict
    f=lambda t: a*t**3+b*t*t+c*t
    kappa=3*(3*a*c-b*b)
    g=lambda t: t**3+kappa*t
    perms=list(I.permutations(range(4)))
    xmu=[cmath.exp(2j*math.pi*h/q) for h in range(q)]
    e=lambda N: xmu[N%q]
    bins=defaultdict(list)
    totals=Counter()
    unmarked=defaultdict(complex)
    for P in I.product(pool,repeat=4):
        x=tuple(3*a*t+b for t in P)
        z=sum(map(g,x))
        assert z==27*a*a*sum(map(f,P))+4*g(b)
        mark=(f(P[0])+f(P[1]))%p
        physical=cmath.exp(2j*math.pi*((f(P[0])+f(P[2]))%503)/503)
        bins[z,mark].append((P,x,physical))
        totals[z]+=1
        unmarked[z]+=physical
    T=sum(v*v for v in totals.values())
    W=sum(len(L)**2 for L in bins.values())
    assert (T,W)==(expected_t,expected_w),(T,W)
    H=sum(abs(v)**2 for v in unmarked.values())
    marked=sum(abs(sum(row[-1] for row in L))**2 for L in bins.values())
    assert p*marked+1e-6>=H
    split={}; multi=0
    for (z,r),L in bins.items():
        collapsed=defaultdict(complex)
        for _,y,w in L:
            collapsed[tuple(t%q for t in y)]+=w.conjugate()
        multi+=len(L)-len(collapsed)
        for P,x,w in L:
            U=sum(t**3 for t in x)
            # The true source numbers, not just their F_q residues.
            j=(P[0]*P[2]+P[1]**2+P[3]//q)%len(perms)
            perm=perms[j]
            ell=(P[0]//q+P[2]*P[3]+P[1])%q
            b0=1+sum(t*t for t in P)%(q-1)
            A=[(2+ell)*kappa]*4
            for k,i in enumerate(perm):
                A[i]+=3*ell*x[k]**2
            C=-(1+2*ell)*U-(2+ell)*z
            raw=complex(0)
            corrected=complex(0)
            for _,y,v in L:
                V=sum(t**3 for t in y)
                R=3*sum(x[k]**2*y[i] for k,i in enumerate(perm))-2*U-V
                S=3*sum(x[k]*y[i]**2 for k,i in enumerate(perm))-U-2*V
                assert S+ell*R==3*sum(x[k]*y[i]**2 for k,i in enumerate(perm))+sum(h*t for h,t in zip(A,y))+C
                # secant through x and y evaluated at h=2 after factoring h(1-h)
                assert sum(g(2*y[i]-x[k]) for k,i in enumerate(perm))-z==-2*(-R+2*S)
                raw+=v.conjugate()*e(b0*(S+ell*R))
            for y,Vw in collapsed.items():
                corrected+=Vw*e(b0*(3*sum(x[k]*y[i]**2 for k,i in enumerate(perm))+sum(h*t for h,t in zip(A,y))+C))
            assert abs(raw-corrected)<1e-7
            split[j]=split.get(j,0j)+w*corrected
    assert len(split)==len(perms)
    print("integer owners n,p,q,T,W,multiple,phase,marked,modulated",len(pool),p,q,T,W,multi,
          round(H,4),round(marked,4),round(abs(sum(split.values())),4))
    return multi


if __name__=="__main__":
    crossed=integer_owners((1,2,3,5,7,8,10,13,14),2,-5,4,11,7,111545,32785)
    crossed+=integer_owners(range(1,15),1,0,0,11,5,1000514,193418)
    assert crossed>0
