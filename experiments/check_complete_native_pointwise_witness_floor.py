#!/usr/bin/env python3
"""Finite complete native benchmark, not a model of original scalar excess."""
import numpy as np
from sympy import primitive_root

def benchmark(p, kappa):
    f=lambda t:(t**3+kappa*t)%p
    x,y,X,Y=5,2,9,1
    j,r=(x-y)%p,(X-Y)%p
    d1,d2=(x-X)%p,(y-Y)%p
    a,b=(f(x)-f(y))%p,(f(X)-f(Y))%p
    C,L=(a-b)%p,(f(x)-f(X))%p
    assert a*b*C*(j-r)%p and p>3
    g=int(primitive_root(p))
    logs={pow(g,e,p):e for e in range(p-1)}
    inv={v:pow(v,-1,p) for v in range(1,p)}
    first=[(u,v) for u in range(p) for v in range(p) if (f(u)-f(v))%p==a]
    second=[(U,V) for U in range(p) for V in range(p) if (f(U)-f(V))%p==b]
    table=np.zeros((p,p-1),dtype=np.int64)
    for u,v in first:
        k=(u-v)%p
        for U,V in second:
            s=(U-V)%p
            A=C*(j-r)*k*s*(k-s)*(j*k-r*s)%p
            ll,rr=(U-u+d1)%p,(V-v+d2)%p
            if not (A*ll*rr)%p:
                continue
            H=(L-f(u)+f(U))*((x-u)*inv[ll]+(y-v)*inv[rr]-1)%p
            table[H,logs[A]]+=1
    assert table.sum()>p*p/8
    nu=table/table.sum()
    hat=np.fft.fft2(nu)
    # Synthetic hole-witness benchmark; the theorem only needs its signed
    # pairing with the physical finite-native law, not pointwise sign here.
    holes=(table==0).astype(float)
    K=holes-holes.mean(0)-holes.mean(1)[:,None]+holes.mean()
    assert np.max(np.abs(K.sum(0)))<1e-10
    assert np.max(np.abs(K.sum(1)))<1e-10
    mean=float(np.sum(nu*K))
    assert mean < -0.05
    peak=float(np.max(np.abs(hat[1:,1:])))
    k_l1=float(np.sum(np.abs(np.fft.fft2(K)[1:,1:])))/(p*(p-1))
    assert abs(mean) <= peak*k_l1+1e-10
    assert peak*np.sqrt(p)<8 # harmless fixed numerical benchmark only
    print(f"p={p}, kappa={kappa}, hits={table.sum()}, live outputs={np.count_nonzero(table)}, "
          f"primitive peak={peak:.5f}, hole test mean={mean:.5f}, l1={k_l1:.3f}")

for p in (43,83,101,107):
    for kappa in (0,1):
        benchmark(p,kappa)
print("PASS: 8 complete-native comparisons; no physical density claim")
