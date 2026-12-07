#!/usr/bin/env python3
"""Exact original cubic C8 with large exterior cancellation, old q=59, p=197."""
from fractions import Fraction
from itertools import combinations
from math import gcd, prod

C = 220
p, q = 197, 59
kappa = -111
a = (171466, 82381, 130321, 148426)
K = 20861435674021229127327916
b = tuple(K // (a[i] * a[(i + 1) % 4]) for i in range(4))
powers = (1197, 845, 566, 43, 195, 698, 2318, 242)
T0, modulus = 46493, 174345
assert modulus == 15 * p * q
assert all(K == a[i] * a[(i + 1) % 4] * b[i] for i in range(4))
assert all(c % 15 == 1 for c in a + b)
assert tuple(c % p for c in a) == (76, 35, 104, 85)
assert tuple(c % q for c in a) == (12, 17, 49, 41)
assert K % p == 176 and K % q == 51
assert T0 % 15 == 8 and T0 % p == T0 % q == 1

def f(z):
    return z ** 3 + kappa * z

def physical_row(u, power):
    j, r = 10 * u, 40 * u + 20
    M, N = 280 * u * u + 226 * u + 34, 140 * u * u + 78 * u
    for _ in range(power):
        M, N = ((4*u+1)*M + (8*u+4)*N, 2*u*M + (4*u+1)*N)
    assert (M-j) % 2 == (N-r) % 2 == 0
    R = ((M+j)//2, (M-j)//2, (N+r)//2, (N-r)//2)
    assert min(R) > 0 and len(set(R)) == 4
    x,y,X,Y = R
    g = f(x) - f(y)
    assert g-f(X)+f(Y) == C
    assert j*r*(j-r)*(j+r)*(4*C-j**3-4*kappa*j+r**3+4*kappa*r)
    return R, g

def local_edge(E, F, prime):
    x,y,X,Y = E
    u,v,U,V = F
    j,r,k,s = x-y,X-Y,u-v,U-V
    P = (j*k-r*s) % prime
    I = C*(j-r)*k*s*(k-s)*P % prime
    t,w = (x-X+U-u) % prime, (y-Y+V-v) % prime
    assert I and t and w
    H = ((f(x)-f(X)-f(u)+f(U)) *
         ((x-u)*pow(t,-1,prime) + (y-v)*pow(w,-1,prime) - 1)) % prime
    assert H
    return H, I

def label_matrix(T):
    # The exact physical determinant P has the common nonzero factor -20/3.
    return tuple(tuple(u*v*T*T - 4 for v in b) for u in a)

def early_support(T,M):
    return abs(6*C*p*q*prod(M[0])*prod((b[u]-b[v])*T
                                     for u,v in combinations(range(4),2)))

def remove_support(x, S):
    x=abs(x)
    while (g := gcd(x,S)) > 1:
        x //= g
    return x

def exterior(T):
    M=label_matrix(T)
    assert sorted(M[i][i] for i in range(4)) == sorted(M[(i+1)%4][i] for i in range(4))
    ratios=[Fraction(M[i][i]*M[0][i-1], M[i][i-1]*M[0][i]) for i in range(1,4)]
    assert prod(ratios) == 1
    G=prod(abs(x.numerator) for x in ratios)
    assert G==prod(x.denominator for x in ratios)
    return remove_support(G,early_support(T,M))

for T in (T0,T0+modulus):
    data = [physical_row((c*T-8)//15, e) for c,e in zip(a+b,powers)]
    R = [x[0] for x in data]
    G = [x[1] for x in data]
    assert len(set(z for row in R for z in row)) == 32 and len(set(G)) == 8
    sweep = label_matrix(T)
    for i in range(4):
        x,y,X,Y = R[i]
        for k in range(4):
            u,v,U,V = R[k+4]
            assert 3*((x-y)*(u-v) - (X-Y)*(U-V)) == -20*sweep[i][k]
    for prime,score in ((p,102),(q,33)):
        assert all(z % prime == score for z in G)
        assert all((27*s*s+16*kappa**3) % prime != 0 for s in (score,score-C))
        residue_set=lambda row:{min(z%prime,-z%prime) for z in row}
        if prime==p:
            assert len(set().union(*(residue_set(row) for row in R))) == 32
        plus,minus=[],[]
        for i in range(4):
            F=R[i+4]
            for k in (i,(i+1)%4):
                assert len(residue_set(R[k]) | residue_set(F)) == 8
                assert (G[k]-G[i+4]) % (p*q) == 0 and G[k]!=G[i+4]
            plus.append(local_edge(R[i],F,prime))
            minus.append(local_edge(R[(i+1)%4],F,prime))
        assert (sum(x[0] for x in plus)-sum(x[0] for x in minus)) % prime == 0
        assert (prod(x[1] for x in plus)-prod(x[1] for x in minus)) % prime == 0

# Every possible common prime of the varying late factor and a different
# early/denominator factor divides this fixed nonzero constant.
d = K//a[2]
other=[K//a[0]]+[a[0]*v for v in b]
assert d not in other
bad = abs(30*C*p*q*prod(d-c for c in other)
          * prod(b[i]-b[j] for i,j in combinations(range(4),2)))
late0 = d*T0*T0 - 4
fixed = late0//remove_support(late0,bad)
step=modulus*bad*fixed
for z in (0,1,2,10):
    T=T0+z*step
    late=d*T*T-4
    late_private=remove_support(late,bad)
    assert late//late_private==fixed
    assert late_private>1 and exterior(T)%late_private==0

# Every legal independent three-position erasure leaves at most two early
# matched determinant factors. Check their simultaneous exterior obstruction.
coeffs=a+b
early_positions=list(combinations(range(8),2))
same_forms={coeffs[i]*coeffs[j] for i,j in early_positions}
late_coeffs={K//v for v in a}
assert len({a[i]*a[j] for i in range(4) for j in range(i,4)})==10
assert not any((a[i]*b[j] in late_coeffs) != (i in (j,(j+1)%4))
               for i in range(4) for j in range(4))
assert not late_coeffs.intersection(a[i]*a[j] for i,j in combinations(range(4),2))
assert not late_coeffs.intersection(b[i]*b[j] for i,j in combinations(range(4),2))
fixed_bad=abs(30*C*p*q*prod(v-c for v in late_coeffs for c in same_forms if v!=c)
              *prod(coeffs[i]-coeffs[j] for i,j in early_positions))
assert fixed_bad
early_patterns=[]
full_edges=[(i,i+4,1) for i in range(4)]+[((i+1)%4,i+4,-1) for i in range(4)]
for ixs in combinations(range(8),3):
    U=set(ixs)
    if any(i in U and j in U for i,j,_ in full_edges):
        continue
    V=set(range(8))-U
    known=[coeffs[i]*coeffs[j] for i,j,_ in full_edges if i in V and j in V]
    assert len(known)==2
    uncovered=late_coeffs-set(known)
    assert len(uncovered)>=2
    early_patterns.append((U,V,uncovered))
assert len(early_patterns)==16

starting_parts={v:(v*T0*T0-4)//remove_support(v*T0*T0-4,fixed_bad) for v in late_coeffs}
finer_step=modulus*fixed_bad*prod(starting_parts.values())
for T in (T0,T0+finer_step):
    shorn={v:remove_support(v*T*T-4,fixed_bad) for v in late_coeffs}
    assert all(shorn[v]>1 and (v*T*T-4)//shorn[v]==starting_parts[v] for v in late_coeffs)
    assert all(gcd(shorn[c],shorn[d])==1 for c,d in combinations(late_coeffs,2))
    for U,V,uncovered in early_patterns:
        L=[]
        for u in U:
            z={sign:coeffs[i]*coeffs[j]*T*T-4
               for i,j,sign in full_edges if u in (i,j)}
            assert set(z)=={-1,1}
            L.append(Fraction(z[1],z[-1]))
        Q=prod(Fraction((coeffs[i]*coeffs[j]*T*T-4)**(-s),1)
                 if s<0 else Fraction(1,coeffs[i]*coeffs[j]*T*T-4)
                 for i,j,s in full_edges if i in V and j in V)
        assert prod(L)==Q
        G=gcd(prod(abs(z.numerator) for z in L),prod(z.denominator for z in L))
        early=abs(30*C*p*q*prod((coeffs[i]*coeffs[j]*T*T-4)*(coeffs[i]-coeffs[j])*T
                                for i,j in combinations(sorted(V),2)))
        assert remove_support(G,early) % prod(shorn[v] for v in uncovered) == 0
print("PASS: 32 physical roots; both mixed curls zero at 59 and 197;"
      " all 16 independent erasure placements have two growing exterior factors")

