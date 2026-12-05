#!/usr/bin/env python3
"""Real same-S cubic testers for the clean bilateral centered-e3 plane."""
from itertools import combinations
from collections import defaultdict
import sympy as s
from check_support_shifted_centered_e3_native_ports import G, V, true_roots, score

def k_and_l(z):
    a,b,c=z
    return a*b+a*c+b*c,a*b*c

def geom(xs,S,p,kap):
    coeff=[k_and_l(z) for z in xs]
    AB=[(4*k%p,(8*l-4*S*k)%p) for k,l in coeff]
    if len({A for A,B in AB})!=len(AB):return False
    forbidden={x%p for z in xs for x in z}|{-x%p for z in xs for x in z}
    forbidden |= ({0} if kap==0 else {2,-2%p})
    for i,j in combinations(range(len(AB)),2):
        A,B=AB[i]; C,D=AB[j]
        v=(D-B)*pow((A-C)%p,-1,p)%p
        w=(A*v+B)%p
        if v in forbidden:return False
        if any((a*v+b)%p==w for q,(a,b) in enumerate(AB) if q not in (i,j)):
            return False
    return AB

def exact(kap):
    raw=[true_roots(27,u,kap) for u in (4,5,6,7)]
    xs=[tuple(score(x,kap) for x in R) for R in raw]
    S=sum(xs[0])
    assert all(sum(z)==S for z in xs)
    for p in s.primerange(503,10000):
        AB=geom(xs,S,p,kap)
        if AB:break
    else:raise AssertionError("could not find a clean real-line-arrangement prime")
    chi=[0]+[1 if pow(x,(p-1)//2,p)==1 else -1 for x in range(1,p)]
    def f(y):return score(y,kap)%p
    old=[tuple(r%p for r in R) for R in raw]
    def psi(a):
        return chi[(a-old[0][0])%p]*chi[(f(a)+xs[1][0])%p]
    F=defaultdict(int)
    for a in range(p):F[f(a)]+=psi(a)
    def shift(v):return (v-S)**2*(v+S)%p
    def weights(v,from_raw=False):
        c=[int(g.eval(v))%p for g in map(G,xs)] if from_raw else [(A*v+B)%p for A,B in AB]
        return sum(chi[(w-c[0])%p]*chi[(w-c[1])%p]*chi[(w-c[2])%p]*chi[(w-c[3])%p]
                   for w in range(p))
    assert all((int(g.eval(v))-shift(v))%p==(A*v+B)%p
               for g,(A,B) in zip(map(G,xs),AB) for v in range(p))
    t1=sum(F[v]*weights(v) for v in range(p))
    whole={v:weights(v,True) for v in range(p)}
    t2=sum(psi(a)*whole[f(a)] for a in range(p))
    assert t1==t2 and abs(t1)<=25*p
    print("PASS true S=",S, "kappa=",kap,"prime=",p,"raw pushforward complete sum=",t1)
if __name__=='__main__':
    exact(0)
    exact(-3)
