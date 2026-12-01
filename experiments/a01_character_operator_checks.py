"""Finite matrix check for the A01 fixed-translation character operator."""
import math
import numpy as np

def legendre(a,p):
    a %= p
    if a == 0:
        return 0
    return 1 if pow(a,(p-1)//2,p) == 1 else -1

def P(x,p,a=1,b=0,c=0,d=0):
    return (a*x**3+b*x*x+c*x+d) % p

def phi(x,p,a=1,b=0):
    return (3*a*x*x+2*b*x) % p

tests = 0
for p in (11,17,23):
    X=[(x,w) for x in range(p) for w in range(p)]
    code=[((P(x,p)+P(w,p))%p,(phi(x,p)+phi(w,p))%p) for x,w in X]
    fibres={}
    for z in code:
        fibres[z]=fibres.get(z,0)+1
    maxfib=max(fibres.values())

    for tau in (1,2,3):
        n=len(X)
        K=np.zeros((n,n),dtype=np.float64)
        for i,(Ci,Ai) in enumerate(code):
            for j,(Cj,Aj) in enumerate(code):
                if (Cj-Ci)%p == tau:
                    K[i,j]=legendre(Aj-Ai,p)
        op=np.linalg.svd(K,compute_uv=False)[0]
        assert op <= maxfib*math.sqrt(p)+1e-7
        tests += 1

print(f"PASS: {tests} pullback spectral checks")
